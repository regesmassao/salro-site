import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { TRUST_PAGES, type TrustPageData } from '@/data/trust';

interface TrustPageProps {
  slug: TrustPageData['slug'];
}

export function TrustPage({ slug }: TrustPageProps) {
  const page = TRUST_PAGES[slug];

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 space-y-10">
      <header className="space-y-4">
        <p className="text-sm font-medium text-brand">{page.kicker}</p>
        <h1 className="font-display text-4xl font-bold leading-[1.12] text-foreground sm:text-5xl">
          {page.title}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">{page.lead}</p>
      </header>

      <div className="rounded-xl border border-border bg-card p-5 text-[15px] leading-relaxed text-foreground shadow-[var(--shadow-card)]">
        <strong>{page.summaryLabel}</strong> {page.summaryText}
      </div>

      <div className="space-y-8">
        {page.sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="text-[15px] text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground leading-relaxed">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">{page.updatedAt}</p>

      {slug === 'quem-faz' && (
        <section className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] space-y-4">
          <h2 className="font-display text-xl font-bold text-foreground">Contato direto</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Responsável:</strong> Reges Massao. Para dúvidas
            antes de comprar ou suporte depois da compra, use o canal de suporte dentro do próprio
            produto ou fale diretamente nas redes oficiais abaixo:
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/regesmassao"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
            >
              <span>Instagram @regesmassao</span>
            </a>
            <a
              href="https://www.youtube.com/@regesivp"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
            >
              <span>YouTube @regesivp</span>
            </a>
          </div>
        </section>
      )}

      <nav
        className="flex flex-wrap gap-2.5 border-t border-border pt-6 text-sm"
        aria-label="Páginas de confiança da Salro"
      >
        {[
          { to: '/privacidade', label: 'Privacidade' },
          { to: '/termos', label: 'Termos de uso' },
          { to: '/seguranca', label: 'Segurança' },
          { to: '/quem-faz', label: 'Quem faz' },
          { to: '/faq', label: 'Dúvidas frequentes' },
        ].map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="inline-flex min-h-[40px] items-center rounded-lg border border-border bg-card px-4 py-2 font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Voltar ao início</span>
      </Link>
    </article>
  );
}
