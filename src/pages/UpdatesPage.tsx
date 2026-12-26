import React, { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { UPDATE_GROUPS } from '@/data/updates';

export function UpdatesPage() {
  const [selectedGroup, setSelectedGroup] = useState<string>('todos');

  const visibleGroups =
    selectedGroup === 'todos'
      ? UPDATE_GROUPS
      : UPDATE_GROUPS.filter((group) => group.id === selectedGroup);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 space-y-10">
      <header className="space-y-4">
        <p className="text-sm font-medium text-brand">Registro de versões</p>
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Atualizações dos apps
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
          Aqui ficam as atualizações dos apps que foram testadas e verificadas de verdade — com a
          descrição completa do que mudou, do que melhorou e do que foi corrigido, em linguagem
          simples.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Idiomas:</strong> hoje o Salro Salário já fala
          português, japonês, inglês, vietnamita e nepalês. Os demais apps estão em português e
          recebem novos idiomas gradualmente.
        </p>
      </header>

      <div className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground leading-relaxed shadow-[var(--shadow-card)]">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="space-y-2">
          <p className="font-semibold text-foreground">Antes de voltar de versão, saiba:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-foreground">Seus dados:</strong> faça backup antes de trocar,
              pois o formato dos dados evolui junto com o app.
            </li>
            <li>
              <strong className="text-foreground">Nuvem:</strong> as pontes de backup são mantidas
              compatíveis com versões anteriores.
            </li>
          </ul>
        </div>
      </div>

      {/* Functional app filter bar */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Filtrar atualizações por aplicativo"
      >
        <button
          type="button"
          aria-pressed={selectedGroup === 'todos'}
          onClick={() => setSelectedGroup('todos')}
          className={`inline-flex min-h-[38px] items-center rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
            selectedGroup === 'todos'
              ? 'border-primary bg-primary text-primary-foreground shadow-xs'
              : 'border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
          }`}
        >
          Todos os apps
        </button>
        {UPDATE_GROUPS.map((group) => {
          const active = selectedGroup === group.id;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedGroup(group.id)}
              className={`inline-flex min-h-[38px] items-center rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                  : 'border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              {group.name}
            </button>
          );
        })}
      </div>

      <div className="space-y-12">
        {visibleGroups.map((group) => (
          <section key={group.id} id={group.id} className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-3 w-3 rounded-sm shrink-0"
                style={{ backgroundColor: group.accent }}
                aria-hidden="true"
              />
              <h2 className="font-display text-2xl font-bold text-foreground">{group.name}</h2>
            </div>

            <Accordion
              type="multiple"
              defaultValue={group.releases[0] ? [`${group.id}-0`] : []}
              className="rounded-xl border border-border bg-card px-5 shadow-[var(--shadow-card)]"
            >
              {group.releases.map((release, idx) => (
                <AccordionItem key={release.version} value={`${group.id}-${idx}`}>
                  <AccordionTrigger>
                    <div className="flex flex-wrap items-center gap-2 text-left">
                      <span>{release.version}</span>
                      {release.recommended && (
                        <span className="text-xs font-medium text-brand">· recomendada</span>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-5">
                    {release.sections.map((section) => (
                      <div key={section.heading} className="space-y-2">
                        <p className="text-sm font-semibold text-foreground">{section.heading}</p>
                        <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground leading-relaxed">
                          {section.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {release.entryUrl && release.entryLabel && (
                      <a
                        href={release.entryUrl}
                        rel="noopener"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
                      >
                        <span>{release.entryLabel}</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
      </div>
    </div>
  );
}
