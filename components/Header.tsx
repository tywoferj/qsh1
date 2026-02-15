'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { services } from '@/lib/services';
import { PHONE_SERVICES, TEL_SERVICES } from '@/lib/constants';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Resources' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-neutral-light shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-display font-bold text-xl text-neutral-dark hover:text-primary transition-colors"
            aria-label="QHSConsultant Home"
          >
            <span className="text-primary">QHS</span>
            <span>Consultant</span>
            <span className="hidden sm:inline text-sm font-normal text-neutral-medium">Healthcare Excellence</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            <Link
              href="/"
              className="px-4 py-2 rounded-lg text-neutral-dark hover:bg-neutral-light hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="px-4 py-2 rounded-lg text-neutral-dark hover:bg-neutral-light hover:text-primary transition-colors"
            >
              About
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1 px-4 py-2 rounded-lg text-neutral-dark hover:bg-neutral-light hover:text-primary transition-colors"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services
                <ChevronDown className={cn('w-4 h-4 transition-transform', servicesOpen && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full pt-2 w-[420px]"
                  >
                    <div className="bg-white rounded-xl shadow-card-hover border border-neutral-light overflow-hidden">
                      <div className="p-4 border-b border-neutral-light">
                        <p className="text-sm font-medium text-neutral-medium">All 13 services</p>
                      </div>
                      <div className="max-h-[70vh] overflow-y-auto grid grid-cols-1 gap-0">
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="block px-4 py-3 text-left hover:bg-neutral-light transition-colors border-b border-neutral-light/50 last:border-0"
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="font-medium text-neutral-dark">{s.name}</span>
                            <p className="text-sm text-neutral-medium mt-0.5 line-clamp-2">{s.shortDescription}</p>
                          </Link>
                        ))}
                      </div>
                      <div className="p-3 bg-neutral-light/50">
                        <Link
                          href="/services"
                          className="block text-center font-medium text-primary hover:underline"
                          onClick={() => setServicesOpen(false)}
                        >
                          View all services
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link
              href="/blog"
              className="px-4 py-2 rounded-lg text-neutral-dark hover:bg-neutral-light hover:text-primary transition-colors"
            >
              Resources
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg text-neutral-dark hover:bg-neutral-light hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* CTA + Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${TEL_SERVICES}`}
              className="flex items-center gap-2 text-neutral-dark hover:text-primary transition-colors"
              aria-label={`Call ${PHONE_SERVICES}`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">{PHONE_SERVICES}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 shadow-card transition-all hover:shadow-card-hover"
            >
              Free Consultation
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-neutral-dark hover:bg-neutral-light"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-neutral-light bg-white overflow-hidden"
          >
            <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              <Link href="/" className="py-3 font-medium" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link href="/about" className="py-3 font-medium" onClick={() => setMobileOpen(false)}>About</Link>
              <div className="py-2">
                <p className="text-sm text-neutral-medium mb-2">Services</p>
                <div className="grid grid-cols-1 gap-1 pl-2">
                  {services.slice(0, 6).map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="py-2 text-neutral-dark" onClick={() => setMobileOpen(false)}>
                      {s.name}
                    </Link>
                  ))}
                  <Link href="/services" className="py-2 text-primary font-medium" onClick={() => setMobileOpen(false)}>All services</Link>
                </div>
              </div>
              <Link href="/blog" className="py-3 font-medium" onClick={() => setMobileOpen(false)}>Resources</Link>
              <Link href="/contact" className="py-3 font-medium" onClick={() => setMobileOpen(false)}>Contact</Link>
              <a href={`tel:${TEL_SERVICES}`} className="py-3 font-medium" onClick={() => setMobileOpen(false)}>{PHONE_SERVICES}</a>
              <Link
                href="/contact"
                className="mt-2 inline-flex justify-center px-5 py-3 rounded-lg bg-primary text-white font-medium"
                onClick={() => setMobileOpen(false)}
              >
                Free Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
