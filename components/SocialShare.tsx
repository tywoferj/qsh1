'use client';

import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/constants';
import { Facebook, Twitter, Linkedin, Link2 } from 'lucide-react';

type Props = { title: string; description?: string };

export function SocialShare({ title, description }: Props) {
  const pathname = usePathname();
  const url = `${SITE.url}${pathname}`;
  const text = description ? `${title} — ${description}` : title;

  const shareLinks = [
    {
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      icon: Facebook,
    },
    {
      name: 'Twitter',
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      icon: Twitter,
    },
    {
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      icon: Linkedin,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      alert('Link copied to clipboard');
    } catch {
      prompt('Copy this link:', url);
    }
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-sm font-medium text-neutral-dark">Share:</span>
      {shareLinks.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name}`}
          className="p-2 rounded-lg border border-neutral-light text-neutral-medium hover:bg-primary hover:text-white hover:border-primary transition-colors"
        >
          <Icon className="w-5 h-5" />
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link"
        className="p-2 rounded-lg border border-neutral-light text-neutral-medium hover:bg-primary hover:text-white hover:border-primary transition-colors"
      >
        <Link2 className="w-5 h-5" />
      </button>
    </div>
  );
}
