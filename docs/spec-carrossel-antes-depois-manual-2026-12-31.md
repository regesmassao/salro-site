# Spec: Carrossel antes/depois na página do Manual — 2026-12-31

Objetivo (benefício p/ pessoa): o visitante vê a prova visual de antes/depois
no próprio ritmo, arrastando ou tocando em botões grandes, sem perder o botão
de comprar. Aprovado pelo Reges em 2026-12-31 21:23 JST (Issue #18).

Comportamento:
- R1 Seção "Antes e depois, no seu ritmo" só na rota /manual, depois do hero
  e dos vídeos, antes de "A dor".
- R2 4 fotos: Manual v1.17.7→v1.17.8 primeiro; depois Salário, Recibos e
  Central rotulados como ecossistema Salro. Valores fictícios/mascarados,
  conferidos visualmente um a um (sem ¥/R$ reais, sem nomes).
- R3 Arrastável por toque (scroll-snap nativo) e mouse (drag-to-scroll);
  setas Anterior/Próximo grandes (56px) com ícone + rótulo; indicadores
  numerados tocáveis (48px) com aria-label pt-BR e aria-current.
- R4 Legenda Antes/Depois em cada foto + aviso "valores fictícios";
  aria-live anuncia "Você está na foto X de 4".
- R5 Teclado: área focável, setas ←/→, Home/End. prefers-reduced-motion:
  troca de foto sem rolagem suave.
- R6 Sem biblioteca nova. Imagens .b64 em public/images/ (workflow decodifica),
  loading lazy, width/height declarados.

Fora de escopo (obrigatório):
- Arrastar para comprar (descartado: gesto não óbvio p/ leigo/idoso);
  botão comprar/CTA, preço, checkout Hotmart/Kiwify e links intactos.
- Carrossel nas outras páginas de produto (só Manual nesta entrega).
- Qualquer valor real, nome de pessoa/empresa nas fotos.

Premissas:
- Main atual (24652ac) ainda sem o acabamento 2026-12-31 mergeado; esta
  entrega não toca App.tsx/HomePage/Footer/index.html/index.css para não
  colidir nem regredir o acabamento.
- STATUS.md nasce aqui a partir do STATUS do acabamento + esta seção.

Critérios de aceite (cada um com COMO verificar):
- AC1 (R1/R2): /manual ao vivo contém a seção e as 4 imagens respondem 200.
  Verificação: fetch da página/bundle + HEAD nas imagens após o deploy.
- AC2 (R3/R4/R5): código do componente tem snap, botões 56/48px, aria-labels
  pt-BR, legenda por foto, teclado e reduced-motion.
  Verificação: leitura do diff + conferência do Reges no iPhone (pendente).
- AC3 (R6/fora de escopo): diff não altera preço/checkout/CTA.
  Verificação: diff do PR só toca ProductPage (import + seção), componente
  novo, imagens .b64, STATUS e esta spec; contagens de brl(price)/#comprar
  inalteradas.
- AC4: build do GitHub Actions verde no merge e deploy Pages publicado.
  Verificação: workflow na main + fetch ao vivo.

Riscos: segurança (nenhum segredo/dado real nas fotos), dinheiro (checkout
intacto), cliente (leigo: botões grandes rotulados), promessa falsa (fotos
rotuladas fictícias, sem promessa de resultado).

Rollback: reverter o PR do carrossel; deploy anterior volta no próximo push
da main. Imagens .b64 saem junto no revert.
