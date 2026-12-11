"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, Radio, Sparkles } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF5] border-b-2 border-[#111111]">
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#FACC15] text-[#111111] border-b-2 border-[#111111] text-xs sm:text-sm py-2 px-4 font-bold">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider bg-[#111111] text-[#FACC15] px-2 py-0.5 rounded-sm">
              <Sparkles className="w-3 h-3" />
              Notice
            </span>
            <span className="text-center">{cms.announcement_bar}</span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 bg-white text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 rounded-full text-xs font-bold shadow-[2px_2px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#111111] transition-all"
            >
              Inquire Now &rarr;
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="w-11 h-11 rounded-lg bg-[#2563EB] text-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[2px_2px_0px_#111111] flex items-center justify-center font-display font-bold text-base tracking-tight transition-all">
            {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
          </span>
          <div className="leading-tight">
            <div className="font-display font-bold text-[#111111] tracking-tight text-lg">
              {cms.logo_text || cms.site_name}
            </div>
            <div className="text-[11px] font-mono text-[#111111]/70 hidden sm:block max-w-[240px] truncate">
              {cms.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-sm font-bold border-2 transition-all ${
                  active
                    ? "bg-[#FACC15] text-[#111111] border-[#111111] shadow-[3px_3px_0px_#111111]"
                    : "bg-white text-[#111111] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FEF9C3] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#111111]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold px-2.5 py-1.5 rounded-full border-2 border-[#111111] ${
              connected
                ? "bg-[#34D399] text-[#111111]"
                : "bg-[#FEF9C3] text-[#111111]"
            }`}
          >
            <Radio className={`w-3 h-3 ${connected ? "animate-pulse" : ""}`} />
            {connected ? "ERP Live" : "ERP Preview"}
          </span>

          <a
            href="https://coaching.themestacker.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] bg-white hover:bg-[#DBEAFE] px-3 py-2 rounded-lg border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#111111] transition-all"
          >
            ERP Admin <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className="px-4 py-2 rounded-lg text-xs font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#111111] transition-all"
          >
            {cms.hero_cta_text || "Contact Us"}
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] active:translate-x-[1px] active:translate-y-[1px]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t-2 border-[#111111] bg-[#FFFDF5] px-4 py-4 space-y-2.5">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-bold border-2 border-[#111111] ${
                  active
                    ? "bg-[#FACC15] text-[#111111] shadow-[3px_3px_0px_#111111]"
                    : "bg-white text-[#111111] hover:bg-[#FEF9C3]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t-2 border-[#111111] flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-bold uppercase text-[#111111]">
                Status
              </span>
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold px-2.5 py-1 rounded-full border-2 border-[#111111] ${
                  connected ? "bg-[#34D399]" : "bg-[#FEF9C3]"
                }`}
              >
                <Radio className="w-3 h-3" />
                {connected ? "ERP Live" : "ERP Preview"}
              </span>
            </div>
            <a
              href="https://coaching.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2.5 rounded-lg text-xs font-bold bg-white border-2 border-[#111111] text-[#111111] shadow-[3px_3px_0px_#111111]"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-xs font-bold bg-[#2563EB] text-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
