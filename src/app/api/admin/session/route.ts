import { NextResponse } from "next/server";
import { getSupabaseServiceRole } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json();
  const token = body?.access_token;
  const nextPath = body?.next || null;
  if (!token) return NextResponse.json({ success: false, error: "Missing access_token" }, { status: 400 });

  const service = getSupabaseServiceRole();
  if (!service) return NextResponse.json({ success: false, error: "Service role key not configured" }, { status: 500 });

  try {
    const { data, error } = await service.auth.getUser(token);
    if (error || !data?.user) {
      return NextResponse.json({ success: false, error: error?.message ?? "Invalid token" }, { status: 401 });
    }

    const user = data.user;
    const adminList = (process.env.ADMIN_EMAILS || "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
    if (!adminList.includes((user.email || "").toLowerCase())) {
      return NextResponse.json({ success: false, error: "Email not authorized" }, { status: 403 });
    }

    const isProd = process.env.NODE_ENV === "production";
    const cookieOpts: any = {
      name: "is_admin",
      value: "1",
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60, // 1 hour
      sameSite: "lax",
      secure: isProd,
    };

    const res = NextResponse.json({ success: true, next: nextPath });
    res.cookies.set(cookieOpts);
    return res;
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message ?? String(e) }, { status: 500 });
  }
}
