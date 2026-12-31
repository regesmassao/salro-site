import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Landmark,
  Plane,
  Play,
  ShieldCheck,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { InstagramIcon, ProductIcon, YoutubeIcon } from '@/components/ProductIcon';
import { ProductImage } from '@/components/ProductImage';
import { useBag } from '@/context/BagContext';
import { PRECOS_CENTAVOS, brl, brlShort } from '@/data/ofertas';
import { PRODUCTS, type ProductData } from '@/data/products';
import { GUIDES, type GuideItem } from '@/data/guides';

const GUIDE_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'documentos-nisei-japao': FileText,
  'documentos-sansei-japao': FileText,
  'yonsei-apoiador-japao': UserCheck,
  'working-holiday-japao-curriculo': Plane,
  'custo-ate-primeiro-salario-japao': Wallet,
  'juminzei-segundo-ano-japao': Landmark,
};

const COMBO_BREAKDOWN = [
  { label: 'Manual completo', pct: 51.7, pctLabel: '51,7%', value: PRECOS_CENTAVOS.manual, color: '#E60012' },
  { label: 'Salro Salário', pct: 13.0, pctLabel: '13,0%', value: PRECOS_CENTAVOS.salario, color: '#CD9264' },
  { label: 'Salro Recibos', pct: 15.7, pctLabel: '15,7%', value: PRECOS_CENTAVOS.recibos, color: '#B45309' },
  { label: 'Salro Meu IR', pct: 19.6, pctLabel: '19,6%', value: PRECOS_CENTAVOS['meu-ir'], color: '#0B7A55' },
];

