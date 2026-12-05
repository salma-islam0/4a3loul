import { verifyTokenPage, type TuserPayload } from "@/app/admin/Token";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const getCurrentUser = async (): Promise<TuserPayload | null> => {
    const token = (await cookies()).get("authToken")?.value;
    return verifyTokenPage(token);
};

export const isSuperAdmin = (user: Pick<TuserPayload, "email"> | null): boolean => {
    const superAdminEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
    return Boolean(superAdminEmail && user?.email.toLowerCase() === superAdminEmail);
};

export const VerifyAdmin = async () => {
    const user = await getCurrentUser();
    if (!user) {
        return NextResponse.json({ message: "You are Not authorized" }, { status: 401 });
    }
    if (user.isAdmin !== true && !isSuperAdmin(user)) {
        return NextResponse.json({ message: "You are Not Allowed" }, { status: 403 });
    }
};

export const VerifySuperAdmin = async () => {
    const user = await getCurrentUser();
    if (!user) {
        return NextResponse.json({ message: "You are Not authorized" }, { status: 401 });
    }
    if (!isSuperAdmin(user)) {
        return NextResponse.json({ message: "You are Not Allowed" }, { status: 403 });
    }
}