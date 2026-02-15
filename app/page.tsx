import Link from 'next/link';
import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { ServiceCard } from '@/components/ServiceCard';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { CTASection } from '@/components/CTASection';
import { services } from '@/lib/services';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Services Overview */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark text-center">
            Comprehensive Healthcare Solutions
          </h2>
          <p className="mt-4 text-neutral-medium text-center max-w-2xl mx-auto">
            From accreditation to operational excellence, we deliver end-to-end consultancy services
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              View all services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Featured Services Highlight - 2 large cards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <article className="group rounded-2xl border border-neutral-light overflow-hidden shadow-card hover:shadow-card-hover transition-all">
              <div className="relative aspect-[16/10]">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
                  alt="JCI accreditation survey and healthcare quality assessment"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-display font-bold text-2xl">JCI & SQH Accreditation Excellence</h3>
                  <p className="mt-2 text-white/90 text-sm">
                    Gap analysis, mock surveys, and end-to-end preparation for international recognition.
                  </p>
                  <Link
                    href="/services/accreditation-quality-management"
                    className="mt-4 inline-flex items-center gap-2 font-medium hover:underline"
                  >
                    Start Your Accreditation Journey
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
            <article className="group rounded-2xl border border-neutral-light overflow-hidden shadow-card hover:shadow-card-hover transition-all">
              <div className="relative aspect-[16/10]">
                <Image
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80"
                  alt="Hospital operations and efficient ward management"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-display font-bold text-2xl">Operational Excellence & Growth</h3>
                  <p className="mt-2 text-white/90 text-sm">
                    Turnarounds, workflow optimization, and sustainable performance improvement.
                  </p>
                  <Link
                    href="/services/hospital-operations-management"
                    className="mt-4 inline-flex items-center gap-2 font-medium hover:underline"
                  >
                    Optimize Your Operations
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <TestimonialSlider />

      {/* Blog preview */}
      <section className="py-16 lg:py-24 bg-neutral-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark text-center">
            Healthcare Insights & Industry Updates
          </h2>
          <p className="mt-4 text-neutral-medium text-center max-w-2xl mx-auto">
            Expert guidance and thought leadership from our team
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: '5 Steps to Prepare for JCI Accreditation in Nigeria', slug: 'jci-accreditation-steps', category: 'Accreditation' },
              { title: 'The Future of Healthcare Management in West Africa', slug: 'future-healthcare-west-africa', category: 'Strategy' },
              { title: 'How to Improve Hospital Revenue Cycle Management', slug: 'revenue-cycle-management', category: 'Finance' },
            ].map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block rounded-xl border border-neutral-light bg-white p-6 shadow-card hover:shadow-card-hover transition-all group"
              >
                <span className="text-xs font-medium text-primary uppercase tracking-wide">{post.category}</span>
                <h3 className="mt-2 font-display font-semibold text-lg text-neutral-dark group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:underline">
                  Read more
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90"
            >
              Visit Our Blog
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
