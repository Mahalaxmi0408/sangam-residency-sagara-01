"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Gold Divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-gold/40" />
            <span className="text-gold text-sm">◆</span>
            <span className="h-px w-12 bg-gold/40" />
          </div>
          <p className="uppercase tracking-[0.2em] text-gold font-button text-sm mb-4">
            About Us
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl text-walnut font-bold">
            Welcome to Sangam Residency
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <p className="font-body text-lg text-dark/75 leading-relaxed mb-6">
              Nestled in the heart of{" "}
              <span className="text-walnut font-semibold">Sagara</span>, Sangam
              Residency is your ideal destination for a comfortable and memorable
              stay. Located conveniently on the{" "}
              <span className="text-walnut font-semibold">
                Bangalore–Honnavar Highway
              </span>
              , we offer well-furnished rooms, modern amenities, and warm
              hospitality that feels like home.
            </p>
            <p className="font-body text-lg text-dark/75 leading-relaxed mb-6">
              Whether you are a family on vacation, a business traveller on the
              go, or a group of friends exploring the Western Ghats, our rooms
              cater to every need — from budget-friendly standard rooms to our
              luxurious suites.
            </p>
            <p className="font-body text-lg text-dark/75 leading-relaxed mb-10">
              With 24-hour check-in, free parking, complimentary WiFi, and
              round-the-clock hot water, we ensure your stay is seamless and
              relaxing.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 lg:gap-12">
              {[
                { value: "50+", label: "Happy Guests Daily" },
                { value: "4.5★", label: "Google Rating" },
                { value: "24/7", label: "Service Available" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="font-heading text-3xl lg:text-4xl text-gold font-bold">
                    {stat.value}
                  </div>
                  <div className="font-body text-dark/50 text-sm mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute -inset-4 bg-gold/10 rounded-[2rem] -rotate-2" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-gold/20">
                <Image
                  src="/images/gallery/IMG_8923.JPG.jpeg"
                  alt="Sangam Residency interior - comfortable lounge area"
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-black/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <span className="text-gold text-2xl">🏆</span>
                  </div>
                  <div>
                    <p className="font-button text-walnut font-semibold text-sm">
                      Top Rated
                    </p>
                    <p className="font-body text-dark/50 text-xs">
                      in Sagara
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
