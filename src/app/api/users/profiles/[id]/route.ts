import { NextRequest, NextResponse } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken"
import { prisma } from "@/app/prisma";

type Tparams = {
    params: Promise<{id:string}>
}
export const DELETE = async(request:NextRequest, {params} : Tparams) => {
    try {
        const {id} = await params
        const userId = parseInt(id)
        const user =  await prisma.user.findUnique({where: {id : (userId)}})
        if (!user) {
            return NextResponse.json({message: "User not found"}, {status:404})
        }
        if (isNaN(userId)) {
            return NextResponse.json({message:"ID is NaN"})
        }

        const authToken = request.headers.get("authToken") as string; 
        if (!authToken) {
            return NextResponse.json({message: "No AuthToken Provided"}, {status:403})
        }
        const secret = process.env.JWT_Secret as string;
        let userToken: JwtPayload;
            try {
            userToken = jwt.verify(authToken, secret) as JwtPayload;
            } catch {
            return NextResponse.json({ message: "Invalid or expired token" }, { status: 401 });
            }       
        if ( Number(userToken.id) !== user.id) {
            return NextResponse.json({message: "Not Authoronized"}, {status:401})
        } else if (userToken.id == user.id) {

            await prisma.user.delete({where: {id: (user.id)}})
            return NextResponse.json({message: "User Deleted Sucessfully"}, {status:200})
        }

        
    }catch(error) {
        console.log(error)
        return NextResponse.json({message:"Internal Server Error"}, {status:500})
    }
}

//