
import { NextRequest, NextResponse } from "next/server";
import {z} from "zod";
import { prisma } from "@/app/prisma";
import { VerifyAdmin } from "@/lib/verifyAdmin";

type TsentData = {
    title: string;
    content: string;
}

export const GET = async (request: NextRequest) => { 
    console.log("GET request received");
    const Posts = await prisma.post.findMany();
    return NextResponse.json(Posts, { status : 200});
}   

export const POST = async (Request: NextRequest) => {
    const denied = await VerifyAdmin()
    if (denied) return denied; 
    
    try {
        const sentData= (await Request.json()) as TsentData;
        const sentDataSchema = z.object({
            title: z.string().max(30),
            content: z.string().min(5)
        })
        const validation = sentDataSchema.safeParse(sentData);

        if (!validation.success) {
            return NextResponse.json({ error: validation.error.issues[0].message }, { status: 400 });
        }

        const newPost = await prisma.post.create({
            data: {
                title: sentData.title, 
                content: sentData.content
            }
        })

        return NextResponse.json(newPost, { status: 201 });
    }catch (error) { 
        console.error("POST Error Details:", error);
        return NextResponse.json({ error: "Internal Server Error"}, { status: 500 });
    }

    
}







