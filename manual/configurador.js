"use strict";
/* Configurador do Manual: escolhas -> total vivo -> resumo -> plataforma.
   Hotmart/Kiwify nao pre-marcam bump por URL (sem parametro oficial):
   a instrucao diz quais apps marcar no checkout e conferir o total. */
(function () {
  var raiz = document.getElementById("montar-pedido");
  if (!raiz) return;
  var PRECOS = { manual: 19700, salario: 4960, recibos: 5970, "meu-ir": 7480 };
  var NOMES = { salario: "Salário", recibos: "Recibos", "meu-ir": "Meu IR" };
  function brl(centavos) {
    return "R$ " + (centavos / 100).toFixed(2).replace(".", ",")
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function escolhido(slug) {
    var el = raiz.querySelector('input[name="app-' + slug + '"]:checked');
    return !!el && el.value === "sim";
  }
  function plataforma() {
    return raiz.querySelector('input[name="plataforma"]:checked');
  }
  function render() {
    var total = PRECOS.manual;
    var marcados = [];
    Object.keys(NOMES).forEach(function (slug) {
      if (escolhido(slug)) { total += PRECOS[slug]; marcados.push(NOMES[slug]); }
    });
    raiz.querySelectorAll("[data-total-vivo]").forEach(function (el) {
      el.textContent = brl(total);
    });
    ["manual", "salario", "recibos", "meu-ir"].forEach(function (slug) {
      var linha = raiz.querySelector('[data-resumo-app="' + slug + '"]');
      if (!linha) return;
      var dentro = slug === "manual" || escolhido(slug);
      var valor = dentro ? PRECOS[slug] : 0;
      linha.classList.toggle("incluido", dentro);
      linha.querySelector(".resumo-status").textContent = dentro ? "Sim" : "Não";
      linha.querySelector(".resumo-valor").textContent = brl(valor);
      linha.querySelector(".resumo-pct").textContent =
        (total ? Math.round(valor / total * 100) : 0) + "%";
    });
    var plat = plataforma();
    var arrastar = raiz.querySelector(".arrastar");
    var texto = raiz.querySelector(".arrastar-texto");
    var botao = raiz.querySelector(".arrastar-botao");
    var alternativa = raiz.querySelector(".confirmar-botao");
    var instrucao = document.getElementById("instrucao-checkout");
    /* reset visual do arraste ao trocar escolha/plataforma */
    botao.style.transform = "";
    botao.textContent = "→";
    raiz.querySelector(".arrastar-preenchimento").style.width = "0%";
    if (!plat) {
      arrastar.dataset.destino = "";
      arrastar.dataset.plataforma = "";
      texto.textContent = "Escolha a plataforma acima";
      botao.setAttribute("aria-disabled", "true");
      botao.setAttribute("aria-label", "Escolha Hotmart ou Kiwify acima antes de arrastar para pagar");
      alternativa.disabled = true;
      alternativa.textContent = "Prefere tocar? Escolha a plataforma acima";
      instrucao.textContent = "Escolha Hotmart ou Kiwify acima para liberar o arraste de pagamento.";
      return;
    }
    arrastar.dataset.destino = plat.dataset.destino;
    arrastar.dataset.plataforma = plat.value;
    texto.textContent = "Arraste para pagar " + brl(total) + " na " + plat.value + " →";
    botao.removeAttribute("aria-disabled");
    botao.setAttribute("aria-label",
      "Arraste para a direita para confirmar e pagar " + brl(total) + " na " + plat.value);
    alternativa.disabled = false;
    alternativa.textContent = "Prefere tocar? Pagar " + brl(total) + " na " + plat.value;
    if (marcados.length) {
      instrucao.textContent = "Na tela da " + plat.value + ", marque " +
        marcados.join(", ").replace(/, ([^,]*)$/, " e $1") +
        " (os apps vêm desmarcados lá). Confira se o total ficou " + brl(total) +
        " antes de pagar. Se ficar diferente, não pague: volte e confira seu resumo.";
    } else {
      instrucao.textContent = "Na tela da " + plat.value +
        ", não marque nenhum app. Confira se o total ficou " + brl(total) +
        " antes de pagar.";
    }
  }
  raiz.querySelectorAll('input[type="radio"]').forEach(function (el) {
    el.addEventListener("change", render);
  });
  raiz.querySelectorAll("[data-editar]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      var passo = document.getElementById("passo-" + botao.dataset.editar);
      if (!passo) return;
      passo.scrollIntoView({ behavior: "smooth", block: "center" });
      passo.classList.add("destacado");
      setTimeout(function () { passo.classList.remove("destacado"); }, 1800);
      var marcado = passo.querySelector('input[type="radio"]:checked');
      if (marcado) marcado.focus({ preventScroll: true });
    });
  });
  render();
})();
