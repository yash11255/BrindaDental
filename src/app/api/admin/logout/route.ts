import { NextResponse } from "next/server";
import { adminCookieOptions } from "@/lib/adminSession";

export const runtime = "nodejs";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({ ...adminCookieOptions(0), value: "" });
  return res;
}
