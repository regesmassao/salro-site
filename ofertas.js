"use strict";
/* Ofertas Salro — FONTE UNICA de precos e links de checkout.
   Trocar preco ou link: editar SO aqui. topo.js (sacola/menu) e
   manual/configurador.js leem daqui; as paginas marcam o destino com
   data-oferta-combo / data-oferta-extra + data-plataforma e este
   arquivo preenche href (link) ou data-destino (arrastar).
   Unica excecao: o <noscript> do Manual repete os 2 links do Manual
   solo (sem JavaScript nao ha como ler esta config); o teste
   domtest/test-salro-site-ofertas.cjs confere que batem com combos[""].
   Carregar com defer ANTES de topo.js/configurador.js. */
(function () {
  var OFERTAS = {
    /* precos em centavos; o texto das paginas e copia, o calculo e daqui */
    precosCentavos: {
      manual: 19700, salario: 4960, recibos: 5970,
      "meu-ir": 7480, central: 6740, vendas: 9740
    },
    /* combo = Manual + apps escolhidos (chave em ordem fixa, "+" entre
       eles; "" = so Manual, oferta Primeiros 100). Cada combinacao tem
       oferta exata nas plataformas: checkout abre no total montado. */
    combos: {
      "": { Hotmart: "https://pay.hotmart.com/P103409725N?off=t1tdytqn", Kiwify: "https://pay.kiwify.com.br/HOqFURD" },
      "salario": { Hotmart: "https://pay.hotmart.com/C103622375R?off=r54ezn1z", Kiwify: "https://pay.kiwify.com.br/gbROkNK" },
      "recibos": { Hotmart: "https://pay.hotmart.com/C103622375R?off=36i6likm", Kiwify: "https://pay.kiwify.com.br/A9kI0wV" },
      "meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=kf1vk2d9", Kiwify: "https://pay.kiwify.com.br/Jn3aNfx" },
      "salario+recibos": { Hotmart: "https://pay.hotmart.com/C103622375R?off=qyfllmmq", Kiwify: "https://pay.kiwify.com.br/4WnJOHx" },
      "salario+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=e6v89km8", Kiwify: "https://pay.kiwify.com.br/wC6QK9m" },
      "recibos+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=4hbms92e", Kiwify: "https://pay.kiwify.com.br/YxYc3Nq" },
      "salario+recibos+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=b2j8hfrk", Kiwify: "https://pay.kiwify.com.br/RX4C5rQ" }
    },
    /* extra = Central/Vendas: checkout proprio, pagamento separado */
    extras: {
      central: { Hotmart: "https://pay.hotmart.com/F109166880X", Kiwify: "https://pay.kiwify.com.br/OeItMpO" },
      vendas: { Hotmart: "https://pay.hotmart.com/K109166936I", Kiwify: "https://pay.kiwify.com.br/67XF7m2" }
    }
  };
  Object.keys(OFERTAS).forEach(function (k) {
    Object.keys(OFERTAS[k]).forEach(function (chave) {
      if (OFERTAS[k][chave] && typeof OFERTAS[k][chave] === "object") Object.freeze(OFERTAS[k][chave]);
    });
    Object.freeze(OFERTAS[k]);
  });
  window.SALRO_OFERTAS = Object.freeze(OFERTAS);

  function destino(el) {
    var plataforma = el.getAttribute("data-plataforma");
    var tabela = el.hasAttribute("data-oferta-combo")
      ? OFERTAS.combos[el.getAttribute("data-oferta-combo")]
      : OFERTAS.extras[el.getAttribute("data-oferta-extra")];
    return tabela ? tabela[plataforma] : null;
  }
  function preencher() {
    document.querySelectorAll("[data-oferta-combo], [data-oferta-extra]").forEach(function (el) {
      var url = destino(el);
      if (!url) return;
      if (el.tagName === "A") el.setAttribute("href", url);
      else el.dataset.destino = url;
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", preencher);
  } else {
    preencher();
  }
})();
