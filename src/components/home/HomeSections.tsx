"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Truck, Users, Beaker } from "lucide-react";
import dynamic from "next/dynamic";
import { CHEMICALS, CATEGORY_COLORS } from "@/lib/chemicals";
import { COMPANY } from "@/lib/constants";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const Hero3D = dynamic(() => import("./Hero3D").then((m) => m.Hero3D), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] items-center justify-center lg:h-[500px]">
      <div className="h-32 w-32 animate-pulse rounded-full bg-brand-200/50" />
    </div>
  ),
});

const stats = [
  { value: 500, suffix: "+", label: "Tonnes Traded" },
  { value: 200, suffix: "+", label: "Happy Clients" },
  { value: 10, suffix: "+", label: "Chemical Categories" },
  { value: 2, suffix: "", label: "States Served" },
];

const steps = [
  {
    icon: Beaker,
    title: "Submit Your Requirement",
    description: "Fill our buyer or seller form with chemical specs, quantity, and quality requirements.",
  },
  {
    icon: Users,
    title: "We Match & Negotiate",
    description: "Our team connects buyers with sellers, negotiates best prices, and verifies quality.",
  },
  {
    icon: Truck,
    title: "Delivery & Fulfillment",
    description: "Chemicals stored in our godown or sourced directly — delivered to your location on time.",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" style={{ backgroundSize: "48px 48px" }} />

      <div className="section-container relative py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
              <Shield className="h-4 w-4" />
              Trusted B2B Chemical Trading Platform
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Buy &amp; Sell{" "}
              <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
                Chemicals
              </span>{" "}
              with Confidence
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-400">
              {COMPANY.name} connects buyers and sellers across {COMPANY.states.join(" & ")}. We
              handle all chemical types and volumes — sourcing, storage, and delivery with trust.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/inquiry/buyer" className="btn-primary !bg-brand-500 hover:!bg-brand-400">
                I Want to Buy
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/inquiry/seller" className="btn-secondary !border-brand-400 !text-brand-300 hover:!bg-brand-500/10">
                I Want to Sell
              </Link>
            </div>
            {/* location removed for demo */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Hero3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  return (
    <section className="border-y border-slate-200 bg-gradient-to-r from-brand-50 to-slate-50 py-12">
      <div className="section-container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-3xl font-bold text-brand-600 sm:text-4xl">
                <AnimatedCounter value={stat.value as number} suffix={(stat as any).suffix ?? ""} />
              </div>
              <div className="mt-1 text-sm font-medium text-slate-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="py-20">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading">How It Works</h2>
          <p className="section-subheading mx-auto">
            Simple 3-step process — from inquiry to delivery
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.25 } } }}
          className="mt-16 grid gap-8 md:grid-cols-3"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl border border-slate-700 bg-slate-900/70 p-8 text-white shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-white">
                <step.icon className="h-6 w-6" />
              </div>
              <div className="absolute right-6 top-6 font-display text-5xl font-bold text-slate-700/40">{i + 1}</div>
              <h3 className="font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function ProductsPreviewSection() {
  const featured = CHEMICALS.filter((c) => c.featured).slice(0, 6);

  return (
    <section className="bg-gradient-to-b from-slate-50 to-slate-100 py-20">
      <div className="section-container">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-heading">Popular Chemicals</h2>
            <p className="section-subheading">
              Top traded chemicals across Andhra Pradesh &amp; Telangana
            </p>
          </div>
          <Link href="/products" className="btn-secondary shrink-0">
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((chem, i) => (
            <motion.div
              key={chem.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-300 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[chem.category]}`}>
                  {chem.category}
                </span>
                <span className="text-xs text-slate-400">CAS: {chem.casNumber}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 group-hover:text-brand-700">
                {chem.name}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{chem.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {chem.applications.slice(0, 2).map((app) => (
                  <span key={app} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                    {app}
                  </span>
                ))}
              </div>
              <Link
                href={`/inquiry/buyer?chemical=${encodeURIComponent(chem.name)}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                Get Quote <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section id="inquiry" className="py-20">
      <div className="section-container">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900 p-8 sm:p-12 lg:p-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to Trade Chemicals?
            </h2>
            <p className="mt-4 text-lg text-brand-100">
              Whether you want to buy or sell — submit your requirement and our team
              will respond within 2 hours.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/inquiry/buyer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-semibold text-brand-800 shadow-lg transition hover:bg-brand-50"
              >
                I&apos;m a Buyer — Get Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/inquiry/seller"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                I&apos;m a Seller — List Stock
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyUsSection() {
  const features = [
    {
      title: "Godown & Storage",
      description: "We store chemicals in our Hyderabad godown — ready for immediate dispatch.",
    },
    {
      title: "Quality Verified",
      description: "COA, MSDS, and batch certificates available for every transaction.",
    },
    {
      title: "Pan-India Network",
      description: "Strong seller and buyer network across AP, Telangana, and beyond.",
    },
    {
      title: "Best Price Negotiation",
      description: "We negotiate on your behalf to get the best market rates.",
    },
  ];

  return (
    <section className="py-20">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading">Why Kakatiya Chemicals?</h2>
          <p className="section-subheading mx-auto">
            Your trusted partner for B2B chemical trading in South India
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
            >
              <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-brand-500" />
              <h3 className="font-display font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
