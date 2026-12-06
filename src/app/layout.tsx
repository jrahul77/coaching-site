import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const fontBody = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "thrumble.coaching — US Test Prep, Academic Mentorship & Career Academy ERP",
  description:
    "Explore live SAT, ACT, MCAT, GMAT, and tech career prep programs, upcoming classroom and hybrid cohorts, verified career outcomes, and 1-on-1 academic advising — connected directly to our thrumble.coaching Academy ERP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body className="font-sans bg-[#FFFDF5] text-[#111111] antialiased selection:bg-[#FACC15] selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
