"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Calendar, Award, MapPin, ArrowRight } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [tab, setTab] = useState<"courses" | "batches" | "placements">("courses");
  const [selectedCat, setSelectedCat] = useState<number | "ALL">("ALL");

  const categories: any[] = erp.categories || [];
  const courses: any[] = erp.courses || [];
  const batches: any[] = erp.batches || [];
  const placements: any[] = erp.placements || [];
  const branches: any[] = erp.branches || [];

  const filteredCourses =
    selectedCat === "ALL"
      ? courses
      : courses.filter((c) => Number(c.category_id) === selectedCat);

  const courseAccentBars = [
    "bg-[#2563EB]",
    "bg-[#FACC15]",
    "bg-[#FB7185]",
    "bg-[#34D399]",
  ];

  return (
    <div className="space-y-8">
      {/* Tabs & Category Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { id: "courses", label: "Active Courses", icon: BookOpen },
            { id: "batches", label: "Upcoming Batches", icon: Calendar },
            { id: "placements", label: "Student Placements", icon: Award },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 border-[#111111] transition-all cursor-pointer ${
                  active
                    ? "bg-[#2563EB] text-white shadow-[4px_4px_0px_#111111]"
                    : "bg-white text-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FEF9C3] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#111111]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${active ? "text-[#FACC15]" : "text-[#2563EB]"}`}
                />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "courses" && categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCat("ALL")}
              className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-bold border-2 border-[#111111] transition-all cursor-pointer ${
                selectedCat === "ALL"
                  ? "bg-[#111111] text-[#FACC15] shadow-[3px_3px_0px_#2563EB]"
                  : "bg-white text-[#111111] hover:bg-[#FACC15] shadow-[2px_2px_0px_#111111]"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(Number(cat.id))}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-bold border-2 border-[#111111] transition-all cursor-pointer ${
                  selectedCat === Number(cat.id)
                    ? "bg-[#111111] text-[#FACC15] shadow-[3px_3px_0px_#2563EB]"
                    : "bg-white text-[#111111] hover:bg-[#FACC15] shadow-[2px_2px_0px_#111111]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Courses Grid */}
      {tab === "courses" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((c, idx) => (
            <div
              key={c.id}
              className="bg-white rounded-2xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#111111] transition-all overflow-hidden flex flex-col justify-between"
            >
              <div
                className={`h-2.5 border-b-2 border-[#111111] ${
                  courseAccentBars[idx % courseAccentBars.length]
                }`}
              />
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#111111] text-[#FACC15]">
                      {c.code}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-[#DBEAFE] text-[#111111] border-2 border-[#111111] -rotate-1">
                      {c.delivery_mode} · {c.duration_value} {c.duration_unit}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111111] leading-snug">
                    {c.name}
                  </h3>
                  <p className="text-sm text-[#111111]/75 mt-2.5 leading-relaxed font-medium">
                    {c.description}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#111111]/65 font-bold">
                      Total Program Tuition (USD)
                    </div>
                    <div className="font-mono text-xl font-bold text-[#111111] mt-0.5">
                      ${Number(c.total_fee || c.base_fee || 0).toLocaleString("en-US")}
                    </div>
                  </div>
                  <Link
                    href={`/contact?type=demo_class&subject=${encodeURIComponent(
                      `Demo & Admissions Inquiry: ${c.name}`
                    )}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#111111] transition-all"
                  >
                    Book Free Demo <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upcoming Batches Table */}
      {tab === "batches" && (
        <div className="bg-white rounded-2xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#111111] text-[#FFFDF5] font-mono text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-4">Batch</th>
                <th className="px-5 py-4">Start Date</th>
                <th className="px-5 py-4">Timings</th>
                <th className="px-5 py-4">Mode</th>
                <th className="px-5 py-4">Seats</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#111111]">
              {batches.map((b) => (
                <tr key={b.id} className="hover:bg-[#FEF9C3]/60 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-display font-bold text-[#111111] text-base">
                      {b.name}
                    </div>
                    <div className="text-xs font-mono font-bold text-[#2563EB]">
                      {b.code}
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-xs font-bold text-[#111111]">
                    {b.start_date || "Upcoming"}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs font-bold text-[#111111]">
                    {b.start_time} – {b.end_time}
                  </td>
                  <td className="px-5 py-4 capitalize">
                    <span className="inline-block px-3 py-1 rounded-full font-mono text-xs font-bold bg-[#DBEAFE] text-[#111111] border-2 border-[#111111]">
                      {b.delivery_mode}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#D1FAE5] text-[#111111] border-2 border-[#111111]">
                      {b.capacity} seats
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/contact?type=admission_enquiry&subject=${encodeURIComponent(
                        `Reserve Seat: ${b.name}`
                      )}`}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FACC15] hover:bg-[#2563EB] hover:text-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#111111] transition-all"
                    >
                      Reserve Seat &rarr;
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Placements Grid */}
      {tab === "placements" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {placements.map((p, idx) => {
            const bgColors = ["bg-[#FEF9C3]", "bg-[#D1FAE5]", "bg-[#DBEAFE]"];
            return (
              <div
                key={p.id}
                className={`${
                  bgColors[idx % bgColors.length]
                } rounded-2xl border-2 border-[#111111] p-6 shadow-[5px_5px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#111111] transition-all`}
              >
                <div className="inline-block font-mono text-xs font-bold uppercase text-[#111111] bg-[#34D399] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] px-3 py-1 rounded-full mb-4 -rotate-1">
                  {Number(p.annual_package_lpa) >= 1000
                    ? `$${Number(p.annual_package_lpa).toLocaleString("en-US")}/yr`
                    : `$${p.annual_package_lpa}K/yr`}{" "}
                  Offer
                </div>
                <h3 className="font-display font-bold text-[#111111] text-xl">
                  {p.company_name}
                </h3>
                <p className="text-sm font-medium text-[#111111]/80 mt-1.5">
                  {p.job_title}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Branches Banner */}
      {branches.length > 0 && (
        <div className="rounded-2xl bg-[#111111] text-[#FFFDF5] border-2 border-[#111111] shadow-[6px_6px_0px_#2563EB] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-[#FACC15] text-[#111111] border-2 border-[#FFFDF5] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#FACC15] font-bold">
                Active Study Centers
              </div>
              <div className="text-sm sm:text-base font-bold mt-0.5 text-[#FFFDF5]">
                {branches
                  .map((b) => `${b.name} (${b.city || b.code})`)
                  .join("  •  ")}
              </div>
            </div>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#FEF08A] text-[#111111] border-2 border-[#FFFDF5] shadow-[4px_4px_0px_#FFFDF5] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#FFFDF5] text-xs font-bold transition-all"
          >
            Visit Nearest Center
          </Link>
        </div>
      )}
    </div>
  );
}
