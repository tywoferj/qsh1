import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/lib/blog';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Healthcare Insights & Resources | QHSConsultant Blog',
  description:
    'Expert healthcare management insights, industry trends, and practical guides for Nigerian hospitals and healthcare facilities.',
};

export default function BlogPage() {
  return (
    <div>
      <section className="bg-primary/5 border-b border-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav className="text-sm text-neutral-medium mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-dark">Blog</span>
          </nav>
          <h1 className="font-display font-bold text-3xl lg:text-4xl text-neutral-dark">
            Healthcare Insights & Industry Updates
          </h1>
          <p className="mt-4 text-lg text-neutral-medium max-w-2xl">
            Expert guidance and thought leadership from our team.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block rounded-xl border border-neutral-light bg-white overflow-hidden shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="relative aspect-video">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium text-primary uppercase tracking-wide">
                    {post.category}
                  </span>
                  <h2 className="mt-2 font-display font-semibold text-lg text-neutral-dark group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-medium line-clamp-2">{post.excerpt}</p>
                  <p className="mt-3 text-xs text-neutral-500">
                    {post.date} · {post.readTime}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:underline">
                    Read more
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
