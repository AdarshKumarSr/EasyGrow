import React from "react";
import { FEATURES } from "../utils/constants";
import {
  IconPrice,
  IconExpert,
  IconFast,
  IconShield,
  IconEye,
  IconSupport,
} from "../utils/Icons";

const iconMap = {
  price: IconPrice,
  expert: IconExpert,
  fast: IconFast,
  shield: IconShield,
  eye: IconEye,
  support: IconSupport,
};

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f0f1a] mb-3">
            Why Choose SPS Consultants?
          </h2>
          <p className="text-[#6b6b8a] text-base max-w-xl mx-auto">
            Everything you need to register and run a compliant business in India
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => {
            const Icon = iconMap[feat.icon];
            return (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-[#f5f5fb] hover:bg-[#eeeeff] border border-transparent hover:border-[#3b3dbf]/20 transition-all duration-200 flex gap-4 items-start"
              >
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#3b3dbf] flex-shrink-0 group-hover:bg-[#3b3dbf] group-hover:text-white transition-colors duration-200">
                  {Icon && <Icon className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-[#0f0f1a] mb-1">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#6b6b8a] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
