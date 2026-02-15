import type { Metadata } from 'next';
import Link from 'next/link';
import { ServiceCard } from '@/components/ServiceCard';
import { services } from '@/lib/services';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Healthcare Consulting Services Nigeria | JCI, Hospital Management | QHSConsultant',
  description:
    'Expert healthcare consultancy in Lagos and Nigeria: JCI & SQH accreditation, hospital operations, strategic planning, orthopedic consulting, revenue cycle, and more. 30+ years experience. Call +1 (252) 691 4076.',
  keywords: [
    'healthcare consultancy Nigeria',
    'hospital management consultant Lagos',
    'JCI accreditation consultant Nigeria',
    'healthcare quality management',
    'hospital operations consultant',
    'medical facility consulting Nigeria',
  ],
  openGraph: {
    title: 'Healthcare Consulting Services | QHSConsultant Nigeria',
    description: 'JCI accreditation, hospital operations, strategic planning, and 11 more services. 30+ years in Nigerian healthcare.',
  },
};

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-primary/5 border-b border-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav className="text-sm text-neutral-medium mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-dark">Services</span>
          </nav>
          <h1 className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-neutral-medium max-w-2xl">
            From accreditation to operational excellence, we deliver end-to-end healthcare consultancy across Nigeria.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((s, i) => (
              <ServiceCard
                key={s.slug}
                name={s.name}
                slug={s.slug}
                shortDescription={s.shortDescription}
                iconName={s.icon}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
