import React, { useState } from 'react';
import { ProductIcon } from '@/components/ProductIcon';
import type { ProductSlug } from '@/data/ofertas';
import { cn } from '@/lib/utils';

interface ProductImageProps {
  src: string;
  alt: string;
  slug: ProductSlug;
  title: string;
  accent: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
}

export function ProductImage({
  src,
  alt,
  slug,
  title,
  accent,
  loading = 'lazy',
  fetchPriority,
  className,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center',
          className
        )}
        style={{
          background: `radial-gradient(circle at 30% 25%, ${accent}24, transparent 65%), linear-gradient(135deg, var(--muted) 0%, var(--card) 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm"
          style={{ backgroundColor: accent }}
        >
          <ProductIcon slug={slug} className="h-6 w-6" />
        </span>
        <p className="font-display text-sm font-semibold text-foreground">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
