import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CHEMICALS, CATEGORY_COLORS, type ChemicalCategory } from "@/lib/chemicals";

export const metadata: Metadata = {
  title: "Products & Chemicals",
  description: "Browse industrial chemicals, solvents, agriculture chemicals, and detergent raw materials from Kakatiya Chemicals.",
};

const categories: ChemicalCategory[] = [
  "Solvents",
  "Cleaning",
  "Detergent",
  "Agriculture",
  "Acids & Bases",
  "Industrial",
];

export default function ProductsPage() {
  return (
    <>
      <section className="bg-slate-950 py-20">
        <div className="section-container text-center">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            Our Products
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Industrial solvents, cleaning chemicals, detergent raw materials, and
            agriculture chemicals — sourced and delivered across AP &amp; Telangana.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="section-container">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${CATEGORY_COLORS[cat]}`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-container">
          <div className="grid gap-8 md:grid-cols-2">
            {CHEMICALS.map((chem) => (
              <article
                key={chem.id}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-brand-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[chem.category]}`}>
                      {chem.category}
                    </span>
                    <h2 className="mt-3 font-display text-xl font-semibold text-slate-900">
                      {chem.name}
                    </h2>
                  </div>
                  <span className="shrink-0 rounded-lg bg-slate-100 px-3 py-1 text-xs font-mono text-slate-600">
                    CAS: {chem.casNumber}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">{chem.description}</p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-semibold uppercase text-slate-400">Purity</span>
                    <p className="text-sm font-medium text-slate-800">{chem.purity}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase text-slate-400">Packaging</span>
                    <p className="text-sm font-medium text-slate-800">{chem.packaging.join(", ")}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-xs font-semibold uppercase text-slate-400">Applications</span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {chem.applications.map((app) => (
                      <span key={app} className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs text-brand-700">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/inquiry/buyer?chemical=${encodeURIComponent(chem.name)}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  Request Quote for {chem.name.split("(")[0].trim()}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
