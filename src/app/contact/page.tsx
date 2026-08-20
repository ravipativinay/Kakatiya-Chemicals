import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${COMPANY.name} in ${COMPANY.address}, Hyderabad. Call, WhatsApp, or email for chemical trading inquiries.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-950 py-20">
        <div className="section-container text-center">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Reach out for chemical trading inquiries. We respond within 2 hours.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div>
                <h2 className="section-heading">Get In Touch</h2>
                <p className="section-subheading">
                  Prefer to talk directly? Call or WhatsApp us anytime during business hours.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    title: "Office Address",
                    content: (
                      <>
                        {COMPANY.address}
                        <br />
                        {COMPANY.city}, {COMPANY.states.join(" & ")}
                      </>
                    ),
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    content: (
                      <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                        {COMPANY.phone}
                      </a>
                    ),
                  },
                  {
                    icon: MessageCircle,
                    title: "WhatsApp",
                    content: (
                      <a
                        href={`https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-600"
                      >
                        Chat on WhatsApp
                      </a>
                    ),
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: (
                      <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-600">
                        {COMPANY.email}
                      </a>
                    ),
                  },
                  {
                    icon: Clock,
                    title: "Business Hours",
                    content: "Mon – Sat: 9:00 AM – 7:00 PM IST",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6">
                <h3 className="font-display font-semibold text-brand-900">
                  Submit an Online Inquiry
                </h3>
                <p className="mt-2 text-sm text-brand-700">
                  For detailed requirements, use our structured forms for faster processing.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href="/inquiry/buyer" className="btn-primary !py-2.5">
                    Buy Chemicals
                  </Link>
                  <Link href="/inquiry/seller" className="btn-secondary !py-2.5">
                    Sell Chemicals
                  </Link>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <iframe
                title="Kakatiya Chemicals Location - Madhapur, Hyderabad"
                src="https://maps.google.com/maps?q=Madhapur,+Hyderabad,+Telangana&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
