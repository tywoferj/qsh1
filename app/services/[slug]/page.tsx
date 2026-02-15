import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getRelatedServices, services } from '@/lib/services';
import { getServiceIcon } from '@/lib/icons';
import { TEL_SERVICES } from '@/lib/constants';
import { ArrowRight, Check, Phone } from 'lucide-react';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Service | QHSConsultant' };
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = getServiceIcon(service.icon);
  const related = getRelatedServices(service.relatedSlugs);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-neutral-dark text-white">
        <div className="absolute inset-0">
          <Image
            src={service.heroImage}
            alt={service.heroAlt}
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-neutral-dark/70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <nav className="text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{service.name}</span>
          </nav>
          <h1 className="font-display font-bold text-3xl lg:text-4xl">{service.name}</h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl">{service.shortDescription}</p>
          <p className="mt-2 text-sm text-white/70">Backed by 30+ years of expertise in Nigerian healthcare</p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-display font-bold text-2xl text-neutral-dark">Overview</h2>
              <p className="mt-4 text-neutral-medium leading-relaxed">{service.description}</p>
              <div className="mt-8">
                <h3 className="font-display font-semibold text-lg text-neutral-dark">Key benefits</h3>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-neutral-medium">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <div className="rounded-xl border border-neutral-light bg-neutral-light/30 p-6 sticky top-24">
                {Icon && (
                  <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                )}
                <h3 className="font-display font-semibold text-lg text-neutral-dark">{service.ctaText}</h3>
                <p className="mt-2 text-sm text-neutral-medium">{service.ctaDescription}</p>
                <a
                  href={`tel:${TEL_SERVICES}`}
                  className="mt-6 inline-flex items-center justify-center w-full gap-2 px-4 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90"
                >
                  <Phone className="w-5 h-5" />
                  {service.ctaText}
                </a>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center justify-center w-full px-4 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary/5"
                >
                  Send inquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="py-16 lg:py-24 bg-neutral-light/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-2xl text-neutral-dark">Related Services</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="block p-6 rounded-xl border border-neutral-light bg-white hover:shadow-card-hover transition-shadow"
                >
                  <span className="font-medium text-neutral-dark">{s.name}</span>
                  <span className="mt-2 flex items-center gap-1 text-primary text-sm font-medium">
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
