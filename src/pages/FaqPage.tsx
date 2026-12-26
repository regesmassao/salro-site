import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FAQ_ITEMS } from '@/data/faq';
import { normalizeText } from '@/data/ofertas';

const QUICK_TOPICS = [
  { label: 'Todos', value: '' },
  { label: 'Pix', value: 'pix' },
  { label: 'Senha', value: 'senha' },
  { label: 'Garantia', value: 'garantia' },
  { label: 'Celular', value: 'celular' },
  { label: 'Combo', value: 'combo' },
];

export function FaqPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) =>
      normalizeText(`${item.question} ${item.answer}`).includes(q)
    );
  }, [query]);

  const openValues = query.trim() ? filtered.map((_, i) => `faq-${i}`) : undefined;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 space-y-8">
      <header className="space-y-4">
        <p className="text-sm font-medium text-brand">Dúvidas frequentes</p>
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Perguntou, respondeu.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Digite uma palavra — com ou sem acento — ou toque em um tema abaixo:
        </p>

        <div className="relative pt-2">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex.: pix, senha, garantia, celular…"
            aria-label="Buscar nas dúvidas"
            className="pl-11 pr-24 shadow-xs"
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 mt-1 h-8 -translate-y-1/2 gap-1 px-2 text-xs"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpar</span>
            </Button>
          )}
        </div>

        {/* Interactive segmented topic filter bar */}
        <div
          className="flex flex-wrap items-center gap-1.5 pt-1"
          role="group"
          aria-label="Filtrar dúvidas por tema"
        >
          {QUICK_TOPICS.map((topic) => {
            const active = normalizeText(query.trim()) === topic.value;
            return (
              <button
                key={topic.label}
                type="button"
                aria-pressed={active}
                onClick={() => setQuery(topic.value)}
                className={`inline-flex min-h-[38px] items-center rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                    : 'border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
              >
                {topic.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-muted-foreground" aria-live="polite">
          {query.trim()
            ? `${filtered.length} ${filtered.length === 1 ? 'dúvida encontrada' : 'dúvidas encontradas'}`
            : `${FAQ_ITEMS.length} dúvidas respondidas`}
        </p>
      </header>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center shadow-[var(--shadow-card)] space-y-3">
          <p className="text-sm text-muted-foreground">
            Nada com essa palavra. Tente “pix”, “senha” ou “garantia” — ou limpe a busca para ver
            tudo.
          </p>
          <Button type="button" variant="outline" size="sm" onClick={() => setQuery('')}>
            Limpar busca
          </Button>
        </div>
      ) : (
        <Accordion
          type="multiple"
          value={openValues}
          className="rounded-xl border border-border bg-card px-5 shadow-[var(--shadow-card)]"
        >
          {filtered.map((item, idx) => (
            <AccordionItem key={item.question} value={`faq-${idx}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent className="space-y-2">
                <p>{item.answer}</p>
                {item.linkTo && item.linkLabel && (
                  <p>
                    <Link
                      to={item.linkTo}
                      className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                    >
                      {item.linkLabel}
                    </Link>
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
        <Link
          to="/#apps"
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Ver os produtos da Salro</span>
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">
          ·
        </span>
        <Link
          to="/manual#montar-pedido"
          className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
        >
          Montar meu pedido
        </Link>
      </div>
    </div>
  );
}
