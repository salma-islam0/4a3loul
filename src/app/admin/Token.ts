import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";

export type TuserPayload = {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
};

const getJwtSecret = (): string => {
  const secret = process.env.JWT_Secret || process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT Secret is missing in environment variables (.env)");
  }
  return secret;
};

// Generate Token
export const generateToken = (userPayload: TuserPayload): string => {
  return jwt.sign(userPayload, getJwtSecret(), {
    expiresIn: "3d",
  });
};

// Verify Token in API Routes
export const verifyToken = (request: NextRequest): TuserPayload | null => {
  try {
    const token = request.cookies.get("authToken")?.value;
    if (!token) return null;

    return jwt.verify(token, getJwtSecret()) as TuserPayload;
  } catch {
    return null;
  }
};

// Verify Token in Server Components (HeaderServer, Pages)
export const verifyTokenPage = (token?: string): TuserPayload | null => {
  try {
    if (!token) return null;

    return jwt.verify(token, getJwtSecret()) as TuserPayload;
  } catch {
    return null;
  }
};