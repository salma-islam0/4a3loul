import { prisma } from "@/app/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import { VerifySuperAdmin } from "@/lib/verifyAdmin";

type Tusers = {
    username: string, 
    email: string, 
    password: string
}
type TupdateUser = { 
    username?: string,
    email?: string,
    password?: string
}

export const POST = async(request: NextRequest) => {
    const denied = await VerifySuperAdmin();
    if (denied) return denied;

    try {

        const body = (await request.json()) as Tusers ;
        const NewUsersSchema = z.object({
            username: z.string().min(2).max(30),
            email: z.string().email(),
            password: z.string().min(6)
        })
        const validation= NewUsersSchema.safeParse(body); 
        if (!validation.success) {
            return NextResponse.json({ message: validation.error.issues[0].message }, { status: 400 });
        }

        const oldUser = await prisma.user.findUnique({where : {email: body.email}})
        if (oldUser) { 
            return NextResponse.json({ message: "User already exists" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(body.password, 10);
        const newUser = await prisma.user.create({
            data: {
                username: body.username,
                email: body.email,
                password: hashedPassword,
                isAdmin: true,
            }
            , select :{
                username: true,
                email: true,
                id: true, 
                isAdmin: true
            }
        })
        return NextResponse.json(newUser, { status: 201 });

    }catch (error) {
        console.log(error); 
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }

}

export const PUT = async(request: NextRequest) => { 
    const denied = await VerifySuperAdmin();
    if (denied) return denied;

    try {

        const body = (await request.json()) as TupdateUser ;
        const UpdateUserSchema = z.object({
            username: z.string().min(2).max(30).optional(),
            email: z.string().email().optional(),
            password: z.string().min(6).optional()
        })
        const validation= UpdateUserSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json({ message: validation.error.issues[0].message }, { status: 400 });
        }
        const hashedPassword = body.password ? await bcrypt.hash(body.password, 10) : undefined;
        const updatedUser = await prisma.user.update({
            where: { email: body.email },
            data: { 
                username: body.username,
                email: body.email,
                password: hashedPassword
            }

        }) 
        return NextResponse.json(updatedUser, { status: 200 });
    }catch (error) {
        console.log(error); 
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
