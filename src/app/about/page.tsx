import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  const statColors = [
    "bg-[#FEF9C3]",
    "bg-[#DBEAFE]",
    "bg-[#FCE7F3]",
    "bg-[#D1FAE5]",
  ];

  const teamAvatarColors = [
    "bg-[#2563EB] text-white",
    "bg-[#FACC15] text-[#111111]",
    "bg-[#34D399] text-[#111111]",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#111111]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Hero Band */}
        <section className="bg-dot-grid border-b-2 border-[#111111] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] mb-4 -rotate-1">
              About {cms.site_name}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] max-w-4xl">
              {cms.about_title}
            </h1>
            <p className="text-lg text-[#111111]/80 mt-4 leading-relaxed max-w-3xl font-medium">
              {cms.about_subtitle}
            </p>
          </div>
        </section>

        {/* Story + Mission/Vision */}
        <section className="py-16 bg-[#FFFDF5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-2xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                  Our Story
                </h2>
                <p className="text-[#111111]/80 leading-relaxed text-base whitespace-pre-line font-medium">
                  {cms.about_story}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {(cms.stats_json || []).map((s, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border-2 border-[#111111] p-4 shadow-[4px_4px_0px_#111111] ${
                      statColors[idx % statColors.length]
                    }`}
                  >
                    <div className="font-display text-2xl font-bold text-[#111111]">
                      {s.value}
                      <span className="text-[#2563EB]">{s.suffix || ""}</span>
                    </div>
                    <div className="font-mono text-[11px] font-bold text-[#111111]/75 mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border-2 border-[#111111] p-6 bg-[#DBEAFE] shadow-[5px_5px_0px_#111111]">
                <div className="flex items-center gap-2.5 font-display font-bold text-lg text-[#111111] mb-2.5">
                  <span className="w-9 h-9 rounded-lg bg-[#2563EB] text-white border-2 border-[#111111] flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </span>
                  Our Mission
                </div>
                <p className="text-sm text-[#111111]/85 leading-relaxed font-medium">
                  {cms.mission}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-[#111111] p-6 bg-[#FEF9C3] shadow-[5px_5px_0px_#111111]">
                <div className="flex items-center gap-2.5 font-display font-bold text-lg text-[#111111] mb-2.5">
                  <span className="w-9 h-9 rounded-lg bg-[#FACC15] text-[#111111] border-2 border-[#111111] flex items-center justify-center">
                    <Eye className="w-4 h-4" />
                  </span>
                  Our Vision
                </div>
                <p className="text-sm text-[#111111]/85 leading-relaxed font-medium">
                  {cms.vision}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values — Marigold Band */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-16 border-y-2 border-[#111111] bg-[#FACC15]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider bg-[#111111] text-[#FACC15] px-3 py-1 rounded-full mb-3 -rotate-1">
                <HeartHandshake className="w-3.5 h-3.5" /> Guiding Principles
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] mb-8">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl border-2 border-[#111111] p-6 shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all"
                  >
                    <span className="inline-block font-mono text-xs font-bold bg-[#DBEAFE] border-2 border-[#111111] px-2.5 py-0.5 rounded-md mb-3">
                      0{i + 1}
                    </span>
                    <h3 className="font-display font-bold text-[#111111] text-xl">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#111111]/80 mt-2 leading-relaxed font-medium">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-16 bg-[#FFFDF5]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider bg-[#D1FAE5] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] px-3 py-1 rounded-full mb-3 rotate-1">
                <Users className="w-3.5 h-3.5" /> Leadership
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] mb-8">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border-2 border-[#111111] p-6 bg-white shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all"
                  >
                    <div
                      className={`w-14 h-14 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center font-display font-bold text-lg mb-4 ${
                        teamAvatarColors[idx % teamAvatarColors.length]
                      }`}
                    >
                      {member.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <h3 className="font-display font-bold text-[#111111] text-xl">
                      {member.name}
                    </h3>
                    <div className="font-mono text-xs font-bold mt-1 text-[#2563EB]">
                      {member.role}
                    </div>
                    <p className="text-sm text-[#111111]/80 mt-3 leading-relaxed font-medium">
                      {member.bio}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all"
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
