"use strict";
/* FAQ Salro: busca filtra as perguntas, sem acento.
   Toque na pergunta abre a resposta (details nativo). */
(function () {
  var campo = document.getElementById("faq-busca");
  if (!campo) return;
  var itens = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
  var vazio = document.getElementById("faq-vazio");
  var contagem = document.getElementById("faq-contagem");
  function normalizar(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  var textos = itens.map(function (item) { return normalizar(item.textContent); });
  function render() {
    var q = normalizar(campo.value.trim());
    var visiveis = 0;
    itens.forEach(function (item, i) {
      var mostra = !q || textos[i].indexOf(q) !== -1;
      item.hidden = !mostra;
      if (mostra) visiveis++;
      if (q && mostra) item.open = true;
      if (!q) item.open = false;
    });
    if (vazio) vazio.hidden = visiveis !== 0;
    if (contagem) {
      contagem.textContent = q
        ? visiveis + (visiveis === 1 ? " dúvida encontrada" : " dúvidas encontradas")
        : itens.length + " dúvidas respondidas";
    }
  }
  campo.addEventListener("input", render);
  render();
})();
