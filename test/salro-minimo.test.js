'use strict';
/* Suite mínima Salro (F-004) — site: gate/checkout + dinheiro.
   Rodar: node --test test/salro-minimo.test.js   (sem dependência nova) */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raiz = path.join(__dirname, '..');
const ler = (p) => fs.readFileSync(path.join(raiz, p), 'utf8');
const topo = ler('topo.js');
const configurador = ler('manual/configurador.js');

/* Extrai uma `function nome(...) {...}` real (chaves balanceadas). */
function funcao(fonte, nome, contexto) {
  const i = fonte.indexOf('function ' + nome + '(');
  assert.notEqual(i, -1, nome + ' não encontrada');
  const ini = fonte.indexOf('{', i);
  let prof = 0;
  for (let j = ini; j < fonte.length; j++) {
    if (fonte[j] === '{') prof++;
    else if (fonte[j] === '}' && --prof === 0) {
      return vm.runInNewContext('(' + fonte.slice(i, j + 1) + ')', contexto || {});
    }
  }
  throw new Error(nome + ': sem fechamento');
}

/* Fonte única de preços/checkouts: ofertas.js (window.SALRO_OFERTAS). */
const janela = {};
vm.runInNewContext(ler('ofertas.js'), {
  window: janela,
  document: { readyState: 'complete', querySelectorAll: () => [] },
});
const OFERTAS = JSON.parse(JSON.stringify(janela.SALRO_OFERTAS));
const PRECOS = OFERTAS.precosCentavos;
const COMBOS = OFERTAS.combos;
const EXTRAS = OFERTAS.extras;

test('dinheiro: preços oficiais em centavos, sem preço redondo/,90', () => {
  assert.deepEqual(PRECOS, {
    manual: 19700, salario: 4960, recibos: 5970,
    'meu-ir': 7480, central: 6740, vendas: 9740,
  });
  for (const [slug, c] of Object.entries(PRECOS)) {
    assert.ok(Number.isInteger(c) && c > 0, slug);
    if (slug !== 'manual') assert.notEqual(c % 100, 90, slug + ' caiu no ,90');
  }
});

test('dinheiro: brl() formata centavos em R$ pt-BR', () => {
  const brl = funcao(topo, 'brl');
  assert.equal(brl(19700), 'R$ 197,00');
  assert.equal(brl(4960), 'R$ 49,60');
  assert.equal(brl(38110), 'R$ 381,10'); /* Manual + 3 apps do combo */
  assert.equal(brl(123456), 'R$ 1.234,56');
  assert.equal(brl(0), 'R$ 0,00');
});

