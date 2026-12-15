![ZippyWall — página inicial do site](app/opengraph-image.png)

# ZippyWall — Site e Catálogo Digital de Papel de Parede

[![CI](https://github.com/RaphaelBenevides/zippywall/actions/workflows/ci.yml/badge.svg)](https://github.com/RaphaelBenevides/zippywall/actions/workflows/ci.yml)

🌐 **No ar:** [zippywall.com.br](https://zippywall.com.br)

Site comercial e catálogo digital que desenvolvi de forma independente, de ponta a ponta, para a empresa onde trabalho (Poliméricos Brasil). A pessoa navega pelos produtos, vê cada estampa aplicada em ambientes reais e compra direto pelo anúncio no Mercado Livre.

**Tecnologias:** Next.js (App Router) · React · TypeScript · Tailwind CSS · Zustand · publicado na Hostinger

**Destaques do projeto**
- Catálogo com categorias, coleções, ambientes e busca
- Página de produto com galeria, zoom na imagem e botão que direciona a compra para o anúncio no Mercado Livre
- Favoritos salvos no navegador (Zustand + localStorage)
- SEO com metadata, Open Graph e JSON-LD (schema.org)
- Desenvolvimento assistido por IA (Claude e ChatGPT) para gerar, revisar e depurar código

Autor: **Raphael Benevides** — [LinkedIn](https://www.linkedin.com/in/raphael-benevides) · Estudante de Engenharia de Software (FIAP)

---

## Detalhes técnicos

Catálogo digital de papel de parede construído com Next.js 15 (App Router), TypeScript, Tailwind CSS e Zustand. As páginas de produto são geradas de forma estática no build (SSG), o que deixa o site rápido e bom para SEO.

## Modelo do site

O ZippyWall funciona como **vitrine/catálogo** — a pessoa navega pelos produtos, vê fotos aplicadas em ambientes reais, escolhe o pacote de folhas, mas a **compra em si acontece no Mercado Livre**. Não há carrinho, checkout, login ou processamento de pagamento no site.

Cada produto tem um link (`mlLink`, em `lib/data/products.ts`). Ao clicar em "Comprar", a pessoa é redirecionada para o anúncio no Mercado Livre, em uma nova aba.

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

## O que já está pronto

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

Testes com **Vitest** nas regras que, se quebrarem, afetam a venda:

| Arquivo | O que verifica |
|---|---|
| `lib/search.test.ts` | Busca sem acentos, prioridade do nome sobre a categoria e limite de resultados |
| `lib/data/panelConfig.test.ts` | Conversão de medidas e divisão do painel sob medida em faixas de até 45 cm |
| `lib/data/rollConfig.test.ts` | Quantidade de rolos pela largura da parede e limites de altura |
| `lib/data/products.test.ts` | Catálogo sem ids/slugs repetidos, links de compra do Mercado Livre e imagens existentes |

## Integração contínua

A cada push na `main` e em cada pull request, o GitHub Actions (`.github/workflows/ci.yml`) roda lint, tipagem, testes e build. O deploy na Hostinger continua manual.

## Minha participação
Projeto individual. Fiz o levantamento do que a empresa precisava junto ao marketing, o desenvolvimento do site, a organização do catálogo e das imagens dos produtos, os testes e a publicação na Hostinger com domínio próprio. Usei IA generativa (Claude e ChatGPT) como apoio para gerar, revisar e depurar código.

## Desafios técnicos e soluções
- **Painéis sob medida:** paredes grandes precisam ser divididas em faixas numeradas. A regra de divisão em faixas de até 45 cm ficou isolada em `lib/data/panelConfig.ts` e coberta por testes.
- **Cálculo de rolos:** a quantidade de rolos depende da largura da parede e tem limites de altura; a regra tem testes próprios para não quebrar em mudanças futuras.
- **Catálogo confiável:** com dezenas de produtos cadastrados à mão, um teste confere se não há ids ou slugs repetidos, se todo produto tem link de compra e se as imagens existem.
- **Performance e SEO:** páginas de produto geradas no build (SSG), com metadata, Open Graph e JSON-LD.
