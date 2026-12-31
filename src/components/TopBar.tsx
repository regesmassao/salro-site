import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Compass,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Landmark,
  Menu,
  Moon,
  Plane,
  Receipt,
  RefreshCw,
  Search,
  ShoppingBag,
  Sun,
  Tag,
  Trash2,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import { InstagramIcon, SalroMark } from '@/components/ProductIcon';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useBag } from '@/context/BagContext';
import { useTheme } from '@/context/ThemeContext';
import {
  COMBOS,
  EXTRAS,
  PRECOS_CENTAVOS,
  brl,
  brlShort,
  normalizeText,
  type AppSlug,
  type Platform,
} from '@/data/ofertas';

interface SearchIndexItem {
  title: string;
  detail: string;
  to: string;
  external?: boolean;
  price?: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords: string;
  inMenu?: boolean;
}

const SEARCH_INDEX: SearchIndexItem[] = [
  {
    title: 'Manual completo',
    detail: `12 capítulos · ${brlShort(PRECOS_CENTAVOS.manual)} primeiros 100`,
    to: '/manual',
    price: brlShort(PRECOS_CENTAVOS.manual),
    color: '#E60012',
    icon: BookOpen,
    keywords: 'manual japao documentos capitulos comprar',
    inMenu: true,
  },
  {
    title: 'Etapa 1 gratuita',
    detail: 'Documentos por geração, sem pagar',
    to: 'https://regesmassao.github.io/salro-manual/',
    external: true,
    price: 'Grátis',
    color: '#E60012',
    icon: Compass,
    keywords: 'etapa 1 gratis documentos nisei sansei yonsei working holiday diagnostico caminho',
    inMenu: true,
  },
  {
    title: 'Salário',
    detail: 'Quanto ganho, fiel ao holerite',
    to: '/salario',
    price: brlShort(PRECOS_CENTAVOS.salario),
    color: '#CD9264',
    icon: Clock,
    keywords: 'salario holerite ganho horas ponto',
    inMenu: true,
  },
  {
    title: 'Recibos',
    detail: 'Pra onde foi o dinheiro',
    to: '/recibos',
    price: brlShort(PRECOS_CENTAVOS.recibos),
    color: '#B45309',
    icon: Receipt,
    keywords: 'recibos gastos compras mercado despesas',
    inMenu: true,
  },
  {
    title: 'Meu IR',
    detail: 'Quanto tenho investido',
    to: '/meu-ir',
    price: brlShort(PRECOS_CENTAVOS['meu-ir']),
    color: '#0B7A55',
    icon: FileSpreadsheet,
    keywords: 'ir imposto renda investimentos declaracao',
    inMenu: true,
  },
  {
    title: 'Central',
    detail: 'A vida está progredindo, em um painel só',
    to: '/central',
    price: brlShort(PRECOS_CENTAVOS.central),
    color: '#7C5CD6',
    icon: Compass,
    keywords: 'central painel vida progresso remessa consolidado',
    inMenu: true,
  },
  {
    title: 'Vendas',
    detail: 'O negócio se paga? Gasto, CPA e equilíbrio',
    to: '/vendas',
    price: brlShort(PRECOS_CENTAVOS.vendas),
    color: '#D6540A',
    icon: Tag,
    keywords: 'vendas negocio anuncio campanha cpa lucro equilibrio',
    inMenu: true,
  },
  {
    title: 'Dúvidas frequentes (FAQ)',
    detail: 'Pix, senha, garantia, celular, combo',
    to: '/faq',
    color: '#C9A227',
    icon: HelpCircle,
    keywords: 'faq duvidas perguntas pix senha garantia acesso celular combo preco',
    inMenu: true,
  },
  {
    title: 'Guia gratuito',
    detail: 'Por onde começar, por dor real',
    to: '/guia',
    price: 'Grátis',
    color: '#14509B',
    icon: FileText,
    keywords: 'guia comecar dor',
    inMenu: true,
  },
  {
    title: 'Nisei: documentos',
    detail: 'Koseki e certidões na ordem certa',
    to: '/guia/documentos-nisei-japao',
    price: 'Grátis',
    color: '#14509B',
    icon: FileText,
    keywords: 'nisei documentos koseki certidoes filho',
  },
  {
    title: 'Sansei: documentos',
    detail: 'Koseki e certidões na ordem certa',
    to: '/guia/documentos-sansei-japao',
    price: 'Grátis',
    color: '#14509B',
    icon: FileText,
    keywords: 'sansei documentos koseki certidoes neto',
  },
  {
    title: 'Yonsei: apoiador',
    detail: 'O supporter obrigatório',
    to: '/guia/yonsei-apoiador-japao',
    price: 'Grátis',
    color: '#14509B',
    icon: UserCheck,
    keywords: 'yonsei apoiador supporter bisneto',
  },
  {
    title: 'Working Holiday: currículo',
    detail: 'Currículo e plano de 1 ano',
    to: '/guia/working-holiday-japao-curriculo',
    price: 'Grátis',
    color: '#14509B',
    icon: Plane,
    keywords: 'working holiday curriculo plano ferias trabalho',
  },
  {
    title: 'Custo até o 1º salário',
    detail: 'Quanto levar pra aguentar',
    to: '/guia/custo-ate-primeiro-salario-japao',
    price: 'Grátis',
    color: '#14509B',
    icon: Wallet,
    keywords: 'custo primeiro salario reserva dinheiro levar',
  },
  {
    title: 'Juminzei no 2º ano',
    detail: 'O imposto que pega de surpresa',
    to: '/guia/juminzei-segundo-ano-japao',
    price: 'Grátis',
    color: '#14509B',
    icon: Landmark,
    keywords: 'juminzei imposto municipal segundo ano',
  },
  {
    title: 'Atualizações',
    detail: 'O que mudou nos apps e no Manual',
    to: '/atualizacoes',
    color: '#14509B',
    icon: RefreshCw,
    keywords: 'atualizacoes versoes novidades',
    inMenu: true,
  },
];

