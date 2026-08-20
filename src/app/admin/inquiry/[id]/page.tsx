import type { Metadata } from "next";
import { getSupabase, createSignedUrlForKey } from "@/lib/supabase";
import { cookies } from "next/headers";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Inquiry Details",
};

export default async function InquiryDetail({ params }: { params: { id: string } }) {
  const supabase = getSupabase();
  const cookieStore = cookies();
  const isAdmin = cookieStore.get("is_admin")?.value === "1";

  if (!isAdmin) {
    return (
      <section className="py-16">
        <div className="section-container">
          <h1 className="font-display text-2xl font-bold">Unauthorized</h1>
          <p className="mt-4 text-sm text-slate-600">You must sign in as admin to view this page.</p>
        </div>
      </section>
    );
  }

  if (!supabase) {
    return (
      <section className="py-16">
        <div className="section-container">
          <h1 className="font-display text-2xl font-bold">Not configured</h1>
        </div>
      </section>
    );
  }

  const id = params.id;
  // try buyer first
  let { data: row } = await supabase.from("buyer_inquiries").select().eq("id", id).single();
  let type = "buyer";
  if (!row) {
    const resp = await supabase.from("seller_inquiries").select().eq("id", id).single();
    row = resp.data;
    type = "seller";
  }

  if (!row) {
    return (
      <section className="py-16">
        <div className="section-container">
          <h1 className="font-display text-2xl font-bold">Not found</h1>
        </div>
      </section>
    );
  }

  const docs: string[] = [];
  for (const key of (row.documents_uploaded ?? [])) {
    if (!key) continue;
    if (key.startsWith("http")) docs.push(key);
    else {
      const signed = await createSignedUrlForKey(key, 60 * 60);
      if (signed) docs.push(signed);
    }
  }

  return (
    <section className="py-12">
      <div className="section-container">
        <h1 className="font-display text-2xl font-bold">Inquiry Details</h1>
        <p className="mt-2 text-sm text-slate-500">Type: {type}</p>
        <div className="mt-6 rounded border bg-white p-6">
          <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(row, null, 2)}</pre>
          <div className="mt-4">
            <h3 className="font-medium">Documents</h3>
            <div className="mt-2">
              {docs.length > 0 ? docs.map((u, i) => (
                <div key={i}><a href={u} target="_blank" rel="noreferrer" className="text-blue-600 underline">Document {i+1}</a></div>
              )) : <div className="text-sm text-slate-500">No documents</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
