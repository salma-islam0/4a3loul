import { prisma } from "@/app/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import { generateToken } from "@/app/admin/Token";
import { isSuperAdmin } from "@/lib/verifyAdmin";

type TLoginUsers = {
    email: string, 
    password: string
}

export const POST = async(request: NextRequest) => {
    try {

        const body = (await request.json()) as TLoginUsers ;
        const LoginUsersSchema = z.object({
            email: z.string().email(),
            password: z.string().min(6)
        })
        const validation= LoginUsersSchema.safeParse(body); 
        if (!validation.success) {
            return NextResponse.json({ message: validation.error.issues[0].message }, { status: 400 });
        }

        const oldUser = await prisma.user.findUnique({where : {email: body.email}})
        if (!oldUser) {
            return NextResponse.json ({message: "User is not found"}, {status:400});
        }

        const isPasswordMatch = await bcrypt.compare(body.password, oldUser.password);
        if (!isPasswordMatch) {
            return NextResponse.json({ message: "Incorrect Password or Email" }, { status: 401 });
        }

        const isAdmin = oldUser.isAdmin || isSuperAdmin(oldUser);
        if (!isAdmin) {
            return NextResponse.json({ message: "Admin access only" }, { status: 403 });
        }

        const UserPayload = {
            id : oldUser.id, 
            username: oldUser.username, 
            email: oldUser.email,
            isAdmin
        }

        const token = generateToken(UserPayload);
        const response = NextResponse.json({
            message: "Logged in Successfully",
            user: { isAdmin },
        });
        response.cookies.set("authToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 3,
        });
        return response;

    }catch(error) {
        console.log(error);
        return NextResponse.json({message: "Internal Server Error"}, {status: 500})
    }
}