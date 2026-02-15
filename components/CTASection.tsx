import Link from 'next/link';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import { PHONE_SERVICES, PHONE_APPOINTMENT, TEL_SERVICES, TEL_APPOINTMENT } from '@/lib/constants';

export function CTASection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80"
          alt="Healthcare consultation meeting in modern office"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-neutral-dark/70" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="font-display font-bold text-3xl lg:text-4xl">
          Ready to Transform Your Healthcare Facility?
        </h2>
        <p className="mt-4 text-lg text-white/90">
          Call to discuss our services or book an appointment with Dr Onakoya. We respond within 1–2 business days.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          <a
            href={`tel:${TEL_SERVICES}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            {PHONE_SERVICES} — Discuss services
          </a>
          <a
            href={`tel:${TEL_APPOINTMENT}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-white text-white font-medium hover:bg-white hover:text-neutral-dark transition-colors"
          >
            <Phone className="w-5 h-5" />
            {PHONE_APPOINTMENT} — Book with Dr Onakoya
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white/20 text-white font-medium hover:bg-white/30 transition-colors"
          >
            Send inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
