"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function TripFAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  if (!items?.length) return null;

  return (
    <div className="divide-y divide-[#dbe1e8] border-y border-[#dbe1e8] bg-white">
      {items.map((faq, index) => {
        const isOpen = open === index;
        return (
          <div key={index}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0d1b2a] transition-colors hover:text-[#2563eb]"
            >
              <span>{faq.q}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-[#3b82f6] transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {isOpen && <div className="border-t border-[#dbe1e8] px-5 pb-5 pt-4 text-sm leading-6 text-[#5d6875]">{faq.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
