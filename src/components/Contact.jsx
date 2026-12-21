import React, { useState } from "react";
import { SERVICES } from "../utils/constants";
import Button from "../utils/Button";
import { IconPhone, IconMail } from "../utils/Icons";

const WEB3FORMS_KEY = "509decbb-9030-440f-b89a-9662dfd7e857"; 
function IconWhatsApp({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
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

const WHATSAPP_NUMBER = "919711691421";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    service: SERVICES[0].title,
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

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
          subject: `New Inquiry — ${form.service}`,
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          service: form.service,
          message: form.message || "No message provided.",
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

  const handleReset = () => {
    setStatus("idle");
    setForm({ name: "", mobile: "", email: "", service: SERVICES[0].title, message: "" });
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi! I'd like to know more about your services."
  )}`;

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[#f5f5fb] to-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f0f1a] mb-4">
            Get Started Today
          </h2>
          <p className="text-[#6b6b8a] text-base leading-relaxed mb-8 max-w-sm">
            Ready to take your business to the next level? Fill out the form and
            our experts will contact you within 2 hours.
          </p>

          <div className="space-y-4">
            <a href="tel:+918929662033" className="flex items-center gap-3 group">
              <span className="w-10 h-10 rounded-xl bg-[#eeeeff] flex items-center justify-center text-[#3b3dbf] group-hover:bg-[#3b3dbf] group-hover:text-white transition-colors">
                <IconPhone className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium text-[#0f0f1a]">+91 97116 91421</span>
            </a>

            <a href="mailto:easygrow94@gmail.com" className="flex items-center gap-3 group">
              <span className="w-10 h-10 rounded-xl bg-[#eeeeff] flex items-center justify-center text-[#3b3dbf] group-hover:bg-[#3b3dbf] group-hover:text-white transition-colors">
                <IconMail className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium text-[#0f0f1a]">easygrow94@gmail.com</span>
            </a>

            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
              <span className="w-10 h-10 rounded-xl bg-[#e7f9ef] flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                <IconWhatsApp className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium text-[#0f0f1a]">Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-[#eeeeff] min-h-[420px] flex flex-col justify-center">
          {status === "success" ? (
            <div className="flex flex-col items-center text-center gap-5 py-4 animate-[fadeIn_0.4s_ease]">
              <span className="w-16 h-16 rounded-full bg-[#e7f9ef] flex items-center justify-center">
                <IconCheck className="w-8 h-8 text-[#25D366]" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#0f0f1a] mb-2">
                  We've got your inquiry!
                </h3>
                <p className="text-[#6b6b8a] text-sm leading-relaxed max-w-xs mx-auto">
                  Thanks, <span className="font-semibold text-[#0f0f1a]">{form.name || "there"}</span>! Our team
                  will reach out within <span className="font-semibold text-[#3b3dbf]">2 hours</span> on{" "}
                  <span className="font-semibold text-[#0f0f1a]">{form.mobile || "your number"}</span>.
                </p>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5d] transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                Chat with us on WhatsApp
              </a>
              <button
                onClick={handleReset}
                className="text-xs text-[#6b6b8a] hover:text-[#3b3dbf] underline underline-offset-2 transition-colors"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">Name</label>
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
                  <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">Mobile Number</label>
                  <input
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                    className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">Email</label>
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
                <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">Required Service</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition appearance-none cursor-pointer"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title} — {s.subtitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell us about your business..."
                  className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition resize-none"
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

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending…" : "Submit Inquiry"}
              </Button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}