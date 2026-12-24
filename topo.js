"use strict";
/* Topo Salro (mecanismo modelado da Apple, identidade Salro):
   marca esquerda volta pra home; lupa busca produtos e guia;
   sacola mostra o combo montado (total, editar, pagar);
   menu lista os produtos. Um painel por vez, fecha no X/Esc/fora. */
(function () {
  var script = document.currentScript;
  var base = "";
  if (script && script.getAttribute("src")) {
    base = script.getAttribute("src").replace(/topo\.js.*$/, "");
  }
  if (!base) {
    var partes = window.location.pathname.split("/").filter(Boolean);
    if (partes.length && /\.html?$/.test(partes[partes.length - 1])) partes.pop();
    base = partes.length ? "../".repeat(partes.length) : "./";
  }
  var PRECOS = { manual: 19700, salario: 4960, recibos: 5970, "meu-ir": 7480, central: 6740, vendas: 9740 };
  /* combo = entra no pagamento do Manual (oferta exata nas plataformas).
     extra = Central/Vendas: checkout proprio em cada plataforma; pagam
     em pagamento separado, no valor exato mostrado na sacola. */
  var APPS = [
    { slug: "salario", nome: "Salário", cor: "#CD9264" },
    { slug: "recibos", nome: "Recibos", cor: "#B45309" },
    { slug: "meu-ir", nome: "Meu IR", cor: "#0B7A55" },
    { slug: "central", nome: "Central", cor: "#7C5CD6", extra: true },
    { slug: "vendas", nome: "Vendas", cor: "#D6540A", extra: true }
  ];
  function ehExtra(slug) { return slug === "central" || slug === "vendas"; }
  var CHECKOUTS_EXTRA = {
    central: { Hotmart: "https://pay.hotmart.com/F109166880X", Kiwify: "https://pay.kiwify.com.br/OeItMpO" },
    vendas: { Hotmart: "https://pay.hotmart.com/K109166936I", Kiwify: "https://pay.kiwify.com.br/67XF7m2" }
  };
  function ordenarApps(apps) {
    var ordem = APPS.map(function (x) { return x.slug; });
    return apps.slice().sort(function (a, b) { return ordem.indexOf(a) - ordem.indexOf(b); });
  }
  var COMBOS = {
    "": { Hotmart: "https://pay.hotmart.com/P103409725N?off=t1tdytqn", Kiwify: "https://pay.kiwify.com.br/HOqFURD" },
    "salario": { Hotmart: "https://pay.hotmart.com/C103622375R?off=r54ezn1z", Kiwify: "https://pay.kiwify.com.br/gbROkNK" },
    "recibos": { Hotmart: "https://pay.hotmart.com/C103622375R?off=36i6likm", Kiwify: "https://pay.kiwify.com.br/A9kI0wV" },
    "meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=kf1vk2d9", Kiwify: "https://pay.kiwify.com.br/Jn3aNfx" },
    "salario+recibos": { Hotmart: "https://pay.hotmart.com/C103622375R?off=qyfllmmq", Kiwify: "https://pay.kiwify.com.br/4WnJOHx" },
    "salario+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=e6v89km8", Kiwify: "https://pay.kiwify.com.br/wC6QK9m" },
    "recibos+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=4hbms92e", Kiwify: "https://pay.kiwify.com.br/YxYc3Nq" },
    "salario+recibos+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=b2j8hfrk", Kiwify: "https://pay.kiwify.com.br/RX4C5rQ" }
  };
  var INDICE = [
    { titulo: "Manual completo", detalhe: "12 capítulos · R$ 197 primeiros 100", url: "manual/", preco: "R$ 197", cor: "#E60012", busca: "manual japao documentos capitulos comprar" , menu: true },
    { titulo: "Etapa 1 gratuita", detalhe: "Documentos por geração, sem pagar", url: "https://regesmassao.github.io/salro-manual/", preco: "Grátis", cor: "#E60012", busca: "etapa 1 gratis documentos nisei sansei yonsei working holiday diagnostico caminho" , menu: true },
    { titulo: "Salário", detalhe: "Quanto ganho, fiel ao holerite", url: "salario/", preco: "R$ 49,60", cor: "#CD9264", busca: "salario holerite ganho horas ponto" , menu: true },
    { titulo: "Recibos", detalhe: "Pra onde foi o dinheiro", url: "recibos/", preco: "R$ 59,70", cor: "#B45309", busca: "recibos gastos compras mercado despesas" , menu: true },
    { titulo: "Meu IR", detalhe: "Quanto tenho investido", url: "meu-ir/", preco: "R$ 74,80", cor: "#0B7A55", busca: "ir imposto renda investimentos declaracao", menu: true },
    { titulo: "Central", detalhe: "A vida está progredindo, em um painel só", url: "central/", preco: "R$ 67,40", cor: "#7C5CD6", busca: "central painel vida progresso remessa consolidado", menu: true },
    { titulo: "Vendas", detalhe: "O negócio se paga? Gasto, CPA e equilíbrio", url: "vendas/", preco: "R$ 97,40", cor: "#D6540A", busca: "vendas negocio anuncio campanha cpa lucro equilibrio", menu: true },
    { titulo: "Dúvidas frequentes (FAQ)", detalhe: "Pix, senha, garantia, celular, combo", url: "faq/", preco: "", cor: "#C9A227", busca: "faq duvidas perguntas pix senha garantia acesso celular combo preco", menu: true },
    { titulo: "Guia gratuito", detalhe: "Por onde começar, por dor real", url: "guia/", preco: "Grátis", cor: "#14509B", busca: "guia comecar dor" , menu: true },
    { titulo: "Sansei: documentos", detalhe: "Koseki e certidões na ordem certa", url: "guia/documentos-sansei-japao/", preco: "Grátis", cor: "#14509B", busca: "sansei documentos koseki certidoes neto" },
    { titulo: "Yonsei: apoiador", detalhe: "O supporter obrigatório", url: "guia/yonsei-apoiador-japao/", preco: "Grátis", cor: "#14509B", busca: "yonsei apoiador supporter bisneto" },
    { titulo: "Working Holiday: currículo", detalhe: "Currículo e plano de 1 ano", url: "guia/working-holiday-japao-curriculo/", preco: "Grátis", cor: "#14509B", busca: "working holiday curriculo plano ferias trabalho" },
    { titulo: "Custo até o 1º salário", detalhe: "Quanto levar pra aguentar", url: "guia/custo-ate-primeiro-salario-japao/", preco: "Grátis", cor: "#14509B", busca: "custo primeiro salario reserva dinheiro levar" },
    { titulo: "Juminzei no 2º ano", detalhe: "O imposto que pega de surpresa", url: "guia/juminzei-segundo-ano-japao/", preco: "Grátis", cor: "#14509B", busca: "juminzei imposto municipal segundo ano" },
    { titulo: "Atualizações", detalhe: "O que mudou nos apps e no Manual", url: "atualizacoes.html", preco: "", cor: "#14509B", busca: "atualizacoes versoes novidades" , menu: true }
  ];
  function brl(c) {
    return "R$ " + (c / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function normalizar(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function lerSacola() {
    try {
      var v = JSON.parse(window.localStorage.getItem("salro-sacola") || "null");
      if (v && Array.isArray(v.apps)) {
        var apps = ordenarApps(v.apps.filter(function (a) { return PRECOS[a]; }));
        /* sacola antiga nao tinha campo manual: montado = Manual dentro */
        var manual = (v.manual === undefined) ? !!v.montado : !!v.manual;
        return { apps: apps,
                 plataforma: (v.plataforma === "Hotmart" || v.plataforma === "Kiwify") ? v.plataforma : null,
                 manual: manual,
                 montado: manual || apps.length > 0 };
      }
    } catch (e) {}
    return { apps: [], plataforma: null, manual: false, montado: false };
  }
  function gravarSacola(s) {
    s.apps = ordenarApps(s.apps || []);
    s.manual = !!s.manual;
    s.montado = s.manual || s.apps.length > 0;
    try { window.localStorage.setItem("salro-sacola", JSON.stringify(s)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("salro-sacola", { detail: s }));
    atualizarSelo();
  }
  function appsCombo(s) { return s.apps.filter(function (a) { return !ehExtra(a); }); }
  function appsExtra(s) { return s.apps.filter(ehExtra); }
  /* pagavel agora = combo do Manual, na oferta exata da plataforma */
  function pagavelAgora(s) {
    if (!s.manual) return 0;
    return PRECOS.manual + appsCombo(s).reduce(function (t, a) { return t + PRECOS[a]; }, 0);
  }
  function totalExtra(s) {
    return appsExtra(s).reduce(function (t, a) { return t + PRECOS[a]; }, 0);
  }
  function totalSacola(s) { return pagavelAgora(s) + totalExtra(s); }

  var ICONES = {
    busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
    sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    faisca: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.9 6.2 4.8 10.1 11 11-6.2.9-10.1 4.8-11 11-.9-6.2-4.8-10.1-11-11C7.2 11.1 11.1 7.2 12 1z" fill="#CD9264"/></svg>'
  };

  var painel, folha, botoes = {}, aberto = null, ultimoFoco = null;

  function atualizarSelo() {
    var selo = document.getElementById("topo-selo-sacola");
    if (!selo) return;
    var s = lerSacola();
    var n = (s.manual ? 1 : 0) + s.apps.length;
    selo.textContent = n;
    selo.hidden = n === 0;
  }
  function fechar() {
    if (!painel) return;
    painel.hidden = true;
    aberto = null;
    Object.keys(botoes).forEach(function (k) { botoes[k].setAttribute("aria-expanded", "false"); });
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }
  function abrir(qual, botao) {
    if (aberto === qual) { fechar(); return; }
    aberto = qual;
    ultimoFoco = botao;
    Object.keys(botoes).forEach(function (k) {
      botoes[k].setAttribute("aria-expanded", k === qual ? "true" : "false");
    });
    if (qual === "busca") montarBusca();
    else if (qual === "sacola") montarSacola();
    else montarMenu();
    painel.hidden = false;
    document.body.style.overflow = "hidden";
    var foco = folha.querySelector("input, .topo-fechar");
    if (foco) foco.focus();
  }
  function cabecalhoFolha(titulo, apoio) {
    folha.innerHTML =
      '<button type="button" class="topo-fechar" aria-label="Fechar">✕</button>' +
      "<h2>" + titulo + "</h2>" +
      (apoio ? '<p class="topo-apoio">' + apoio + "</p>" : "");
    folha.querySelector(".topo-fechar").addEventListener("click", fechar);
  }
  function itemHTML(item) {
    var url = /^https?:/.test(item.url) ? item.url : base + item.url;
    return '<li><a class="topo-item" href="' + url + '">' +
      '<span class="topo-ponto" style="background:' + item.cor + '"></span>' +
      "<span><b>" + item.titulo + "</b><span>" + item.detalhe + "</span></span>" +
      (item.preco ? '<span class="topo-preco">' + item.preco + "</span>" : "") +
      "</a></li>";
  }
  function montarBusca() {
    cabecalhoFolha("Buscar", "Produto ou guia. Toque no resultado pra abrir.");
    var campo = document.createElement("input");
    campo.className = "topo-busca-campo";
    campo.type = "search";
    campo.placeholder = "Ex.: documentos, central, vendas, pix…";
    campo.setAttribute("aria-label", "Buscar produto ou guia");
    var lista = document.createElement("ul");
    lista.className = "topo-lista";
    function render() {
      var q = normalizar(campo.value.trim());
      var achados = INDICE.filter(function (item) {
        return !q || normalizar(item.titulo + " " + item.detalhe + " " + item.busca).indexOf(q) !== -1;
      });
      lista.innerHTML = achados.length
        ? achados.map(itemHTML).join("")
        : '<li class="topo-vazio">Nada com esse nome. Tente “documentos” ou “salário”.</li>';
    }
    campo.addEventListener("input", render);
    folha.appendChild(campo);
    folha.appendChild(lista);
    render();
  }
  function montarMenu() {
    cabecalhoFolha("Produtos Salro", "Toque pra conhecer. Comprar monta o pedido sem remarcar nada.");
    var lista = document.createElement("ul");
    lista.className = "topo-lista";
    lista.innerHTML = INDICE.filter(function (i) { return i.menu; }).map(itemHTML).join("");
    folha.appendChild(lista);
    var alternador = document.getElementById("tema-alternador");
    if (alternador) {
      var linha = document.createElement("div");
      linha.className = "topo-tema-linha";
      linha.innerHTML = "<span>Tema do site</span>";
      linha.appendChild(alternador);
      folha.appendChild(linha);
    }
  }
  function montarSacola() {
    var s = lerSacola();
    cabecalhoFolha("Sua sacola", s.montado
      ? "Confira item por item. O total nunca mente: cada pagamento vem separado, no valor exato."
      : "Nada na sacola ainda. Monte o pedido do Manual ou conheça a Central e o Vendas.");
    if (!s.montado) {
      var montar = document.createElement("a");
      montar.className = "topo-pagar";
      montar.href = base + "manual/#montar-pedido";
      montar.textContent = "Montar meu pedido →";
      folha.appendChild(montar);
      var conhecer = document.createElement("ul");
      conhecer.className = "topo-lista";
      conhecer.innerHTML = INDICE.filter(function (i) {
        return i.url === "central/" || i.url === "vendas/";
      }).map(itemHTML).join("");
      folha.appendChild(conhecer);
      return;
    }
    var lista = document.createElement("ul");
    lista.className = "topo-lista";
    var html = "";
    if (s.manual) {
      html += '<li><div class="topo-item"><span class="topo-ponto" style="background:#E60012"></span>' +
        "<span><b>Manual completo</b><span>Na sacola · paga agora no combo</span></span>" +
        '<span class="topo-preco">' + brl(PRECOS.manual) + "</span>" +
        '<button type="button" class="topo-excluir" data-excluir="manual" aria-label="Excluir Manual completo da sacola">Excluir</button></div></li>';
    }
    APPS.forEach(function (app) {
      if (!app.extra && !s.manual) return; /* combo so existe com o Manual */
      var dentro = s.apps.indexOf(app.slug) !== -1;
      var nota = app.extra
        ? (dentro ? "Na sacola · pagamento separado" : "Fora da sacola · pagamento separado")
        : (dentro ? "Na sacola · paga agora no combo" : "Fora da sacola");
      html += '<li><div class="topo-item">' +
        '<span class="topo-ponto" style="background:' + app.cor + '"></span>' +
        "<span><b>" + app.nome + "</b><span>" + nota + "</span></span>" +
        '<span class="topo-preco">' + (dentro ? brl(PRECOS[app.slug]) : "+ " + brl(PRECOS[app.slug])) + "</span>" +
        (dentro
          ? '<button type="button" class="topo-excluir" data-excluir="' + app.slug + '" aria-label="Excluir ' + app.nome + ' da sacola">Excluir</button>'
          : '<button type="button" class="topo-excluir" data-sacola-app="' + app.slug + '" aria-label="Adicionar ' + app.nome + ' na sacola">Adicionar</button>') +
        "</div></li>";
    });
    lista.innerHTML = html;
    folha.appendChild(lista);
    lista.querySelectorAll("[data-excluir]").forEach(function (botao) {
      botao.addEventListener("click", function () {
        var atual = lerSacola();
        if (botao.dataset.excluir === "manual") {
          /* sem Manual, os apps do combo saem junto; Central/Vendas ficam */
          atual.manual = false;
          atual.plataforma = null;
          atual.apps = appsExtra(atual);
        } else {
          atual.apps = atual.apps.filter(function (a) { return a !== botao.dataset.excluir; });
        }
        gravarSacola(atual);
        montarSacola();
      });
    });
    lista.querySelectorAll("[data-sacola-app]").forEach(function (botao) {
      botao.addEventListener("click", function () {
        var atual = lerSacola();
        if (atual.apps.indexOf(botao.dataset.sacolaApp) === -1) atual.apps.push(botao.dataset.sacolaApp);
        gravarSacola(atual);
        montarSacola();
      });
    });

    var pagavel = pagavelAgora(s);
    var extra = totalExtra(s);
    var nomesExtra = appsExtra(s).map(function (slug) {
      return APPS.filter(function (a) { return a.slug === slug; })[0].nome;
    });
    function linhaTotal(rotulo, valor, forte) {
      var linha = document.createElement("div");
      linha.className = "topo-total" + (forte ? "" : " topo-subtotal");
      linha.innerHTML = "<span>" + rotulo + "</span><b>" + brl(valor) + "</b>";
      folha.appendChild(linha);
    }
    if (extra > 0) {
      if (s.manual) linhaTotal("Pagar agora (combo do Manual)", pagavel, false);
      linhaTotal(nomesExtra.join(" + ") + " (pagamento separado)", extra, false);
      linhaTotal("Total da sacola", pagavel + extra, true);
      var aviso = document.createElement("p");
      aviso.className = "topo-aviso";
      aviso.textContent = "Sem letra miúda: " + nomesExtra.join(" e ") + " têm pagamento próprio na Hotmart e na Kiwify, separado do combo do Manual. Escolha a plataforma abaixo e pague cada item pelo botão dele, no valor exato mostrado aqui, sem remarcar nada. Nunca pague um total diferente do combinado.";
      folha.appendChild(aviso);
    } else {
      linhaTotal("Total", pagavel, true);
    }

    if (s.manual || extra > 0) {
      var plataformas = document.createElement("div");
      plataformas.className = "topo-plataformas";
      plataformas.setAttribute("role", "group");
      plataformas.setAttribute("aria-label", "Escolha onde pagar");
      ["Hotmart", "Kiwify"].forEach(function (nome) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "topo-plataforma";
        b.textContent = "Pagar na " + nome;
        b.setAttribute("aria-pressed", s.plataforma === nome ? "true" : "false");
        b.addEventListener("click", function () {
          var atual = lerSacola();
          atual.plataforma = nome;
          gravarSacola(atual);
          montarSacola();
        });
        plataformas.appendChild(b);
      });
      folha.appendChild(plataformas);

      if (!s.plataforma) {
        var pagar = document.createElement("a");
        pagar.className = "topo-pagar";
        pagar.href = "#";
        pagar.setAttribute("aria-disabled", "true");
        pagar.textContent = "Escolha Hotmart ou Kiwify acima";
        folha.appendChild(pagar);
      } else {
        if (s.manual) {
          var pagarCombo = document.createElement("a");
          pagarCombo.className = "topo-pagar";
          pagarCombo.href = COMBOS[appsCombo(s).join("+")][s.plataforma];
          pagarCombo.textContent = "Pagar combo do Manual " + brl(pagavel) + " na " + s.plataforma + " →";
          folha.appendChild(pagarCombo);
        }
        appsExtra(s).forEach(function (slug) {
          var nome = APPS.filter(function (a) { return a.slug === slug; })[0].nome;
          var pagarExtra = document.createElement("a");
          pagarExtra.className = "topo-pagar";
          pagarExtra.href = CHECKOUTS_EXTRA[slug][s.plataforma];
          pagarExtra.textContent = "Pagar " + nome + " " + brl(PRECOS[slug]) + " na " + s.plataforma + " →";
          folha.appendChild(pagarExtra);
        });
      }

      var editar = document.createElement("a");
      editar.className = "topo-editar";
      editar.href = base + "manual/#montar-pedido";
      editar.textContent = s.manual ? "Editar no montar pedido" : "Quer também o Manual? Montar pedido";
      folha.appendChild(editar);
    } else {
      var montar2 = document.createElement("a");
      montar2.className = "topo-editar";
      montar2.href = base + "manual/#montar-pedido";
      montar2.textContent = "Quer também o Manual? Montar pedido";
      folha.appendChild(montar2);
    }

    var limpar = document.createElement("button");
    limpar.type = "button";
    limpar.className = "topo-limpar";
    limpar.textContent = "Limpar sacola (tirar tudo)";
    limpar.addEventListener("click", function () {
      gravarSacola({ apps: [], plataforma: null, manual: false, montado: false });
      montarSacola();
    });
    folha.appendChild(limpar);
  }

  /* botoes "Adicionar a sacola" dos funis Central/Vendas */
  function atualizarBotoesAdicionar() {
    var s = lerSacola();
    document.querySelectorAll("[data-adicionar-sacola]").forEach(function (b) {
      var slug = b.getAttribute("data-adicionar-sacola");
      var dentro = s.apps.indexOf(slug) !== -1;
      b.textContent = dentro
        ? "✓ Na sacola — ver sacola"
        : "Adicionar à sacola — " + brl(PRECOS[slug]);
      b.classList.toggle("na-sacola", dentro);
    });
  }

  function montar() {
    var cabecalho = document.querySelector("header");
    if (!cabecalho || cabecalho.dataset.topoSalro) return;
    cabecalho.dataset.topoSalro = "1";
    cabecalho.className = "topo-salro";
    cabecalho.innerHTML =
      '<a class="marca-salro" href="' + (base || "./") + '" aria-label="Salro — voltar pra tela inicial">' +
        ICONES.faisca + "Salro</a>" +
      '<div class="topo-acoes">' +
        '<button type="button" class="topo-acao" data-topo="busca" aria-expanded="false" aria-label="Buscar produto ou guia">' + ICONES.busca + "Buscar</button>" +
        '<button type="button" class="topo-acao" data-topo="sacola" aria-expanded="false" aria-label="Abrir sua sacola">' + ICONES.sacola + "Sacola" +
          '<span class="topo-selo" id="topo-selo-sacola" hidden>0</span></button>' +
        '<button type="button" class="topo-acao" data-topo="menu" aria-expanded="false" aria-label="Abrir menu de produtos">' + ICONES.menu + "Menu</button>" +
      "</div>";
    painel = document.createElement("div");
    painel.className = "topo-painel";
    painel.hidden = true;
    painel.innerHTML = '<div class="topo-folha" role="dialog" aria-modal="true" aria-label="Painel Salro"></div>';
    document.body.appendChild(painel);
    folha = painel.querySelector(".topo-folha");
    painel.addEventListener("click", function (ev) { if (ev.target === painel) fechar(); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && aberto) fechar();
    });
    cabecalho.querySelectorAll("[data-topo]").forEach(function (botao) {
      botoes[botao.dataset.topo] = botao;
      botao.addEventListener("click", function () { abrir(botao.dataset.topo, botao); });
    });
    document.addEventListener("salro-sacola", function () {
      atualizarSelo();
      atualizarBotoesAdicionar();
    });
    document.addEventListener("click", function (ev) {
      var b = ev.target && ev.target.closest
        ? ev.target.closest("[data-adicionar-sacola]") : null;
      if (!b) return;
      var slug = b.getAttribute("data-adicionar-sacola");
      var atual = lerSacola();
      if (atual.apps.indexOf(slug) === -1) {
        atual.apps.push(slug);
        gravarSacola(atual);
      }
      atualizarBotoesAdicionar();
      abrir("sacola", botoes.sacola);
    });
    atualizarBotoesAdicionar();
    window.addEventListener("storage", function (ev) {
      if (ev.key === "salro-sacola") atualizarSelo();
    });
    atualizarSelo();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montar);
  } else {
    montar();
  }
})();
