import React from "react";

const FOOTER_LINKS = {
  "Quick Links": ["Terms of Service", "Privacy Policy", "Refund Policy", "Contact Support"],
  Services: ["GST Registration", "Company Incorporation", "MSME Registration"],
  Company: ["About Us", "Our Team", "Compliance Blog"],
};

export default function Footer() {
  return (
    <footer className="bg-[#0f0f1a] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="font-display font-bold text-xl text-white mb-4 block">
              SPS Consultants
            </span>
            <p className="text-[#9999bb] text-sm leading-relaxed mb-6">
              The expert partner for all your Indian business compliance and
              registration needs. Professional, reliable, and affordable.
            </p>
            <div className="flex gap-3">
              {/* Twitter/X */}
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#3b3dbf] flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#3b3dbf] flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-sm text-white mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#9999bb] text-sm hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[#9999bb] text-xs">
            © 2024 SPS Consultants. All rights reserved. Professional Compliance Services.
          </p>
          <p className="text-[#9999bb] text-xs">
            Made with ❤️ for Indian Entrepreneurs
          </p>
        </div>
      </div>
    </footer>
  );
}
