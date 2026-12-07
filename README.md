# Marcos Restaurador

Landing page do meu pai, restaurador de arte sacra  em Brasília – DF.

🌐 **https://marcosrestaurador.com**

## Sobre

Este é um projeto pessoal que fiz para o meu pai. Ele trabalha há anos com restauração de arte sacra, esculturas em madeira, pinturas e painéis, inclusive em igrejas e catedrais, mas não tinha nenhuma presença on-line. Os clientes chegavam só por indicação.

O objetivo do site é simples:

- Mostrar o trabalho dele de forma bonita e profissional
- Aparecer no Google para quem procura restauração em Brasília
- Ficar bem apresentado quando o link for compartilhado no WhatsApp
- Facilitar o contato, com um botão direto para o WhatsApp dele

Ao mesmo tempo, aproveitei o projeto como laboratório para praticar o ciclo completo de um projeto web, além do código: pipeline de CI, deploy contínuo, hospedagem na Cloudflare e SEO técnico.

## O que o site tem

- **Carrossel** com fotos de trabalhos reais de restauração
- **Serviços**: arte sacra, patrimônio histórico, pinturas e painéis, metais, talha e douramento
- **Sobre**: um pouco da história e a região atendida
- **Contato** pelo WhatsApp, acessível de qualquer parte da página
- Layout responsivo, pensado primeiro para o celular

## Stack

- **Angular 22**: standalone components, signals e zoneless
- **Pré-renderização estática (SSG)** com `@angular/ssr`
- **CSS puro**, sem framework de estilo
- **Vitest** para os testes
- **GitHub Actions** para CI
- **Cloudflare Pages** para hospedagem, com domínio e DNS na Cloudflare

## Como funciona

1. A cada push, o **GitHub Actions** ([`ci.yml`](.github/workflows/ci.yml)) instala as dependências, roda os testes, faz o build e valida o SEO ([`check-seo.mjs`](scripts/check-seo.mjs)).
2. A **Cloudflare Pages** faz o build da branch `main` e publica a pasta `dist/portifolio-marcos-restaurador/browser`.

O site não precisa de servidor. No build, o Angular gera o HTML completo da página, então o Google e o WhatsApp leem o conteúdo sem precisar executar JavaScript.

## O que pratiquei

- **CI com GitHub Actions**: cada push passa por instalação, testes, build e checagem de SEO
- **Checagem de SEO automatizada**: um script próprio, sem dependências, que lê o HTML gerado e falha se faltar título, description, Open Graph, dados estruturados, `robots.txt` ou `sitemap.xml`
- **SSG com Angular**: SEO sem custo de servidor
- **SEO local**: dados estruturados `LocalBusiness`, região no conteúdo, Search Console e Perfil da Empresa no Google
- **Deploy contínuo** na Cloudflare Pages, com domínio próprio e HTTPS

## Deploy (Cloudflare Pages)

| Campo | Valor |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist/portifolio-marcos-restaurador/browser` |
| Variável de ambiente | `NODE_VERSION` = `24` |

## Rodando localmente

Pré-requisito: Node.js 24.

```bash
npm install
npm start           # http://localhost:4200
npm run verificar   # testes + build + SEO (igual ao CI)
```

## Próximos passos

- [ ] Galeria com mais trabalhos restaurados
- [ ] Imagens otimizadas (WebP/AVIF)
- [ ] Favicon próprio
