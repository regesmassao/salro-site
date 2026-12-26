import React from 'react';
import { ArrowRight, Lock } from 'lucide-react';

interface SlideToConfirmProps {
  disabled: boolean;
  label: string;
  touchLabel: string;
  onConfirm: () => void;
}

/**
 * Primary senior-friendly checkout trigger: a large, readable, non-truncated tap button
 * replacing the risky drag slider so laypeople and older users never mis-tap or lose text.
 */
export function SlideToConfirm({
  disabled,
  label,
  touchLabel,
  onConfirm,
}: SlideToConfirmProps) {
  const displayLabel = touchLabel || label;

  return (
    <div className="space-y-2.5">
      <button
        type="button"
        disabled={disabled}
        onClick={onConfirm}
        className="flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-4 text-center text-base font-semibold leading-snug text-brand-foreground shadow-sm transition-[opacity,transform] duration-150 hover:opacity-92 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none cursor-pointer"
      >
        <span>{displayLabel}</span>
        {!disabled && <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-center text-sm text-muted-foreground">
        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {disabled
            ? 'Escolha Hotmart ou Kiwify acima para continuar.'
            : 'Nada é cobrado agora: você confere o valor antes de pagar.'}
        </span>
      </p>
    </div>
  );
}
