import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, HelpCircle, Home, Search, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ProductIcon } from '@/components/ProductIcon';
import { PRODUCTS } from '@/data/products';
import { GUIDES } from '@/data/guides';
import { brl, normalizeText, PRECOS_CENTAVOS } from '@/data/ofertas';

export function NotFoundPage() {
  const [query, setQuery] = useState('');

  const searchableItems = useMemo(() => {
    const productItems = PRODUCTS.map((p) => ({
      title: p.slug === 'manual' ? 'Manual completo' : `Salro ${p.name}`,
      subtitle: p.tagline,
      price: brl(PRECOS_CENTAVOS[p.slug]),
      to: `/${p.slug}`,
      slug: p.slug,
      accent: p.accent,
      kind: 'produto' as const,
    }));
    const guideItems = GUIDES.map((g) => ({
      title: g.shortLabel,
      subtitle: g.shortHint,
      price: 'Grátis',
      to: `/guia/${g.slug}`,
      slug: 'manual' as const,
      accent: '#14509B',
      kind: 'guia' as const,
    }));
    return [...productItems, ...guideItems];
  }, []);

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) return [];
    return searchableItems.filter((item) =>
      normalizeText(`${item.title} ${item.subtitle}`).includes(q)
    );
  }, [query, searchableItems]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 space-y-8">
      <div className="space-y-3 text-center">
        <p className="font-display text-sm font-semibold text-brand">Página não encontrada (404)</p>
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Esse endereço não existe ou foi digitado errado
        </h1>
        <p className="mx-auto max-w-xl text-base text-muted-foreground leading-relaxed">
          Não se preocupe: nada foi perdido e nada foi cobrado. Busque o que você precisa ou toque
          em um dos produtos abaixo.
        </p>
      </div>

      {/* Search bar */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar produto ou guia (ex.: manual, salário, documentos)…"
            aria-label="Buscar produto ou guia"
            className="pl-11 pr-11 shadow-xs"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpar busca"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {query.trim() && (
          <Card>
            <CardContent className="p-2">
              {filtered.length === 0 ? (
                <p className="p-4 text-center text-sm text-muted-foreground">
                  Nenhum resultado para “{query}”. Tente “manual”, “salário” ou “recibos”.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {filtered.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="flex items-center justify-between gap-3 rounded-lg px-4 py-3 transition-colors hover:bg-accent/60"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                            style={{ backgroundColor: item.accent }}
                            aria-hidden="true"
                          >
                            {item.kind === 'guia' ? (
                              <Compass className="h-4 w-4" />
                            ) : (
                              <ProductIcon slug={item.slug} className="h-4 w-4" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 font-display text-sm font-semibold tabular-nums tracking-tight text-muted-foreground">
                          {item.price}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Primary recovery buttons */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Link
          to="/"
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para o início</span>
        </Link>
        <Link
          to="/guia"
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
        >
          <BookOpen className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span>Guia gratuito</span>
        </Link>
        <Link
          to="/faq"
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
        >
          <HelpCircle className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span>Perguntas frequentes</span>
        </Link>
      </div>

      {/* Products list */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-foreground">Produtos Salro</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              to={`/${product.slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)] transition-colors hover:border-foreground/25 hover:bg-accent/50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                  style={{ backgroundColor: product.accent }}
                >
                  <ProductIcon slug={product.slug} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {product.slug === 'manual' ? 'Manual completo' : `Salro ${product.name}`}
                  </p>
                  <p className="font-display text-sm font-bold tabular-nums tracking-tight text-muted-foreground">
                    {brl(PRECOS_CENTAVOS[product.slug])}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
