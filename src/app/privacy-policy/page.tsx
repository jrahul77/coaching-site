import { Shield } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#111111]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-dot-grid border-b-2 border-[#111111] py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#34D399] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] px-3.5 py-1 rounded-full mb-4 -rotate-1">
              <Shield className="w-4 h-4" /> Legal &amp; Privacy Governance
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111111]">
              Privacy Policy
            </h1>
            <p className="font-mono text-[#111111]/75 mt-2.5 text-xs sm:text-sm font-bold">
              {cms.site_name} · Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border-2 border-[#111111] p-6 sm:p-10 shadow-[6px_6px_0px_#111111]">
              <MarkdownRenderer content={cms.privacy_policy_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
