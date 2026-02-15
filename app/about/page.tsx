import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About QHSConsultant | Leading Healthcare Consultancy Nigeria',
  description:
    "Meet the team behind Nigeria's premier healthcare consultancy. 30+ years of experience in hospital management and medical excellence.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-primary/5 border-b border-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav className="text-sm text-neutral-medium mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-dark">About</span>
          </nav>
          <h1 className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark">
            About QHSConsultant
          </h1>
          <p className="mt-4 text-lg text-neutral-medium max-w-2xl">
            Nigeria&apos;s premier healthcare consultancy with 30+ years of proven leadership.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80"
                alt="Healthcare executive and leadership team in medical setting"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl lg:text-3xl text-neutral-dark">Our Story</h2>
              <p className="mt-4 text-neutral-medium leading-relaxed">
                QHSConsultant was founded by a specialist orthopedic surgeon with over 30 years of executive experience in Nigerian healthcare. Our founder has led premier facilities including Lagoon Hospitals and Cedarcare, combining deep clinical expertise with operational excellence.
              </p>
              <p className="mt-4 text-neutral-medium leading-relaxed">
                Our vision is to raise the standard of healthcare delivery across Nigeria and West Africa through accreditation, operational excellence, and strategic guidance. We believe every facility deserves access to world-class consultancy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-16 lg:py-24 bg-neutral-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl lg:text-3xl text-neutral-dark text-center">Our Expertise</h2>
          <p className="mt-4 text-neutral-medium text-center max-w-2xl mx-auto">
            Clinical background, management experience, and a track record of accreditation successes.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Clinical leadership', desc: 'Specialist orthopedic and medical leadership driving quality and safety.' },
              { title: 'Premier facilities', desc: 'Experience at Lagoon Hospitals, Cedarcare, and leading Nigerian institutions.' },
              { title: 'Accreditation success', desc: '15+ JCI/SQH accreditations and ongoing quality improvement support.' },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-xl bg-white border border-neutral-light shadow-card">
                <h3 className="font-display font-semibold text-lg text-neutral-dark">{item.title}</h3>
                <p className="mt-2 text-neutral-medium text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl lg:text-3xl text-neutral-dark text-center">Our Values</h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {['Excellence', 'Integrity', 'Innovation', 'Client success'].map((value) => (
              <div key={value} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary font-accent font-bold">
                  {value.charAt(0)}
                </div>
                <h3 className="mt-3 font-display font-semibold text-neutral-dark">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-2xl lg:text-3xl">Why Nigeria Trusts Us</h2>
          <p className="mt-4 text-white/90">
            50+ hospitals transformed, 15+ accreditations achieved, and a commitment to sustainable healthcare excellence.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-primary font-medium hover:bg-white/90"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
