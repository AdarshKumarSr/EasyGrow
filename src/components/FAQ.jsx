import React, { useState } from "react";
import { FAQS } from "../utils/constants";
import { IconChevronDown } from "../utils/Icons";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f0f1a] mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-[#6b6b8a] text-base">
            Quick answers to common questions
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                open === i
                  ? "border-[#3b3dbf]/30 bg-[#eeeeff]"
                  : "border-[#eeeeff] bg-[#f5f5fb] hover:border-[#3b3dbf]/20"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span
                  className={`font-semibold text-sm transition-colors ${
                    open === i ? "text-[#3b3dbf]" : "text-[#0f0f1a]"
                  }`}
                >
                  {faq.question}
                </span>
                <IconChevronDown
                  className={`w-5 h-5 text-[#3b3dbf] flex-shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-[#6b6b8a] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
