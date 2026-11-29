"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Accordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-lpc-ink/10 border-y border-lpc-ink/10">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-[1.05rem] font-medium text-lpc-ink transition-colors hover:text-lpc-purple"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                {item.question}
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-lpc-purple transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>
            </h3>
            {open && (
              <p className="pb-6 pr-8 leading-relaxed text-lpc-slate">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
