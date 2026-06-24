import React from "react";
import Button from "../utils/Button";
import { IconFast, IconExpert, IconIndia } from "../utils/Icons";

function scrollTo(id) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 bg-gradient-to-br from-white via-[#f5f5fb] to-[#eeeeff] overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#3b3dbf]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-[#3b3dbf]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold text-[#3b3dbf] bg-[#eeeeff] rounded-full tracking-wide uppercase">
            Simplifying Compliance
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-[#0f0f1a] leading-[1.15] mb-5">
            Business
            <br />
            Registrations
            <br />
            <span className="text-[#3b3dbf]">Made Simple</span>
          </h1>
          <p className="text-[#6b6b8a] text-base leading-relaxed mb-8 max-w-md">
            Get your FSSAI, GST, MSME Registration and Trade License completed
            quickly, accurately, and affordably. Join 75,000+ businesses
            registered with SPS Consultants.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollTo("#services")}
            >
              Book a Service
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollTo("#contact")}
            >
              Contact Us
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 text-sm text-[#4a4a6a]">
            <span className="flex items-center gap-1.5">
              <IconFast className="w-4 h-4 text-[#3b3dbf]" />
              Fast Processing
            </span>
            <span className="flex items-center gap-1.5">
              <IconExpert className="w-4 h-4 text-[#3b3dbf]" />
              Expert Assistance
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#3b3dbf] font-bold text-base leading-none">₹</span>
              Affordable Pricing
            </span>
            <span className="flex items-center gap-1.5">
              <IconIndia className="w-4 h-4 text-[#3b3dbf]" />
              Pan India Support
            </span>
          </div>
        </div>

        {/* Right — Hero Illustration */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/hero.png"
            alt="SPS Consultants Business Registration"
            className="w-full max-w-lg object-contain rounded-lg animate-heroFloat"
          />
        </div>
      </div>
    </section>
  );
}