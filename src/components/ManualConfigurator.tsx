import React, { useState } from 'react';
import { Check, Pencil, ShoppingBag } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ProductIcon } from '@/components/ProductIcon';
import { SlideToConfirm } from '@/components/SlideToConfirm';
import { useBag } from '@/context/BagContext';
import {
  COMBOS,
  COMBO_APP_ORDER,
  PRECOS_CENTAVOS,
  brl,
  type AppSlug,
  type Platform,
} from '@/data/ofertas';

interface OptionalStep {
  slug: 'salario' | 'recibos' | 'meu-ir';
  step: number;
  name: string;
  question: string;
  description: string;
  accent: string;
}

const OPTIONAL_STEPS: OptionalStep[] = [
  {
    slug: 'salario',
    step: 2,
    name: 'Salro Salário',
    question: 'quanto ganho',
    description:
      'Suas horas e seu salário mês a mês, fiel ao holerite, com a porcentagem de cada desconto.',
    accent: '#CD9264',
  },
  {
    slug: 'recibos',
    step: 3,
    name: 'Salro Recibos',
    question: 'pra onde foi',
    description:
      'Foto do recibo lida e conferida por você; o mês fecha por categoria, com porcentagem.',
    accent: '#B45309',
  },
  {
    slug: 'meu-ir',
    step: 4,
    name: 'Salro Meu IR',
    question: 'quanto tenho',
    description:
      'Patrimônio Brasil + Japão em um retrato só, R$ e ¥ separados, declaração ano a ano.',
    accent: '#0B7A55',
  },
];

