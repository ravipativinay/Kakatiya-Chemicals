import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

function csvEscape(v: any) {
  if (v === null || v === undefined) return "";
  const s = typeof v === "string" ? v : String(v);
  if (s.includes(",") || s.includes("\n") || s.includes('"')) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type") || "buyers";
  const q = (url.searchParams.get("q") || "").trim();
  const status = url.searchParams.get("status") || "";

  // check admin cookie
  const cookies = req.headers.get("cookie") || "";
  if (!cookies.includes("is_admin=1")) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Supabase not configured" }, { status: 500 });

  try {
    if (type === "buyers") {
      let qb: any = supabase.from("buyer_inquiries").select("id,created_at,full_name,company_name,mobile,email,chemical_name,quantity,quantity_unit,delivery_location,documents_uploaded,status").order("created_at", { ascending: false });
      if (q) qb = qb.ilike("chemical_name", `%${q}%`);
      if (status) qb = qb.eq("status", status);
      const { data } = await qb;
      const rows = data || [];
      const headers = ["id","created_at","full_name","company_name","mobile","email","chemical_name","quantity","quantity_unit","delivery_location","documents_uploaded","status"];
      const csv = [headers.join(",")].concat(rows.map((r: any) => headers.map(h => csvEscape(h === "documents_uploaded" ? (Array.isArray(r[h]) ? r[h].join(";") : r[h]) : r[h])).join(","))).join("\n");
      return new NextResponse(csv, { status: 200, headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="buyers.csv"` } });
    } else {
      let qb: any = supabase.from("seller_inquiries").select("id,created_at,full_name,company_name,mobile,email,chemical_name,available_quantity,quantity_unit,quoted_price,price_unit,stock_location,documents_uploaded,status").order("created_at", { ascending: false });
      if (q) qb = qb.ilike("chemical_name", `%${q}%`);
      if (status) qb = qb.eq("status", status);
      const { data } = await qb;
      const rows = data || [];
      const headers = ["id","created_at","full_name","company_name","mobile","email","chemical_name","available_quantity","quantity_unit","quoted_price","price_unit","stock_location","documents_uploaded","status"];
      const csv = [headers.join(",")].concat(rows.map((r: any) => headers.map(h => csvEscape(h === "documents_uploaded" ? (Array.isArray(r[h]) ? r[h].join(";") : r[h]) : r[h])).join(","))).join("\n");
      return new NextResponse(csv, { status: 200, headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="sellers.csv"` } });
    }
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || String(e) }, { status: 500 });
  }
}

function toCsv(rows: any[]) {
  if (!rows || rows.length === 0) return "";
  const keys = Object.keys(rows[0]);
  const lines = [keys.join(",")];
  for (const r of rows) {
    lines.push(keys.map((k) => escapeCsv(String(r[k] ?? ""))).join(","));
  }
  return lines.join("\n");
}

function escapeCsv(v: string) {
  if (v.includes(",") || v.includes("\n") || v.includes('"')) return `"${v.replace(/"/g, '""') }"`;
  return v;
}
