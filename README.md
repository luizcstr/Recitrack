# Site Recitrack Rastreamento

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · MapLibre GL JS · Playwright.

## Comandos
- `npm run dev` — desenvolvimento em http://localhost:3000
- `npm run build && npm start` — produção
- `npm test` — testes Playwright (funcionalidade + acessibilidade com axe)
- `npm run check:content` — lista o conteúdo ainda **a confirmar** (falha se houver pendências; rodar antes de publicar)

## Onde editar o conteúdo
Tudo o que é comercial fica em `src/config/site.ts`: WhatsApp, telefone, e-mail, endereço,
cidades atendidas, horário, serviços, FAQ, planos e área do cliente. Itens com `confirmed: false`
ou valores `null` aparecem no site com o selo **A confirmar**.

Regra do projeto: nada de preços, depoimentos, estatísticas ou funcionalidades fictícias.

## Pendências de marca
- Logotipo oficial (SVG) para substituir `src/components/logo.tsx`
- Cores oficiais: tokens em `src/app/globals.css` (`:root`)
