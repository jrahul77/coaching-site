import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#111111]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-dot-grid border-b-2 border-[#111111] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] mb-4 -rotate-1">
              Direct ERP Contact Desk
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Contact {cms.site_name}
            </h1>
            <p className="text-[#111111]/80 mt-3 max-w-2xl text-base font-medium leading-relaxed">
              Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-2xl border-2 border-[#111111] p-6 shadow-[6px_6px_0px_#111111] space-y-5">
                <h2 className="font-display text-xl font-bold text-[#111111] pb-3 border-b-2 border-[#111111]">
                  Reach Us Directly
                </h2>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#FACC15] border-2 border-[#111111] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#111111]" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase text-[#111111]/65">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-bold text-[#111111] hover:text-[#2563EB] hover:underline break-all"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#DBEAFE] border-2 border-[#111111] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#111111]" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase text-[#111111]/65">
                        Phone
                      </div>
                      <div className="font-mono font-bold text-[#111111]">
                        {cms.contact_phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#FCE7F3] border-2 border-[#111111] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#111111]" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase text-[#111111]/65">
                        Address
                      </div>
                      <div className="text-[#111111]/85 font-medium">
                        {cms.contact_address}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#D1FAE5] border-2 border-[#111111] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#111111]" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase text-[#111111]/65">
                        Operating Hours
                      </div>
                      <div className="text-[#111111]/85 font-medium">
                        {cms.business_hours}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#D1FAE5] rounded-2xl border-2 border-[#111111] p-6 shadow-[5px_5px_0px_#111111] space-y-2.5">
                <div className="flex items-center gap-2 font-display font-bold text-[#111111] text-base">
                  <ShieldCheck className="w-5 h-5 text-[#111111]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#111111]/85 leading-relaxed font-medium">
                  Messages submitted here POST to{" "}
                  <code className="bg-white border border-[#111111] px-1.5 py-0.5 rounded font-mono font-bold text-[#2563EB]">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong>Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white rounded-2xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-8 font-mono text-sm font-bold text-[#111111]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
