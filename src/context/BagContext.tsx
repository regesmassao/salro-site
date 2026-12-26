import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  type AppSlug,
  type Platform,
  PRECOS_CENTAVOS,
  isExtraApp,
  sortApps,
} from '@/data/ofertas';

export interface BagState {
  manual: boolean;
  apps: AppSlug[];
  plataforma: Platform | null;
  montado: boolean;
}

export type SheetPanel = 'busca' | 'sacola' | 'menu' | null;

interface BagContextValue {
  bag: BagState;
  itemCount: number;
  comboApps: AppSlug[];
  extraApps: Array<'central' | 'vendas'>;
  comboTotal: number;
  extraTotal: number;
  grandTotal: number;
  activeSheet: SheetPanel;
  openSheet: (panel: Exclude<SheetPanel, null>) => void;
  closeSheet: () => void;
  setManualCombo: (apps: AppSlug[], plataforma: Platform | null) => void;
  addApp: (slug: AppSlug, openBag?: boolean) => void;
  removeApp: (slug: 'manual' | AppSlug) => void;
  setPlatform: (plataforma: Platform) => void;
  clearBag: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const STORAGE_KEY = 'salro-sacola';
const EMPTY_BAG: BagState = { manual: false, apps: [], plataforma: null, montado: false };

function isValidAppSlug(value: unknown): value is AppSlug {
  return (
    value === 'salario' ||
    value === 'recibos' ||
    value === 'meu-ir' ||
    value === 'central' ||
    value === 'vendas'
  );
}

function readBag(): BagState {
  if (typeof window === 'undefined') return EMPTY_BAG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_BAG;
    const parsed = JSON.parse(raw) as Partial<BagState>;
    if (!parsed || !Array.isArray(parsed.apps)) return EMPTY_BAG;
    const apps = sortApps(parsed.apps.filter(isValidAppSlug));
    const manual = parsed.manual === undefined ? Boolean(parsed.montado) : Boolean(parsed.manual);
    const plataforma: Platform | null =
      parsed.plataforma === 'Hotmart' || parsed.plataforma === 'Kiwify'
        ? parsed.plataforma
        : null;
    return {
      manual,
      apps,
      plataforma,
      montado: manual || apps.length > 0,
    };
  } catch {
    return EMPTY_BAG;
  }
}

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagState>(readBag);
  const [activeSheet, setActiveSheet] = useState<SheetPanel>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const persist = useCallback((next: BagState) => {
    const normalized: BagState = {
      manual: Boolean(next.manual),
      apps: sortApps(next.apps),
      plataforma: next.plataforma,
      montado: Boolean(next.manual) || next.apps.length > 0,
    };
    setBag(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setBag(readBag());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const setManualCombo = useCallback(
    (comboSlugs: AppSlug[], plataforma: Platform | null) => {
      setBag((prev) => {
        const extras = prev.apps.filter(isExtraApp);
        const next: BagState = {
          manual: true,
          apps: sortApps([...comboSlugs.filter((a) => !isExtraApp(a)), ...extras]),
          plataforma,
          montado: true,
        };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* storage unavailable */
        }
        return next;
      });
    },
    []
  );

  const addApp = useCallback(
    (slug: AppSlug, openBag = false) => {
      const alreadyIn = bag.apps.includes(slug);
      persist({
        ...bag,
        apps: alreadyIn ? bag.apps : [...bag.apps, slug],
      });
      if (!alreadyIn) {
        showToast('Adicionado à sacola — você ainda não pagou');
      }
      if (openBag) setActiveSheet('sacola');
    },
    [bag, persist, showToast]
  );

  const removeApp = useCallback(
    (slug: 'manual' | AppSlug) => {
      if (slug === 'manual') {
        persist({
          manual: false,
          plataforma: null,
          apps: bag.apps.filter(isExtraApp),
          montado: bag.apps.some(isExtraApp),
        });
        return;
      }
      persist({
        ...bag,
        apps: bag.apps.filter((a) => a !== slug),
      });
    },
    [bag, persist]
  );

  const setPlatform = useCallback(
    (plataforma: Platform) => {
      persist({ ...bag, plataforma });
    },
    [bag, persist]
  );

  const clearBag = useCallback(() => {
    persist(EMPTY_BAG);
  }, [persist]);

  const openSheet = useCallback((panel: Exclude<SheetPanel, null>) => {
    setActiveSheet((prev) => (prev === panel ? null : panel));
  }, []);

  const closeSheet = useCallback(() => setActiveSheet(null), []);

  const comboApps = useMemo(() => bag.apps.filter((a) => !isExtraApp(a)), [bag.apps]);
  const extraApps = useMemo(() => bag.apps.filter(isExtraApp), [bag.apps]);

  const comboTotal = useMemo(() => {
    if (!bag.manual) return 0;
    return PRECOS_CENTAVOS.manual + comboApps.reduce((sum, slug) => sum + PRECOS_CENTAVOS[slug], 0);
  }, [bag.manual, comboApps]);

  const extraTotal = useMemo(
    () => extraApps.reduce((sum, slug) => sum + PRECOS_CENTAVOS[slug], 0),
    [extraApps]
  );

  const grandTotal = comboTotal + extraTotal;
  const itemCount = (bag.manual ? 1 : 0) + bag.apps.length;

  return (
    <BagContext.Provider
      value={{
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
        setManualCombo,
        addApp,
        removeApp,
        setPlatform,
        clearBag,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-xl border border-border bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </BagContext.Provider>
  );
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used inside BagProvider');
  return ctx;
}