const BAG_APP_META: Array<{
  slug: AppSlug;
  name: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  extra?: boolean;
}> = [
  { slug: 'salario', name: 'Salário', color: '#CD9264', icon: Clock },
  { slug: 'recibos', name: 'Recibos', color: '#B45309', icon: Receipt },
  { slug: 'meu-ir', name: 'Meu IR', color: '#0B7A55', icon: FileSpreadsheet },
  { slug: 'central', name: 'Central', color: '#7C5CD6', icon: Compass, extra: true },
  { slug: 'vendas', name: 'Vendas', color: '#D6540A', icon: Tag, extra: true },
];

const NAV_LINKS = [
  { to: '/guia', label: 'Guia', matchPrefix: '/guia' },
  { to: '/#apps', label: 'Apps', matchHash: '#apps' },
  { to: '/manual', label: 'Manual', matchPrefix: '/manual' },
  { to: '/faq', label: 'FAQ', matchPrefix: '/faq' },
  { to: '/atualizacoes', label: 'Atualizações', matchPrefix: '/atualizacoes' },
];

export function TopBar() {
  const location = useLocation();
  const {
    bag,
    itemCount,
    comboApps,
    extraApps,
    comboTotal,
    extraTotal,
    grandTotal,
    activeSheet,
    openSheet,
    closeSheet,
    addApp,
    removeApp,
    setPlatform,
    clearBag,
  } = useBag();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState('');

  const filteredSearch = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) return SEARCH_INDEX;
    return SEARCH_INDEX.filter((item) =>
      normalizeText(`${item.title} ${item.detail} ${item.keywords}`).includes(q)
    );
  }, [query]);

  const extraNames = extraApps.map(
    (slug) => BAG_APP_META.find((a) => a.slug === slug)?.name ?? slug
  );

  const isNavActive = (link: (typeof NAV_LINKS)[number]) => {
    if (link.matchHash) return location.pathname === '/' && location.hash === link.matchHash;
    if (link.matchPrefix) return location.pathname.startsWith(link.matchPrefix);
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background shadow-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground whitespace-nowrap shrink-0"
            aria-label="Salro — voltar ao início"
          >
            <SalroMark className="h-5 w-5" />
            <span>Salro</span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 transition-colors hover:text-foreground whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-foreground after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-brand'
                      : ''
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => openSheet('busca')}
              aria-expanded={activeSheet === 'busca'}
              aria-label="Buscar produto ou guia"
              className="gap-1.5 px-2.5 sm:px-3"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Buscar</span>
            </Button>

            <Button
              type="button"
              variant={itemCount > 0 ? 'default' : 'outline'}
              size="sm"
              onClick={() => openSheet('sacola')}
              aria-expanded={activeSheet === 'sacola'}
              aria-label="Abrir sua sacola"
              className="gap-1.5 px-2.5 sm:px-3"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Sacola</span>
              {itemCount > 0 && (
                <span className="font-mono text-xs font-semibold tabular-nums">
                  ({itemCount})
                </span>
              )}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => openSheet('menu')}
              aria-expanded={activeSheet === 'menu'}
              aria-label="Abrir menu de produtos"
              className="gap-1.5 px-2.5 sm:px-3"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Menu</span>
            </Button>
          </div>
        </div>
      </header>

      <Sheet open={activeSheet !== null} onOpenChange={(open) => !open && closeSheet()}>
        <SheetContent>
          {activeSheet === 'busca' && (
            <>
              <SheetHeader>
                <SheetTitle>Buscar</SheetTitle>
                <SheetDescription>
                  Produto ou guia. Toque no resultado para abrir.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ex.: documentos, central, vendas, pix…"
                    aria-label="Buscar produto ou guia"
                    className="pl-10 pr-10"
                    autoFocus
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Limpar busca"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {filteredSearch.length === 0 ? (
                  <div className="rounded-xl border border-border bg-muted/40 p-6 text-center space-y-2">
                    <p className="text-sm font-medium text-foreground">
                      Nada com esse nome
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Tente “documentos”, “salário” ou “pix”.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
                    {filteredSearch.map((item) => {
                      const ItemIcon = item.icon;
                      const content = (
                        <div className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-accent/60">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                              style={{ backgroundColor: item.color }}
                              aria-hidden="true"
                            >
                              <ItemIcon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">
                                {item.title}
                              </p>
                              <p className="text-xs text-muted-foreground truncate">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                          {item.price && (
                            <span className="shrink-0 font-display text-sm font-semibold tabular-nums tracking-tight text-muted-foreground">
                              {item.price}
                            </span>
                          )}
                        </div>
                      );
                      return (
                        <li key={item.to}>
                          {item.external ? (
                            <a href={item.to} rel="noopener" onClick={closeSheet}>
                              {content}
                            </a>
                          ) : (
                            <Link to={item.to} onClick={closeSheet}>
                              {content}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </>
          )}

          {activeSheet === 'menu' && (
            <>
              <SheetHeader>
                <SheetTitle>Produtos Salro</SheetTitle>
                <SheetDescription>
                  Toque para conhecer. Comprar monta o pedido sem remarcar nada.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">
                <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
                  {SEARCH_INDEX.filter((item) => item.inMenu).map((item) => {
                    const ItemIcon = item.icon;
                    const inner = (
                      <div className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-accent/60">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                            style={{ backgroundColor: item.color }}
                            aria-hidden="true"
                          >
                            <ItemIcon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                        {item.price && (
                          <span className="shrink-0 font-display text-sm font-semibold tabular-nums tracking-tight text-muted-foreground">
                            {item.price}
                          </span>
                        )}
                      </div>
                    );
                    return (
                      <li key={item.to}>
                        {item.external ? (
                          <a href={item.to} rel="noopener" onClick={closeSheet}>
                            {inner}
                          </a>
                        ) : (
                          <Link to={item.to} onClick={closeSheet}>
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <Separator />

                <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-muted/50 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">Aparência</p>
                    <p className="text-xs text-muted-foreground">
                      {theme === 'dark' ? 'Modo escuro ativo' : 'Modo claro ativo'}
                    </p>
                  </div>
                  <div
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-background p-1"
                    role="group"
                    aria-label="Tema do site"
                  >
                    <button
                      type="button"
                      onClick={() => setTheme('light')}
                      aria-pressed={theme === 'light'}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors cursor-pointer ${
                        theme === 'light'
                          ? 'bg-card text-foreground shadow-xs'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Claro</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      aria-pressed={theme === 'dark'}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-card text-foreground shadow-xs'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Escuro</span>
                    </button>
                  </div>
                </div>

                <a
                  href="https://www.instagram.com/regesmassao"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Falar com o Reges no Instagram</span>
                </a>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  <Link to="/quem-faz" onClick={closeSheet} className="hover:text-foreground">
                    Quem faz
                  </Link>
                  <Link to="/seguranca" onClick={closeSheet} className="hover:text-foreground">
                    Segurança
                  </Link>
                  <Link to="/privacidade" onClick={closeSheet} className="hover:text-foreground">
                    Privacidade
                  </Link>
                  <Link to="/termos" onClick={closeSheet} className="hover:text-foreground">
                    Termos de uso
                  </Link>
                </div>
              </div>
            </>
          )}

          {activeSheet === 'sacola' && (
            <>
              <SheetHeader>
                <SheetTitle>Sua sacola</SheetTitle>
                <SheetDescription>
                  {bag.montado
                    ? 'Confira item por item. O total nunca mente: cada pagamento vem separado, no valor exato.'
                    : 'Nada na sacola ainda. Monte o pedido do Manual ou conheça a Central e o Vendas.'}
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">
                {!bag.montado ? (
                  <>
                    <div className="rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center space-y-3">
                      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground shadow-xs">
                        <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="text-sm font-medium text-foreground">
                        Sua sacola está vazia
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Monte o pedido do Manual passo a passo ou adicione Central e Vendas.
                      </p>
                    </div>

                    <Link
                      to="/manual#montar-pedido"
                      onClick={closeSheet}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92"
                    >
                      <span>Montar meu pedido</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
                      {SEARCH_INDEX.filter((i) => i.to === '/central' || i.to === '/vendas').map(
                        (item) => {
                          const ItemIcon = item.icon;
                          return (
                            <li key={item.to}>
                              <Link
                                to={item.to}
                                onClick={closeSheet}
                                className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-accent/60"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span
                                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                                    style={{ backgroundColor: item.color }}
                                    aria-hidden="true"
                                  >
                                    <ItemIcon className="h-4 w-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-sm font-semibold text-foreground">
                                      {item.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">
                                      {item.detail}
                                    </p>
                                  </div>
                                </div>
                                <span className="shrink-0 font-display text-sm font-semibold tabular-nums tracking-tight text-muted-foreground">
                                  {item.price}
                                </span>
                              </Link>
                            </li>
                          );
                        }
                      )}
                    </ul>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-foreground leading-relaxed">
                      <p className="font-semibold">Você ainda não pagou nada.</p>
                      <p className="mt-0.5 text-muted-foreground">
                        Estes itens estão só guardados aqui para você conferir antes de ir à
                        Hotmart ou à Kiwify.
                      </p>
                    </div>

                    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
                      {bag.manual && (
                        <li className="flex items-center justify-between gap-3 px-4 py-3.5">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                              style={{ backgroundColor: '#E60012' }}
                              aria-hidden="true"
                            >
                              <BookOpen className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground">
                                Manual completo
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Na sacola · paga agora no combo
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-display text-sm font-bold tabular-nums tracking-tight text-foreground">
                              {brl(PRECOS_CENTAVOS.manual)}
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeApp('manual')}
                              aria-label="Excluir Manual completo da sacola"
                              className="h-8 px-2 text-xs text-muted-foreground hover:text-destructive"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Excluir</span>
                            </Button>
                          </div>
                        </li>
                      )}

                      {BAG_APP_META.map((app) => {
                        if (!app.extra && !bag.manual) return null;
                        const inside = bag.apps.includes(app.slug);
                        const AppIcon = app.icon;
                        const note = app.extra
                          ? inside
                            ? 'Na sacola · pagamento separado'
                            : 'Fora da sacola · pagamento separado'
                          : inside
                            ? 'Na sacola · paga agora no combo'
                            : 'Fora da sacola';
                        return (
                          <li key={app.slug} className="flex items-center justify-between gap-3 px-4 py-3.5">
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                                  inside ? 'text-white' : 'bg-muted text-muted-foreground'
                                }`}
                                style={inside ? { backgroundColor: app.color } : undefined}
                                aria-hidden="true"
                              >
                                <AppIcon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-foreground">{app.name}</p>
                                <p className="text-xs text-muted-foreground">{note}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-display text-sm font-bold tabular-nums tracking-tight text-foreground">
                                {inside ? brl(PRECOS_CENTAVOS[app.slug]) : `+ ${brl(PRECOS_CENTAVOS[app.slug])}`}
                              </span>
                              {inside ? (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeApp(app.slug)}
                                  aria-label={`Excluir ${app.name} da sacola`}
                                  className="h-8 px-2 text-xs text-muted-foreground hover:text-destructive"
                                >
                                  <span>Excluir</span>
                                </Button>
                              ) : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => addApp(app.slug)}
                                  aria-label={`Adicionar ${app.name} na sacola`}
                                  className="h-8 px-2.5 text-xs"
                                >
                                  <span>Adicionar</span>
                                </Button>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="space-y-2 rounded-xl border border-border bg-muted/50 p-4 text-sm">
                      {extraTotal > 0 ? (
                        <>
                          {bag.manual && (
                            <div className="flex items-center justify-between text-muted-foreground">
                              <span>Pagar agora (combo do Manual)</span>
                              <span className="font-display font-semibold tabular-nums tracking-tight text-foreground">
                                {brl(comboTotal)}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center justify-between text-muted-foreground">
                            <span>{extraNames.join(' + ')} (pagamento separado)</span>
                            <span className="font-display font-semibold tabular-nums tracking-tight text-foreground">
                              {brl(extraTotal)}
                            </span>
                          </div>
                          <Separator className="my-2" />
                          <div className="flex items-center justify-between font-semibold text-foreground">
                            <span>Total da sacola</span>
                            <span className="font-display text-lg font-bold tabular-nums tracking-tight">
                              {brl(grandTotal)}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center justify-between font-semibold text-foreground">
                          <span>Total</span>
                          <span className="font-display text-lg font-bold tabular-nums tracking-tight">
                            {brl(comboTotal)}
                          </span>
                        </div>
                      )}
                    </div>

                    {extraTotal > 0 && (
                      <p className="rounded-lg border border-border bg-card p-3.5 text-sm text-muted-foreground leading-relaxed">
                        Sem letra miúda: {extraNames.join(' e ')} têm pagamento próprio na Hotmart e
                        na Kiwify, separado do combo do Manual. Escolha a plataforma abaixo e pague
                        cada item pelo botão dele, no valor exato mostrado aqui.
                      </p>
                    )}

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">
                        Escolha onde pagar
                      </p>
                      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Escolha onde pagar">
                        {(['Hotmart', 'Kiwify'] as Platform[]).map((plat) => {
                          const selected = bag.plataforma === plat;
                          return (
                            <Button
                              key={plat}
                              type="button"
                              variant={selected ? 'brand' : 'outline'}
                              aria-pressed={selected}
                              onClick={() => setPlatform(plat)}
                              className="gap-1.5"
                            >
                              {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                              <span>{plat}</span>
                            </Button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {!bag.plataforma ? (
                        <Button type="button" variant="secondary" disabled className="w-full min-h-[48px]">
                          Escolha Hotmart ou Kiwify acima
                        </Button>
                      ) : (
                        <>
                          {bag.manual && (
                            <a
                              href={COMBOS[comboApps.join('+')][bag.plataforma]}
                              rel="noopener"
                              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-92"
                            >
                              <span>
                                Pagar combo do Manual {brl(comboTotal)} na {bag.plataforma}
                              </span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                          {extraApps.map((slug) => {
                            const name = BAG_APP_META.find((a) => a.slug === slug)?.name ?? slug;
                            return (
                              <a
                                key={slug}
                                href={EXTRAS[slug][bag.plataforma!]}
                                rel="noopener"
                                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-90"
                              >
                                <span>
                                  Pagar {name} {brl(PRECOS_CENTAVOS[slug])} na {bag.plataforma}
                                </span>
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            );
                          })}
                        </>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <Link
                        to="/manual#montar-pedido"
                        onClick={closeSheet}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
                      >
                        {bag.manual ? 'Editar no montar pedido' : 'Quer também o Manual? Montar pedido'}
                      </Link>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={clearBag}
                        className="gap-1.5 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Limpar sacola (tirar tudo)</span>
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
