"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Star } from "lucide-react";
import { HOTEL, ROOMS } from "@/lib/constants";
import { generateWhatsAppUrl } from "@/lib/utils";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
    roomType: ROOMS[0].name,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        bgRef.current.style.transform = `translateY(${scrollY * 0.3}px) scale(1.1)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const url = generateWhatsAppUrl({
      roomType: formData.roomType,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      guests: parseInt(formData.guests),
    });
    window.open(url, "_blank");
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div ref={bgRef} className="absolute inset-0 scale-110">
        <Image
          src="/images/home/IMG_8902.JPG.jpeg"
          alt="Sangam Residency - Premium Lodge in Sagara"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            {/* Rating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 text-gold px-4 py-2 rounded-full font-button text-sm mb-6"
            >
              <Star className="w-4 h-4 fill-gold" />
              <span>4.5+ Rated • Premium Lodge in Sagara</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight"
            >
              Stay in Comfort,{" "}
              <span className="text-gold">Surrounded</span> by Warm Hospitality
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-body text-lg sm:text-xl text-white/75 mt-6 max-w-lg mx-auto lg:mx-0"
            >
              {HOTEL.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center gap-4 mt-10 justify-center lg:justify-start"
            >
              <a
                href={generateWhatsAppUrl({})}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gold hover:bg-gold/90 text-white font-button text-sm font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5"
              >
                Book Now
              </a>
              <a
                href={HOTEL.phoneLink}
                className="group flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-button text-sm font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={HOTEL.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-button text-sm font-semibold px-6 py-3.5 rounded-xl transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Right - Booking Card (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden lg:block lg:w-5/12"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
              }}
              className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="font-heading text-2xl text-white font-bold mb-1">
                Quick Enquiry
              </h3>
              <p className="font-body text-white/50 text-sm mb-6">
                Plan your stay with us
              </p>

              <form onSubmit={handleEnquiry} className="space-y-4">
                <div>
                  <label className="font-body text-white/70 text-xs mb-1.5 block uppercase tracking-wider">
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={formData.checkIn}
                    onChange={(e) =>
                      setFormData({ ...formData, checkIn: e.target.value })
                    }
                    className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white font-body text-sm focus:border-gold/50 focus:ring-1 focus:ring-gold/30 outline-none transition-all placeholder:text-white/40 [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label className="font-body text-white/70 text-xs mb-1.5 block uppercase tracking-wider">
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) =>
                      setFormData({ ...formData, checkOut: e.target.value })
                    }
                    className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white font-body text-sm focus:border-gold/50 focus:ring-1 focus:ring-gold/30 outline-none transition-all [color-scheme:dark]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-body text-white/70 text-xs mb-1.5 block uppercase tracking-wider">
                      Guests
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) =>
                        setFormData({ ...formData, guests: e.target.value })
                      }
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white font-body text-sm focus:border-gold/50 outline-none transition-all appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n} className="bg-walnut text-white">
                          {n} Guest{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-white/70 text-xs mb-1.5 block uppercase tracking-wider">
                      Room Type
                    </label>
                    <select
                      value={formData.roomType}
                      onChange={(e) =>
                        setFormData({ ...formData, roomType: e.target.value })
                      }
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white font-body text-sm focus:border-gold/50 outline-none transition-all appearance-none cursor-pointer"
                    >
                      {ROOMS.map((room) => (
                        <option
                          key={room.id}
                          value={room.name}
                          className="bg-walnut text-white"
                        >
                          {room.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold/90 text-white font-button font-semibold py-3.5 rounded-xl transition-all duration-300 mt-2 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gold/25"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire on WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}
