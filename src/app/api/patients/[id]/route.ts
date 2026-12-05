import { prisma } from "@/app/prisma";
import { NextRequest, NextResponse } from "next/server";
import { VerifyAdmin } from "@/lib/verifyAdmin";
import { sentDataSchema, TgetpatientID } from "@/lib/patient";
import { normalizeArabic } from "@/lib/clinic";

export const GET = async (_request: NextRequest, { params }: TgetpatientID) => {
  const denied = await VerifyAdmin();
  if (denied) return denied;

  const patientId = Number((await params).id);
  if (!Number.isInteger(patientId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const patient = await prisma.patient.findUnique({
    where: { id: patientId },
    include: { visits: { orderBy: [{ date: "desc" }, { createdAt: "desc" }] } },
  });
  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }
  return NextResponse.json(patient, { status: 200 });
};

export const PUT = async (request: NextRequest, { params }: TgetpatientID) => {
  try {
    const denied = await VerifyAdmin();
    if (denied) return denied;

    const patientId = Number((await params).id);
    if (!Number.isInteger(patientId)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    const validation = sentDataSchema.safeParse(await request.json());
    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues[0].message }, { status: 400 });
    }
    const parsed = validation.data;

    const updatedPatient = await prisma.patient.update({
      where: { id: patientId },
      data: {
        name: parsed.name,
        searchName: normalizeArabic(parsed.name),
        phone: parsed.phone,
        age: parsed.age || null,
        gender: parsed.gender || null,
        conditions: parsed.conditions || null,
        notes: parsed.notes || null,
      },
    });

    return NextResponse.json(updatedPatient, { status: 200 });
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === "P2025") return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    if (code === "P2002") return NextResponse.json({ error: "المريض ده مسجّل قبل كده" }, { status: 409 });
    console.error("PUT /api/patients/[id] error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
};