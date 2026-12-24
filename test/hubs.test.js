'use strict';
/* Teste de hubs do site (understand 2026-12-24).
   Hubs: tema.css/tema.js/topo.css/topo.js/ofertas.js (15 páginas cada) e
   styles dividido em 5 partes na ordem da cascata original.
   Rodar: node --test test/hubs.test.js (sem dependência nova) */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const raiz = path.join(__dirname, '..');
const ler = (p) => fs.readFileSync(path.join(raiz, p), 'utf8');
const existe = (p) => fs.existsSync(path.join(raiz, p));

const HUBS = ['tema.css', 'tema.js', 'topo.css', 'topo.js', 'ofertas.js', 'site.js'];
const PARTES = ['styles-base.css', 'styles-cartoes.css', 'styles-paginas.css',
  'styles-escuro.css', 'styles-funis.css'];
const PAGINAS_TOPO = ['index.html', 'atualizacoes.html', 'manual/index.html',
  'salario/index.html', 'recibos/index.html', 'meu-ir/index.html',
  'central/index.html', 'vendas/index.html', 'faq/index.html', 'guia/index.html',
  'guia/documentos-sansei-japao/index.html', 'guia/yonsei-apoiador-japao/index.html',
  'guia/working-holiday-japao-curriculo/index.html',
  'guia/custo-ate-primeiro-salario-japao/index.html',
  'guia/juminzei-segundo-ano-japao/index.html'];
const PAGINAS_STYLES = ['index.html', 'atualizacoes.html', 'manual/index.html',
  'salario/index.html', 'recibos/index.html', 'meu-ir/index.html',
  'central/index.html', 'vendas/index.html', 'faq/index.html'];

test('hubs: arquivos centrais existem e não estão vazios', () => {
  for (const h of [...HUBS, ...PARTES, 'styles.css']) {
    assert.ok(existe(h), 'hub sumiu: ' + h);
    assert.ok(fs.statSync(path.join(raiz, h)).size > 0, 'hub vazio: ' + h);
  }
});

test('hubs: toda página com topo carrega tema/topo/ofertas', () => {
  for (const p of PAGINAS_TOPO) {
    const html = ler(p);
    for (const h of ['tema.css', 'tema.js', 'topo.css', 'topo.js', 'ofertas.js']) {
      assert.ok(html.includes(h), p + ' sem hub ' + h);
    }
  }
});

test('styles dividido: páginas linkam as 5 partes na ordem da cascata', () => {
  for (const p of PAGINAS_STYLES) {
    const html = ler(p);
    const pos = PARTES.map((parte) => html.indexOf(parte));
    pos.forEach((i, k) => assert.notEqual(i, -1, p + ' sem ' + PARTES[k]));
    assert.deepEqual([...pos].sort((a, b) => a - b), pos,
      p + ': partes fora de ordem quebram a cascata');
    assert.ok(!/href="(\.\.\/)?styles\.css/.test(html),
      p + ' ainda linka styles.css agregador (lento, @import em série)');
  }
});

test('styles dividido: agregador importa as partes na mesma ordem', () => {
  const agg = ler('styles.css');
  const pos = PARTES.map((parte) => agg.indexOf(parte));
  pos.forEach((i, k) => assert.notEqual(i, -1, 'styles.css sem @import de ' + PARTES[k]));
  assert.deepEqual([...pos].sort((a, b) => a - b), pos, 'agregador fora de ordem');
});

test('styles dividido: cada parte com chaves balanceadas e sem @import interno', () => {
  for (const parte of PARTES) {
    const css = ler(parte).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.equal((css.match(/{/g) || []).length, (css.match(/}/g) || []).length,
      parte + ': chaves desbalanceadas');
    assert.ok(!css.includes('@import'), parte + ' com @import interno');
  }
});

test('hubs: referência local de página resolve pra arquivo ou pasta com index', () => {
  for (const p of PAGINAS_TOPO) {
    const html = ler(p);
    const dir = path.dirname(p);
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const r = m[1];
      if (/^(https?:|data:|#|mailto:|tel:)/.test(r)) continue;
      const limpo = r.split('?')[0].split('#')[0];
      if (!limpo) continue;
      const alvo = path.normalize(path.join(dir, limpo));
      assert.ok(existe(alvo) || existe(path.join(alvo, 'index.html')),
        p + ' aponta pra nada: ' + r);
    }
  }
});
