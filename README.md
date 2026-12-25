![ZippyWall — página inicial do site](app/opengraph-image.png)

# ZippyWall — Catálogo digital de papel de parede

[![CI](https://github.com/RaphaelBenevides/zippywall/actions/workflows/ci.yml/badge.svg)](https://github.com/RaphaelBenevides/zippywall/actions/workflows/ci.yml)

🌐 **No ar:** [zippywall.com.br](https://zippywall.com.br)

Catálogo digital que apresenta os 42 produtos da marca e direciona a compra para o Mercado Livre. **Em produção, contribuiu para um aumento de cerca de 27% nas vendas**, segundo o time comercial. O cliente navega pelos produtos, visualiza cada estampa aplicada em ambientes e conclui a compra no anúncio.

**Tecnologias:** Next.js (App Router) · React · TypeScript · Tailwind CSS · Zustand · publicado na Hostinger

**Destaques do projeto**
- Catálogo com categorias, coleções, ambientes e busca
- Página de produto com galeria, zoom na imagem e botão que direciona a compra para o anúncio no Mercado Livre
- Favoritos salvos no navegador (Zustand + localStorage)
- SEO com metadata, Open Graph e JSON-LD (schema.org)
- IA generativa (Claude e ChatGPT) como apoio ao desenvolvimento, com validação dos resultados

Autor: **Raphael Benevides** — [LinkedIn](https://www.linkedin.com/in/raphael-benevides) · Estudante de Engenharia de Software (FIAP)

---

## Detalhes técnicos

Catálogo digital de papel de parede construído com Next.js 15 (App Router), TypeScript, Tailwind CSS e Zustand. As páginas de produto são geradas de forma estática no build (SSG), com ganho de desempenho e de SEO.

## Modelo de negócio

O ZippyWall funciona como **catálogo**: o cliente navega pelos produtos, visualiza as estampas aplicadas em ambientes e escolhe o pacote de folhas, e a **compra é concluída no Mercado Livre**. Não há carrinho, checkout, login ou processamento de pagamento no site.

Cada produto tem um link (`mlLink`, em `lib/data/products.ts`). Ao clicar em "Comprar", o cliente é redirecionado para o anúncio no Mercado Livre, em uma nova aba.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

Outros comandos:

```bash
npm run build      # versão de produção
npm run lint       # ESLint (regras do Next.js)
npm run typecheck  # verificação de tipagem (TypeScript)
npm test           # testes automatizados (Vitest)
```

O projeto não usa variáveis de ambiente: os produtos ficam em `lib/data/products.ts`.

## Funcionalidades

- **Header** com logo, busca centralizada e favoritos
- **Mega Menu** completo (Categorias, Estilos, Ambientes, Coleções), com drawer mobile
- **Hero** com amostras em destaque por ambiente
- **ProductCard**: troca de imagem no hover, badges, botão "Comprar" e favoritar
- **Página de Produto** (`/produto/[slug]`): galeria com foto aplicada no ambiente, calculadora de rolos/painéis, botão "Comprar" e favoritar
- **Favoritos**: lista persistente no navegador (`lib/store/wishlist.ts`, Zustand + localStorage)
- **Footer** institucional e páginas de ajuda, políticas e institucional
- JSON-LD (`schema.org/Store`) + Open Graph + metadata SEO no `layout.tsx`
- Design tokens em `tailwind.config.ts`

## Estrutura

```
app/           → páginas (home, produto, categoria, coleção, ambiente, busca, ajuda)
components/    → layout, home, product, wishlist
lib/           → tipos, dados dos produtos, busca e store de favoritos
public/        → imagens da marca, produtos e ambientes
```

## Arquitetura

```mermaid
flowchart LR
    D[lib/data: catálogo de produtos] --> P[app: páginas geradas no build]
    R[lib: busca e calculadoras de rolo/painel] --> C[components]
    W[lib/store: favoritos com Zustand + localStorage] --> C
    P --> C
    C -->|botão Comprar| ML[(Anúncio no Mercado Livre)]
```

## Testes automatizados

Testes com **Vitest** nas regras críticas para a venda:

| Arquivo | O que verifica |
|---|---|
| `lib/search.test.ts` | Busca sem acentos, prioridade do nome sobre a categoria e limite de resultados |
| `lib/data/panelConfig.test.ts` | Conversão de medidas e divisão do painel sob medida em faixas de até 45 cm |
| `lib/data/rollConfig.test.ts` | Quantidade de rolos pela largura da parede e limites de altura |
| `lib/data/products.test.ts` | Catálogo sem ids/slugs repetidos, links de compra do Mercado Livre e imagens existentes |

## Integração contínua

A cada push na `main` e em cada pull request, o GitHub Actions (`.github/workflows/ci.yml`) roda lint, tipagem, testes e build. O deploy na Hostinger é feito manualmente.

## Responsabilidades
**Raphael Benevides**, estudante de Engenharia de Software: responsável pelo planejamento, desenvolvimento e publicação, com IA generativa (Claude e ChatGPT) como apoio e validação dos resultados.
- Levantamento de requisitos com o time de marketing
- Desenvolvimento da aplicação e organização do catálogo e das imagens
- Testes automatizados e integração contínua
- Publicação na Hostinger, com domínio próprio

## Desafios técnicos e soluções
- **Painéis sob medida:** paredes grandes precisam ser divididas em faixas numeradas. A regra de divisão em faixas de até 45 cm ficou isolada em `lib/data/panelConfig.ts` e coberta por testes.
- **Cálculo de rolos:** a quantidade de rolos depende da largura da parede e tem limites de altura; a regra tem testes próprios, que previnem regressões.
- **Catálogo confiável:** um teste automatizado garante que não haja ids ou slugs repetidos, que todo produto tenha link de compra e que as imagens existam.
- **Performance e SEO:** páginas de produto geradas no build (SSG), com metadata, Open Graph e JSON-LD.
