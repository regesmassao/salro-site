"use strict";
/* Tema Salro: claro papel / escuro preto.
   Padrão segue o iPhone (prefers-color-scheme); botão troca e lembra. */
(function () {
  var CHAVE = "salro-tema";
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function guardado() {
    try {
      var v = window.localStorage.getItem(CHAVE);
      return (v === "claro" || v === "escuro") ? v : null;
    } catch (e) { return null; }
  }
  function aplicar(tema) {
    var raiz = document.documentElement;
    raiz.dataset.tema = tema;
    raiz.style.colorScheme = tema === "escuro" ? "dark" : "light";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute("content", tema === "escuro" ? "#000000" : "#F4F8FE");
    });
    var botao = document.getElementById("tema-botao");
    if (botao) {
      var escuro = tema === "escuro";
      botao.textContent = escuro ? "☀ Claro" : "☾ Escuro";
      botao.setAttribute("aria-pressed", escuro ? "true" : "false");
      botao.setAttribute("aria-label", escuro ? "Mudar para tema claro" : "Mudar para tema escuro");
    }
  }
  aplicar(guardado() || (mq && mq.matches ? "escuro" : "claro"));
  if (mq) {
    var aoMudarSistema = function (ev) {
      if (!guardado()) aplicar(ev.matches ? "escuro" : "claro");
    };
    if (mq.addEventListener) mq.addEventListener("change", aoMudarSistema);
    else if (mq.addListener) mq.addListener(aoMudarSistema);
  }
  function montarBotao() {
    if (document.getElementById("tema-botao")) return;
    var cabecalho = document.querySelector("header");
    if (!cabecalho) return;
    var botao = document.createElement("button");
    botao.type = "button";
    botao.id = "tema-botao";
    botao.className = "tema-botao";
    botao.addEventListener("click", function () {
      var novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
      try { window.localStorage.setItem(CHAVE, novo); } catch (e) {}
      aplicar(novo);
    });
    cabecalho.appendChild(botao);
    aplicar(document.documentElement.dataset.tema || "claro");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarBotao);
  } else {
    montarBotao();
  }
})();
