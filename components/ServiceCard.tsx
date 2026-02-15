'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Building2,
  TrendingUp,
  Users,
  Bone,
  DollarSign,
  UserPlus,
  FileCheck,
  Monitor,
  Briefcase,
  PiggyBank,
  GraduationCap,
  UserCog,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Building2,
  TrendingUp,
  Users,
  Bone,
  DollarSign,
  UserPlus,
  FileCheck,
  Monitor,
  Briefcase,
  PiggyBank,
  GraduationCap,
  UserCog,
};

export function ServiceCard({
  name,
  slug,
  shortDescription,
  iconName,
  className,
  index = 0,
}: {
  name: string;
  slug: string;
  shortDescription: string;
  iconName?: string;
  className?: string;
  index?: number;
}) {
  const Icon = iconName ? iconMap[iconName] : null;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        'group rounded-xl border border-neutral-light bg-white p-6 shadow-card hover:shadow-card-hover transition-shadow',
        className
      )}
    >
      {Icon && (
        <div className="mb-4 p-3 rounded-lg bg-primary/10 w-fit">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      )}
      <h3 className="font-display font-semibold text-lg text-neutral-dark group-hover:text-primary transition-colors">
        {name}
      </h3>
      <p className="mt-2 text-neutral-medium text-sm leading-relaxed line-clamp-3">
        {shortDescription}
      </p>
      <Link
        href={`/services/${slug}`}
        className="mt-4 inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline"
      >
        Learn More
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.article>
  );
}
