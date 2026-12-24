'use strict';
/* Mutation histórica (2026-12-24): sobreviventes do ofertas.js
   (freeze das tabelas, ramo href x data-destino) + regras da sacola
   do topo.js (combo exato, extra separado, total nunca mente) +
   vídeo preto/CSP. Rodar: node --test test/ofertas-topo.test.js */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raiz = path.join(__dirname, '..');
const ler = (p) => fs.readFileSync(path.join(raiz, p), 'utf8');

/* ---------- ofertas.js: freeze + preencher ---------- */
function carregarOfertas(elementos, readyState) {
  const janela = {};
  const ouvintes = {};
  vm.runInNewContext(ler('ofertas.js'), {
    window: janela,
    document: {
      readyState: readyState || 'complete',
      querySelectorAll: () => elementos || [],
      addEventListener: (t, f) => { ouvintes[t] = f; },
    },
  });
  return { ofertas: janela.SALRO_OFERTAS, ouvintes };
}
function elemento(tag, attrs) {
  return {
    tagName: tag,
    dataset: {},
    _attrs: Object.assign({}, attrs),
    hasAttribute(k) { return k in this._attrs; },
    getAttribute(k) { return k in this._attrs ? this._attrs[k] : null; },
    setAttribute(k, v) { this._attrs[k] = v; },
  };
}

