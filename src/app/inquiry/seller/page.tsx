import type { Metadata } from "next";
import { Package } from "lucide-react";
import { SellerForm } from "@/components/forms/SellerForm";

export const metadata: Metadata = {
  title: "Sell Chemicals — Seller Listing",
  description: "List your chemical stock for sale. Connect with buyers across Andhra Pradesh and Telangana.",
};

export default function SellerInquiryPage() {
  return (
    <>
      <section className="bg-slate-950 py-16">
        <div className="section-container">
          <div className="flex items-center gap-3 text-accent-400">
            <Package className="h-6 w-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Seller Listing</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            List Your Chemical Stock
          </h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Have chemicals to sell? Submit your stock details, pricing, and specifications.
            We connect you with verified buyers across South India.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="section-container">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <SellerForm />
          </div>
        </div>
      </section>
    </>
  );
}
