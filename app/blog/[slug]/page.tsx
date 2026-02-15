import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getPostBySlug, blogPosts } from '@/lib/blog';
import { SocialShare } from '@/components/SocialShare';
import { TEL_SERVICES } from '@/lib/constants';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Blog | QHSConsultant' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

function renderParagraph(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      part
    )
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = (post.content || '').split(/\n\n+/).filter(Boolean);

  return (
    <article>
      <section className="bg-neutral-light/50 border-b border-neutral-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-neutral-medium mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-dark">{post.title}</span>
          </nav>
          <span className="text-xs font-medium text-primary uppercase tracking-wide">
            {post.category}
          </span>
          <h1 className="mt-2 font-display font-bold text-3xl lg:text-4xl text-neutral-dark">
            {post.title}
          </h1>
          <p className="mt-4 text-neutral-medium">{post.excerpt}</p>
          <p className="mt-4 text-sm text-neutral-500">
            {post.author} · {post.date} · {post.readTime}
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative aspect-video rounded-xl overflow-hidden mb-10">
          <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
        </div>

        <div className="prose prose-neutral max-w-none text-neutral-dark">
          {paragraphs.map((para, i) => (
            <p key={i} className="mb-4 leading-relaxed">
              {renderParagraph(para)}
            </p>
          ))}
        </div>

        {post.cta && (
          <div className="mt-10 p-6 rounded-xl bg-primary/10 border border-primary/20">
            <p className="font-medium text-neutral-dark">{post.cta}</p>
            <a
              href={`tel:${TEL_SERVICES}`}
              className="mt-4 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-white font-medium hover:bg-primary/90"
            >
              Call +1 (252) 691 4076
            </a>
          </div>
        )}

        <div className="mt-10 pt-8 border-t border-neutral-light">
          <SocialShare title={post.title} description={post.excerpt} />
        </div>

        <div className="mt-8">
          <Link href="/blog" className="text-primary font-medium hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    </article>
  );
}
