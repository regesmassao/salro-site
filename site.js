"use strict";
(function () {
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function mostrarToast(texto) {
    if (!toast) return;
    toast.textContent = texto;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2000);
  }

  /* Abrindo… -> check, sem travar a navegação */
  document.querySelectorAll("[data-abrindo]").forEach(function (el) {
    el.addEventListener("click", function (ev) {
      if (el.dataset.abrindoFeito) return;
      ev.preventDefault();
      var destino = el.getAttribute("href");
      var original = el.innerHTML;
      el.dataset.abrindoFeito = "1";
      el.setAttribute("aria-busy", "true");
      el.textContent = "Abrindo…";
      setTimeout(function () {
        el.textContent = "✓";
        setTimeout(function () { window.location.href = destino; }, 180);
      }, 260);
      setTimeout(function () { el.innerHTML = original; delete el.dataset.abrindoFeito; el.removeAttribute("aria-busy"); }, 4000);
    });
  });

  /* Janelinha do guia: abre por cima, fecha e volta ao mesmo lugar */
  var fundo = document.getElementById("janelinha-fundo");
  var titulo = document.getElementById("janelinha-titulo");
  var resumo = document.getElementById("janelinha-resumo");
  var link = document.getElementById("janelinha-link");
  var fechar = document.getElementById("janelinha-fechar");
  var ultimoFoco = null;
  function fecharJanelinha() {
    fundo.hidden = true;
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }
  document.querySelectorAll("[data-guia]").forEach(function (cartao) {
    cartao.addEventListener("click", function () {
      ultimoFoco = cartao;
      titulo.textContent = cartao.dataset.titulo;
      resumo.textContent = cartao.dataset.resumo;
      link.setAttribute("href", cartao.dataset.link);
      fundo.hidden = false;
      document.body.style.overflow = "hidden";
      fechar.focus();
    });
  });
  if (fechar) fechar.addEventListener("click", fecharJanelinha);
  if (fundo) fundo.addEventListener("click", function (ev) { if (ev.target === fundo) fecharJanelinha(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && fundo && !fundo.hidden) fecharJanelinha();
  });

  /* Apps: pontinhos acompanham o swipe */
  var trilho = document.getElementById("trilho-apps");
  var pontinhos = document.getElementById("pontinhos-apps");
  if (trilho && pontinhos) {
    var cartoes = trilho.querySelectorAll(".cartao-app");
    cartoes.forEach(function (_, i) {
      var p = document.createElement("span");
      if (i === 0) p.className = "ativo";
      pontinhos.appendChild(p);
    });
    var pontos = pontinhos.querySelectorAll("span");
    trilho.addEventListener("scroll", function () {
      var largura = cartoes[0].offsetWidth + 16;
      var indice = Math.min(cartoes.length - 1, Math.round(trilho.scrollLeft / largura));
      pontos.forEach(function (p, i) { p.classList.toggle("ativo", i === indice); });
    }, { passive: true });
  }

  /* Copiar link com confirmação visível */
  var copiar = document.getElementById("copiar-site");
  if (copiar) {
    copiar.addEventListener("click", function () {
      var url = "https://salro.com.br/";
      function feito() {
        var original = "Copiar link do site";
        copiar.textContent = "✓ Copiado";
        mostrarToast("✓ Copiado");
        setTimeout(function () { copiar.textContent = original; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(feito).catch(function () { reserva(); });
      } else { reserva(); }
      function reserva() {
        var ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {/* erro opcional ignorado de propósito: o fluxo principal segue */}
        document.body.removeChild(ta);
        feito();
      }
    });
  }

  /* Arrastar para confirmar em cada plataforma (+ botão alternativa) */
  document.querySelectorAll(".plataforma-compra").forEach(function (bloco) {
    var arrastar = bloco.querySelector(".arrastar");
    var botaoArrastar = bloco.querySelector(".arrastar-botao");
    var preenchimento = bloco.querySelector(".arrastar-preenchimento");
    var textoArrastar = bloco.querySelector(".arrastar-texto");
    var botaoAlternativa = bloco.querySelector(".confirmar-botao");
    if (!arrastar || !botaoArrastar) return;
    var confirmado = false;
    function confirmar() {
      if (confirmado) return;
      if (!arrastar.dataset.destino) {
        posicionar(0);
        mostrarToast("Escolha Hotmart ou Kiwify acima");
        return;
      }
      confirmado = true;
      posicionar(1);
      botaoArrastar.textContent = "✓";
      textoArrastar.textContent = "✓ Confirmado — abrindo " + arrastar.dataset.plataforma + "…";
      mostrarToast("✓ Confirmado");
      setTimeout(function () { window.location.href = arrastar.dataset.destino; }, 650);
    }
    function posicionar(fracao) {
      var max = arrastar.clientWidth - botaoArrastar.offsetWidth - 8;
      botaoArrastar.style.transform = "translateX(" + Math.max(0, Math.min(max, fracao * max)) + "px)";
      preenchimento.style.width = Math.max(0, Math.min(1, fracao)) * 100 + "%";
    }
    var arrastando = false, inicioX = 0;
    botaoArrastar.addEventListener("pointerdown", function (ev) {
      if (confirmado) return;
      arrastando = true; inicioX = ev.clientX;
      botaoArrastar.setPointerCapture(ev.pointerId); ev.preventDefault();
    });
    botaoArrastar.addEventListener("pointermove", function (ev) {
      if (!arrastando || confirmado) return;
      var max = arrastar.clientWidth - botaoArrastar.offsetWidth - 8;
      var fracao = (ev.clientX - inicioX) / max;
      posicionar(fracao);
      if (fracao >= 0.85) { arrastando = false; confirmar(); }
    });
    function soltar() { if (arrastando && !confirmado) { arrastando = false; posicionar(0); } }
    botaoArrastar.addEventListener("pointerup", soltar);
    botaoArrastar.addEventListener("pointercancel", soltar);
    var fracaoTecla = 0;
    botaoArrastar.addEventListener("keydown", function (ev) {
      if (confirmado) return;
      if (ev.key === "ArrowRight") {
        ev.preventDefault(); fracaoTecla = Math.min(1, fracaoTecla + 0.2); posicionar(fracaoTecla);
        if (fracaoTecla >= 0.85) confirmar();
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault(); fracaoTecla = Math.max(0, fracaoTecla - 0.2); posicionar(fracaoTecla);
      }
    });
    if (botaoAlternativa) botaoAlternativa.addEventListener("click", function () {
      botaoAlternativa.textContent = "Confirmando…";
      setTimeout(function () { botaoAlternativa.textContent = "✓ Confirmado"; confirmar(); }, 300);
    });
  });
})();
