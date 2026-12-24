"use strict";
/* Tema Salro: claro papel / escuro vivo de topo preto.
   Padrão segue o iPhone (prefers-color-scheme); alternador troca e lembra. */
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
    document.querySelectorAll(".tema-opcao").forEach(function (opcao) {
      var ativo = opcao.dataset.temaOpcao === tema;
      opcao.classList.toggle("ativo", ativo);
      opcao.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
  }
  aplicar(guardado() || (mq && mq.matches ? "escuro" : "claro"));
  if (mq) {
    var aoMudarSistema = function (ev) {
      if (!guardado()) aplicar(ev.matches ? "escuro" : "claro");
    };
    if (mq.addEventListener) mq.addEventListener("change", aoMudarSistema);
    else if (mq.addListener) mq.addListener(aoMudarSistema);
  }
  function montarAlternador() {
    if (document.getElementById("tema-alternador")) return;
    var cabecalho = document.querySelector("header");
    if (!cabecalho) return;
    var grupo = document.createElement("div");
    grupo.id = "tema-alternador";
    grupo.className = "tema-alternador";
    grupo.setAttribute("role", "group");
    grupo.setAttribute("aria-label", "Tema do site");
    [["claro", "Claro"], ["escuro", "Escuro"]].forEach(function (item) {
      var opcao = document.createElement("button");
      opcao.type = "button";
      opcao.className = "tema-opcao";
      opcao.dataset.temaOpcao = item[0];
      opcao.textContent = item[1];
      opcao.setAttribute("aria-label", "Usar tema " + item[0]);
      opcao.addEventListener("click", function () {
        try { window.localStorage.setItem(CHAVE, item[0]); } catch (e) {/* armazenamento do aparelho indisponível: segue sem travar a tela */}
        aplicar(item[0]);
      });
      grupo.appendChild(opcao);
    });
    cabecalho.appendChild(grupo);
    aplicar(document.documentElement.dataset.tema || "claro");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarAlternador);
  } else {
    montarAlternador();
  }
})();