function ProductGridCard({ product }: { product: ProductData }) {
  const buyTarget = `/${product.slug}#comprar`;
  return (
    <Card className="group flex flex-col overflow-hidden transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-muted">
        <ProductImage
          src={product.coverImage}
          alt={product.coverAlt}
          slug={product.slug}
          title={product.name}
          accent={product.accent}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <CardHeader className="flex-1 gap-2.5">
        <div className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
            style={{ backgroundColor: product.accent }}
          >
            <ProductIcon slug={product.slug} className="h-3.5 w-3.5" />
          </span>
          <span className="truncate">{product.kicker}</span>
        </div>
        <CardTitle className="text-xl">{product.name}</CardTitle>
        <CardDescription className="text-base leading-relaxed">
          {product.tagline}
        </CardDescription>
      </CardHeader>

      <div className="px-6 pb-4">
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-foreground">
          <span className="font-display text-2xl font-bold tabular-nums tracking-tight">
            {brlShort(PRECOS_CENTAVOS[product.slug])}
          </span>
          <span className="text-sm text-muted-foreground">{product.priceNote}</span>
        </p>
      </div>

      <CardFooter className="grid grid-cols-2 gap-2.5 border-t border-border/70 bg-muted/25 p-4">
        <Link
          to={`/${product.slug}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent whitespace-nowrap"
        >
          <Play className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
          <span>Saiba mais</span>
        </Link>
        <Link
          to={buyTarget}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-90 whitespace-nowrap"
        >
          <span>Comprar</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}

export function HomePage() {
  const { showToast } = useBag();
  const [selectedGuide, setSelectedGuide] = useState<GuideItem | null>(null);
  const [copied, setCopied] = useState(false);

  const manualProduct = PRODUCTS.find((p) => p.slug === 'manual')!;
  const comboProducts = PRODUCTS.filter(
    (p) => p.slug === 'salario' || p.slug === 'recibos' || p.slug === 'meu-ir'
  );
  const independentProducts = PRODUCTS.filter(
    (p) => p.slug === 'central' || p.slug === 'vendas'
  );
  const comboSum =
    PRECOS_CENTAVOS.manual +
    PRECOS_CENTAVOS.salario +
    PRECOS_CENTAVOS.recibos +
    PRECOS_CENTAVOS['meu-ir'];

  const handleCopyLink = async () => {
    const url = window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      showToast('Link copiado');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Copie o endereço na barra do navegador');
    }
  };

  return (
    <div>
      {/* Hero Section: Product + Price + Proof + Free Entry visible above the fold */}
      <section id="inicio" className="relative overflow-hidden border-b border-border/70">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center gap-5 lg:col-span-7">
              <p className="text-sm font-semibold text-brand">
                Manual do Brasileiro no Japão · passo a passo real
              </p>
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
                Seu caminho para o Japão, sem perrengue
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
                Do embarque aos primeiros 5 anos, na ordem certa. Comece pelo diagnóstico gratuito ou
                conheça o Manual completo de 12 capítulos — sem promessa milagrosa.
              </p>

              {/* Inline price + proof above the fold */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
                <span className="font-display text-3xl font-bold tabular-nums tracking-tight text-foreground">
                  {brl(PRECOS_CENTAVOS.manual)}
                </span>
                <span className="text-sm text-muted-foreground">
                  Manual completo · pagamento único (primeiros 100 · depois R$ 997,00)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/manual#montar-pedido"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-brand px-7 py-3 text-base font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92 whitespace-nowrap shrink-0"
                >
                  <span>Ver Manual completo — R$ 197,00</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/guia"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-base font-medium text-foreground shadow-xs transition-colors hover:bg-accent whitespace-nowrap shrink-0"
                >
                  <span>Guia gratuito</span>
                </Link>
              </div>

              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm text-muted-foreground">
                <span>Pix e cartão no Brasil</span>
                <span aria-hidden="true">·</span>
                <span>Garantia de 7 dias</span>
                <span aria-hidden="true">·</span>
                <span>Um toque e já abre, sem senha</span>
              </p>
              <p className="text-sm text-muted-foreground">
                Quer começar grátis?{' '}
                <a
                  href="https://regesmassao.github.io/salro-manual/"
                  rel="noopener"
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Abrir Etapa 1 gratuita no app do Manual
                </a>
                .
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <Link
                to="/manual"
                className="group relative flex min-h-[260px] flex-1 flex-col justify-end overflow-hidden rounded-2xl border border-border bg-zinc-900 shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
              >
                <ProductImage
                  src={manualProduct.coverImage}
                  alt="Pagode tradicional no Japão ao entardecer"
                  slug="manual"
                  title="Manual no Japão"
                  accent={manualProduct.accent}
                  loading="eager"
                  fetchPriority="high"
                  className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/30 to-black/10"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col gap-1.5 p-6 text-white">
                  <p className="text-sm font-medium text-white/85">12 capítulos · conta Salro</p>
                  <p className="font-display text-2xl font-bold tracking-tight">
                    Manual no Japão — {brlShort(PRECOS_CENTAVOS.manual)}
                  </p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Etapa 1 e capítulo 1 grátis antes de pagar. Sem senha para decorar.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    <span>Ver o que vem dentro</span>
                    <ChevronRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>

              <a
                href="https://www.instagram.com/regesmassao"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-card)] transition-colors hover:border-foreground/25 hover:bg-accent/50"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-foreground truncate">
                      Dúvida antes de comprar?
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      Fale com o Reges no Instagram @regesmassao
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Free Guide Quick Selector */}
        <section id="guia" className="py-16 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Guia gratuito</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-foreground sm:text-4xl">
                Por onde começar
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Toque no seu caso para ler o resumo antes de abrir o guia completo:
              </p>
            </div>
            <Link
              to="/guia"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-80 whitespace-nowrap shrink-0"
            >
              <span>Ver o Guia completo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {GUIDES.map((guide, index) => {
              const Icon = GUIDE_ICON_MAP[guide.slug] ?? FileText;
              return (
                <button
                  key={guide.slug}
                  type="button"
                  onClick={() => setSelectedGuide(guide)}
                  className="group flex min-h-[172px] flex-col justify-between rounded-xl border border-border bg-card p-5 text-left shadow-[var(--shadow-card)] transition-[border-color,box-shadow,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)] cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-semibold text-muted-foreground tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-base font-semibold leading-snug text-foreground">
                        {guide.shortLabel}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {guide.shortHint}
                      </p>
                    </div>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    <span>Abrir resumo</span>
                    <ChevronRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Product Showcase: Featured Manual + Balanced Combo Trio + Independent Duo */}
        <section id="apps" className="border-t border-border py-16 sm:py-20 scroll-mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Produtos Salro</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-foreground sm:text-4xl">
                Ferramentas feitas para a vida real
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Pagamento único em real · garantia de 7 dias · ¥ e R$ sempre separados.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="gap-2 self-start sm:self-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                  <span>Link copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copiar link do site</span>
                </>
              )}
            </Button>
          </div>

          {/* Featured Product: Manual no Japão (full-width split card) */}
          <Card className="group mt-10 grid grid-cols-1 items-stretch overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)] lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r">
              <ProductImage
                src={manualProduct.coverImage}
                alt={manualProduct.coverAlt}
                slug="manual"
                title={manualProduct.name}
                accent={manualProduct.accent}
                className="lg:h-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                    style={{ backgroundColor: manualProduct.accent }}
                  >
                    <ProductIcon slug="manual" className="h-4 w-4" />
                  </span>
                  <span>{manualProduct.kicker}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {manualProduct.name}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {manualProduct.tagline}
                  </p>
                </div>
                <ul className="space-y-2 pt-1 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>Etapa 1 e capítulo 1 grátis antes de pagar</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>12 capítulos na ordem da chegada</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>Acesso direto pelo e-mail, sem decorar senha</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 border-t border-border/70 pt-5">
                <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-foreground">
                  <span className="font-display text-3xl font-bold tabular-nums tracking-tight">
                    {brlShort(PRECOS_CENTAVOS.manual)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {manualProduct.priceNote}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    to="/manual#montar-pedido"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92 whitespace-nowrap"
                  >
                    <span>Montar pedido</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/manual"
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    <span>Saiba mais</span>
                  </Link>
                </div>
              </div>
            </div>
          </Card>

          {/* Combo Trio: 3 symmetric cards */}
          <div className="mt-10 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-foreground">
                Apps do combo
              </h3>
              <p className="text-sm text-muted-foreground">
                Opcionais no pedido do Manual · também disponíveis separados
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {comboProducts.map((product) => (
                <ProductGridCard key={product.slug} product={product} />
              ))}
            </div>
          </div>

          {/* Independent Apps: 2 symmetric cards */}
          <div className="mt-12 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-foreground">
                Apps independentes
              </h3>
              <p className="text-sm text-muted-foreground">
                Fora do combo · pagamento próprio na Hotmart e na Kiwify
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {independentProducts.map((product) => (
                <ProductGridCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Combo Comparison Table */}
        <section id="combo" className="border-t border-border py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-sm font-medium text-muted-foreground">Combo, com a conta</p>
              <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                Montar o combo ou comprar separado?
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Sem desconto inventado: a soma é a mesma. A vantagem do combo é um pagamento só, com
                o total exato, sem remarcar nada na tela da plataforma — e um e-mail de acesso para
                tudo.
              </p>
              <ul className="space-y-3 pt-2 text-sm text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>
                    <strong className="text-foreground">Montando o combo:</strong> você escolhe passo
                    a passo, o total muda na hora e o pagamento já abre com tudo marcado certo.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>
                    <strong className="text-foreground">Comprando separado depois:</strong> os apps
                    Salário, Recibos e Meu IR entram no pagamento do Manual — deixar para depois pede
                    um novo processo de compra.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>
                    <strong className="text-foreground">Central (R$ 67,40) e Vendas (R$ 97,40):</strong>{' '}
                    ficam fora do combo e têm pagamento próprio na Hotmart e na Kiwify.
                  </span>
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  to="/manual#montar-pedido"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92"
                >
                  <span>Montar meu pedido</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/faq"
                  className="text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Dúvidas frequentes (FAQ)
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item do pedido</TableHead>
                    <TableHead className="w-[34%]">Participação</TableHead>
                    <TableHead className="text-right">Preço</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMBO_BREAKDOWN.map((row) => (
                    <TableRow key={row.label}>
                      <TableCell className="text-base font-medium">{row.label}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                            />
                          </div>
                          <span className="w-12 text-right font-display text-xs font-medium tabular-nums text-muted-foreground">
                            {row.pctLabel}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-display text-base font-semibold tabular-nums tracking-tight">
                        {brl(row.value)}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-muted/60 font-semibold hover:bg-muted/60">
                    <TableCell className="text-base">Combo completo · pagamento único</TableCell>
                    <TableCell className="text-right font-display text-xs font-semibold tabular-nums">
                      100%
                    </TableCell>
                    <TableCell className="text-right font-display text-lg font-bold tabular-nums tracking-tight">
                      {brl(comboSum)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </section>

        {/* About & Values */}
        <section id="sobre" className="border-t border-border py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-sm font-medium text-muted-foreground">Sobre</p>
              <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                Quem faz a Salro
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Um brasileiro comum que construiu a vida no Japão ao lado da esposa e decidiu
                documentar tudo: o que deu certo, o que deu errado e o que faria de novo. Nada aqui
                é promessa de enriquecimento — é tempo economizado.
              </p>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Transparência direta:</strong> estimativa
                  sempre rotulada como estimativa, garantia de 7 dias em todos os produtos.
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <Accordion
                type="single"
                collapsible
                className="rounded-xl border border-border bg-card px-5 shadow-[var(--shadow-card)]"
              >
                <AccordionItem value="missao">
                  <AccordionTrigger>Missão</AccordionTrigger>
                  <AccordionContent>
                    <p>
                      <strong className="text-foreground">Missão:</strong> ajudar pessoas a ganharem
                      tempo e clareza na vida real, transformando experiência vivida em ferramentas e
                      guias passo a passo.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="visao">
                  <AccordionTrigger>Visão</AccordionTrigger>
                  <AccordionContent>
                    <p>
                      <strong className="text-foreground">Visão:</strong> ser a referência de quem
                      constrói vida fora do seu país — e a prova documentada de que uma pessoa comum
                      constrói liberdade de tempo, de lugar e de dinheiro, e deixa um legado.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="valores">
                  <AccordionTrigger>Valores da Salro</AccordionTrigger>
                  <AccordionContent>
                    <ol className="list-decimal space-y-2 pl-5">
                      <li><strong className="text-foreground">Pessoas primeiro.</strong> Dinheiro é consequência de ajudar — e é ferramenta, nunca o objetivo.</li>
                      <li><strong className="text-foreground">Facilitar, não substituir.</strong> A vida real manda; a tecnologia ajuda.</li>
                      <li><strong className="text-foreground">Verdade nos números.</strong> Estimativa sempre rotulada como estimativa.</li>
                      <li><strong className="text-foreground">Errar, corrigir e documentar.</strong> Cada passo vira combustível do próximo produto.</li>
                      <li><strong className="text-foreground">Pensar grande desde o começo.</strong> Pra não ter trabalho dobrado.</li>
                      <li><strong className="text-foreground">Sem poluição.</strong> Tudo que existe tem função; o que é só enfeite, não entra.</li>
                    </ol>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div id="contato" className="space-y-3">
                <p className="text-sm font-medium text-muted-foreground">Contato e comunidade</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.instagram.com/regesmassao"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram @regesmassao</span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.youtube.com/@regesivp"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
                  >
                    <YoutubeIcon className="h-4 w-4" />
                    <span>YouTube @regesivp</span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Guide Preview Dialog */}
      <Dialog
        open={selectedGuide !== null}
        onOpenChange={(open) => !open && setSelectedGuide(null)}
      >
        <DialogContent>
          {selectedGuide && (
            <>
              <DialogHeader>
                <p className="text-sm font-medium text-muted-foreground">
                  Guia gratuito · {selectedGuide.shortLabel}
                </p>
                <DialogTitle>{selectedGuide.title}</DialogTitle>
                <DialogDescription className="pt-2 text-base">
                  {selectedGuide.cardDescription}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/guia/${selectedGuide.slug}`}
                  onClick={() => setSelectedGuide(null)}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92"
                >
                  <span>Ler o guia grátis</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
