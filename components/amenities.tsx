"use client";

import { motion } from "framer-motion";
import {
  Snowflake,
  Crown,
  Users,
  Gem,
  BedDouble,
  PartyPopper,
  Droplets,
  Wifi,
  UtensilsCrossed,
  Car,
  LogIn,
  LogOut,
} from "lucide-react";
import { AMENITIES } from "@/lib/constants";
import type { ComponentType } from "react";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Snowflake,
  Crown,
  Users,
  Gem,
  BedDouble,
  PartyPopper,
  Droplets,
  Wifi,
  UtensilsCrossed,
  Car,
  LogIn,
  LogOut,
};

export default function Amenities() {
  return (
    <section id="amenities" className="bg-walnut py-24 lg:py-32 overflow-hidden">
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
            Amenities
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl text-white font-bold">
            Everything You Need
          </h2>
          <p className="font-body text-lg text-white/50 mt-4 max-w-2xl mx-auto">
            We provide modern facilities and thoughtful amenities to make your
            stay comfortable and convenient
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {AMENITIES.map((amenity, index) => {
            const IconComponent = iconMap[amenity.icon];
            return (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-white/[0.08] backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:bg-white/15 hover:border-gold/30 transition-all duration-300 cursor-default"
              >
                {IconComponent && (
                  <IconComponent className="w-8 h-8 text-gold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                )}
                <h3 className="font-button text-white text-sm font-semibold">
                  {amenity.title}
                </h3>
                <p className="font-body text-white/40 text-xs mt-1.5 leading-relaxed">
                  {amenity.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