function SelectionIndicator({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
        checked
          ? 'border-brand bg-brand text-brand-foreground'
          : 'border-muted-foreground/45 bg-background text-transparent'
      }`}
    >
      <Check className="h-3.5 w-3.5 stroke-[3]" />
    </span>
  );
}

export function ManualConfigurator() {
  const { bag, setManualCombo, showToast, openSheet } = useBag();
  const [selected, setSelected] = useState<Array<'salario' | 'recibos' | 'meu-ir'>>(() =>
    bag.manual
      ? (bag.apps.filter((a) =>
          (COMBO_APP_ORDER as readonly AppSlug[]).includes(a)
        ) as Array<'salario' | 'recibos' | 'meu-ir'>)
      : []
  );
  const [platform, setPlatform] = useState<Platform | null>(bag.plataforma);
  const [highlighted, setHighlighted] = useState<string | null>(null);

  const orderedSelected = COMBO_APP_ORDER.filter((slug) =>
    selected.includes(slug as 'salario' | 'recibos' | 'meu-ir')
  ) as Array<'salario' | 'recibos' | 'meu-ir'>;

  const total =
    PRECOS_CENTAVOS.manual +
    orderedSelected.reduce((sum, slug) => sum + PRECOS_CENTAVOS[slug], 0);

  const toggleOption = (slug: 'salario' | 'recibos' | 'meu-ir', include: boolean) => {
    setSelected((prev) => {
      if (include && !prev.includes(slug)) return [...prev, slug];
      if (!include && prev.includes(slug)) return prev.filter((item) => item !== slug);
      return prev;
    });
  };

  const scrollToStep = (slug: string) => {
    const el = document.getElementById(`passo-${slug}`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setHighlighted(slug);
    window.setTimeout(() => setHighlighted(null), 1600);
  };

  const handleSaveToBag = () => {
    setManualCombo(orderedSelected, platform);
    showToast('Adicionado à sacola — você ainda não pagou');
    openSheet('sacola');
  };

  const comboKey = orderedSelected.join('+');
  const checkoutUrl = platform ? COMBOS[comboKey]?.[platform] : undefined;
  const selectedNames = orderedSelected.map(
    (slug) => OPTIONAL_STEPS.find((s) => s.slug === slug)?.name.replace('Salro ', '') ?? slug
  );

  const handleCheckout = () => {
    if (!checkoutUrl) return;
    // Save user's intentional choice only when proceeding to checkout
    setManualCombo(orderedSelected, platform);
    window.location.href = checkoutUrl;
  };

  const instruction = !platform
    ? 'Escolha Hotmart ou Kiwify acima para liberar o botão de pagamento.'
    : selectedNames.length > 0
      ? `Seu combo já vai pronto: Manual + ${selectedNames
          .join(', ')
          .replace(/, ([^,]*)$/, ' e $1')}. Na tela da ${platform} não precisa marcar nada: confira se o total ficou ${brl(total)} e pague. Se ficar diferente, não pague.`
      : `Na tela da ${platform} não precisa marcar nada: confira se o total ficou ${brl(total)} e pague.`;

  return (
    <Card id="montar-pedido" className="scroll-mt-28 overflow-hidden">
      <CardHeader className="border-b border-border bg-muted/40">
        <CardTitle className="text-2xl">Monte seu pedido, passo a passo</CardTitle>
        <CardDescription className="text-base">
          Você escolhe uma coisa de cada vez, o total muda na hora, e nada é adicionado ou cobrado
          sem você tocar no botão.
        </CardDescription>
        <nav
          className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 text-sm font-medium text-muted-foreground"
          aria-label="Passos do pedido"
        >
          <a href="#passo-manual" className="inline-flex items-center gap-1 text-foreground hover:opacity-80">
            <Check className="h-4 w-4 text-brand" aria-hidden="true" />
            <span>1. Manual</span>
          </a>
          <span aria-hidden="true">·</span>
          {OPTIONAL_STEPS.map((opt) => {
            const on = selected.includes(opt.slug);
            return (
              <React.Fragment key={opt.slug}>
                <a
                  href={`#passo-${opt.slug}`}
                  className={`inline-flex items-center gap-1 transition-colors hover:text-foreground ${
                    on ? 'text-foreground' : ''
                  }`}
                >
                  {on && <Check className="h-4 w-4 text-brand" aria-hidden="true" />}
                  <span>
                    {opt.step}. {opt.name.replace('Salro ', '')}
                  </span>
                </a>
                <span aria-hidden="true">·</span>
              </React.Fragment>
            );
          })}
          <a href="#resumo-pedido" className="hover:text-foreground transition-colors">
            5. Pagar
          </a>
        </nav>
      </CardHeader>

      <CardContent className="space-y-8 p-6 sm:p-8">
        {/* Step 1: Manual (included) */}
        <fieldset id="passo-manual" className="space-y-3 scroll-mt-24">
          <legend className="flex items-center gap-3 font-display text-lg font-semibold text-foreground">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white shadow-xs">
              <ProductIcon slug="manual" className="h-4 w-4" />
            </span>
            <span>1. Manual completo</span>
          </legend>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Os 12 capítulos, Etapa 1 e capítulo 1 grátis antes de comprar. Este é o produto
            principal deste pedido.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-brand bg-brand/[0.06] dark:bg-brand/[0.12] px-4 py-4">
            <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
              <SelectionIndicator checked={true} />
              <span>Incluído no pedido · primeiros 100 (depois R$ 997)</span>
            </div>
            <span className="font-display text-lg font-bold tabular-nums tracking-tight text-foreground">
              {brl(PRECOS_CENTAVOS.manual)}
            </span>
          </div>
        </fieldset>

        <Separator />

        {/* Steps 2-4: Optional combo apps with crystal-clear selected vs unselected states */}
        {OPTIONAL_STEPS.map((opt) => {
          const isIncluded = selected.includes(opt.slug);
          const isHi = highlighted === opt.slug;
          return (
            <fieldset
              key={opt.slug}
              id={`passo-${opt.slug}`}
              className={`space-y-3 scroll-mt-24 rounded-xl transition-colors ${
                isHi ? 'bg-accent/60 p-3 -m-3' : ''
              }`}
            >
              <legend className="flex items-center gap-3 font-display text-lg font-semibold text-foreground">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-xs"
                  style={{ backgroundColor: opt.accent }}
                >
                  <ProductIcon slug={opt.slug} className="h-4 w-4" />
                </span>
                <span>
                  {opt.step}. Quer adicionar o {opt.name}?
                </span>
              </legend>
              <p className="text-sm font-medium text-muted-foreground">Pergunta que ele responde: {opt.question}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{opt.description}</p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`flex min-h-[82px] cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition-colors focus-within:ring-2 focus-within:ring-brand focus-within:ring-offset-2 ${
                    isIncluded
                      ? 'border-2 border-brand bg-brand/[0.09] dark:bg-brand/[0.16] shadow-xs'
                      : 'border border-border bg-card hover:bg-muted/50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`app-${opt.slug}`}
                    value="sim"
                    checked={isIncluded}
                    onChange={() => toggleOption(opt.slug, true)}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-3">
                    <SelectionIndicator checked={isIncluded} />
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        Sim, adicionar
                      </p>
                      <p
                        className={`text-sm ${
                          isIncluded ? 'font-semibold text-brand' : 'text-muted-foreground'
                        }`}
                      >
                        {isIncluded ? 'Selecionado neste pedido' : `${opt.name} entra no pedido`}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-display text-base font-bold tabular-nums tracking-tight text-foreground">
                    + {brl(PRECOS_CENTAVOS[opt.slug])}
                  </span>
                </label>

                <label
                  className={`flex min-h-[82px] cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition-colors focus-within:ring-2 focus-within:ring-brand focus-within:ring-offset-2 ${
                    !isIncluded
                      ? 'border-2 border-brand bg-brand/[0.09] dark:bg-brand/[0.16] shadow-xs'
                      : 'border border-border bg-card hover:bg-muted/50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`app-${opt.slug}`}
                    value="nao"
                    checked={!isIncluded}
                    onChange={() => toggleOption(opt.slug, false)}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-3">
                    <SelectionIndicator checked={!isIncluded} />
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        Não, agora não
                      </p>
                      <p
                        className={`text-sm ${
                          !isIncluded ? 'font-semibold text-brand' : 'text-muted-foreground'
                        }`}
                      >
                        {!isIncluded ? 'Selecionado (sem este app)' : 'Não entra neste pedido'}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-display text-base font-semibold tabular-nums tracking-tight text-muted-foreground">
                    R$ 0
                  </span>
                </label>
              </div>
            </fieldset>
          );
        })}

        <Separator />

        {/* Live Total Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-muted/50 px-5 py-4"
          aria-live="polite"
        >
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Total do pedido · pagamento único (você ainda não pagou)
            </p>
            <p className="font-display text-3xl font-bold tabular-nums tracking-tight text-foreground">
              {brl(total)}
            </p>
          </div>
          <a
            href="#resumo-pedido"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-accent"
          >
            Ver resumo ↓
          </a>
        </div>

        {/* Step 5: Summary & Checkout */}
        <section id="resumo-pedido" className="space-y-6 scroll-mt-24" aria-label="Resumo do pedido">
          <div>
            <h4 className="font-display text-xl font-semibold text-foreground">
              5. Resumo do seu pedido
            </h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Confira e altere o que quiser. O total abaixo é o valor que deve aparecer na tela de
              pagamento.
            </p>
          </div>

          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-sm">
              <div className="min-w-0">
                <p className="font-semibold text-foreground">Manual completo</p>
                <p className="text-sm text-muted-foreground">Incluído · principal</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="hidden w-20 items-center gap-2 sm:flex">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-brand"
                      style={{ width: `${Math.round((PRECOS_CENTAVOS.manual / total) * 100)}%` }}
                    />
                  </div>
                </div>
                <span className="w-10 text-right font-display text-xs font-medium tabular-nums text-muted-foreground">
                  {Math.round((PRECOS_CENTAVOS.manual / total) * 100)}%
                </span>
                <span className="w-24 text-right font-display text-base font-semibold tabular-nums tracking-tight text-foreground">
                  {brl(PRECOS_CENTAVOS.manual)}
                </span>
              </div>
            </li>

            {OPTIONAL_STEPS.map((opt) => {
              const inside = selected.includes(opt.slug);
              const value = inside ? PRECOS_CENTAVOS[opt.slug] : 0;
              const pct = total > 0 ? Math.round((value / total) * 100) : 0;
              return (
                <li
                  key={opt.slug}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-sm"
                >
                  <div className="min-w-0">
                    <p
                      className={`font-semibold ${inside ? 'text-foreground' : 'text-muted-foreground'}`}
                    >
                      {opt.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{inside ? 'Incluído' : 'Não incluído'}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden w-20 items-center gap-2 sm:flex">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: opt.accent }}
                        />
                      </div>
                    </div>
                    <span className="w-10 text-right font-display text-xs font-medium tabular-nums text-muted-foreground">
                      {pct}%
                    </span>
                    <span
                      className={`w-24 text-right font-display text-base tabular-nums tracking-tight ${
                        inside ? 'font-semibold text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {brl(value)}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => scrollToStep(opt.slug)}
                      className="h-9 gap-1 px-2.5 text-xs"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Alterar</span>
                    </Button>
                  </div>
                </li>
              );
            })}

            <li className="flex items-center justify-between bg-muted/60 px-4 py-4 font-semibold">
              <span className="text-foreground">Total · 100%</span>
              <span className="font-display text-2xl font-bold tabular-nums tracking-tight text-foreground">
                {brl(total)}
              </span>
            </li>
          </ul>

          <fieldset id="passo-plataforma" className="space-y-3">
            <legend className="font-display text-lg font-semibold text-foreground">
              Onde você quer pagar?
            </legend>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Mesmo pedido e mesmo preço nas duas. Escolha uma opção: Pix e cartão no Brasil,
              garantia de 7 dias.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(['Hotmart', 'Kiwify'] as Platform[]).map((plat) => {
                const active = platform === plat;
                return (
                  <label
                    key={plat}
                    className={`flex min-h-[78px] cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition-colors focus-within:ring-2 focus-within:ring-brand focus-within:ring-offset-2 ${
                      active
                        ? 'border-2 border-brand bg-brand/[0.09] dark:bg-brand/[0.16] shadow-xs'
                        : 'border border-border bg-card hover:bg-muted/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="plataforma"
                      value={plat}
                      checked={active}
                      onChange={() => setPlatform(plat)}
                      className="sr-only"
                    />
                    <div className="flex items-center gap-3">
                      <SelectionIndicator checked={active} />
                      <div>
                        <p className="text-base font-semibold text-foreground">{plat}</p>
                        <p
                          className={`text-sm ${
                            active ? 'font-semibold text-brand' : 'text-muted-foreground'
                          }`}
                        >
                          {active ? `Selecionado: ${plat}` : `Toque para escolher ${plat}`}
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-base font-bold tabular-nums tracking-tight text-foreground">
                      {brl(total)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <p
            className="rounded-xl border border-border bg-muted/40 p-4 text-sm text-foreground leading-relaxed"
            aria-live="polite"
          >
            {instruction}
          </p>

          <SlideToConfirm
            disabled={!platform}
            label={
              platform
                ? `Pagar na ${platform} — ${brl(total)}`
                : 'Escolha Hotmart ou Kiwify acima'
            }
            touchLabel={
              platform
                ? `Pagar na ${platform} — ${brl(total)}`
                : 'Escolha Hotmart ou Kiwify acima'
            }
            onConfirm={handleCheckout}
          />

          <div className="flex flex-col items-center gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={handleSaveToBag}
              className="w-full sm:w-auto gap-2"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Salvar na sacola para decidir depois</span>
            </Button>
            <p className="text-center text-sm text-muted-foreground leading-relaxed">
              Depois da compra, chega um e-mail da Salro: toque em “Entrar no Manual agora” e abre
              liberado, sem digitar senha. Garantia de 7 dias.
            </p>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