test('checkout: 8 combos x Hotmart/Kiwify, URL única e https da plataforma', () => {
  const chaves = ['', 'salario', 'recibos', 'meu-ir', 'salario+recibos',
    'salario+meu-ir', 'recibos+meu-ir', 'salario+recibos+meu-ir'];
  assert.deepEqual(Object.keys(COMBOS).sort(), chaves.slice().sort());
  const urls = [];
  for (const k of chaves) {
    assert.match(COMBOS[k].Hotmart, /^https:\/\/pay\.hotmart\.com\//, k);
    assert.match(COMBOS[k].Kiwify, /^https:\/\/pay\.kiwify\.com\.br\//, k);
    urls.push(COMBOS[k].Hotmart, COMBOS[k].Kiwify);
  }
  assert.equal(new Set(urls).size, urls.length, 'checkout repetido entre combos');
});

test('checkout: Central/Vendas têm pagamento próprio, fora do combo', () => {
  for (const slug of ['central', 'vendas']) {
    assert.match(EXTRAS[slug].Hotmart, /^https:\/\/pay\.hotmart\.com\//, slug);
    assert.match(EXTRAS[slug].Kiwify, /^https:\/\/pay\.kiwify\.com\.br\//, slug);
    const pagina = ler(slug + '/index.html');
    /* página pode linkar direto ou via data-oferta-extra; se linkar, bate */
    for (const url of pagina.match(/https:\/\/pay\.(?:hotmart\.com|kiwify\.com\.br)\/[^"'\s]+/g) || []) {
      assert.ok([EXTRAS[slug].Hotmart, EXTRAS[slug].Kiwify].includes(url),
        slug + ': checkout da página fora da fonte única: ' + url);
    }
  }
});

test('checkout: topo e configurador leem da fonte única, sem URL solta', () => {
  assert.match(topo, /SALRO_OFERTAS/);
  assert.match(configurador, /SALRO_OFERTAS/);
  assert.doesNotMatch(topo, /pay\.(hotmart|kiwify)/, 'topo.js com checkout hardcoded');
  assert.doesNotMatch(configurador, /pay\.(hotmart|kiwify)/, 'configurador com checkout hardcoded');
});

test('dinheiro: total do combo é a soma exata dos itens', () => {
  const total = (apps) => PRECOS.manual + apps.reduce((t, a) => t + PRECOS[a], 0);
  assert.equal(total([]), 19700);
  assert.equal(total(['salario']), 24660);
  assert.equal(total(['salario', 'recibos', 'meu-ir']), 38110);
});

test('gate/vitrine: cada funil mostra o preço oficial e destino conhecido', () => {
  const conhecidos = new Set([
    ...Object.values(COMBOS).flatMap((c) => [c.Hotmart, c.Kiwify]),
    ...Object.values(EXTRAS).flatMap((c) => [c.Hotmart, c.Kiwify]),
  ]);
  const brl = funcao(topo, 'brl');
  for (const slug of ['salario', 'recibos', 'meu-ir', 'central', 'vendas']) {
    const pagina = ler(slug + '/index.html');
    assert.ok(pagina.includes(brl(PRECOS[slug])), slug + ': preço da página != PRECOS');
    const destinos = [...pagina.matchAll(/data-destino="([^"]+)"/g)].map((m) => m[1]);
    for (const d of destinos) assert.ok(conhecidos.has(d), slug + ': destino desconhecido ' + d);
    for (const m of pagina.matchAll(/data-oferta-combo="([^"]*)"/g)) {
      assert.ok(m[1] in COMBOS, slug + ': combo desconhecido ' + m[1]);
    }
    for (const m of pagina.matchAll(/data-oferta-extra="([^"]*)"/g)) {
      assert.ok(m[1] in EXTRAS, slug + ': extra desconhecido ' + m[1]);
    }
  }
  assert.ok(ler('manual/index.html').includes('R$ 197'), 'Manual sem preço na vitrine');
});

test('gate: Etapa 1 grátis anunciada e nenhum checkout em dólar', () => {
  assert.match(ler('index.html'), /Etapa 1 gratuita/);
  assert.match(ler('manual/index.html'), /Etapa 1 grátis|Etapa 1 gratuita/);
  for (const p of ['index.html', 'manual/index.html', 'salario/index.html',
    'recibos/index.html', 'meu-ir/index.html', 'central/index.html', 'vendas/index.html']) {
    assert.doesNotMatch(ler(p), /US\$|USD/, p + ': comprador BR não vê dólar');
  }
});

test('untangle: produção sem console.log, catch vazio ou TODO solto', () => {
  const fs2 = require('node:fs');
  const path2 = require('node:path');
  const walk = (d) => fs2.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    if (e.name === '.git' || e.name === 'test') return [];
    const p = path2.join(d, e.name);
    if (e.isDirectory()) return walk(p);
    return /\.(js|html)$/.test(e.name) && !e.name.endsWith('-data.js') ? [p] : [];
  });
  for (const p of walk(raiz)) {
    const t = fs2.readFileSync(p, 'utf8');
    assert.doesNotMatch(t, /console\.(log|debug|info)\s*\(/, p);
    assert.doesNotMatch(t, /catch\s*(\([^)]*\))?\s*\{\s*\}/, p);
    assert.doesNotMatch(t, /(\/\/|\/\*|<!--)\s*(TODO|FIXME)\b/, p);
  }
});
