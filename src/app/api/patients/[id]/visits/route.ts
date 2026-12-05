import { prisma } from "@/app/prisma";
import { TgetpatientID } from "@/lib/patient";
import { VerifyAdmin } from "@/lib/verifyAdmin";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";


const dateStr = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "التاريخ غير صحيح");

const visitSchema = z.object({
  date: dateStr.optional(), // لو مش مبعوت = النهارده
  complaint: z.string().trim().max(1000).optional(),
  diagnosis: z.string().trim().max(1000).optional(),
  treatment: z.string().trim().max(2000).optional(),
  notes: z.string().trim().max(2000).optional(),
  nextVisit: z.union([dateStr, z.literal("")]).optional(),
});

export const POST = async (request: NextRequest, { params }: TgetpatientID) => {
const toDate = (s: string) => new Date(`${s}T00:00:00.000Z`);
const todayCairo = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" }); // yyyy-mm-dd

    
  const denied = await VerifyAdmin();
  if (denied) return denied;

  // 1) رقم المريض جاي من الرابط: /api/patients/7/visits
  const patientId = Number((await params).id);
  if (!Number.isInteger(patientId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const validation = visitSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json({ error: validation.error.issues[0].message }, { status: 400 });
  }
  const parsed  = validation.data;

  try {
    const [visit] = await prisma.$transaction([
      prisma.visit.create({
        data: {
          patientId,
          date: toDate(parsed.date ?? todayCairo()),
          complaint: parsed.complaint || null,
          diagnosis: parsed.diagnosis || null,
          treatment: parsed.treatment || null,
          notes: parsed.notes || null,
          nextVisit: parsed.nextVisit ? toDate(parsed.nextVisit) : null,
        },
      }),
      prisma.patient.update({ where: { id: patientId }, data: { updatedAt: new Date() } }),
    ]);
    return NextResponse.json(visit, { status: 201 });
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === "P2003" || code === "P2025") {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    }
    console.error("POST /api/patients/[id]/visits error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
};