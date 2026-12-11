import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — US Test Prep, Academic Mentorship & Career Academy ERP`,
  description:
    `Explore live SAT, ACT, MCAT, GMAT, and tech career prep programs, upcoming classroom and hybrid cohorts, verified career outcomes, and 1-on-1 academic advising — connected directly to our ${BRAND_LOGO_TEXT} Academy ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-[#FFFDF5] text-[#111111] antialiased selection:bg-[#FACC15] selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
