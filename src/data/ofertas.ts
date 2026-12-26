export type Platform = 'Hotmart' | 'Kiwify';
export type AppSlug = 'salario' | 'recibos' | 'meu-ir' | 'central' | 'vendas';
export type ProductSlug = 'manual' | AppSlug;

export const PRECOS_CENTAVOS = Object.freeze({
  manual: 19700,
  salario: 4960,
  recibos: 5970,
  'meu-ir': 7480,
  central: 6740,
  vendas: 9740,
} as const satisfies Record<ProductSlug, number>);

export const COMBOS: Readonly<Record<string, Readonly<Record<Platform, string>>>> = Object.freeze({
  '': Object.freeze({
    Hotmart: 'https://pay.hotmart.com/P103409725N?off=t1tdytqn',
    Kiwify: 'https://pay.kiwify.com.br/HOqFURD',
  }),
  salario: Object.freeze({
    Hotmart: 'https://pay.hotmart.com/C103622375R?off=r54ezn1z',
    Kiwify: 'https://pay.kiwify.com.br/gbROkNK',
  }),
  recibos: Object.freeze({
    Hotmart: 'https://pay.hotmart.com/C103622375R?off=36i6likm',
    Kiwify: 'https://pay.kiwify.com.br/A9kI0wV',
  }),
  'meu-ir': Object.freeze({
    Hotmart: 'https://pay.hotmart.com/C103622375R?off=kf1vk2d9',
    Kiwify: 'https://pay.kiwify.com.br/Jn3aNfx',
  }),
  'salario+recibos': Object.freeze({
    Hotmart: 'https://pay.hotmart.com/C103622375R?off=qyfllmmq',
    Kiwify: 'https://pay.kiwify.com.br/4WnJOHx',
  }),
  'salario+meu-ir': Object.freeze({
    Hotmart: 'https://pay.hotmart.com/C103622375R?off=e6v89km8',
    Kiwify: 'https://pay.kiwify.com.br/wC6QK9m',
  }),
  'recibos+meu-ir': Object.freeze({
    Hotmart: 'https://pay.hotmart.com/C103622375R?off=4hbms92e',
    Kiwify: 'https://pay.kiwify.com.br/YxYc3Nq',
  }),
  'salario+recibos+meu-ir': Object.freeze({
    Hotmart: 'https://pay.hotmart.com/C103622375R?off=b2j8hfrk',
    Kiwify: 'https://pay.kiwify.com.br/RX4C5rQ',
  }),
});

export const EXTRAS: Readonly<Record<'central' | 'vendas', Readonly<Record<Platform, string>>>> = Object.freeze({
  central: Object.freeze({
    Hotmart: 'https://pay.hotmart.com/F109166880X',
    Kiwify: 'https://pay.kiwify.com.br/OeItMpO',
  }),
  vendas: Object.freeze({
    Hotmart: 'https://pay.hotmart.com/K109166936I',
    Kiwify: 'https://pay.kiwify.com.br/67XF7m2',
  }),
});

export const COMBO_APP_ORDER: readonly AppSlug[] = ['salario', 'recibos', 'meu-ir'];
export const ALL_APPS_ORDER: readonly AppSlug[] = ['salario', 'recibos', 'meu-ir', 'central', 'vendas'];

export function isExtraApp(slug: AppSlug): slug is 'central' | 'vendas' {
  return slug === 'central' || slug === 'vendas';
}

export function sortApps(apps: AppSlug[]): AppSlug[] {
  const unique = Array.from(new Set(apps));
  return unique.sort((a, b) => ALL_APPS_ORDER.indexOf(a) - ALL_APPS_ORDER.indexOf(b));
}

export function brl(centavos: number): string {
  return (
    'R$ ' +
    (centavos / 100)
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  );
}

export function brlShort(centavos: number): string {
  return brl(centavos).replace(',00', '');
}

export function normalizeText(text: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
