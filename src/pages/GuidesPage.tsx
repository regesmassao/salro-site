import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  FileText,
  Landmark,
  Plane,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GUIDES } from '@/data/guides';

const GUIDE_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'documentos-nisei-japao': FileText,
  'documentos-sansei-japao': FileText,
  'yonsei-apoiador-japao': UserCheck,
  'working-holiday-japao-curriculo': Plane,
  'custo-ate-primeiro-salario-japao': Wallet,
  'juminzei-segundo-ano-japao': Landmark,
};

export function GuidesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 space-y-10">
      <header className="space-y-4">
        <p className="text-sm font-medium text-brand">Guia gratuito</p>
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Guia: por onde começar
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Seis guias gratuitos, um por dor real de quem está vindo morar e trabalhar no Japão.
          Toque no seu caso:
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {GUIDES.map((guide, index) => {
          const Icon = GUIDE_ICON_MAP[guide.slug] ?? FileText;
          return (
            <Link key={guide.slug} to={`/guia/${guide.slug}`} className="group block">
              <Card className="transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)]">
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5 min-w-0">
                      <p className="font-mono text-xs text-muted-foreground tabular-nums">
                        0{index + 1} · {guide.shortLabel}
                      </p>
                      <CardTitle className="text-xl">{guide.title}</CardTitle>
                      <CardDescription className="text-[15px]">
                        {guide.cardDescription}
                      </CardDescription>
                    </div>
                  </div>
                  <ChevronRight
                    className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="pt-2">
        <a
          href="https://regesmassao.github.io/salro-manual/?origem=busca-guia"
          rel="noopener"
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-7 py-3 text-base font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92 sm:w-auto"
        >
          <span>Descobrir meu caminho grátis</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
