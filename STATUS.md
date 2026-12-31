# STATUS — salro-site

Última atualização: 2026-12-31 (acabamento aprovado pelo Reges)

## Onde parou
- Site publicado: SPA React/Vite em `index.html` + `src/` + `public/`, GitHub Pages via Actions (push na `main` publica; imagens `.b64` em `public/`/`src/` são decodificadas no workflow). Domínio salro.com.br.
- Árvore legada estática na raiz (manual/, salario/, styles-*.css etc.) NÃO publica — editar lá não muda o site no ar. Destino do legado: decisão pendente (arquivar/remover).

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
