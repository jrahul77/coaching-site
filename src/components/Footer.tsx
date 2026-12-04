import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink, ArrowUpRight } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#FFFDF5] text-[#111111] border-t-2 border-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Brand Box */}
          <div className="bg-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111] rounded-xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center font-display font-bold text-sm">
                  {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
                </span>
                <span className="font-display font-bold text-[#111111] text-lg tracking-tight">
                  {cms.site_name}
                </span>
              </div>
              <p className="text-sm text-[#111111]/80 leading-relaxed font-medium">
                {cms.footer_description || cms.tagline}
              </p>
            </div>
            <a
              href={`${apiBaseUrl}/website-cms`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold bg-[#DBEAFE] hover:bg-[#FACC15] text-[#111111] border-2 border-[#111111] px-3 py-2 rounded-lg shadow-[3px_3px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#111111] transition-all"
            >
              Manage Content in Laravel CMS <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Navigation Box */}
          <div className="bg-[#FEF9C3] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] rounded-xl p-6">
            <h4 className="inline-block font-mono font-bold text-xs uppercase tracking-wider bg-[#111111] text-[#FACC15] px-2.5 py-1 rounded-sm mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-bold">
              <li>
                <Link href="/" className="inline-flex items-center gap-1 hover:text-[#2563EB] hover:underline underline-offset-4 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#erp-showcase" className="inline-flex items-center gap-1 hover:text-[#2563EB] hover:underline underline-offset-4 transition">
                  {APP_CONFIG.navShowcaseLabel}
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex items-center gap-1 hover:text-[#2563EB] hover:underline underline-offset-4 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center gap-1 hover:text-[#2563EB] hover:underline underline-offset-4 transition">
                  Contact &amp; Inquiries
                </Link>
              </li>
              <li>
                <a
                  href={apiBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#2563EB] hover:underline underline-offset-4 transition"
                >
                  ERP Admin Portal <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Governance Box */}
          <div className="bg-[#D1FAE5] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] rounded-xl p-6">
            <h4 className="inline-block font-mono font-bold text-xs uppercase tracking-wider bg-[#111111] text-[#34D399] px-2.5 py-1 rounded-sm mb-5">
              Legal &amp; Governance
            </h4>
            <ul className="space-y-2.5 text-sm font-bold">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#2563EB] hover:underline underline-offset-4 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-[#2563EB] hover:underline underline-offset-4 transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#2563EB] hover:underline underline-offset-4 transition">
                  Data &amp; Compliance Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Box */}
          <div className="bg-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111] rounded-xl p-6">
            <h4 className="inline-block font-mono font-bold text-xs uppercase tracking-wider bg-[#2563EB] text-white border-2 border-[#111111] px-2.5 py-0.5 rounded-sm mb-5">
              Contact Details
            </h4>
            <ul className="space-y-3 text-sm font-medium text-[#111111]/85">
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#FACC15] border border-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-[#111111]" />
                </span>
                <a
                  href={`mailto:${cms.contact_email}`}
                  className="font-bold hover:text-[#2563EB] hover:underline break-all"
                >
                  {cms.contact_email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#DBEAFE] border border-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#111111]" />
                </span>
                <span className="font-mono text-xs pt-1 font-bold">{cms.contact_phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#FCE7F3] border border-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                </span>
                <span className="text-xs leading-relaxed">{cms.contact_address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#D1FAE5] border border-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-[#111111]" />
                </span>
                <span className="text-xs leading-relaxed">{cms.business_hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t-2 border-[#111111] bg-[#FACC15]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono font-bold text-[#111111]">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel ERP Backend.
          </div>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:underline underline-offset-4">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
