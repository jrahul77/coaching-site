import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Layers,
  Sparkles,
  ShieldCheck,
  Database,
  Zap,
} from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

function renderHeroHeadline(title: string) {
  const words = (title || "").trim().split(/\s+/);
  if (words.length < 4) {
    return (
      <span className="bg-[#FACC15] px-2 box-decoration-clone border-b-4 border-[#111111]">
        {title}
      </span>
    );
  }
  const splitIdx = words.length - 2;
  const leading = words.slice(0, splitIdx).join(" ");
  const trailing = words.slice(splitIdx).join(" ");
  return (
    <>
      {leading}{" "}
      <span className="inline-block bg-[#FACC15] px-2.5 py-0.5 border-2 border-[#111111] shadow-[4px_4px_0px_#111111] -rotate-1 mt-1">
        {trailing}
      </span>
    </>
  );
}

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  const statColors = [
    "bg-[#FEF9C3]",
    "bg-[#DBEAFE]",
    "bg-[#FCE7F3]",
    "bg-[#D1FAE5]",
  ];

  const moduleCardStyles = [
    { fill: "bg-[#FEF9C3]", bar: "bg-[#2563EB]", badge: "bg-white" },
    { fill: "bg-[#DBEAFE]", bar: "bg-[#FACC15]", badge: "bg-[#FACC15]" },
    { fill: "bg-[#FCE7F3]", bar: "bg-[#FB7185]", badge: "bg-white" },
    { fill: "bg-[#D1FAE5]", bar: "bg-[#34D399]", badge: "bg-[#FACC15]" },
    { fill: "bg-white", bar: "bg-[#111111]", badge: "bg-[#DBEAFE]" },
    { fill: "bg-[#FEF9C3]", bar: "bg-[#2563EB]", badge: "bg-[#34D399]" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#111111]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Hero Section — Bright Cream Dot-Grid Neo-Brutalist Hero */}
        <section className="relative overflow-hidden bg-dot-grid border-b-2 border-[#111111]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              {cms.hero_badge && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] -rotate-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {cms.hero_badge}
                </div>
              )}

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.08] text-[#111111]">
                {renderHeroHeadline(cms.hero_title)}
              </h1>

              <p className="text-base sm:text-lg text-[#111111]/80 max-w-2xl leading-relaxed font-medium">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all"
                >
                  {cms.hero_cta_text || "Get Started"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-white hover:bg-[#FEF9C3] text-[#111111] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3 text-xs font-bold text-[#111111]">
                <span className="inline-flex items-center gap-1.5 bg-[#D1FAE5] border-2 border-[#111111] px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#111111]" /> Powered by Laravel ERP Backend
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[#DBEAFE] border-2 border-[#111111] px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#111111]" /> Admin-Editable CMS
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[#FCE7F3] border-2 border-[#111111] px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#111111]" /> Real-Time Contact Inbox Sync
                </span>
              </div>
            </div>

            {/* Stacked Neo-Brutalist "Live Campus Board" Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl bg-white border-2 border-[#111111] shadow-[8px_8px_0px_#111111] overflow-hidden">
                {/* Bright Marigold Header Bar */}
                <div className="bg-[#FACC15] border-b-2 border-[#111111] px-6 py-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]/80">
                      Live Campus Board
                    </div>
                    <div className="font-display text-xl font-bold text-[#111111] leading-tight mt-0.5">
                      {cms.site_name}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] rotate-1 ${
                      connected ? "bg-[#34D399] text-[#111111]" : "bg-white text-[#111111]"
                    }`}
                  >
                    <Database className="w-3.5 h-3.5" />
                    {connected ? "Live API" : "Ready"}
                  </span>
                </div>

                <div className="p-6 space-y-5">
                  {cms.hero_image_url ? (
                    <img
                      src={cms.hero_image_url}
                      alt={cms.site_name}
                      className="w-full h-44 object-cover rounded-xl border-2 border-[#111111]"
                    />
                  ) : null}

                  {/* 2x2 Chunky Colored Stat Stickers */}
                  <div className="grid grid-cols-2 gap-3.5">
                    {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl border-2 border-[#111111] p-4 shadow-[3px_3px_0px_#111111] ${
                          statColors[idx % statColors.length]
                        }`}
                      >
                        <div className="font-display text-2xl sm:text-3xl font-bold text-[#111111] leading-none">
                          {st.value}
                          <span className="text-[#2563EB]">{st.suffix || ""}</span>
                        </div>
                        <div className="font-mono text-[11px] font-bold text-[#111111]/80 mt-2 leading-tight">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CMS Edit Bar */}
                  <div className="rounded-xl bg-[#FFFDF5] border-2 border-[#111111] p-4 flex items-center justify-between gap-3 text-xs">
                    <div className="text-[#111111]/80 font-medium leading-snug">
                      Need to update this homepage copy? Edit directly in Laravel Admin &rarr; Website CMS.
                    </div>
                    <a
                      href={`${apiBaseUrl}/website-cms`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-mono font-bold bg-[#111111] text-[#FACC15] hover:bg-[#2563EB] hover:text-white px-3 py-1.5 rounded-lg border-2 border-[#111111] transition-colors"
                    >
                      Edit CMS
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid (Alternating Vibrant Bento Cards) */}
        <section className="py-20 bg-[#FFFDF5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#34D399] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] mb-4 -rotate-1">
                <Layers className="w-3.5 h-3.5" /> Integrated ERP Modules
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
                {cms.features_section_title}
              </h2>
              <p className="text-base sm:text-lg text-[#111111]/75 mt-3 leading-relaxed font-medium">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(cms.features_json || []).map((feat, idx) => {
                const style = moduleCardStyles[idx % moduleCardStyles.length];
                return (
                  <div
                    key={idx}
                    className={`group rounded-2xl border-2 border-[#111111] ${style.fill} shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all overflow-hidden flex flex-col justify-between`}
                  >
                    <div className={`h-2.5 border-b-2 border-[#111111] ${style.bar}`} />
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span className="w-11 h-11 rounded-xl bg-[#111111] text-[#FACC15] border-2 border-[#111111] font-mono font-bold text-sm flex items-center justify-center shadow-[3px_3px_0px_#2563EB]">
                            0{idx + 1}
                          </span>
                          {feat.badge && (
                            <span
                              className={`font-mono text-[11px] font-bold uppercase px-3 py-1 rounded-full border-2 border-[#111111] text-[#111111] ${style.badge} rotate-1`}
                            >
                              {feat.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#111111] leading-snug">
                          {feat.title}
                        </h3>
                        <p className="text-sm text-[#111111]/80 mt-2.5 leading-relaxed font-medium">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section
          id="erp-showcase"
          className="py-20 bg-dot-grid border-y-2 border-[#111111]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#FB7185] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] mb-4 rotate-1">
                  <Database className="w-3.5 h-3.5" /> Connected Laravel ERP Data
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-[#111111]/80 mt-3 leading-relaxed font-medium">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] px-3.5 py-2 rounded-xl self-start md:self-auto">
                <span className="text-[#111111]/70">API:</span>
                <code className="font-mono font-bold text-[#2563EB]">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* How Our ERP Workflow Delivers — Bright Marigold Band */}
        <section className="py-20 bg-[#FACC15] border-b-2 border-[#111111]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#111111] text-[#FACC15] mb-4 -rotate-1">
                <Zap className="w-3.5 h-3.5" /> 4-Step Learning Track
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
                How We Deliver Seamless Results
              </h2>
              <p className="text-[#111111]/80 mt-3 font-medium">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="rounded-2xl border-2 border-[#111111] p-6 bg-white shadow-[6px_6px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#111111] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl bg-[#111111] text-[#FACC15] font-mono text-2xl font-bold shadow-[3px_3px_0px_#2563EB]">
                      {ws.step}
                    </div>
                    <h3 className="font-display font-bold text-[#111111] text-lg mt-5 leading-snug">
                      {ws.title}
                    </h3>
                    <p className="text-sm text-[#111111]/80 mt-2.5 leading-relaxed font-medium">
                      {ws.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials — Electric Cobalt Band with Stark White Cards */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 bg-dot-grid-cobalt border-b-2 border-[#111111]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] px-3.5 py-1 rounded-full mb-4 -rotate-1">
                  <ShieldCheck className="w-4 h-4" /> Verified Feedback
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  Trusted by Clients &amp; Stakeholders
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white text-[#111111] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating || 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-5 h-5 fill-[#FACC15] text-[#111111] stroke-[1.75]"
                          />
                        ))}
                      </div>
                      <p className="text-sm sm:text-base text-[#111111] leading-relaxed font-medium">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t-2 border-[#111111]">
                      <div className="font-display font-bold text-[#111111] text-base">
                        {t.name}
                      </div>
                      <div className="font-mono text-xs font-bold text-[#2563EB] mt-0.5">
                        {t.role} · {t.organization}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion — Stacked Bordered Cards */}
        <section className="py-20 bg-[#FFFDF5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider bg-[#DBEAFE] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] px-3.5 py-1 rounded-full mb-3 rotate-1">
                Got Questions?
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
                Frequently Asked Questions
              </h2>
              <p className="text-[#111111]/75 mt-2 font-medium">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner — Bold Black Framed Box with Marigold Button & Cobalt Sticker */}
        <section className="py-16 bg-[#FFFDF5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-2xl bg-[#111111] text-[#FFFDF5] border-2 border-[#111111] shadow-[8px_8px_0px_#FACC15] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider bg-[#2563EB] text-white border-2 border-[#FFFDF5] px-3 py-1 rounded-full -rotate-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" /> Admissions Open
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-[#FFFDF5]/80 text-sm sm:text-base font-medium leading-relaxed">
                  {cms.cta_banner_subtitle}
                </p>
              </div>
              <Link
                href={cms.cta_banner_button_link || "/contact"}
                className="shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-bold bg-[#FACC15] hover:bg-[#FEF08A] text-[#111111] border-2 border-[#FFFDF5] shadow-[5px_5px_0px_#2563EB] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#2563EB] transition-all"
              >
                {cms.cta_banner_button_text || "Contact Us"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
