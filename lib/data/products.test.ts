import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { products } from "./products";

// Confere o catálogo inteiro: um erro de digitação aqui quebraria uma página do site.
describe("catálogo de produtos", () => {
  it("ids e slugs não se repetem", () => {
    const ids = products.map((p) => p.id);
    const slugs = products.map((p) => p.slug);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("slugs só têm letras minúsculas, números e hífen", () => {
    for (const p of products) expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("todo link de compra aponta para o Mercado Livre", () => {
    for (const p of products.filter((p) => p.mlLink)) {
      expect(new URL(p.mlLink!).hostname).toMatch(/(^|\.)mercadolivre\.com\.br$/);
    }
  });

  // O preço não aparece no site (a compra é no Mercado Livre); alguns produtos usam 0.
  it("todo produto tem imagem e preço não negativo", () => {
    for (const p of products) {
      expect(p.image).toMatch(/^\//);
      expect(p.price).toBeGreaterThanOrEqual(0);
    }
  });

  it("todas as imagens usadas no catálogo existem na pasta public", () => {
    const caminhos = products.flatMap((p) => [p.image, p.imageHover, p.imageHover2].filter(Boolean) as string[]);
    const faltando = caminhos.filter((c) => !existsSync(join(process.cwd(), "public", c)));
    expect(faltando).toEqual([]);
  });
});
