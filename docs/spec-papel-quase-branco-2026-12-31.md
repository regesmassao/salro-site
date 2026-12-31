# Spec curta — papel quase branco quente, sem grade bege (2026-12-31, Issue #31)

Problema (foto do Reges): o papel `#FFF8EC` lia como bege na tela, e a grade
do hero (`.hero-grid`, marinho a 5% a cada 36px sobre o papel bege) reforçava
essa leitura.

## Decisão

- Papel dominante: `#FFFCF5` (quase branco quente) — `--background`,
  `theme-color`, `background_color`/`theme_color` do manifest.
- Grade do hero: **removida** (regra CSS + div na HomePage). Era decoração
  sem função; pela regra Salro, elemento sem trabalho não fica. Não entrou
  grade substituta.
- Marinho `#091835` médio (texto/botão principal), pouco dourado: só anel de
  foco `#8A6D14` e avisos âmbar com função (alerta), como já estava.
- Cartões/popover: branco quente `#FFFDF9`. Bordas: azul clarinho `#D9E2F0`
  (já era; mantido). Secundário/muted: azul claríssimo `#EEF3FA` (mantido).
- Classe `.dark` antiga espelha o mesmo papel (preferência salva não volta
  ao escuro), como na entrega do papel claro.
- Árvore legada da raiz não publica; não mexida.

## Fora de escopo / intacto

Preço, checkout, copy de venda, CTA, vídeos, rotas. Diff só cor + remoção da
grade decorativa.

## Verificação

- Contraste sobre `#FFFCF5`: marinho 17,17:1; texto secundário `#3D4E6B`
  8,20:1; foco dourado `#8A6D14` 4,79:1 — todos acima do papel anterior.
- `grep` no publicado (`src/`, `index.html`, `public/`): sem `#FFF8EC`,
  sem `hero-grid`.
- Bundle ao vivo conferido após publicar (CSS com `#fffcf5`, sem
  `.hero-grid`; HTML com `theme-color #fffcf5`).
- Foto antes/depois (amostra de cor, sem valores) entregue ao Reges.
- Pendente: Reges fechar/reabrir salro.com.br no iPhone e conferir;
  registrar no Figma Biblioteca Visual.

Rollback: reverter o PR desta entrega; papel `#FFF8EC` + grade voltam no
próximo push da `main`.
