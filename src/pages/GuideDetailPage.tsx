import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';
import { InstagramIcon } from '@/components/ProductIcon';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { getGuideBySlug } from '@/data/guides';

export function GuideDetailPage() {
  const { slug = '' } = useParams();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-foreground">Guia não encontrado</h1>
        <Link to="/guia" className="inline-flex items-center gap-1.5 text-sm underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para o Guia gratuito</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 space-y-10">
      <Link
        to="/guia"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Todos os guias gratuitos</span>
      </Link>

      <header className="space-y-4">
        <p className="text-sm font-medium text-brand">Guia gratuito · {guide.shortLabel}</p>
        <h1 className="font-display text-4xl font-bold leading-[1.12] text-foreground">
          {guide.title}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">{guide.lead}</p>
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-foreground">
          A ordem certa, passo a passo
        </h2>
        <ol className="divide-y divide-border rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
          {guide.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-4 p-5 text-[15px] leading-relaxed">
              <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground pt-1">
                0{index + 1}
              </span>
              <span className="text-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-5 text-sm text-foreground leading-relaxed">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <p className="font-medium">{guide.warning}</p>
      </div>

      <section className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] space-y-4">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Descubra o seu caminho em 2 minutos
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          O diagnóstico gratuito da Salro mostra qual caminho é o seu, onde está o bloqueio e qual
          documento juntar primeiro — sem promessa de visto, com base nas fontes oficiais.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={guide.diagnosticUrl}
            rel="noopener"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92"
          >
            <span>Fazer o diagnóstico grátis</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.instagram.com/regesmassao/"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Falar comigo no Instagram</span>
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-foreground">Perguntas frequentes</h2>
        <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-5 shadow-[var(--shadow-card)]">
          {guide.faqs.map((faq, idx) => (
            <AccordionItem key={faq.question} value={`gfaq-${idx}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-6">
        Conteúdo informativo baseado em fontes oficiais japonesas consultadas em dezembro de 2026 e
        experiência real de brasileiro morando no Japão. Não é promessa de visto nem substitui
        consulado, imigração ou profissional. Confira sempre a regra atual na fonte oficial.
      </p>
    </article>
  );
}
