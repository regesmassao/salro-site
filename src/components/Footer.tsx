import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  const scrollTop = () => {
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduzirMovimento ? 'auto' : 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs space-y-3">
            <Link
              to="/"
              aria-label="Salro — voltar ao início"
              className="inline-flex min-h-11 min-w-11 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src="/isotipo-salro.webp"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-lg border border-border bg-background object-contain p-1"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Valorizando cada momento.
            </p>
          </div>

          <nav
            className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-sm"
            aria-label="Mapa do site"
          >
            <div className="space-y-2.5">
              <p className="font-semibold text-foreground">A casa</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/" className="hover:text-foreground transition-colors">Início</Link></li>
                <li><Link to="/guia" className="hover:text-foreground transition-colors">Guia gratuito</Link></li>
                <li><Link to="/#apps" className="hover:text-foreground transition-colors">Apps</Link></li>
                <li><Link to="/manual" className="hover:text-foreground transition-colors">Manual completo</Link></li>
                <li><Link to="/faq" className="hover:text-foreground transition-colors">Dúvidas (FAQ)</Link></li>
                <li><Link to="/atualizacoes" className="hover:text-foreground transition-colors">Atualizações</Link></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-foreground">Os apps</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/manual" className="hover:text-foreground transition-colors">Salro Manual</Link></li>
                <li><Link to="/salario" className="hover:text-foreground transition-colors">Salro Salário</Link></li>
                <li><Link to="/recibos" className="hover:text-foreground transition-colors">Salro Recibos</Link></li>
                <li><Link to="/meu-ir" className="hover:text-foreground transition-colors">Meu IR</Link></li>
                <li><Link to="/central" className="hover:text-foreground transition-colors">Salro Central</Link></li>
                <li><Link to="/vendas" className="hover:text-foreground transition-colors">Salro Vendas</Link></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-foreground">Confiança</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/quem-faz" className="hover:text-foreground transition-colors">Quem faz</Link></li>
                <li><Link to="/seguranca" className="hover:text-foreground transition-colors">Segurança</Link></li>
                <li><Link to="/privacidade" className="hover:text-foreground transition-colors">Privacidade</Link></li>
                <li><Link to="/termos" className="hover:text-foreground transition-colors">Termos de uso</Link></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-foreground">Contato</p>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="https://www.instagram.com/regesmassao"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-foreground transition-colors"
                  >
                    Falar com o Reges (@regesmassao)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@regesivp"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-foreground transition-colors"
                  >
                    YouTube @regesivp
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Responsável: Reges · suporte nos produtos Salro ou no Instagram{' '}
            <a
              href="https://www.instagram.com/regesmassao"
              target="_blank"
              rel="noreferrer noopener"
              className="underline underline-offset-4 hover:text-foreground transition-colors"
            >
              @regesmassao
            </a>.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Voltar ao topo</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
