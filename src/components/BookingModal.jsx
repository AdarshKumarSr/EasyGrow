import React, { useState, useEffect, useRef } from "react";

const WEB3FORMS_KEY = "YOUR_ACCESS_KEY_HERE"; // 🔑 replace once you have it

function IconClose({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

function IconCheck({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function IconWhatsApp({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const WHATSAPP_NUMBER = "918929662033";

export default function BookingModal({ service, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", mobile: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const overlayRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Booking — ${service.title}`,
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          service: `${service.title} (${service.subtitle})`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi! I just booked ${service.title} and would love to chat.`
  )}`;

  // Click outside to close
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      style={{ animation: "fadeIn 0.2s ease" }}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#eeeeff] overflow-hidden"
        style={{ animation: "slideUp 0.25s ease" }}
      >
        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#3b3dbf] to-[#6567f0]" />

        {/* Close btn */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f5f5fb] flex items-center justify-center text-[#6b6b8a] hover:bg-[#eeeeff] hover:text-[#0f0f1a] transition-colors"
        >
          <IconClose className="w-4 h-4" />
        </button>

        <div className="p-8">
          {status === "success" ? (
            /* ── Thank-you state ── */
            <div className="flex flex-col items-center text-center gap-5 py-4" style={{ animation: "fadeIn 0.3s ease" }}>
              <span className="w-16 h-16 rounded-full bg-[#e7f9ef] flex items-center justify-center">
                <IconCheck className="w-8 h-8 text-[#25D366]" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#0f0f1a] mb-2">
                  Booking Received!
                </h3>
                <p className="text-[#6b6b8a] text-sm leading-relaxed max-w-xs mx-auto">
                  Thanks, <span className="font-semibold text-[#0f0f1a]">{form.name}</span>! We'll reach out to you within{" "}
                  <span className="font-semibold text-[#3b3dbf]">2 hours</span> about your{" "}
                  <span className="font-semibold text-[#0f0f1a]">{service.title}</span> registration.
                </p>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5d] transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                Chat on WhatsApp
              </a>

              <button
                onClick={onClose}
                className="text-xs text-[#6b6b8a] hover:text-[#3b3dbf] underline underline-offset-2 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            /* ── Form state ── */
            <>
              {/* Header */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 bg-[#eeeeff] text-[#3b3dbf] text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
                  Booking — {service.title}
                  <span className="text-[#3b3dbf]/60">·</span>
                  {service.subtitle}
                </div>
                <h3 className="font-display text-xl font-bold text-[#0f0f1a]">
                  Let's get you started
                </h3>
                <p className="text-[#6b6b8a] text-sm mt-1">
                  Fill in your details and we'll contact you within 2 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Arjun Sharma"
                    required
                    className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="arjun@example.com"
                    required
                    className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                    className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition"
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs text-red-500 bg-red-50 rounded-xl px-4 py-2.5">
                    Something went wrong. Please try again or{" "}
                    <a href={whatsappHref} className="underline font-medium" target="_blank" rel="noopener noreferrer">
                      reach us on WhatsApp
                    </a>.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3 rounded-xl bg-[#3b3dbf] text-white text-sm font-semibold hover:bg-[#2e30a8] active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                >
                  {status === "loading" ? "Sending…" : "Confirm Booking"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
      `}</style>
    </div>
  );
}