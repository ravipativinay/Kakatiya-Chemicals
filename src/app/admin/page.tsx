import type { Metadata } from "next";
import { getSupabase, createSignedUrlForKey, getSupabaseServiceRole } from "@/lib/supabase";
import { cookies } from "next/headers";
import LoginForm from "./LoginForm";
import { COMPANY } from "@/lib/constants";
import AdminControls from "./AdminControls";

export const metadata: Metadata = {
  title: "Admin — Inquiries",
  description: "View buyer and seller inquiries",
};

export default async function AdminPage({ searchParams }: { searchParams?: { q?: string; status?: string; page?: string } }) {
  const supabase = getSupabase();
  const cookieStore = cookies();
  const isAdmin = cookieStore.get("is_admin")?.value === "1";

  if (!isAdmin) {
    return (
      <section className="py-16">
        <div className="section-container">
          <h1 className="font-display text-2xl font-bold">Admin — Sign In</h1>
          <p className="mt-4 text-sm text-slate-600">Enter admin password to view inquiries.</p>
          <div className="mt-6"><LoginForm /></div>
        </div>
      </section>
    );
  }

  if (!supabase) {
    return (
      <section className="py-16">
        <div className="section-container">
          <h1 className="font-display text-2xl font-bold">Admin — Inquiries</h1>
          <p className="mt-4 text-sm text-slate-600">Supabase not configured. Set NEXT_PUBLIC_SUPABASE_* env vars.</p>
        </div>
      </section>
    );
  }

  // Config warnings (server-side)
  const serviceAvailable = Boolean(getSupabaseServiceRole());
  const adminEmailsConfigured = Boolean((process.env.ADMIN_EMAILS || "").trim());

  const q = (searchParams?.q ?? "").trim();
  const statusFilter = searchParams?.status ?? "";
  const page = Math.max(1, Number(searchParams?.page ?? 1));
  const pageSize = 25;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  // Buyers with count
  let buyersBuilder: any = supabase
    .from("buyer_inquiries")
    .select("id, created_at, full_name, company_name, mobile, email, chemical_name, quantity, quantity_unit, delivery_location, documents_uploaded, status", { count: "exact" })
    .order("created_at", { ascending: false });
  if (q) buyersBuilder = buyersBuilder.ilike("chemical_name", `%${q}%`);
  if (statusFilter) buyersBuilder = buyersBuilder.eq("status", statusFilter);
  const buyersResp = await buyersBuilder.range(from, to);
  const buyers = buyersResp.data;
  const buyersCount = buyersResp.count ?? 0;

  // Sellers with count
  let sellersBuilder: any = supabase
    .from("seller_inquiries")
    .select("id, created_at, full_name, company_name, mobile, email, chemical_name, available_quantity, quantity_unit, quoted_price, price_unit, stock_location, documents_uploaded, status", { count: "exact" })
    .order("created_at", { ascending: false });
  if (q) sellersBuilder = sellersBuilder.ilike("chemical_name", `%${q}%`);
  if (statusFilter) sellersBuilder = sellersBuilder.eq("status", statusFilter);
  const sellersResp = await sellersBuilder.range(from, to);
  const sellers = sellersResp.data;
  const sellersCount = sellersResp.count ?? 0;

  // Generate signed URLs for stored object keys (if not already public URLs)
  const resolveSignedUrls = async (keys: string[] | null | undefined) => {
    if (!Array.isArray(keys)) return [] as string[];
    const urls = await Promise.all(
      keys.map(async (key) => {
        if (!key) return "";
        if (key.startsWith("http")) return key;
        const signed = await createSignedUrlForKey(key, 60 * 60);
        return signed ?? "";
      })
    );
    return urls;
  };

  const buyersWithDocs = (buyers ?? []) as any[];
  for (const b of buyersWithDocs) {
    b._signed_docs = await resolveSignedUrls(b.documents_uploaded ?? []);
  }

  const sellersWithDocs = (sellers ?? []) as any[];
  for (const s of sellersWithDocs) {
    s._signed_docs = await resolveSignedUrls(s.documents_uploaded ?? []);
  }

  const totalPages = Math.max(1, Math.ceil(Math.max(buyersCount ?? 0, sellersCount ?? 0) / pageSize));

  return (
    <section className="py-12">
      <div className="section-container">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold">Inquiries</h1>
            <p className="mt-1 text-sm text-slate-500">List of recent buyer and seller submissions — {COMPANY.name}</p>
          </div>
            <div className="w-full max-w-md">
              {!serviceAvailable && (
                <div className="rounded border-l-4 border-yellow-400 bg-yellow-50 p-3 text-sm text-yellow-800 mb-2">
                  Warning: `SUPABASE_SERVICE_ROLE_KEY` is not set. Document downloads will require a service role key to generate signed URLs. Set `SUPABASE_SERVICE_ROLE_KEY` in your environment (server-side) and redeploy.
                </div>
              )}
              {!adminEmailsConfigured && (
                <div className="rounded border-l-4 border-yellow-400 bg-yellow-50 p-3 text-sm text-yellow-800">
                  Warning: `ADMIN_EMAILS` is not configured. No admin users are whitelisted — add comma-separated admin emails to `ADMIN_EMAILS`.
                </div>
              )}
            </div>
          <div className="flex gap-3">
            <form method="get" className="flex items-center gap-2">
              <input name="q" defaultValue={searchParams?.q ?? ""} placeholder="Search chemical" className="form-input" />
              <select name="status" defaultValue={searchParams?.status ?? ""} className="form-select">
                <option value="">All</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </select>
              <button type="submit" className="btn-primary">Filter</button>
            </form>
            <div className="flex items-center gap-2">
              <ClientOnlyAdminControls q={q} status={statusFilter} page={page} totalPages={totalPages} buyersCount={buyersCount} sellersCount={sellersCount} />
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-12">
          <div className="flex items-center justify-end gap-3 text-sm text-slate-600">
            <div>Page {page} / {totalPages}</div>
            <div className="flex gap-2">
              {page > 1 && (
                <a href={`?q=${encodeURIComponent(q)}&status=${encodeURIComponent(statusFilter)}&page=${page-1}`} className="btn">Prev</a>
              )}
              {page < totalPages && (
                <a href={`?q=${encodeURIComponent(q)}&status=${encodeURIComponent(statusFilter)}&page=${page+1}`} className="btn">Next</a>
              )}
            </div>
          </div>
          <div>
            <h2 className="font-semibold">Buyer Inquiries</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="text-left text-sm text-slate-600">
                    <th className="px-3 py-2">When</th>
                    <th className="px-3 py-2">Name / Company</th>
                    <th className="px-3 py-2">Contact</th>
                    <th className="px-3 py-2">Chemical / Qty</th>
                    <th className="px-3 py-2">Delivery</th>
                    <th className="px-3 py-2">Documents</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {buyersWithDocs.map((b: any) => (
                    <tr key={b.id} className="border-t">
                      <td className="px-3 py-2 align-top">{new Date(b.created_at).toLocaleString()}</td>
                      <td className="px-3 py-2 align-top"><div className="font-medium"><a href={`/admin/inquiry/${b.id}`} className="underline">{b.full_name}</a></div><div className="text-xs text-slate-500">{b.company_name}</div></td>
                      <td className="px-3 py-2 align-top"><div>{b.mobile}</div><div className="text-xs text-slate-500">{b.email}</div></td>
                      <td className="px-3 py-2 align-top">{b.chemical_name} <div className="text-xs text-slate-500">{b.quantity} {b.quantity_unit}</div></td>
                      <td className="px-3 py-2 align-top">{b.delivery_location}</td>
                      <td className="px-3 py-2 align-top">
                        {Array.isArray(b._signed_docs) && b._signed_docs.length > 0 ? (
                          b._signed_docs.map((u: string, i: number) => (
                            <div key={i}><a href={u} target="_blank" rel="noreferrer" className="text-blue-600 underline">Doc {i+1}</a></div>
                          ))
                        ) : (
                          <span className="text-slate-500 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2 align-top"><span className="text-sm">{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-semibold">Seller Listings</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="text-left text-sm text-slate-600">
                    <th className="px-3 py-2">When</th>
                    <th className="px-3 py-2">Name / Company</th>
                    <th className="px-3 py-2">Contact</th>
                    <th className="px-3 py-2">Chemical / Qty</th>
                    <th className="px-3 py-2">Price / Stock</th>
                    <th className="px-3 py-2">Documents</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {sellersWithDocs.map((s: any) => (
                    <tr key={s.id} className="border-t">
                      <td className="px-3 py-2 align-top">{new Date(s.created_at).toLocaleString()}</td>
                      <td className="px-3 py-2 align-top"><div className="font-medium"><a href={`/admin/inquiry/${s.id}`} className="underline">{s.full_name}</a></div><div className="text-xs text-slate-500">{s.company_name}</div></td>
                      <td className="px-3 py-2 align-top"><div>{s.mobile}</div><div className="text-xs text-slate-500">{s.email}</div></td>
                      <td className="px-3 py-2 align-top">{s.chemical_name} <div className="text-xs text-slate-500">{s.available_quantity} {s.quantity_unit}</div></td>
                      <td className="px-3 py-2 align-top">{s.quoted_price} {s.price_unit} <div className="text-xs text-slate-500">{s.stock_location}</div></td>
                      <td className="px-3 py-2 align-top">
                        {Array.isArray(s._signed_docs) && s._signed_docs.length > 0 ? (
                          s._signed_docs.map((u: string, i: number) => (
                            <div key={i}><a href={u} target="_blank" rel="noreferrer" className="text-blue-600 underline">Doc {i+1}</a></div>
                          ))
                        ) : (
                          <span className="text-slate-500 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2 align-top"><span className="text-sm">{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
