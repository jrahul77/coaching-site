"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border-2 border-[#111111] transition-all ${
              isOpen
                ? "bg-[#FEF9C3] shadow-[5px_5px_0px_#111111]"
                : "bg-white shadow-[4px_4px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#111111]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <span className="font-display font-bold text-[#111111] text-base sm:text-lg leading-snug">
                {item.question}
              </span>
              <span
                className={`w-9 h-9 rounded-lg border-2 border-[#111111] flex items-center justify-center shrink-0 transition-colors ${
                  isOpen
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#111111] text-[#FACC15]"
                }`}
              >
                {isOpen ? (
                  <Minus className="w-4 h-4 stroke-[3]" />
                ) : (
                  <Plus className="w-4 h-4 stroke-[3]" />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-3 border-t-2 border-[#111111] bg-white rounded-b-2xl text-sm sm:text-base text-[#111111]/85 leading-relaxed font-medium">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
