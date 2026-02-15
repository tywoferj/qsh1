'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const blocks = [
  {
    headline: 'Unmatched Healthcare Leadership',
    content:
      'Led by a specialist orthopedic surgeon with over 30 years of executive experience managing premier facilities including Lagoon Hospitals and Cedarcare. Our team combines clinical expertise with operational excellence.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
    alt: 'Senior healthcare executive and leadership team in hospital setting',
    imageFirst: false,
  },
  {
    headline: 'Delivering Results That Matter',
    stats: [
      '50+ Hospitals Transformed',
      '15+ JCI/SQH Accreditations',
      '30+ Years Experience',
      '100% Client Satisfaction',
    ],
    image: 'https://images.unsplash.com/photo-1631217868264-7ea31e1a2f6e?auto=format&fit=crop&w=800&q=80',
    alt: 'Hospital accreditation and quality certification badge and standards',
    imageFirst: true,
  },
  {
    headline: 'End-to-End Solutions',
    content:
      'From strategy to implementation, we offer comprehensive services—accreditation, operations, financial management, technology, and interim leadership. One partner for your entire healthcare transformation journey.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    alt: 'Healthcare consultants reviewing hospital plans and documents',
    imageFirst: false,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Choose QHSConsultant
        </motion.h2>
        <motion.p
          className="mt-4 text-neutral-medium text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Experience, credibility, and results that set us apart as Nigeria&apos;s premier healthcare consultancy.
        </motion.p>

        <div className="mt-12 lg:mt-16 space-y-20 lg:space-y-28">
          {blocks.map((block, i) => (
            <motion.div
              key={block.headline}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                block.imageFirst ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={block.imageFirst ? 'lg:order-2' : ''}>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-card">
                  <Image
                    src={block.image}
                    alt={block.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div className={block.imageFirst ? 'lg:order-1' : ''}>
                <h3 className="font-display font-bold text-2xl lg:text-3xl text-neutral-dark">
                  {block.headline}
                </h3>
                {'content' in block && (
                  <p className="mt-4 text-neutral-medium leading-relaxed">{block.content}</p>
                )}
                {'stats' in block && (
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(block.stats as string[]).map((stat) => (
                      <div
                        key={stat}
                        className="flex items-center gap-3 p-3 rounded-lg bg-white border border-neutral-light"
                      >
                        <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        <span className="font-medium text-neutral-dark">{stat}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
