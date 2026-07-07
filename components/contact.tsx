"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
} from "lucide-react";
import { HOTEL } from "@/lib/constants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-white to-cream py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-gold/40" />
            <span className="text-gold text-sm">◆</span>
            <span className="h-px w-12 bg-gold/40" />
          </div>
          <p className="uppercase tracking-[0.2em] text-gold font-button text-sm mb-4">
            Get In Touch
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl text-walnut font-bold">
            Contact Us
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left - Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="bg-walnut rounded-3xl p-8 lg:p-10 text-white shadow-2xl h-full">
              <h3 className="font-heading text-2xl text-white font-bold mb-2">
                Reach Out To Us
              </h3>
              <p className="font-body text-white/50 text-sm mb-8">
                We&apos;re always here to help with your booking needs
              </p>

              {/* Contact Items */}
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-button text-white text-sm font-semibold mb-1">
                      Address
                    </p>
                    <p className="font-body text-white/70 text-sm leading-relaxed">
                      {HOTEL.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-button text-white text-sm font-semibold mb-1">
                      Phone
                    </p>
                    <a
                      href={HOTEL.phoneLink}
                      className="font-body text-white/70 text-sm hover:text-gold transition-colors block"
                    >
                      {HOTEL.phone}
                    </a>
                    <a
                      href={HOTEL.landlineLink}
                      className="font-body text-white/70 text-sm hover:text-gold transition-colors block mt-1"
                    >
                      {HOTEL.landline} (Landline)
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="font-button text-white text-sm font-semibold mb-1">
                      WhatsApp
                    </p>
                    <a
                      href={HOTEL.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-white/70 text-sm hover:text-[#25D366] transition-colors"
                    >
                      {HOTEL.whatsapp}
                    </a>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-button text-white text-sm font-semibold mb-1">
                      Check-in & Check-out
                    </p>
                    <p className="font-body text-white/70 text-sm">
                      24 Hours — Flexible timing
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/10 my-8" />

              {/* WhatsApp CTA */}
              <a
                href={HOTEL.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1fb855] text-white font-button font-semibold py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right - Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-full min-h-[450px]">
              <iframe
                src="https://www.google.com/maps?q=Sangam+Residency+Sagara+Karnataka+577401&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "450px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sangam Residency Location on Google Maps"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
