import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { COMPANY } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="section-container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo size="md" className="[&_span]:text-white [&_.text-brand-600]:text-brand-400" />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {COMPANY.description.slice(0, 120)}...
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={`https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-white transition hover:bg-green-500"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/products", label: "Products" },
                { href: "/inquiry/buyer", label: "Buy Chemicals" },
                { href: "/inquiry/seller", label: "Sell Chemicals" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Our Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>DMF & Industrial Solvents</li>
              <li>Isopropyl Alcohol (IPA)</li>
              <li>LABSA & Detergent Raw Materials</li>
              <li>Agriculture Chemicals</li>
              <li>Caustic Soda & Acids</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                <span className="text-sm text-slate-400">
                  {COMPANY.address}
                  <br />
                  {COMPANY.states.join(" & ")}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="text-sm hover:text-white">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={`mailto:${COMPANY.email}`} className="text-sm hover:text-white">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Serving Andhra Pradesh, Telangana &amp; Pan India
          </p>
        </div>
      </div>
    </footer>
  );
}
