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
    selectedCat === "ALL" ? courses : courses.filter((c) => Number(c.category_id) === selectedCat);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-indigo-100/70 p-1">
          {[
            { id: "courses", label: "Active Courses", icon: BookOpen },
            { id: "batches", label: "Upcoming Batches", icon: Calendar },
            { id: "placements", label: "Student Placements", icon: Award },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  tab === t.id ? "bg-white text-indigo-950 shadow-xs" : "text-indigo-900/70 hover:text-indigo-950"
                }`}
              >
                <Icon className="w-4 h-4 text-amber-600" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "courses" && categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedCat("ALL")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                selectedCat === "ALL"
                  ? "bg-indigo-900 text-white border-indigo-900"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(Number(cat.id))}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                  selectedCat === Number(cat.id)
                    ? "bg-indigo-900 text-white border-indigo-900"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "courses" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-800">
                    {c.code}
                  </span>
                  <span className="text-xs font-semibold uppercase px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                    {c.delivery_mode} · {c.duration_value} {c.duration_unit}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{c.name}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{c.description}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase text-slate-400 font-semibold">Total Course Fee (Incl. GST)</div>
                  <div className="text-lg font-extrabold text-indigo-950">
                    ₹{Number(c.total_fee || c.base_fee || 0).toLocaleString("en-IN")}
                  </div>
                </div>
                <Link
                  href={`/contact?type=demo_class&subject=${encodeURIComponent(`Demo & Admission Enquiry: ${c.name}`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-900 hover:bg-indigo-800 text-white transition"
                >
                  Book Free Demo <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "batches" && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Batch</th>
                <th className="px-5 py-3.5">Start Date</th>
                <th className="px-5 py-3.5">Timings</th>
                <th className="px-5 py-3.5">Mode</th>
                <th className="px-5 py-3.5">Seats</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {batches.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">{b.name}</div>
                    <div className="text-xs font-mono text-slate-500">{b.code}</div>
                  </td>
                  <td className="px-5 py-4 text-slate-700">{b.start_date || "Upcoming"}</td>
                  <td className="px-5 py-4 text-slate-700">{b.start_time} – {b.end_time}</td>
                  <td className="px-5 py-4 capitalize">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-800">
                      {b.delivery_mode}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{b.capacity}</td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/contact?type=admission_enquiry&subject=${encodeURIComponent(`Reserve Seat: ${b.name}`)}`}
                      className="text-xs font-semibold text-indigo-700 hover:underline"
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

      {tab === "placements" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {placements.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="text-xs font-bold uppercase text-amber-700 bg-amber-50 inline-block px-2.5 py-0.5 rounded-full mb-3">
                ₹{p.annual_package_lpa} LPA Package
              </div>
              <h3 className="font-bold text-slate-900 text-lg">{p.company_name}</h3>
              <p className="text-sm text-slate-600 mt-1">{p.job_title}</p>
            </div>
          ))}
        </div>
      )}

      {branches.length > 0 && (
        <div className="rounded-2xl bg-indigo-950 text-white p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-wider text-indigo-300 font-semibold">Active Study Centers</div>
              <div className="text-sm font-medium mt-0.5">
                {branches.map((b) => `${b.name} (${b.city || b.code})`).join("  •  ")}
              </div>
            </div>
          </div>
          <Link href="/contact" className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition">
            Visit Nearest Branch
          </Link>
        </div>
      )}
    </div>
  );
}
