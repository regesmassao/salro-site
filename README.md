# Salro

Site oficial da **Salro** com guias gratuitos e páginas dos produtos digitais para brasileiros que vivem ou planejam viver no Japão.

## Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (tema claro e escuro automático e alternável)
- Componentes no estilo **shadcn/ui** (Radix Dialog, Accordion e Sheet)
- Ícones **Lucide**

## O que foi mantido do site original

- Preços exatos e links reais de checkout (**Hotmart** e **Kiwify**) em `src/data/ofertas.ts`
- Configurador de pedido em 5 passos do Manual com cálculo de total e porcentagem por item
- Sacola persistida no navegador (`salro-sacola`) e tema (`salro-tema`)
- Capas reais em `public/images/` e vídeos hospedados em `salro-videos.salro.workers.dev`
- Guias gratuitos, FAQ com busca, histórico de atualizações e páginas de confiança

## Comandos

```bash
npm run dev      # Desenvolvimento (porta 3000)
npm run build    # Build de produção em dist/
npm start        # Serve dist/ com Node/Express (porta 3000)
npm run lint     # Verificação TypeScript (tsc --noEmit)
```