test('ofertas: tabelas congeladas em todos os níveis (preço não muda por fora)', () => {
  const { ofertas } = carregarOfertas([]);
  assert.ok(Object.isFrozen(ofertas), 'SALRO_OFERTAS');
  assert.ok(Object.isFrozen(ofertas.precosCentavos), 'precosCentavos');
  assert.ok(Object.isFrozen(ofertas.combos), 'combos');
  assert.ok(Object.isFrozen(ofertas.combos['']), 'combos[""]');
  assert.ok(Object.isFrozen(ofertas.combos['salario+recibos+meu-ir']), 'combo cheio');
  assert.ok(Object.isFrozen(ofertas.extras), 'extras');
  assert.ok(Object.isFrozen(ofertas.extras.central), 'extras.central');
  assert.ok(Object.isFrozen(ofertas.extras.vendas), 'extras.vendas');
  try { ofertas.precosCentavos.manual = 1; } catch (e) { /* strict: pode lançar */ }
  try { ofertas.combos[''].Hotmart = 'https://exemplo.invalid/'; } catch (e) { /* idem */ }
  assert.equal(ofertas.precosCentavos.manual, 19700);
  assert.match(ofertas.combos[''].Hotmart, /^https:\/\/pay\.hotmart\.com\//);
});

test('ofertas: link recebe href, arrastar recebe data-destino, desconhecido fica intacto', () => {
  const linkCombo = elemento('A', { 'data-oferta-combo': 'salario', 'data-plataforma': 'Hotmart' });
  const arrastarExtra = elemento('DIV', { 'data-oferta-extra': 'central', 'data-plataforma': 'Kiwify' });
  const linkExtra = elemento('A', { 'data-oferta-extra': 'vendas', 'data-plataforma': 'Hotmart' });
  const comboRuim = elemento('A', { 'data-oferta-combo': 'nao-existe', 'data-plataforma': 'Hotmart' });
  const plataformaRuim = elemento('DIV', { 'data-oferta-combo': '', 'data-plataforma': 'Pix' });
  const { ofertas } = carregarOfertas([linkCombo, arrastarExtra, linkExtra, comboRuim, plataformaRuim]);
  assert.equal(linkCombo.getAttribute('href'), ofertas.combos.salario.Hotmart);
  assert.equal(linkCombo.dataset.destino, undefined, 'link não ganha data-destino');
  assert.equal(arrastarExtra.dataset.destino, ofertas.extras.central.Kiwify);
  assert.equal(arrastarExtra.getAttribute('href'), null, 'arrastar não ganha href');
  assert.equal(linkExtra.getAttribute('href'), ofertas.extras.vendas.Hotmart);
  assert.equal(comboRuim.getAttribute('href'), null, 'combo desconhecido não inventa destino');
  assert.equal(plataformaRuim.dataset.destino, undefined, 'plataforma desconhecida não inventa destino');
});

test('ofertas: com documento carregando, só preenche no DOMContentLoaded', () => {
  const link = elemento('A', { 'data-oferta-combo': '', 'data-plataforma': 'Kiwify' });
  const { ofertas, ouvintes } = carregarOfertas([link], 'loading');
  assert.equal(link.getAttribute('href'), null, 'não preenche antes da hora');
  assert.equal(typeof ouvintes.DOMContentLoaded, 'function');
  ouvintes.DOMContentLoaded();
  assert.equal(link.getAttribute('href'), ofertas.combos[''].Kiwify);
});

test('vídeo/CSP: funil com vídeo do Worker libera media-src e img-src dele', () => {
  for (const slug of ['manual', 'salario', 'recibos', 'meu-ir', 'central', 'vendas']) {
    const pagina = ler(slug + '/index.html');
    assert.match(pagina, /<video[^>]+src="https:\/\/salro-videos\.salro\.workers\.dev\//, slug + ': vídeo por URL real');
    assert.doesNotMatch(pagina, /src="data:video/, slug + ': data URI de vídeo o Safari não toca');
    const csp = (pagina.match(/Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
    assert.match(csp, /media-src[^;]*https:\/\/salro-videos\.salro\.workers\.dev/, slug + ': CSP sem media-src = vídeo preto');
    assert.match(csp, /img-src[^;]*https:\/\/salro-videos\.salro\.workers\.dev/, slug + ': CSP sem img-src = poster preto');
  }
});

/* ---------- topo.js: DOM falso mínimo ---------- */
class El {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.children = [];
    this.dataset = {};
    this.attrs = {};
    this.listeners = {};
    this.textContent = '';
    this.hidden = false;
    this.className = '';
    this.href = '';
    this.value = '';
    this._html = '';
    this._botoes = null;
    this._classes = {};
    const self = this;
    this.classList = {
      toggle(c, on) { self._classes[c] = !!on; },
      contains(c) { return !!self._classes[c]; },
    };
  }
  set innerHTML(v) { this._html = v; this._botoes = null; this.children = []; }
  get innerHTML() { return this._html; }
  appendChild(c) { this.children.push(c); return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); }
  disparar(t, ev) { (this.listeners[t] || []).forEach((f) => f(ev || { target: this })); }
  click() { this.disparar('click'); }
  focus() { this.focused = true; }
  querySelector(sel) {
    if (sel === '.topo-folha') return this._folha || (this._folha = new El('div'));
    if (sel.includes('topo-fechar')) return this._fechar || (this._fechar = new El('button'));
    return null;
  }
  querySelectorAll(sel) {
    if (!this._botoes) {
      this._botoes = [];
      const re = /data-(excluir|sacola-app|topo)="([^"]+)"/g;
      let m;
      while ((m = re.exec(this._html))) {
        const b = new El('button');
        const chave = m[1] === 'sacola-app' ? 'sacolaApp' : m[1];
        b.dataset[chave] = m[2];
        this._botoes.push(b);
      }
    }
    if (sel === '[data-excluir]') return this._botoes.filter((b) => b.dataset.excluir);
    if (sel === '[data-sacola-app]') return this._botoes.filter((b) => b.dataset.sacolaApp);
    if (sel === '[data-topo]') return this._botoes.filter((b) => b.dataset.topo);
    return [];
  }
}

function carregarTopo(sacola, opcoes) {
  const o = opcoes || {};
  const { ofertas } = carregarOfertas([]);
  const guardado = {};
  if (sacola !== undefined) guardado['salro-sacola'] = JSON.stringify(sacola);
  const header = new El('header');
  const selo = new El('span');
  const body = new El('body');
  body.style = {};
  const docOuvintes = {};
  const adicionar = o.adicionar || [];
  const documento = {
    currentScript: o.semScript ? null : { getAttribute: () => 'topo.js' },
    readyState: 'complete',
    body,
    querySelector: (sel) => (sel === 'header' ? header : null),
    querySelectorAll: (sel) => (sel === '[data-adicionar-sacola]' ? adicionar : []),
    createElement: (tag) => new El(tag),
    getElementById: (id) => (id === 'topo-selo-sacola' ? selo : null),
    addEventListener: (t, f) => { (docOuvintes[t] = docOuvintes[t] || []).push(f); },
    dispatchEvent: () => true,
  };
  const janela = {
    SALRO_OFERTAS: ofertas,
    location: { pathname: o.pathname || '/manual/' },
    localStorage: {
      getItem: (k) => (k in guardado ? guardado[k] : null),
      setItem: (k, v) => { guardado[k] = String(v); },
    },
    addEventListener: () => {},
  };
  class CustomEvent { constructor(tipo, init) { this.type = tipo; this.detail = init && init.detail; } }
  vm.runInNewContext(ler('topo.js'), { window: janela, document: documento, CustomEvent, console });
  const painel = body.children[0];
  const folha = painel.querySelector('.topo-folha');
  const botoes = {};
  header.querySelectorAll('[data-topo]').forEach((b) => { botoes[b.dataset.topo] = b; });
  const sacolaGuardada = () => JSON.parse(guardado['salro-sacola'] || 'null');
  const textoFolha = () => folha.innerHTML + folha.children.map(
    (c) => c.innerHTML + '|' + c.textContent + '|' + c.href + '|' + c.className).join('\n');
  return { ofertas, header, selo, body, painel, folha, botoes, docOuvintes, sacolaGuardada, textoFolha };
}

test('topo: monta marca/busca/sacola/menu e selo conta Manual + apps', () => {
  const t = carregarTopo({ apps: ['salario', 'central'], plataforma: null, manual: true });
  assert.match(t.header.innerHTML, /<a class="marca-salro" href="\.\.\/"/);
  assert.match(t.header.innerHTML, /<div class="topo-acoes">/);
  assert.match(t.header.innerHTML, /data-topo="sacola"[^>]*>.*Sacola/s);
  assert.match(t.header.innerHTML, /<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11"/, 'ícone busca íntegro');
  assert.match(t.header.innerHTML, /<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/, 'ícone sacola íntegro');
  assert.match(t.header.innerHTML, /<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c/, 'faisca decorativa escondida do leitor de tela');
  assert.ok(t.header.innerHTML.endsWith('</div>'));
  assert.equal(t.selo.textContent, 3);
  assert.equal(t.selo.hidden, false);
  const vazia = carregarTopo(undefined, { semScript: true, pathname: '/salario/' });
  assert.equal(vazia.selo.textContent, 0);
  assert.equal(vazia.selo.hidden, true, 'selo some com sacola vazia');
  assert.match(vazia.header.innerHTML, /href="\.\.\/"/, 'sem currentScript, base sai do caminho');
});

test('topo sacola: combo exato, extra separado, total é a soma dos pagamentos', () => {
  const t = carregarTopo({
    apps: ['vendas', 'meu-ir', 'central', 'salario'], plataforma: 'Hotmart', manual: true,
  });
  t.botoes.sacola.click();
  assert.equal(t.painel.hidden, false);
  assert.equal(t.botoes.sacola.getAttribute('aria-expanded'), 'true');
  assert.equal(t.botoes.menu.getAttribute('aria-expanded'), 'false');
  const texto = t.textoFolha();
  assert.match(texto, /<p class="topo-apoio">Confira item por item\. O total nunca mente/);
  assert.match(texto, /<span class="topo-ponto" style="background:#E60012"><\/span>/);
  assert.match(texto, /<span class="topo-ponto" style="background:#7C5CD6"><\/span>/, 'ponto da Central na cor dela');
  assert.equal((texto.match(/<\/div><\/li>/g) || []).length, 6, 'Manual + 5 apps, item fechado um a um');
  assert.match(texto, /<span class="topo-preco">R\$ 197,00<\/span>/, 'Manual no preço oficial');
  assert.match(texto, /<span class="topo-preco">\+ R\$ 59,70<\/span>/, 'Recibos fora mostra o acréscimo');
  assert.match(texto, /<\/div><\/li>/);
  assert.match(texto, /Pagar agora \(combo do Manual\)<\/span><b>R\$ 321,40<\/b>/,
    'combo = Manual + Salário + Meu IR, sem Central/Vendas');
  assert.match(texto, /Central \+ Vendas \(pagamento separado\)<\/span><b>R\$ 164,80<\/b>/);
  assert.match(texto, /Total da sacola<\/span><b>R\$ 486,20<\/b>/, 'total = combo + separado');
  const totais = t.folha.children.filter((c) => c.className.startsWith('topo-total'));
  assert.deepEqual(totais.map((c) => c.className),
    ['topo-total topo-subtotal', 'topo-total topo-subtotal', 'topo-total'],
    'subtotal marcado, total forte');
  const links = t.folha.children.filter((c) => c.className === 'topo-pagar');
  assert.equal(links[0].href, t.ofertas.combos['salario+meu-ir'].Hotmart,
    'checkout do combo exato, sem remarcar apps');
  assert.match(links[0].textContent, /Pagar combo do Manual R\$ 321,40 na Hotmart/);
  assert.equal(links[1].href, t.ofertas.extras.central.Hotmart);
  assert.equal(links[2].href, t.ofertas.extras.vendas.Hotmart);
  const plataformas = t.folha.children.find((c) => c.className === 'topo-plataformas');
  assert.equal(plataformas.children[0].getAttribute('aria-pressed'), 'true', 'Hotmart marcada');
  assert.equal(plataformas.children[1].getAttribute('aria-pressed'), 'false');
  plataformas.children[1].click(); /* troca pra Kiwify */
  assert.equal(t.sacolaGuardada().plataforma, 'Kiwify');
  assert.deepEqual(t.sacolaGuardada().apps, ['salario', 'meu-ir', 'central', 'vendas'],
    'trocar plataforma não perde os apps nem a ordem do combo');
  const links2 = t.folha.children.filter((c) => c.className === 'topo-pagar');
  assert.equal(links2[0].href, t.ofertas.combos['salario+meu-ir'].Kiwify);
});

test('topo sacola: excluir Manual leva os apps do combo, Central/Vendas ficam', () => {
  const t = carregarTopo({
    apps: ['salario', 'central'], plataforma: 'Hotmart', manual: true,
  });
  t.botoes.sacola.click();
  const lista = t.folha.children.find((c) => c.className === 'topo-lista');
  lista.querySelectorAll('[data-excluir]')
    .find((b) => b.dataset.excluir === 'manual').click();
  const s = t.sacolaGuardada();
  assert.equal(s.manual, false);
  assert.deepEqual(s.apps, ['central'], 'app do combo sai junto, extra fica');
  assert.equal(s.plataforma, null);
  assert.match(t.textoFolha(), /Quer também o Manual\? Montar pedido/);
  assert.match(t.textoFolha(), /Total da sacola<\/span><b>R\$ 67,40<\/b>|Total<\/span><b>R\$ 67,40<\/b>/);
});

test('topo sacola: vazia convida a montar; limpar tira tudo', () => {
  const t = carregarTopo(undefined);
  t.botoes.sacola.click();
  assert.match(t.textoFolha(), /Nada na sacola ainda/);
  const montar = t.folha.children.find((c) => c.className === 'topo-pagar');
  assert.equal(montar.href, '../manual/#montar-pedido');
  assert.match(t.textoFolha(), /central\/|Central/);
  const t2 = carregarTopo({ apps: ['vendas'], plataforma: 'Kiwify', manual: false });
  t2.botoes.sacola.click();
  assert.match(t2.textoFolha(), /Total da sacola<\/span><b>R\$ 97,40<\/b>/, 'só extra: total é o extra');
  t2.folha.children.find((c) => c.className === 'topo-limpar').click();
  assert.deepEqual(t2.sacolaGuardada().apps, []);
  assert.equal(t2.sacolaGuardada().manual, false);
  assert.match(t2.textoFolha(), /Nada na sacola ainda/);
});

test('topo sacola: plataforma inválida e app desconhecido não viram checkout', () => {
  const t = carregarTopo({ apps: ['desconhecido', 'salario'], plataforma: 'Pix', manual: true });
  t.botoes.sacola.click();
  const pagar = t.folha.children.find((c) => c.className === 'topo-pagar');
  assert.equal(pagar.href, '#');
  assert.equal(pagar.textContent, 'Escolha Hotmart ou Kiwify acima');
  assert.match(t.textoFolha(), /Total<\/span><b>R\$ 246,60<\/b>/,
    'desconhecido filtrado; Manual + Salário');
  assert.equal(t.folha.children.find((c) => c.className.startsWith('topo-total')).className,
    'topo-total', 'total único é forte, não subtotal');
  const soComboSemManual = carregarTopo({ apps: ['salario'], plataforma: null, manual: false });
  soComboSemManual.botoes.sacola.click();
  const montar2 = soComboSemManual.folha.children.find((c) => c.className === 'topo-editar');
  assert.equal(montar2.href, '../manual/#montar-pedido');
  assert.equal(montar2.textContent, 'Quer também o Manual? Montar pedido');
  const antiga = carregarTopo({ apps: ['salario'], montado: true }); /* sacola antiga sem campo manual */
  antiga.botoes.sacola.click();
  assert.match(antiga.textoFolha(), /Manual completo/);
  assert.match(antiga.textoFolha(), /Total<\/span><b>R\$ 246,60<\/b>/);
});

test('topo menu/busca: menu só com itens de menu, busca sem acento acha', () => {
  const t = carregarTopo(undefined);
  t.botoes.menu.click();
  const menu = t.textoFolha();
  assert.match(menu, /Manual completo/);
  assert.match(menu, /12 capítulos · R\$ 197 primeiros 100/);
  assert.match(menu, /<span class="topo-ponto" style="background:#CD9264"><\/span>/, 'ponto do Salário na cor dele');
  assert.match(menu, /Etapa 1 gratuita/);
  assert.match(menu, /Central/);
  assert.match(menu, /Vendas/);
  assert.doesNotMatch(menu, /documentos-sansei/, 'página de guia não entra no menu');
  assert.doesNotMatch(menu, /Custo até o 1º salário/);
  t.botoes.busca.click();
  const campo = t.folha.children.find((c) => c.className === 'topo-busca-campo');
  const lista = t.folha.children.find((c) => c.className === 'topo-lista');
  campo.value = 'holerite';
  campo.disparar('input');
  assert.match(lista.innerHTML, /Salário/);
  assert.doesNotMatch(lista.innerHTML, /Recibos/);
  campo.value = 'salario'; /* sem acento */
  campo.disparar('input');
  assert.match(lista.innerHTML, /Salário/);
  campo.value = 'xyz-nada';
  campo.disparar('input');
  assert.match(lista.innerHTML, /Nada com esse nome/);
});

test('topo: Esc fecha, tocar de novo no mesmo botão fecha, botão adicionar reflete a sacola', () => {
  const botaoCentral = new El('button');
  botaoCentral.setAttribute('data-adicionar-sacola', 'central');
  const botaoVendas = new El('button');
  botaoVendas.setAttribute('data-adicionar-sacola', 'vendas');
  const t = carregarTopo(
    { apps: ['central'], plataforma: null, manual: false },
    { adicionar: [botaoCentral, botaoVendas] });
  assert.equal(botaoCentral.textContent, '✓ Na sacola — ver sacola');
  assert.equal(botaoCentral.classList.contains('na-sacola'), true);
  assert.equal(botaoVendas.textContent, 'Adicionar à sacola — R$ 97,40');
  assert.equal(botaoVendas.classList.contains('na-sacola'), false);
  t.botoes.menu.click();
  assert.equal(t.painel.hidden, false);
  t.docOuvintes.keydown.forEach((f) => f({ key: 'Escape' }));
  assert.equal(t.painel.hidden, true, 'Esc fecha o painel');
  assert.equal(t.botoes.menu.getAttribute('aria-expanded'), 'false');
  t.botoes.menu.click();
  t.botoes.menu.click();
  assert.equal(t.painel.hidden, true, 'segundo toque no mesmo botão fecha');
});
