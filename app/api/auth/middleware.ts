import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export async function isAuthenticated(req: NextRequest): Promise<boolean> {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET });
  return !!token;
}
