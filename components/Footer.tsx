import Link from 'next/link';
import { services } from '@/lib/services';
import { SITE, PHONE_SERVICES, PHONE_APPOINTMENT, TEL_SERVICES, TEL_APPOINTMENT } from '@/lib/constants';
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Instagram } from 'lucide-react';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'All Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
];

const social = [
  { href: '#', icon: Linkedin, label: 'LinkedIn' },
  { href: '#', icon: Facebook, label: 'Facebook' },
  { href: '#', icon: Twitter, label: 'Twitter' },
  { href: '#', icon: Instagram, label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-neutral-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: About */}
          <div>
            <Link href="/" className="font-display font-bold text-xl">
              <span className="text-primary">QHS</span>Consultant
            </Link>
            <p className="mt-3 text-neutral-300 text-sm leading-relaxed">
              Transforming Healthcare Excellence in Nigeria. 30+ years of proven leadership in hospital management and accreditation.
            </p>
            <div className="mt-4 flex gap-3">
              {social.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-neutral-300 hover:text-white transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-neutral-300 hover:text-white transition-colors text-sm line-clamp-1"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-primary hover:underline text-sm font-medium">
                  View All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-primary" />
                {SITE.address}
              </li>
              <li>
                <a href={`tel:${TEL_SERVICES}`} className="flex gap-3 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 shrink-0 text-primary" />
                  {PHONE_SERVICES} (Discuss services)
                </a>
              </li>
              <li>
                <a href={`tel:${TEL_APPOINTMENT}`} className="flex gap-3 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 shrink-0 text-primary" />
                  {PHONE_APPOINTMENT} (Book with Dr Onakoya)
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex gap-3 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 shrink-0 text-primary" />
                  {SITE.email}
                </a>
              </li>
            </ul>
            <p className="mt-3 text-xs text-neutral-500">{SITE.hours}</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>© {new Date().getFullYear()} QHSConsultant. All rights reserved.</p>
          <p>Designed for Healthcare Excellence</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
