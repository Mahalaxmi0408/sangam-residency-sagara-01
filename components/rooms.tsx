"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ROOMS } from "@/lib/constants";
import { generateWhatsAppUrl } from "@/lib/utils";

export default function Rooms() {
  return (
    <section
      id="rooms"
      className="bg-gradient-to-b from-cream to-white py-24 lg:py-32"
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
            Our Rooms
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl text-walnut font-bold">
            Comfort in Every Room
          </h2>
          <p className="font-body text-lg text-dark/60 mt-4 max-w-2xl mx-auto">
            From budget-friendly stays to premium suites, find the perfect room
            for your journey
          </p>
        </motion.div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-black/5"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={room.image}
                  alt={`${room.name} at Sangam Residency`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Badge */}
                {room.badge && (
                  <span className="absolute top-4 right-4 bg-gold text-white text-xs font-button font-semibold px-3 py-1.5 rounded-full z-10 shadow-lg">
                    {room.badge}
                  </span>
                )}

                {/* Price Badge */}
                <div className="absolute bottom-4 left-4 z-10">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                    <span className="font-heading text-xl text-gold font-bold">
                      {room.price}
                    </span>
                    {room.priceNote && (
                      <span className="text-dark/50 text-xs font-body ml-1">
                        /{room.priceNote}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-2xl text-walnut font-bold">
                  {room.name}
                </h3>
                <p className="font-body text-dark/65 text-sm mt-2 leading-relaxed line-clamp-2">
                  {room.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="bg-cream text-walnut text-xs font-body px-3 py-1.5 rounded-full border border-walnut/10"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Book Button */}
                <a
                  href={generateWhatsAppUrl({ roomType: room.name })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full mt-6 bg-walnut hover:bg-wood text-white font-button text-sm font-semibold py-3 rounded-xl text-center transition-all duration-300 hover:shadow-lg"
                >
                  Book on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
