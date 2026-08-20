import type { Metadata } from "next";
import { Building2, Target, Award, Warehouse } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${COMPANY.name} — trusted B2B chemical trading company in ${COMPANY.address}, serving Andhra Pradesh and Telangana.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-slate-950 py-20">
        <div className="section-container text-center">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            About {COMPANY.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Bridging chemical buyers and sellers across South India with trust,
            quality, and competitive pricing.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="section-heading">Our Story</h2>
              <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
                <p>
                  {COMPANY.name} was built on a simple idea: chemical trading in India
                  should be transparent, efficient, and accessible to businesses of all
                  sizes — from large manufacturers to small MSMEs.
                </p>
                <p>
                  Based in <strong>{COMPANY.address}, {COMPANY.city}</strong>, we operate
                  as a trusted intermediary connecting chemical sellers who have stock
                  with buyers who need specific grades, quantities, and delivery timelines.
                </p>
                <p>
                  Whether a company wants to sell 5 tonnes of solvent or a small factory
                  needs 1 tonne of DMF — we handle the sourcing, quality verification,
                  price negotiation, and logistics. Our godown in Hyderabad enables us
                  to store chemicals and fulfill orders quickly.
                </p>
                <p>
                  Today, we serve clients across <strong>Andhra Pradesh</strong> and{" "}
                  <strong>Telangana</strong>, with a growing pan-India network of verified
                  suppliers and buyers.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Building2, title: "B2B Focus", desc: "Exclusively business-to-business chemical trading" },
                { icon: Warehouse, title: "Godown Storage", desc: "Hyderabad facility for ready dispatch" },
                { icon: Target, title: "Best Prices", desc: "Market-driven negotiation on your behalf" },
                { icon: Award, title: "Quality First", desc: "COA, MSDS & batch verification" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <item.icon className="h-8 w-8 text-brand-600" />
                  <h3 className="mt-3 font-display font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-20">
        <div className="section-container">
          <h2 className="section-heading text-center">Our Mission</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-slate-600">
            To become the most trusted chemical trading platform in South India —
            where every buyer finds the right chemical at the right price, and every
            seller reaches genuine buyers without middleman friction.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container">
          <h2 className="section-heading text-center">Why Choose Us Over Marketplaces?</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Personal Service",
                description: "Unlike IndiaMART where leads go to 10+ suppliers, we personally handle every inquiry and give you dedicated attention.",
              },
              {
                title: "Godown & Logistics",
                description: "We don't just connect — we store, verify, and deliver. Your chemicals are safe in our Hyderabad godown.",
              },
              {
                title: "Price Negotiation",
                description: "We negotiate on both sides to find the best deal. Buyers get competitive rates; sellers get fair prices.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-8">
                <h3 className="font-display text-lg font-semibold text-brand-700">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
