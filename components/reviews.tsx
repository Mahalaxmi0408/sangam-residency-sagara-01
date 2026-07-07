"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { REVIEWS } from "@/lib/constants";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-cream py-24 lg:py-32">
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
            Testimonials
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl text-walnut font-bold">
            What Our Guests Say
          </h2>

          {/* Rating Display */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className="font-heading text-6xl text-gold font-bold">
              4.5
            </span>
            <div className="flex flex-col items-start">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-gold fill-gold"
                  />
                ))}
                <Star className="w-5 h-5 text-gold fill-gold/50" />
              </div>
              <p className="font-body text-dark/50 text-sm mt-1">
                Based on Google Reviews
              </p>
            </div>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-black/5"
            >
              {/* Reviewer Info */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-walnut text-white font-button flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {review.avatar}
                </div>
                <div>
                  <p className="font-button text-walnut font-semibold text-sm">
                    {review.name}
                  </p>
                  <p className="text-dark/40 text-xs font-body">
                    {review.date}
                  </p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mt-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? "text-gold fill-gold"
                        : "text-dark/20"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-body text-dark/70 text-sm mt-3 leading-relaxed">
                {review.text}
              </p>

              {/* Google Attribution */}
              <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-black/5">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span className="text-dark/30 text-xs font-body">
                  Google Review
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
