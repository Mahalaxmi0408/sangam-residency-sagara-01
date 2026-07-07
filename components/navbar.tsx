"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, HOTEL } from "@/lib/constants";
import { generateWhatsAppUrl } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_LINKS.forEach((link) => {
      const id = link.href.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          },
          { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
        );
        observer.observe(el);
        observers.push(observer);
      }
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-xl shadow-lg h-16"
            : "bg-transparent backdrop-blur-sm h-20"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo & Brand */}
          <Link
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-3"
          >
            <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-md">
              <Image
                src="/images/logo.jpeg"
                alt="Sangam Residency Logo"
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-heading font-bold text-lg leading-tight transition-colors duration-300 ${
                  scrolled ? "text-walnut" : "text-white"
                }`}
              >
                {HOTEL.name}
              </span>
              <span
                className={`text-[10px] font-body tracking-wider uppercase transition-colors duration-300 ${
                  scrolled ? "text-dark/50" : "text-white/60"
                }`}
              >
                Premium Lodge
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-2 font-body text-sm font-medium transition-colors duration-300 rounded-lg ${
                    scrolled
                      ? isActive
                        ? "text-gold"
                        : "text-dark/70 hover:text-walnut"
                      : isActive
                        ? "text-gold"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-gold rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={generateWhatsAppUrl({})}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold hover:bg-gold/90 text-white font-button text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-gold/25"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              scrolled
                ? "text-walnut hover:bg-walnut/10"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            {/* Slide-in Menu */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-cream shadow-2xl"
            >
              <div className="flex flex-col h-full p-8 pt-24">
                {/* Nav Links */}
                <div className="flex flex-col gap-2">
                  {NAV_LINKS.map((link, index) => {
                    const id = link.href.replace("#", "");
                    const isActive = activeSection === id;
                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`font-body text-lg py-3 px-4 rounded-xl transition-colors ${
                          isActive
                            ? "text-gold bg-gold/10 font-semibold"
                            : "text-dark/70 hover:text-walnut hover:bg-walnut/5"
                        }`}
                      >
                        {link.label}
                      </motion.a>
                    );
                  })}
                </div>

                {/* Mobile CTA */}
                <div className="mt-auto flex flex-col gap-3">
                  <a
                    href={generateWhatsAppUrl({})}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gold hover:bg-gold/90 text-white font-button text-sm font-semibold px-6 py-3.5 rounded-xl text-center transition-all"
                  >
                    Book Now
                  </a>
                  <a
                    href={HOTEL.phoneLink}
                    className="bg-walnut hover:bg-wood text-white font-button text-sm font-semibold px-6 py-3.5 rounded-xl text-center transition-all"
                  >
                    Call Us
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
