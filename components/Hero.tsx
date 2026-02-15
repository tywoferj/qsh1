'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Award, Building2, Users } from 'lucide-react';

const stats = [
  { value: '30+', label: 'Years Experience', icon: Award },
  { value: 'JCI', label: 'Certified', icon: Award },
  { value: '50+', label: 'Hospitals Served', icon: Building2 },
];

export function Hero() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex flex-col lg:flex-row overflow-hidden">
      {/* Left content - 60% */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12 lg:py-20 lg:pr-8 order-2 lg:order-1">
        <motion.h1
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-neutral-dark leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Transforming Healthcare Excellence Across Nigeria
        </motion.h1>
        <motion.p
          className="mt-4 text-lg sm:text-xl text-neutral-medium max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          30+ Years of Proven Leadership | JCI & SQH Accreditation Experts | Hospital Management Specialists
        </motion.p>
        <motion.p
          className="mt-4 text-neutral-dark/90 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Partner with Nigeria&apos;s most experienced healthcare consultancy to achieve operational excellence, international accreditation, and sustainable growth.
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 shadow-card hover:shadow-card-hover transition-all"
          >
            <Calendar className="w-5 h-5" />
            Schedule Free Consultation
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary/5 transition-colors"
          >
            Explore Our Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
        <motion.div
          className="mt-10 flex flex-wrap gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="font-accent font-bold text-xl text-neutral-dark">{value}</span>
                <span className="block text-sm text-neutral-medium">{label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right - Hero image 40% */}
      <div className="relative w-full lg:w-[40%] min-h-[280px] lg:min-h-full order-1 lg:order-2">
        <div className="absolute inset-0 bg-gradient-to-l from-white via-white/80 to-transparent z-10 lg:from-transparent lg:via-transparent" />
        <Image
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80"
          alt="Healthcare professionals in consultation at a modern hospital setting in Nigeria"
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 40vw"
          priority
        />
      </div>
    </section>
  );
}
