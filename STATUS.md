# STATUS — salro-site

Última atualização: 2027-01-01 (Atualizações: aviso de versão nova nos 6 apps)

## 2027-01-01 — Atualizações: aviso de versão nova nos 6 apps
- Regra do Reges: versão final atualiza a aba Atualizações na mesma
  entrega. Novas recomendadas de 01/01/2027 (`src/data/updates.ts`):
  Salário V6.7.19, Recibos v1.35.19, Manual v1.17.15, Central v3.3.17,
  Vendas v1.5.14 e Meu IR v32.13. As anteriores perderam o selo de
  recomendada e ficam no histórico.
- Benefício em linguagem simples: agora o app avisa quando sai versão
  nova — atualizar é grátis, os dados continuam salvos e a pessoa decide
  quando; nada é forçado. Ressalva: quem está em versão antiga recebe
  esta ao abrir com internet; o aviso vale das próximas versões em diante.
- Site (grupo Site Salro) sem mudança. Preço/checkout/CTA intactos;
  só dados da página Atualizações e este STATUS.
- Rollback: reverter o PR desta entrega; as recomendadas anteriores
  voltam no próximo push da main.

## 2027-01-01 — Manual narrado v3: pronúncia Salro (R fraco)
- Reges ouviu e aprovou: marca falada com R fraco de "caro" (nunca RR de
  "carro") e micro-pausa antes da marca. Só o texto da voz muda
  ("Manual, Sauro"); legenda/tela continuam "Salro".
- Worker salro-videos republicado (fonte raw ?v=20270101a, TTL 300s,
  compatibilidade 2026-12-24, sem bindings). Sonda v3 conferida:
  vídeo 773.263 bytes md5 0992b4749b74afe3836db4750d9f37d0, poster
  md5 305d8472e5033e6aa43704a31624b5e3, Range 206.
- Site: products.ts manual-narrado -v2 -> -v3 (vídeo e poster), porque
  o Worker serve cache immutable por caminho. Preço R$ 197/checkout/CTA
  intactos. Pendente: Reges ouvir no iPhone em salro.com.br/manual.
- Rollback: reverter o PR (URLs voltam à v2, ainda em cache no Worker).

## 2027-01-01 — Atualizações: Manual v1.17.14 (Sentry ligado)
- Regra do Reges: versão final atualiza a aba Atualizações na mesma
  entrega. Manual recomendado v1.17.13 → v1.17.14 (01/01/2027):
  monitoramento de erros Sentry (organização salro-x0, EU, projeto
  salro-manual) só com erro técnico e versão, sem dado pessoal/valor;
  erro de teste aceito pela ingestão EU. Demais recomendadas intactas.
- Preço/checkout/copy de venda intactos. Rollback: reverter o PR.

## 2026-12-31 — Página Atualizações com as versões finais
- Antes: recomendadas antigas (Salário 6.2, Recibos 1.32, Central 3.1.1,
  Manual conteúdo 1.2, Vendas 1.2, Meu IR "Versão atual") e site sem grupo.
- Agora (`src/data/updates.ts`): recomendadas de 31/12/2026 — Site
  (atualização de 31/12/2026, site não exibe número de versão), Salário
  V6.7.18, Recibos v1.35.17, Central v3.3.16, Manual v1.17.13, Vendas
  v1.5.13 e Meu IR v32.12, conferidas nos commits finais de hoje de cada
  repo. Histórico antigo mantido abaixo, sem selo de recomendada.
- Preço/checkout/copy de venda intactos; só dados da página Atualizações.
- Rollback: reverter o PR desta entrega.

## Onde parou
- Site publicado: SPA React/Vite em `index.html` + `src/` + `public/`, GitHub Pages via Actions (push na `main` publica; imagens `.b64` em `public/`/`src/` são decodificadas no workflow). Domínio salro.com.br.
- Árvore legada estática na raiz (manual/, salario/, styles-*.css etc.) NÃO publica — editar lá não muda o site no ar. Destino do legado: decisão pendente (arquivar/remover).

## 2026-12-31 — Isotipo no meio do rodapé (padrão do Manual)
- Antes: isotipo oficial sozinho, mas 40px no canto esquerdo do rodapé; frase
  à esquerda; suporte só como link pequeno na coluna Contato/linha final.
