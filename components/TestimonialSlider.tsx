'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote:
      'QHSConsultant guided us through JCI accreditation with exceptional expertise. Their attention to detail and deep understanding of healthcare quality standards made the difference.',
    name: 'Medical Director',
    org: 'Private Hospital Lagos',
    rating: 5,
  },
  {
    quote:
      'The operational transformation was remarkable. Within 6 months, we saw 40% improvement in efficiency and significant cost savings.',
    name: 'CEO',
    org: 'Multi-specialty Hospital',
    rating: 5,
  },
  {
    quote:
      "As a healthcare investor, QHSConsultant's due diligence and strategic planning services were invaluable in our acquisition decision.",
    name: 'Partner',
    org: 'Healthcare Investment Firm',
    rating: 5,
  },
];

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Trusted by Nigeria&apos;s Leading Healthcare Institutions
        </motion.h2>

        <div className="mt-12 max-w-4xl mx-auto">
          <div className="relative rounded-2xl border border-neutral-light bg-neutral-light/30 p-8 lg:p-12 shadow-card">
            <Quote className="absolute top-6 left-6 w-10 h-10 text-primary/20" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-lg lg:text-xl text-neutral-dark leading-relaxed relative z-10">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mt-4 font-medium text-neutral-dark">{t.name}</p>
                <p className="text-sm text-neutral-medium">{t.org}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex justify-center gap-4">
              <button
                type="button"
                onClick={() => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))}
                className="p-2 rounded-lg border border-neutral-light hover:bg-white hover:border-primary transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))}
                className="p-2 rounded-lg border border-neutral-light hover:bg-white hover:border-primary transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
