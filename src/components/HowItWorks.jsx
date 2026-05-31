import React from "react";
import { STEPS } from "../utils/constants";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#f5f5fb]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top label */}
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f0f1a] mb-3">
            Four Steps to Compliance
          </h2>
          <p className="text-[#6b6b8a] text-base max-w-xl mx-auto">
            Streamlined process designed for speed and accuracy
          </p>
        </div>

        {/* Steps card */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-14 border border-[#eeeeff]">
          <h3 className="font-display text-xl font-bold text-[#0f0f1a] mb-10 text-center">
            How it Works
          </h3>

          {/* Visual connector row */}
          <div className="flex items-start justify-between gap-4 mb-12 relative">
            {/* Line */}
            <div className="absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#3b3dbf] to-[#818cf8] hidden md:block" />

            {STEPS.map((step, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 flex-1 text-center z-10"
              >
                {/* Circle */}
                <div className="w-16 h-16 rounded-2xl bg-[#eeeeff] border-2 border-[#3b3dbf]/20 flex items-center justify-center shadow-md">
                  <span className="font-display font-extrabold text-lg text-[#3b3dbf]">
                    {step.step}
                  </span>
                </div>
                {/* Step icons (visual decoration) */}
                <div className="w-10 h-10 rounded-full bg-[#3b3dbf]/10 flex items-center justify-center">
                  {i === 0 && (
                    <svg className="w-5 h-5 text-[#3b3dbf]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                    </svg>
                  )}
                  {i === 1 && (
                    <svg className="w-5 h-5 text-[#3b3dbf]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 0z" />
                    </svg>
                  )}
                  {i === 2 && (
                    <svg className="w-5 h-5 text-[#3b3dbf]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                  {i === 3 && (
                    <svg className="w-5 h-5 text-[#3b3dbf]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <span className="text-xs font-bold text-[#3b3dbf] tracking-widest uppercase">
                  {i + 1}. {step.title.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>

          {/* Descriptions */}
          <div className="grid md:grid-cols-4 gap-6 pt-6 border-t border-[#eeeeff]">
            {STEPS.map((step, i) => (
              <div key={i}>
                <p className="text-xs font-bold text-[#0f0f1a] mb-1">
                  {i + 1}. {step.title}
                </p>
                <p className="text-xs text-[#6b6b8a] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
