import React, { useState } from "react";
import { SERVICES } from "../utils/constants";
import { IconFssai, IconGst, IconMsme, IconTrade, IconArrowRight } from "../utils/Icons";
import Button from "../utils/Button";
import BookingModal from "./BookingModal";

const iconMap = {
  fssai: IconFssai,
  gst: IconGst,
  msme: IconMsme,
  trade: IconTrade,
};

export default function Services() {
  const [activeService, setActiveService] = useState(null); // holds the selected service object

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f0f1a] mb-3">
            Our Registration Services
          </h2>
          <p className="text-[#6b6b8a] text-base max-w-xl mx-auto">
            Professional assistance tailored for Indian entrepreneurs and solopreneurs
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((svc) => {
            const Icon = iconMap[svc.icon];
            return (
              <div
                key={svc.id}
                className="group bg-[#f5f5fb] hover:bg-[#3b3dbf] rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 cursor-pointer border border-transparent hover:border-[#3b3dbf] hover:shadow-xl hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-white/20 flex items-center justify-center text-[#3b3dbf] group-hover:text-white transition-colors duration-300 shadow-sm">
                  {Icon && <Icon className="w-6 h-6" />}
                </div>

                {/* Title + price */}
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0f0f1a] group-hover:text-white transition-colors">
                    {svc.title}
                  </h3>
                  <span className="text-sm font-semibold text-[#3b3dbf] group-hover:text-white/80 transition-colors">
                    {svc.subtitle}
                  </span>
                </div>

                <p className="text-sm text-[#6b6b8a] group-hover:text-white/70 leading-relaxed flex-1 transition-colors">
                  {svc.description}
                </p>

                {/* Links */}
                <div className="flex items-center justify-between mt-auto pt-2">
                  <a
                    href="#"
                    className="text-sm font-medium text-[#3b3dbf] group-hover:text-white/90 flex items-center gap-1 transition-colors"
                  >
                    Learn More <IconArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <Button
                    variant="primary"
                    size="sm"
                    className="group-hover:bg-white group-hover:text-[#3b3dbf] transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveService(svc);
                    }}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal — rendered when a service is selected */}
      {activeService && (
        <BookingModal
          service={activeService}
          onClose={() => setActiveService(null)}
        />
      )}
    </section>
  );
}