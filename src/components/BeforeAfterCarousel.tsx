import React, { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Carrossel antes/depois da página do Manual (aprovado pelo Reges, 2026-12-31).
 * Prova visual no ritmo do visitante: arrastar (toque/mouse) OU setas grandes.
 * Arrastar nunca substitui o botão de comprar — ele continua grande e tocável.
 * Sem biblioteca nova: scroll-snap nativo + botões acessíveis.
 * Fotos com valores fictícios/mascarados, conferidas uma a uma.
 */

interface Slide {
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
}

const SLIDES: Slide[] = [
  {
    src: '/images/antes-depois-manual.png',
    width: 1200,
    height: 760,
    title: 'Manual',
    caption:
      'Manual — Antes (v1.17.7): muitos cartões competindo na mesma tela. Depois (v1.17.8): Etapa 1, documentos primeiro, com caminho claro. Exemplo fictício.',
    alt: 'Comparativo antes e depois do Manual Salro: antes, muitos cartões competindo; depois, Etapa 1 com documentos primeiro e caminho claro. Exemplo fictício.',
  },
  {
    src: '/images/antes-depois-salario.png',
    width: 1600,
    height: 2100,
    title: 'Salário (ecossistema Salro)',
    caption:
      'Salário, do ecossistema Salro — Antes (V6.7.11): tela longa, tudo aberto. Depois (V6.7.12): tela curta, detalhe abre no toque e ponto fixo no polegar. Valores fictícios.',
    alt: 'Comparativo antes e depois do app Salário Salro: antes, tela longa com tudo aberto; depois, tela curta com detalhe no toque. Valores fictícios.',
  },
  {
    src: '/images/antes-depois-recibos.png',
    width: 1180,
    height: 1420,
    title: 'Recibos (ecossistema Salro)',
    caption:
      'Recibos, do ecossistema Salro — Antes (v1.35.11): rolagem longa. Depois (v1.35.12): início curto, saldo grande e dobras que abrem no toque. Valores fictícios.',
    alt: 'Comparativo antes e depois do app Recibos Salro: antes, rolagem longa; depois, início curto com saldo grande. Valores fictícios.',
  },
  {
    src: '/images/antes-depois-central.png',
    width: 1200,
    height: 980,
    title: 'Central (ecossistema Salro)',
    caption:
      'Central, do ecossistema Salro — Antes (v3.3.8): lista de números. Depois (v3.3.9): a vida está progredindo, com ¥ e R$ lado a lado, separados. Valores fictícios.',
    alt: 'Comparativo antes e depois da Central Salro: antes, lista de números; depois, painel da vida com iene e real separados. Valores fictícios.',
  },
];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function BeforeAfterCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ startX: number; startScroll: number } | null>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, next));
    const slide = track.children[clamped] as HTMLElement | undefined;
    if (!slide) return;
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
    setIndex(clamped);
  }, []);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const current = Math.round(track.scrollLeft / track.clientWidth);
    setIndex(Math.max(0, Math.min(SLIDES.length - 1, current)));
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(SLIDES.length - 1);
    }
  };

  // Arrastar com o mouse (no toque, a rolagem nativa já arrasta).
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = { startX: event.clientX, startScroll: track.scrollLeft };
    track.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag) return;
    track.scrollLeft = drag.startScroll - (event.clientX - drag.startX);
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const current = SLIDES[index];

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Fotos de antes e depois dos produtos Salro"
      className="border-t border-border py-14 space-y-6"
    >
      <div>
        <p className="text-sm font-medium text-muted-foreground">Prova visual</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-foreground">
          Antes e depois, no seu ritmo
        </h2>
        <p className="mt-2 max-w-3xl text-base text-muted-foreground leading-relaxed">
          Arraste a foto para o lado ou use os botões Anterior e Próximo. São {SLIDES.length}{' '}
          fotos: a primeira é do Manual e as outras são dos apps do ecossistema Salro. Todos os
          valores das fotos são fictícios.
        </p>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Área das fotos. Use as setas do teclado para trocar de foto."
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-xl border border-border bg-card shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-grab active:cursor-grabbing"
      >
        {SLIDES.map((slide, i) => (
          <figure
            key={slide.src}
            aria-roledescription="foto"
            aria-label={`Foto ${i + 1} de ${SLIDES.length}: ${slide.title}`}
            className="flex w-full shrink-0 snap-center flex-col"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="mx-auto max-h-[72vh] w-auto max-w-full select-none object-contain"
            />
            <figcaption className="border-t border-border bg-muted/30 px-5 py-4 text-base leading-relaxed text-muted-foreground">
              <strong className="text-foreground">
                Foto {i + 1} de {SLIDES.length} — {slide.title}.{' '}
              </strong>
              {slide.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <p aria-live="polite" className="text-sm font-medium text-muted-foreground">
        Você está na foto {index + 1} de {SLIDES.length}: {current.title}.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Foto anterior"
          className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-base font-semibold text-foreground shadow-xs transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Anterior</span>
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === SLIDES.length - 1}
          aria-label="Próxima foto"
          className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-base font-semibold text-foreground shadow-xs transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Próximo</span>
          <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </button>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Escolher foto">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir para a foto ${i + 1} de ${SLIDES.length}: ${slide.title}`}
              aria-current={i === index ? 'true' : undefined}
              className={
                i === index
                  ? 'inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-brand px-4 py-2 text-base font-bold text-brand-foreground'
                  : 'inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-border bg-card px-4 py-2 text-base font-semibold text-foreground shadow-xs transition-colors hover:bg-accent'
              }
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
