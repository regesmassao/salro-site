import React from 'react';
import {
  BookOpen,
  Clock,
  Compass,
  FileSpreadsheet,
  Receipt,
  Sparkles,
  Tag,
} from 'lucide-react';
import type { ProductSlug } from '@/data/ofertas';

interface ProductIconProps {
  slug: ProductSlug;
  className?: string;
}

export function ProductIcon({ slug, className = 'h-4 w-4' }: ProductIconProps) {
  switch (slug) {
    case 'manual':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'salario':
      return <Clock className={className} aria-hidden="true" />;
    case 'recibos':
      return <Receipt className={className} aria-hidden="true" />;
    case 'meu-ir':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'central':
      return <Compass className={className} aria-hidden="true" />;
    case 'vendas':
      return <Tag className={className} aria-hidden="true" />;
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

export function SalroMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1c.9 6.2 4.8 10.1 11 11-6.2.9-10.1 4.8-11 11-.9-6.2-4.8-10.1-11-11C7.2 11.1 11.1 7.2 12 1z"
        fill="#CD9264"
      />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function YoutubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