- Agora: isotipo sozinho CENTRADO (64px, clicável p/ início, sem "Salro" ao
  lado), "Valorizando cada momento." centrada só no rodapé (corpo Quem faz já
  sem a frase, entrega anterior), "Falar com o suporte" centrado com toque de
  44px reutilizando a rota existente (Instagram @regesmassao, nenhum contato
  novo), mapa do site e linha do responsável centrados, voltar ao topo 44px.
  Papel #FFFCF5/marinho/pouco dourado mantidos; preço/checkout/copy intactos;
  sem versão inventada (site não exibe versão). Spec:
  docs/spec-rodape-centro-2026-12-31.md.
- Pendente: conferência do Reges no iPhone (fechar/reabrir salro.com.br e
  conferir o rodapé); Figma Biblioteca Visual registrar estado final.
- Rollback: reverter o PR desta entrega; deploy anterior volta no próximo
  push da main.

## 2026-12-31 — Frase só no rodapé + guia estático papel
- Auditoria: isotipo oficial e suporte certos; mas a frase da casa também estava no corpo da página Quem faz (`src/data/trust.ts`, seção "A frase da casa") — regra: só no rodapé. Removida do corpo (seção virou "Acompanhe a jornada", sentido e CTA Instagram/Etapa 1 mantidos); em `src/` a frase agora só existe em `src/components/Footer.tsx`, com isotipo sozinho clicável.
- Guia estático legado (`guia/` + 5 guias): fundo #F4F8FE + tema escuro → papel #FFFCF5, marinho #091835, pouco dourado (borda do rodapé/isotipo), `color-scheme: light`, sem carregar o alternador de tema (`tema.js`); `tema.css` sem bloco escuro do guia e rodapé papel; `topo.css` fundo papel. ATENÇÃO: a árvore legada NÃO publica (deploy é só `dist/` do SPA) — o /guia ao vivo é a rota React, já papel #FFFCF5; esta correção padroniza o repo/legado.
- Intactos: preço/checkout/copy de venda, Nisei primeiro cartão, papel #FFFCF5 sem tema escuro no SPA.
- Pendente: conferência do Reges no iPhone (Quem faz sem a frase no corpo, frase só no rodapé); Figma Biblioteca Visual registrar estado final.
- Rollback: reverter o PR desta entrega; deploy anterior volta no próximo push da main.

## 2026-12-31 — Auditoria isotipo rodapé/topo/favicon
- Rodapé CERTO, sem mexer: isotipo oficial sozinho (`/isotipo-salro.webp`, sha256 b20358b2… = esboço aprovado 2026-12-04), sem "Salro" ao lado, clicável p/ início, frase só no rodapé.
- Favicon CERTO, sem mexer: 32/180/192/512 + manifest, versão ícone pequeno aprovada do mesmo isotipo.
- Topo ERRADO e corrigido: usava faísca genérica SVG (`SalroMark`, estrela de 4 pontas cobre) ao lado de "Salro". Agora usa o mesmo isotipo oficial do rodapé (32px) + nome "Salro" (padrão do topo mantido). `SalroMark` removido e o padrão do `ProductIcon` deixou de ser faísca genérica (Sparkles) — sem emoji/faísca genérica em `src/`.
- Intactos: papel #FFFCF5 sem bege/grade, marinho, pouco dourado, preço R$ 197/checkout/copy, Nisei primeiro cartão, carrossel do Manual.
- Pendente: conferência do Reges no iPhone (fechar/reabrir salro.com.br); registrar no Figma Biblioteca Visual.
- Rollback: reverter o PR desta entrega; deploy anterior volta no próximo push da main.

## Acabamento 2026-12-31
- Favicon isotipo sozinho (32/180/192/512) + site.webmanifest.
- Open Graph completo: og:image 1200×630 padrão, por produto foto do produto, og:url/type/site_name, twitter card, canonical por rota.
- robots.txt + sitemap.xml (com /atualizacoes/) movidos para `public/` — antes fora do ar.
- Footer: isotipo sozinho clicável p/ início, "Valorizando cada momento." só no rodapé, voltar ao topo respeita reduced-motion.
- Hover imagem só com mouse (@media hover:none neutraliza), duration-500→300.
- JSON-LD Organization/WebSite, meta referrer, theme-color.
- Já estava feito: logo topo clicável, FAQ suave 200/180ms + reduced-motion, links úteis footer.

