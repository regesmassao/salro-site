import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { BagProvider } from '@/context/BagContext';
import { TopBar } from '@/components/TopBar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { ProductPage } from '@/pages/ProductPage';
import { GuidesPage } from '@/pages/GuidesPage';
import { GuideDetailPage } from '@/pages/GuideDetailPage';
import { FaqPage } from '@/pages/FaqPage';
import { UpdatesPage } from '@/pages/UpdatesPage';
import { TrustPage } from '@/pages/TrustPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { getProductBySlug } from '@/data/products';
import { getGuideBySlug } from '@/data/guides';
import { TRUST_PAGES } from '@/data/trust';
import { brlShort, PRECOS_CENTAVOS } from '@/data/ofertas';

const DEFAULT_TITLE = 'Salro | Manual do Brasileiro no Japão, guias e apps';
const DEFAULT_DESCRIPTION =
  'Manual do Brasileiro no Japão (R$ 197), guia gratuito por dor real e apps Salro: passo a passo de quem mora e trabalha no Japão, sem promessa milagrosa.';

const PAGE_TITLES: Record<string, string> = {
  manual: 'Manual completo — Salro',
  salario: 'Salário — Salro',
  recibos: 'Recibos — Salro',
  'meu-ir': 'Meu IR — Salro',
  central: 'Central — Salro',
  vendas: 'Vendas — Salro',
};

const SITE_URL = 'https://salro.com.br';
const OG_PADRAO = `${SITE_URL}/og-salro.jpg`;

function getMetaForPath(pathname: string): { title: string; description: string; image: string; url: string } {
  const url = `${SITE_URL}${pathname.replace(/\/+$/, '') || '/'}`;
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') {
    return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, image: OG_PADRAO, url };
  }

  const productSlugs = ['manual', 'salario', 'recibos', 'meu-ir', 'central', 'vendas'] as const;
  for (const slug of productSlugs) {
    if (clean === `/${slug}`) {
      const p = getProductBySlug(slug);
      if (p) {
        return {
          title: PAGE_TITLES[slug] ?? `${p.name} — Salro`,
          description: p.heroLead,
          image: `${SITE_URL}/images/foto-${slug}.webp`,
          url,
        };
      }
    }
  }

  if (clean === '/guia') {
    return {
      title: 'Guia gratuito — Salro',
      description:
        'Seis guias gratuitos por dor real: nisei, sansei, yonsei, Working Holiday, custo até o 1º salário e Juminzei.',
      image: OG_PADRAO,
      url,
    };
  }

  if (clean.startsWith('/guia/')) {
    const slug = clean.replace('/guia/', '');
    const g = getGuideBySlug(slug);
    if (g) {
      return {
        title: `${g.shortLabel} — Salro`,
        description: g.cardDescription,
        image: OG_PADRAO,
        url,
      };
    }
    return {
      title: 'Página não encontrada — Salro',
      description: 'Este guia não foi encontrado. Volte para ver todos os guias gratuitos da Salro.',
      image: OG_PADRAO,
      url,
    };
  }

  if (clean === '/faq') {
    return {
      title: 'Perguntas frequentes — Salro',
      description:
        'Respostas simples sobre pagamento por Pix e cartão, acesso pelo e-mail sem senha, garantia de 7 dias e uso no celular.',
      image: OG_PADRAO,
      url,
    };
  }

  if (clean === '/atualizacoes' || clean === '/atualizacoes.html') {
    return {
      title: 'Atualizações dos apps — Salro',
      description:
        'Registro do que mudou, melhorou e foi corrigido nos apps e no Manual da Salro.',
      image: OG_PADRAO,
      url,
    };
  }

  const trustKey = clean.replace('/', '') as keyof typeof TRUST_PAGES;
  if (trustKey in TRUST_PAGES) {
    const page = TRUST_PAGES[trustKey];
    return {
      title: `${page.title} — Salro`,
      description: page.lead,
      image: OG_PADRAO,
      url,
    };
  }

  if (clean === '/chegada') {
    return {
      title: 'Etapa 1 gratuita do Manual — Salro',
      description: 'Redirecionando para o diagnóstico gratuito e Etapa 1 do Manual da Salro.',
      image: OG_PADRAO,
      url,
    };
  }

  return {
    title: 'Página não encontrada (404) — Salro',
    description: 'Este endereço não existe. Volte para o início da Salro para acessar os guias e produtos.',
    image: OG_PADRAO,
    url,
  };
}

function PageMetaAndScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = getMetaForPath(pathname);
    document.title = meta.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:image"]', 'content', meta.image);
    setMeta('meta[property="og:url"]', 'content', meta.url);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:image"]', 'content', meta.image);
    setMeta('link[rel="canonical"]', 'href', meta.url);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

function ChegadaRedirect() {
  useEffect(() => {
    window.location.replace('https://regesmassao.github.io/salro-manual/');
  }, []);
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-3">
      <p className="text-base text-foreground">
        Redirecionando para a Etapa 1 grátis do Manual…
      </p>
      <a
        href="https://regesmassao.github.io/salro-manual/"
        className="text-sm font-medium underline underline-offset-4"
      >
        Toque aqui se não abrir
      </a>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BagProvider>
        <BrowserRouter>
          <PageMetaAndScroll />
          <div className="flex min-h-screen flex-col bg-background text-foreground">
            <TopBar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/manual" element={<ProductPage slug="manual" />} />
                <Route path="/manual/" element={<ProductPage slug="manual" />} />
                <Route path="/salario" element={<ProductPage slug="salario" />} />
                <Route path="/salario/" element={<ProductPage slug="salario" />} />
                <Route path="/recibos" element={<ProductPage slug="recibos" />} />
                <Route path="/recibos/" element={<ProductPage slug="recibos" />} />
                <Route path="/meu-ir" element={<ProductPage slug="meu-ir" />} />
                <Route path="/meu-ir/" element={<ProductPage slug="meu-ir" />} />
                <Route path="/central" element={<ProductPage slug="central" />} />
                <Route path="/central/" element={<ProductPage slug="central" />} />
                <Route path="/vendas" element={<ProductPage slug="vendas" />} />
                <Route path="/vendas/" element={<ProductPage slug="vendas" />} />
                <Route path="/guia" element={<GuidesPage />} />
                <Route path="/guia/" element={<GuidesPage />} />
                <Route path="/guia/:slug" element={<GuideDetailPage />} />
                <Route path="/guia/:slug/" element={<GuideDetailPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/faq/" element={<FaqPage />} />
                <Route path="/atualizacoes" element={<UpdatesPage />} />
                <Route path="/atualizacoes.html" element={<UpdatesPage />} />
                <Route path="/quem-faz" element={<TrustPage slug="quem-faz" />} />
                <Route path="/quem-faz/" element={<TrustPage slug="quem-faz" />} />
                <Route path="/seguranca" element={<TrustPage slug="seguranca" />} />
                <Route path="/seguranca/" element={<TrustPage slug="seguranca" />} />
                <Route path="/privacidade" element={<TrustPage slug="privacidade" />} />
                <Route path="/privacidade/" element={<TrustPage slug="privacidade" />} />
                <Route path="/termos" element={<TrustPage slug="termos" />} />
                <Route path="/termos/" element={<TrustPage slug="termos" />} />
                <Route path="/chegada" element={<ChegadaRedirect />} />
                <Route path="/chegada/" element={<ChegadaRedirect />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </BagProvider>
    </ThemeProvider>
  );
}
