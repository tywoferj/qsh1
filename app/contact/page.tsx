import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE, PHONE_SERVICES, PHONE_APPOINTMENT, TEL_SERVICES, TEL_APPOINTMENT } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact QHSConsultant | Healthcare Consulting Nigeria',
  description:
    'Get in touch with QHSConsultant for healthcare consulting services. Call +1 (252) 691 4076 to discuss services or +1 (573) 264 7695 to book an appointment with Dr Onakoya. Lagos, Nigeria.',
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-primary/5 border-b border-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav className="text-sm text-neutral-medium mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-dark">Contact</span>
          </nav>
          <h1 className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-neutral-medium max-w-2xl">
            Schedule a free consultation or send an inquiry. We respond within 1–2 business days.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <h2 className="font-display font-bold text-2xl text-neutral-dark mb-6">Send an inquiry</h2>
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
              <div className="rounded-xl border border-neutral-light bg-neutral-light/30 p-6 lg:p-8">
                <h3 className="font-display font-semibold text-lg text-neutral-dark">Contact information</h3>
                <ul className="mt-6 space-y-4 text-neutral-medium">
                  <li className="flex gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    {SITE.address}
                  </li>
                  <li>
                    <a href={`tel:${TEL_SERVICES}`} className="flex gap-3 hover:text-primary transition-colors">
                      <Phone className="w-5 h-5 text-primary shrink-0" />
                      <span>{PHONE_SERVICES} <span className="text-xs block">Discuss our services</span></span>
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${TEL_APPOINTMENT}`} className="flex gap-3 hover:text-primary transition-colors">
                      <Phone className="w-5 h-5 text-primary shrink-0" />
                      <span>{PHONE_APPOINTMENT} <span className="text-xs block">Book appointment with Dr Onakoya</span></span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${SITE.email}`} className="flex gap-3 hover:text-primary transition-colors">
                      <Mail className="w-5 h-5 text-primary shrink-0" />
                      {SITE.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="w-5 h-5 text-primary shrink-0" />
                    {SITE.hours}
                  </li>
                </ul>
                <a
                  href={`tel:${TEL_SERVICES}`}
                  className="mt-6 inline-flex items-center justify-center w-full px-4 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90"
                >
                  Call to Discuss Services
                </a>
                <a
                  href={`tel:${TEL_APPOINTMENT}`}
                  className="mt-3 inline-flex items-center justify-center w-full px-4 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary/5"
                >
                  Book Appointment with Dr Onakoya
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
