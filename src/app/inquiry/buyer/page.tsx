import type { Metadata } from "next";
import { Suspense } from "react";
import { ShoppingCart } from "lucide-react";
import { BuyerForm } from "@/components/forms/BuyerForm";

export const metadata: Metadata = {
  title: "Buy Chemicals — Buyer Inquiry",
  description: "Submit your chemical purchase requirement. DMF, solvents, agriculture chemicals and more.",
};

function BuyerFormWrapper({ chemical }: { chemical?: string }) {
  return <BuyerForm defaultChemical={chemical} />;
}

export default async function BuyerInquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ chemical?: string }>;
}) {
  const params = await searchParams;
  const chemical = params.chemical ?? "";

  return (
    <>
      <section className="bg-slate-950 py-16">
        <div className="section-container">
          <div className="flex items-center gap-3 text-brand-400">
            <ShoppingCart className="h-6 w-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Buyer Inquiry</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Request a Chemical Quote
          </h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Fill in your requirements below. Our team will contact you within 2 hours
            with the best available price and delivery timeline.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="section-container">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading form...</div>}>
              <BuyerFormWrapper chemical={chemical} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
