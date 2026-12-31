import React, { useCallback, useRef, useState } from 'react';
import { AlertCircle, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoPosterCardProps {
  title: string;
  src: string;
  poster: string;
  fallbackPoster: string;
  caption: string;
  ariaLabel: string;
  className?: string;
}

export function VideoPosterCard({
  title,
  src,
  poster,
  fallbackPoster,
  caption,
  ariaLabel,
  className,
}: VideoPosterCardProps) {
  const [started, setStarted] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const pendingPlayRef = useRef(false);

  const activePoster = posterFailed ? fallbackPoster : poster;

  const videoRef = useCallback((node: HTMLVideoElement | null) => {
    if (node && pendingPlayRef.current) {
      pendingPlayRef.current = false;
      node.play().catch(() => {
        // If the browser requires a direct tap on native controls, keep video paused cleanly.
      });
    }
  }, []);

  return (
    <figure
      className={cn(
        'w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]',
        className
      )}
    >
      <figcaption className="flex items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-3 text-sm font-medium text-foreground break-words">
        <span className="min-w-0">{title}</span>
      </figcaption>

      <div className="relative aspect-video w-full max-w-full overflow-hidden bg-zinc-950">
        {!started ? (
          <button
            type="button"
            onClick={() => {
              setVideoFailed(false);
              pendingPlayRef.current = true;
              setStarted(true);
            }}
            aria-label={`Toque para assistir: ${ariaLabel}`}
            className="group relative block h-full w-full overflow-hidden border-0 bg-zinc-950 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white/80"
          >
            <img
              src={activePoster}
              alt={ariaLabel}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => {
                if (!posterFailed) setPosterFailed(true);
              }}
              className="absolute inset-0 block h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div
              className="absolute inset-0 bg-black/35 transition-colors duration-200 group-hover:bg-black/25"
              aria-hidden="true"
            />
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 p-3 text-center text-white sm:gap-3 sm:p-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg ring-2 ring-white/35 transition-transform duration-200 group-hover:scale-105 sm:h-16 sm:w-16 sm:ring-4">
                <Play className="ml-0.5 h-5 w-5 fill-current sm:h-7 sm:w-7" aria-hidden="true" />
              </span>
              <span className="max-w-full rounded-md bg-black/75 px-3 py-1 text-xs font-semibold leading-tight text-white sm:rounded-lg sm:px-4 sm:py-1.5 sm:text-sm">
                Toque para assistir
              </span>
            </div>
          </button>
        ) : videoFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-zinc-100 sm:gap-3 sm:p-6">
            <AlertCircle className="h-6 w-6 text-amber-400 sm:h-7 sm:w-7" aria-hidden="true" />
            <p className="text-sm font-medium">
              Não foi possível carregar este vídeo agora.
            </p>
            <p className="max-w-xs text-xs text-zinc-300 leading-relaxed">
              Confira sua conexão ou tente novamente em instantes.
            </p>
            <button
              type="button"
              onClick={() => {
                pendingPlayRef.current = false;
                setVideoFailed(false);
                setStarted(false);
              }}
              className="mt-1 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20 cursor-pointer sm:text-sm"
            >
              Tentar de novo
            </button>
            <a
              href={src}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 sm:text-sm"
            >
              Abrir vídeo direto
            </a>
          </div>
        ) : (
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            src={src}
            poster={activePoster}
            aria-label={ariaLabel}
            onError={() => setVideoFailed(true)}
            className="block h-full w-full max-w-full bg-zinc-950 object-contain outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white/75"
          />
        )}
      </div>

      <figcaption className="px-4 py-3.5 text-sm text-muted-foreground leading-relaxed break-words">
        {caption}
      </figcaption>
    </figure>
  );
}
