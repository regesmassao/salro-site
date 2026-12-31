import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  KeyRound,
  Mail,
  MailCheck,
  MousePointerClick,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { InstagramIcon, ProductIcon } from '@/components/ProductIcon';
import { ProductImage } from '@/components/ProductImage';
import { VideoPosterCard } from '@/components/VideoPosterCard';
import { ManualConfigurator } from '@/components/ManualConfigurator';
import { BeforeAfterCarousel } from '@/components/BeforeAfterCarousel';
import { SlideToConfirm } from '@/components/SlideToConfirm';
import { useBag } from '@/context/BagContext';
import { COMBOS, EXTRAS, PRECOS_CENTAVOS, brl, type Platform } from '@/data/ofertas';
import { getProductBySlug } from '@/data/products';

interface ProductPageProps {
  slug: 'manual' | 'salario' | 'recibos' | 'meu-ir' | 'central' | 'vendas';
}

export function ProductPage({ slug }: ProductPageProps) {
  const product = getProductBySlug(slug);
  const { bag, addApp, openSheet } = useBag();

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Produto não encontrado</h1>
        <Link to="/" className="mt-6 inline-block text-sm underline">
          Voltar ao início
        </Link>
      </div>
    );
  }

  const price = PRECOS_CENTAVOS[product.slug];
  const isExtra = product.slug === 'central' || product.slug === 'vendas';
  const inBag = isExtra && bag.apps.includes(product.slug as 'central' | 'vendas');

  const handleExtraBagClick = () => {
    if (!isExtra) return;
    const extraSlug = product.slug as 'central' | 'vendas';
    if (!inBag) {
      addApp(extraSlug, true);
    } else {
      openSheet('sacola');
    }
  };

  const handleComboCheckout = (platform: Platform) => {
    window.location.href = COMBOS[''][platform];
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Caminho da página"
        className="flex items-center gap-1.5 pt-8 text-sm font-medium text-muted-foreground"
      >
        <Link to="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <Link to="/#apps" className="hover:text-foreground transition-colors">
          Produtos
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span className="text-foreground">{product.shortName}</span>
      </nav>

      {/* Split Hero */}
      <section className="py-10 sm:py-14 space-y-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center gap-5 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                style={{ backgroundColor: product.accent }}
              >
                <ProductIcon slug={product.slug} className="h-4 w-4" />
              </span>
              <span>{product.kicker}</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl">
              {product.heroTitle}
            </h1>

            <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
              {product.heroLead}
            </p>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
              {product.slug === 'manual' && (
                <span className="text-sm text-muted-foreground">a partir de</span>
              )}
              <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums tracking-tight text-foreground">
                {brl(price)}
              </span>
              <span className="text-sm text-muted-foreground">{product.priceNote}</span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">{product.seals}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#comprar"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-brand px-7 py-3 text-base font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92"
              >
                <span>{product.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={product.entryUrl}
                rel="noopener"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
              >
                <span>{product.entryLabel}</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] flex-1 overflow-hidden bg-muted lg:aspect-auto lg:min-h-[280px]">
                <ProductImage
                  src={product.coverImage}
                  alt={product.coverAlt}
                  slug={product.slug}
                  title={product.name}
                  accent={product.accent}
                  loading="eager"
                  fetchPriority="high"
                  className="lg:h-full"
                />
              </div>
              <div className="border-t border-border bg-muted/30 px-5 py-3.5 text-sm text-muted-foreground">
                <strong className="text-foreground">{product.name}</strong> · {product.tagline}
              </div>
            </Card>
          </div>
        </div>

        {/* Lightweight Poster Videos (zero autoplay download on 4G/iPhone) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {product.videos.map((video) => (
            <VideoPosterCard
              key={video.src}
              title={video.title}
              src={video.src}
              poster={video.poster}
              fallbackPoster={product.coverImage}
              caption={video.caption}
              ariaLabel={video.ariaLabel}
            />
          ))}
        </div>
      </section>

      {/* Antes/depois: prova visual arrastável (só Manual; comprar continua no botão) */}
      {product.slug === 'manual' && <BeforeAfterCarousel />}

      {/* Etapa 1 visível: caminho por geração (só Manual; grátis, abre o app) */}
      {product.slug === 'manual' && (
        <section aria-labelledby="etapa1-titulo" className="border-t border-border py-14 space-y-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Etapa 1 gratuita</p>
            <h2 id="etapa1-titulo" className="mt-1 font-display text-3xl font-bold text-foreground">
              Comece pelo seu caminho: Nisei, Sansei, Yonsei ou Working Holiday
            </h2>
            <p className="mt-3 max-w-3xl text-base text-muted-foreground leading-relaxed">
              Antes de comprar qualquer coisa, descubra qual é o seu caminho e junte os
              documentos certos da sua geração, com checklist para marcar o que já fez.
              É grátis, sem cartão.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Nisei', sub: 'Filho(a) de japonês' },
              { name: 'Sansei', sub: 'Neto(a) de japonês' },
              { name: 'Yonsei', sub: 'Bisneto(a) de japonês' },
              { name: 'Working Holiday', sub: 'Sem descendência · 18 a 30 anos' },
            ].map((path) => (
              <a
                key={path.name}
                href={product.entryUrl}
                rel="noopener"
                aria-label={`Abrir Etapa 1 gratuita — ${path.name}, ${path.sub}`}
                className="flex min-h-[112px] flex-col justify-between gap-3 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>
                  <span className="block font-display text-xl font-bold text-foreground">{path.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{path.sub}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Ver documentos grátis
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Não sabe qual é o seu? O diagnóstico gratuito dentro do Manual descobre com você,
            pergunta por pergunta.
          </p>
        </section>
      )}

      {/* Pain Points */}
      <section className="border-t border-border py-14 space-y-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground">A dor</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-foreground">
            {product.painTitle}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {product.pains.map((pain, idx) => (
            <div
              key={pain}
              className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <span className="font-display text-sm font-semibold tabular-nums text-muted-foreground pt-0.5">
                0{idx + 1}
              </span>
              <p className="text-base text-foreground leading-relaxed">{pain}</p>
            </div>
          ))}
        </div>
        <p className="max-w-3xl text-base text-muted-foreground leading-relaxed">
          {product.painSummary}
        </p>
      </section>

      {/* Features */}
      <section className="border-t border-border py-14 space-y-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground">O que você recebe</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-foreground">
            {product.featuresTitle}
          </h2>
        </div>
        <ul className="divide-y divide-border rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
          {product.features.map((feat) => (
            <li key={feat.title} className="flex items-start gap-3.5 p-5">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-base leading-relaxed text-muted-foreground">
                <strong className="text-foreground">{feat.title}</strong> {feat.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* How to access */}
      <section className="border-t border-border py-14 space-y-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Como acessa</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-foreground">
            Comprou, abriu. Sem senha para decorar.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              step: '01',
              icon: Mail,
              title: 'Abra o e-mail da Salro',
              text: 'Ele chega logo depois da compra confirmada.',
            },
            {
              step: '02',
              icon: MousePointerClick,
              title: 'Toque em “Entrar agora”',
              text: 'Use o botão direto dentro do e-mail.',
            },
            {
              step: '03',
              icon: CheckCircle2,
              title: 'Pronto, já liberado',
              text: 'Abre na sua conta, no e-mail da compra.',
            },
          ].map((item) => (
            <Card key={item.step}>
              <CardHeader className="gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-semibold text-muted-foreground tabular-nums">
                    {item.step}
                  </span>
                </div>
                <CardTitle className="text-base">{item.title}</CardTitle>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Use o mesmo e-mail da compra. Se o botão vencer, dentro do produto tem “Receber link de
          entrada no e-mail”. Suporte fica dentro do próprio produto.
        </p>
      </section>

      {/* Product FAQs */}
      <section className="border-t border-border py-14 space-y-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Dúvidas</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-foreground">
            As dúvidas que todo mundo tem — respondidas antes de você decidir
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="rounded-xl border border-border bg-card px-5 shadow-[var(--shadow-card)]"
        >
          {product.faqs.map((faq, idx) => (
            <AccordionItem key={faq.question} value={`faq-${idx}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Guarantee & Trust + Human Contact */}
      <section className="border-t border-border py-14 space-y-8">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-start">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Garantia</p>
            <h2 className="mt-0.5 font-display text-2xl font-bold text-foreground">
              7 dias para decidir sem risco
            </h2>
            <p className="mt-2 text-base text-muted-foreground leading-relaxed">
              Se não servir para você, peça o reembolso dentro do prazo e receba seu dinheiro de
              volta, pelas regras da plataforma de pagamento. Sem precisar se justificar.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Seus dados protegidos, sem letra miúda
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                title: 'Cada um só vê o que é seu',
                text: 'Sua conta é separada: ninguém vê seus números nem o que você registrou.',
              },
              {
                icon: KeyRound,
                title: 'Segredos só no servidor',
                text: 'As chaves do servidor da Salro nunca ficam na página nem no seu celular.',
              },
              {
                icon: MailCheck,
                title: 'Acesso pelo e-mail da compra',
                text: 'Sem senha para decorar. A liberação só acontece depois da compra conferida.',
              },
              {
                icon: Download,
                title: product.trustFourthTitle,
                text: product.trustFourthText,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
            <a
              href="https://www.instagram.com/regesmassao"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Falar com o Reges no Instagram</span>
            </a>
            <Link to="/seguranca" className="underline underline-offset-4 hover:opacity-80">
              Segurança
            </Link>
            <Link to="/privacidade" className="underline underline-offset-4 hover:opacity-80">
              Privacidade
            </Link>
            <Link to="/termos" className="underline underline-offset-4 hover:opacity-80">
              Termos de uso
            </Link>
          </div>
        </div>
      </section>

      {/* Price Breakdown & Checkout */}
      <section id="comprar" className="border-t border-border py-14 space-y-6 scroll-mt-20">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Preço, com a conta</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-foreground">
            {product.mathTitle}
          </h2>
        </div>

        <Table>
          <TableBody>
            {product.mathRows.map((row) => (
              <TableRow key={row.label}>
                <TableCell className="text-base text-muted-foreground">{row.label}</TableCell>
                <TableCell className="text-right font-display text-base font-bold tabular-nums tracking-tight text-foreground">
                  {row.value}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <p className="max-w-3xl text-base text-muted-foreground leading-relaxed">
          {product.mathSummary}
        </p>

        {product.checkoutMode === 'configurator' && <ManualConfigurator />}

        {product.checkoutMode === 'extra-bag' && isExtra && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                Salro {product.name} — {brl(price)}
              </CardTitle>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Coloque na sua sacola para conferir tudo antes de pagar. Pagamento próprio na
                Hotmart ou na Kiwify, separado do combo do Manual.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                type="button"
                variant="brand"
                size="lg"
                onClick={handleExtraBagClick}
                className="w-full sm:w-auto gap-2 min-h-[54px]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {inBag ? 'Na sacola — ver sacola' : `Adicionar à sacola — ${brl(price)}`}
                </span>
              </Button>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span>Ou vá direto ao pagamento:</span>
                <a
                  href={EXTRAS[product.slug as 'central' | 'vendas'].Hotmart}
                  rel="noopener"
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Hotmart ({brl(price)})
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={EXTRAS[product.slug as 'central' | 'vendas'].Kiwify}
                  rel="noopener"
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Kiwify ({brl(price)})
                </a>
              </div>
            </CardContent>
          </Card>
        )}

        {product.checkoutMode === 'combo-optional' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                Salro {product.name} — {brl(price)}
              </CardTitle>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Hoje o {product.name} entra como opcional no pagamento do Manual: escolha a
                plataforma abaixo ou monte seu combo completo no Manual sem precisar remarcar nada.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {(['Hotmart', 'Kiwify'] as Platform[]).map((plat) => (
                  <div
                    key={plat}
                    className="space-y-4 rounded-xl border border-border bg-muted/30 p-5"
                  >
                    <p className="font-display text-lg font-bold tabular-nums tracking-tight text-foreground">
                      {plat} — {brl(price)}
                    </p>
                    <SlideToConfirm
                      disabled={false}
                      label={`Ir para pagamento na ${plat} — ${brl(price)}`}
                      touchLabel={`Ir para pagamento na ${plat} — ${brl(price)}`}
                      onConfirm={() => handleComboCheckout(plat)}
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted-foreground">
                <span>Quer montar o combo exato com o Manual?</span>
                <Link
                  to="/manual#montar-pedido"
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Abrir configurador do Manual
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-4 text-sm">
          <Link
            to="/#apps"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Ver os outros produtos da Salro</span>
          </Link>
          <span aria-hidden="true" className="text-muted-foreground">
            ·
          </span>
          <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
            Todas as dúvidas (FAQ)
          </Link>
        </div>
      </section>
    </div>
  );
}
