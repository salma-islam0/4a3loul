import { Posts } from "@/app/dataApi";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/app/prisma";
import { NextRequest, NextResponse } from "next/server";
import { VerifyAdmin } from "@/lib/verifyAdmin";

type TgetpostID = {
    params: Promise<{id:string}>
}
type TputPost = {
    title?: string;
    content?: string;
}

export const GET = async (request: NextRequest, {params}: TgetpostID ) => {
    const {id} = await params;
    const Post =  await prisma.post.findUnique({where: {id:parseInt(id)}});
    if (!Post) {
        return NextResponse.json({message : "Post not found"}, {status: 404});
    }
    return NextResponse.json({message : Post}, {status: 200});
}

export const PUT = async (request: NextRequest, {params}: TgetpostID) => {
    const denied = await VerifyAdmin()
    if (denied) return denied; 
        
    try {
        const {id} = await params;
        const Post =  prisma.post.findUnique({where: {id:parseInt(id)}});
        const data : TputPost = await request.json();
        if (!Post) {
            return NextResponse.json({message : "Post not found", UpdatedPost: Post}, {status: 404});
        }
        const updatedPost = await prisma.post.update({ 
            where: {id:parseInt(id)},
            data :{title: data.title, content: data.content} 
        });
        return NextResponse.json({message : `Update post with id ${id}`, UpdatedPost: updatedPost}, {status: 200});
    }catch (error) {
        console.error("PUT Error Details:", error);
        return NextResponse.json({ error: "Internal Server Error"}, { status: 500 });
    }   
    
} 

export const DELETE = async (request: NextRequest, {params}: TgetpostID) => { 
    const denied = await VerifyAdmin()
    if (denied) return denied; 
    
    try {
        const {id} = await params;
        const Post =  prisma.post.delete ({where: {id:parseInt(id)}});
        if (!Post) {
            return NextResponse.json({message : "Post not found"}, {status: 404});
        }
        const deletedPost = await prisma.post.delete({where: {id: parseInt(id)}});
        return NextResponse.json({message : `Delete post with id ${id}`, DeletedPost: deletedPost}, {status: 200});
    }catch (error) {
        console.error("DELETE Error Details:", error);
        return NextResponse.json({ error: "Internal Server Error"}, { status: 500 });
    }
     
}
