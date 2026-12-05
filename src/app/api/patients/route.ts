import { prisma } from "@/app/prisma";
import { normalizeArabic, toLatin } from "@/lib/clinic";
import { sentDataSchema, TsentPatient } from "@/lib/patient";
import { VerifyAdmin } from "@/lib/verifyAdmin";
import { NextRequest, NextResponse } from "next/server";


export const GET = async (request: NextRequest) => {
    const denied = await VerifyAdmin();
    if (denied) return denied;

    const q=  request.nextUrl.searchParams.get("q")?.trim() ?? "";

    const patients = await prisma.patient.findMany({
        where : q ? {
            OR: [
                {searchName: {contains: normalizeArabic(q)}}, 
                {phone: {contains: toLatin(q)}}
            ]
        } : undefined, 
        orderBy: {updatedAt: "desc"}, 
        take: 100
    }) 
    return NextResponse.json(patients, {status:200}) 
}

export const POST = async (request: NextRequest) => {
    try {
        const denied = await VerifyAdmin()
        if (denied) return denied; 

        const body = (await request.json()) as TsentPatient; 
        
        const validation = sentDataSchema.safeParse(body); 
        if (!validation.success) {
            return NextResponse.json({error: validation.error.issues[0].message}, {status:400})
        }
        const parsed = validation.data
        const searchName = normalizeArabic(parsed.name)
        const newPatient = await prisma.patient.create({
            data: {
                name: parsed.name, 
                searchName,
                phone: parsed.phone, 
                age: parsed.age, 
                gender:body.gender,
                conditions : body.conditions, 
                notes: body.notes,
                visits : {
                    create: {
                        date: new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" }) 
                    }
                },
            },
            include:{ visits :true}
        })
        return NextResponse.json(newPatient, {status: 201})

    }catch(error) {
        if ((error as { code?: string }).code === "P2002") {
            return NextResponse.json({ error: "المريض ده مسجّل قبل كده" }, { status: 409 });
        }

        console.log(error); 
        return NextResponse.json({message:"Internal Server Error"}, {status:500})
    }

    

}

