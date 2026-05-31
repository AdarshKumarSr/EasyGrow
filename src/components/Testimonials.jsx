import React from "react";
import { TESTIMONIALS } from "../utils/constants";
import { IconStar } from "../utils/Icons";

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#f5f5fb]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f0f1a] mb-3">
            Loved by Business Owners
          </h2>
          <p className="text-[#6b6b8a] text-base">
            Real stories from entrepreneurs across India
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm border border-[#eeeeff] relative"
            >
              {/* Quote mark */}
              <span className="absolute top-6 right-7 text-6xl font-display text-[#3b3dbf]/10 leading-none select-none">
                "
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <IconStar
                    key={s}
                    className="w-4 h-4 text-amber-400"
                    filled={s < t.rating}
                  />
                ))}
              </div>

              <p className="text-[#4a4a6a] text-sm leading-relaxed mb-6">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full bg-[#eeeeff] flex items-center justify-center font-display font-bold text-[#3b3dbf] text-sm flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#0f0f1a]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#6b6b8a]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
