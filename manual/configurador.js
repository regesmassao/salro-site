"use strict";
/* Configurador do Manual: escolhas -> total vivo -> resumo -> plataforma.
   Cada combinacao tem oferta combo propria nas duas plataformas
   (criadas 2026-12-24): o checkout ja abre com o total exato do
   pedido montado, sem remarcar app nenhum (antiburro). */
(function () {
  var raiz = document.getElementById("montar-pedido");
  if (!raiz) return;
  var PRECOS = { manual: 19700, salario: 4960, recibos: 5970, "meu-ir": 7480 };
  var NOMES = { salario: "Salário", recibos: "Recibos", "meu-ir": "Meu IR" };
  /* chave: apps escolhidos em ordem fixa, separados por "+".
     "" = so Manual (oferta Primeiros 100). */
  var COMBOS = {
    "": { Hotmart: "https://pay.hotmart.com/P103409725N?off=t1tdytqn",
          Kiwify: "https://pay.kiwify.com.br/HOqFURD" },
    "salario": { Hotmart: "https://pay.hotmart.com/C103622375R?off=r54ezn1z",
          Kiwify: "https://pay.kiwify.com.br/gbROkNK" },
    "recibos": { Hotmart: "https://pay.hotmart.com/C103622375R?off=36i6likm",
          Kiwify: "https://pay.kiwify.com.br/A9kI0wV" },
    "meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=kf1vk2d9",
          Kiwify: "https://pay.kiwify.com.br/Jn3aNfx" },
    "salario+recibos": { Hotmart: "https://pay.hotmart.com/C103622375R?off=qyfllmmq",
          Kiwify: "https://pay.kiwify.com.br/4WnJOHx" },
    "salario+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=e6v89km8",
          Kiwify: "https://pay.kiwify.com.br/wC6QK9m" },
    "recibos+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=4hbms92e",
          Kiwify: "https://pay.kiwify.com.br/YxYc3Nq" },
    "salario+recibos+meu-ir": { Hotmart: "https://pay.hotmart.com/C103622375R?off=b2j8hfrk",
          Kiwify: "https://pay.kiwify.com.br/RX4C5rQ" }
  };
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
  var aplicandoSacola = false;
  function render() {
    var total = PRECOS.manual;
    var marcados = [];
    var slugs = [];
    Object.keys(NOMES).forEach(function (slug) {
      if (escolhido(slug)) { total += PRECOS[slug]; marcados.push(NOMES[slug]); slugs.push(slug); }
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
    /* sacola do topo acompanha o combo montado */
    try {
      if (aplicandoSacola) throw 0;
      /* Central/Vendas vivem na mesma sacola: o combo nao apaga os dois */
      var extras = [];
      try {
        var antesObj = JSON.parse(window.localStorage.getItem("salro-sacola") || "null");
        if (antesObj && Array.isArray(antesObj.apps)) {
          extras = antesObj.apps.filter(function (a) { return a === "central" || a === "vendas"; });
        }
      } catch (e2) {}
      var sacola = { apps: slugs.concat(extras), plataforma: plat ? plat.value : null, montado: true, manual: true };
      var antes = window.localStorage.getItem("salro-sacola");
      if (antes !== JSON.stringify(sacola)) {
        window.localStorage.setItem("salro-sacola", JSON.stringify(sacola));
        document.dispatchEvent(new CustomEvent("salro-sacola", { detail: sacola }));
      }
    } catch (e) {}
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
    arrastar.dataset.destino = COMBOS[slugs.join("+")][plat.value];
    arrastar.dataset.plataforma = plat.value;
    texto.textContent = "Arraste para pagar " + brl(total) + " na " + plat.value + " →";
    botao.removeAttribute("aria-disabled");
    botao.setAttribute("aria-label",
      "Arraste para a direita para confirmar e pagar " + brl(total) + " na " + plat.value);
    alternativa.disabled = false;
    alternativa.textContent = "Prefere tocar? Pagar " + brl(total) + " na " + plat.value;
    if (marcados.length) {
      instrucao.textContent = "Seu combo já vai pronto: Manual + " +
        marcados.join(", ").replace(/, ([^,]*)$/, " e $1") +
        ". Na tela da " + plat.value + " não precisa marcar nada: " +
        "confira se o total ficou " + brl(total) +
        " e pague. Se ficar diferente, não pague: volte e confira seu resumo.";
    } else {
      instrucao.textContent = "Na tela da " + plat.value +
        " não precisa marcar nada: confira se o total ficou " + brl(total) +
        " e pague.";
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
  /* editar na sacola do topo reflete aqui */
  document.addEventListener("salro-sacola", function (ev) {
    var sacola = ev.detail;
    if (!sacola) return; if (!sacola.montado) sacola = { apps: [], plataforma: null, montado: false };
    var mudou = false;
    Object.keys(NOMES).forEach(function (slug) {
      var quer = sacola.apps.indexOf(slug) !== -1;
      if (quer !== escolhido(slug)) {
        var radio = raiz.querySelector('input[name="app-' + slug + '"][value="' + (quer ? "sim" : "nao") + '"]');
        if (radio) { radio.checked = true; mudou = true; }
      }
    });
    if (sacola.plataforma) {
      var plat = plataforma();
      if (!plat || plat.value !== sacola.plataforma) {
        var rp = raiz.querySelector('input[name="plataforma"][value="' + sacola.plataforma + '"]');
        if (rp) { rp.checked = true; mudou = true; }
      }
    }
    if (mudou) { aplicandoSacola = true; render(); aplicandoSacola = false; }
  });
  render();
})();