## Pendente (auditoria Stanley 26/12)
- Prerender/heads estáticos por rota: scraper sem JS ainda vê head da home em deep link e rota válida responde 404 (fallback SPA).
- CSP via meta (allowlist Fonts/Worker vídeos) ou Cloudflare na frente; Pages não aceita headers.
- Search Console: confirmar verificação/indexação na conta.
- width/height nas imagens de produto (CLS); isotipo footer leve.
- Legado raiz: arquivar/remover por decisão do Reges.
- Figma Biblioteca Visual: registrar estado final.

## Rollback
Reverter o PR do acabamento 2026-12-31; deploy anterior volta no próximo push da main.

## Carrossel antes/depois no Manual 2026-12-31
- Aprovado pelo Reges 21:23 JST (Issue #18). Seção "Antes e depois, no seu ritmo" só em /manual, depois do hero/vídeos: 4 fotos (Manual v1.17.7→v1.17.8 + Salário/Recibos/Central do ecossistema), valores fictícios conferidos visualmente.
- Arrastável toque/mouse (scroll-snap nativo, sem biblioteca), setas Anterior/Próximo 56px com rótulo, indicadores 48px aria-label pt-BR, legenda Antes/Depois por foto, teclado ←/→/Home/End, prefers-reduced-motion sem rolagem suave.
- Comprar/CTA, preço e checkout intactos — arrastar não substitui comprar (decisão registrada). Spec: docs/spec-carrossel-antes-depois-manual-2026-12-31.md.
- Pendente: conferência do Reges no iPhone; registrar no Figma Biblioteca Visual.

## Vídeo não abria no iPhone — corrigido 2026-12-31
- Causa: Worker salro-videos lia os video-data.js de salro.com.br/<slug>/, mas o site novo (SPA) não publica a árvore legada -> fonte 404 -> Worker 502 em todos os vídeos/posters dos 6 produtos. Reges reportou 21:51 JST.
- Correção: Worker republicado lendo raw.githubusercontent.com/regesmassao/salro-site/main/<slug>/video-data.js (health confirma fonte github-raw-main). URLs, Range e poster preservados; nenhum preço/checkout tocado.
- Reforço: cartão de vídeo, no erro, ganha botão "Abrir vídeo direto" além de "Tentar de novo" (leigo nunca fica sem saída).
- Pendente: Reges fechar/reabrir salro.com.br/manual no iPhone e tocar nos 2 vídeos; Figma registrar.
- Rollback: republicar Worker anterior (fonte salro.com.br) e reverter este PR.

## 2026-12-31 — Etapa 1 visível na página do Manual

- Reges perguntou se a etapa Nisei tinha saído do site. Auditoria: não sumiu do
  Manual (Etapa 1 com Nisei/Sansei/Yonsei/Working Holiday segue no app, grátis),
  mas na página salro.com.br/manual ela aparecia só como um item da lista
  "O que você recebe" + botão "Ler a Etapa 1 grátis primeiro" — escondida.
- Correção: seção própria "Etapa 1 gratuita — Comece pelo seu caminho" logo
  após o carrossel antes/depois, com 4 cartões grandes clicáveis
  (Nisei/Sansei/Yonsei/Working Holiday) abrindo o app do Manual, e nota do
  diagnóstico gratuito. Preço/checkout/CTA intactos.
- Rollback: reverter o PR desta entrega.

## 2026-12-31 — Auditoria termo interno proibido ao cliente (regra 2026-12-26)

- Varredura completa do repo (search_code, variantes com/sem hífen/espaço, caixa alta/baixa) + site ao vivo: texto de cliente limpo — `src/`, `index.html`, `public/` 0 ocorrências; bundle JS/CSS publicado e rotas /, /manual, /salario, /recibos, /meu-ir, /central, /vendas sem o termo (rotas profundas respondem 404 com o shell SPA, pendência já registrada acima).
- Únicas 2 ocorrências no repo eram internas e fora do site publicado: regra em `AGENTS.md` e comentário no CSS legado `styles-funis.css` (árvore legada não publica). Trocadas por "acesso simples / entrar sem senha / um toque abre" nesta entrega, para o termo não ficar visível nem no repo público.
- Não mexido: `video-data.js`/vídeos (outro agente). Rollback: reverter o PR desta entrega.

## 2026-12-31 — Nisei primeiro cartão do Por onde começar

- Reges mostrou foto da home: Por onde começar só tinha Sansei, Yonsei e
  Working Holiday — Nisei faltando (a lista GUIDES não tinha guia nisei).
- Correção: guia completo documentos-nisei-japao como primeiro item de
  GUIDES (home, página Guia e detalhe), ícone, busca do topo, sitemap e
  contagem Cinco→Seis guias. Preço/checkout intactos.
- Rollback: reverter o PR desta entrega.

## Site papel claro 2026-12-31 (Issue #29)
- Reges aprovou: site papel claro tambem, sair do escuro. Antes o site seguia o modo escuro do aparelho (prefers-color-scheme) e abria preto/cinza no iPhone dele.
- Agora: papel claro #FFF8EC dominante, marinho #091835 medio, pouco dourado (anel de foco #8A6D14 sobre papel), cartoes #FFFDF7, bordas #D9E2F0. Sem tema escuro: ThemeContext fixa claro, script de tema removido do index.html, color-scheme light, theme-color #FFF8EC, seletor Aparencia removido do menu. Classe .dark antiga espelha o papel claro (preferencia salva nao volta ao escuro).
- Preco, checkout e copy de venda intactos (diff so cor/tema). Auditoria catalogo: Manual v1.17.9 papel claro; apps residuos creme pequenos na proxima versao natural de cada um.
- Pendente: Reges fechar/reabrir salro.com.br no iPhone (modo escuro do aparelho ligado) e conferir papel claro; Figma Biblioteca Visual registrar estado final.
- Rollback: reverter o PR do papel claro; tema anterior volta no proximo push da main.

## Site papel quase branco quente, sem grade bege 2026-12-31 (Issue #31)
- Reges mostrou foto: papel #FFF8EC parecia bege e a grade do fundo reforcava. Agora papel #FFFCF5 (quase branco quente) dominante, grade do hero (.hero-grid) removida de vez (decoracao sem funcao, regra Salro), marinho #091835 medio, pouco dourado (foco #8A6D14 + avisos ambar com funcao), cartoes branco quente #FFFDF9, bordas azul clarinho #D9E2F0, theme-color/manifest #FFFCF5. Classe .dark antiga espelha o mesmo papel.
- Preco, checkout e copy intactos (diff so cor/grade). Spec: docs/spec-papel-quase-branco-2026-12-31.md. Foto antes/depois sem valores entregue ao Reges.
- Pendente: Reges fechar/reabrir salro.com.br no iPhone e conferir o papel quase branco; Figma Biblioteca Visual registrar estado final.
- Rollback: reverter o PR desta entrega; papel #FFF8EC + grade voltam no proximo push da main.

## 2026-12-31 — Vídeos dos produtos: acesso simples (Issue #28)

- Reges viu termo interno no vídeo do Manual para o cliente e mandou
  remover de todos e publicar. Inventário: os 12 vídeos (6 produtos x
  curto/narrado) traziam o termo no kicker da última cena; os 6 narrados
  também na legenda e na voz.
- Correção leve, sem recriar: kicker "Acesso simples"; última frase da
  narração regravada na mesma voz ("acesso simples e sem senha: comprou,
  chega um e-mail, um toque no botão e ... abre já liberado"), legenda
  igual, tempos ajustados (+0,19–0,24s). Fontes HyperFrames corrigidas,
  12 vídeos regerados, web/poster refeitos.
- Publicação em 2 PRs: (1) PR #34, os 12 `video-data.js`/
  `video-narrado-data.js` novos na main (fonte do Worker salro-videos);
  (2) este PR, `src/data/products.ts` apontando para URLs `-v2`
  (Meu IR narrado `-v3`, posters idem) porque o Worker serve cache
  immutable por caminho — sem subir a versão, o cliente seguiria vendo
  o vídeo velho.
- Worker salro-videos republicado 2026-12-31: a sonda com versão
  descartável mostrou que o cache da fonte raw no Worker (TTL 86400s)
  servia o vídeo velho mesmo com data.js novo na main. Fonte agora leva
  `?v=20261231b` e TTL 300s. Sonda `-v91`: 24/24 (12 vídeos + 12
  posters) com bytes/md5 novos. Ao trocar vídeos de novo: subir o `?v=`
  da fonte no Worker E a versão `-vN` das URLs no site.
- Preço/checkout/CTA intactos. Pendente: Reges conferir no iPhone
  (fechar/reabrir cada produto, tocar nos 2 vídeos); Figma registrar.
- Rollback: reverter os 2 PRs (URLs voltam à versão anterior, que o
  Worker ainda tem em cache).
