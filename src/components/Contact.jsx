import React, { useState } from "react";
import { FORM_SERVICES } from "../utils/constants";
import Button from "../utils/Button";
import { IconPhone, IconMail } from "../utils/Icons";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    service: "FSSAI Registration",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We'll get back to you within 2 hours.");
    setForm({ name: "", mobile: "", email: "", service: "FSSAI Registration", message: "" });
  };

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
            <a
              href="tel:+919999123210"
              className="flex items-center gap-3 group"
            >
              <span className="w-10 h-10 rounded-xl bg-[#eeeeff] flex items-center justify-center text-[#3b3dbf] group-hover:bg-[#3b3dbf] group-hover:text-white transition-colors">
                <IconPhone className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium text-[#0f0f1a]">
                +91 99991 23210
              </span>
            </a>
            <a
              href="mailto:support@easygrow.in"
              className="flex items-center gap-3 group"
            >
              <span className="w-10 h-10 rounded-xl bg-[#eeeeff] flex items-center justify-center text-[#3b3dbf] group-hover:bg-[#3b3dbf] group-hover:text-white transition-colors">
                <IconMail className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium text-[#0f0f1a]">
                support@easygrow.in
              </span>
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-[#eeeeff]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">
                  Name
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
                Required Service
              </label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition appearance-none cursor-pointer"
              >
                {FORM_SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4a4a6a] mb-1.5">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                placeholder="Tell us about your business..."
                className="w-full px-4 py-2.5 rounded-xl text-sm border border-[#eeeeff] bg-[#f5f5fb] focus:outline-none focus:border-[#3b3dbf] focus:ring-2 focus:ring-[#3b3dbf]/10 transition resize-none"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
              Submit Inquiry
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
