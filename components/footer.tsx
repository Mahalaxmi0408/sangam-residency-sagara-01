"use client";

import Image from "next/image";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { HOTEL, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#2A1A0E] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden">
                <Image
                  src="/images/logo.jpeg"
                  alt="Sangam Residency Logo"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <span className="font-heading text-xl text-white font-bold">
                {HOTEL.name}
              </span>
            </div>
            <p className="font-body text-white/50 text-sm mt-2">
              {HOTEL.tagline}
            </p>
            <p className="font-body text-white/35 text-sm mt-4 leading-relaxed">
              Experience warm hospitality and premium comfort in the heart of
              Sagara, Karnataka.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-button text-gold text-sm uppercase tracking-[0.15em] mb-6 font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="font-body text-white/55 hover:text-gold text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-button text-gold text-sm uppercase tracking-[0.15em] mb-6 font-semibold">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-1" />
                <p className="font-body text-white/55 text-sm leading-relaxed">
                  {HOTEL.address}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href={HOTEL.phoneLink}
                  className="font-body text-white/55 hover:text-gold text-sm transition-colors"
                >
                  {HOTEL.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href={HOTEL.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-white/55 hover:text-gold text-sm transition-colors"
                >
                  {HOTEL.whatsapp}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-white/50 hover:bg-gold hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-white/50 hover:bg-gold hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385h-3.047v-3.47h3.047v-2.642c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.514c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385c5.737-.9 10.125-5.864 10.125-11.854z"/></svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-white/50 hover:bg-gold hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-button text-gold text-sm uppercase tracking-[0.15em] mb-6 font-semibold">
              Hours
            </h4>
            <div className="space-y-3">
              <div>
                <p className="font-body text-white/55 text-sm">Check-in</p>
                <p className="font-button text-white/80 text-sm font-semibold">
                  24 Hours
                </p>
              </div>
              <div>
                <p className="font-body text-white/55 text-sm">Check-out</p>
                <p className="font-button text-white/80 text-sm font-semibold">
                  24 Hours
                </p>
              </div>
              <div>
                <p className="font-body text-white/55 text-sm">Reception</p>
                <p className="font-button text-white/80 text-sm font-semibold">
                  Always Open
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/35 text-sm">
            © {new Date().getFullYear()} Sangam Residency. All Rights Reserved.
          </p>
          <p className="font-body text-white/25 text-xs">
            Made with ❤️ in Sagara
          </p>
        </div>
      </div>
    </footer>
  );
}
