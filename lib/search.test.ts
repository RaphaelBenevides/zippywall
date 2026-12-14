import { describe, expect, it } from "vitest";
import { normalize, searchProducts } from "./search";

describe("normalize", () => {
  it("remove acentos e maiúsculas", () => {
    expect(normalize("Pássaros MÁRMORE")).toBe("passaros marmore");
  });
});

describe("searchProducts", () => {
  it("busca vazia não retorna nada", () => {
    expect(searchProducts("   ")).toEqual([]);
  });

  it("encontra produtos mesmo sem acento na busca", () => {
    const comAcento = searchProducts("pássaro");
    const semAcento = searchProducts("passaro");
    expect(semAcento.length).toBeGreaterThan(0);
    expect(semAcento.map((p) => p.id)).toEqual(comAcento.map((p) => p.id));
  });

  it("produtos com o termo no nome vêm antes dos que só batem na categoria", () => {
    const resultado = searchProducts("floral");
    const primeiroSoCategoria = resultado.findIndex((p) => !normalize(p.name).includes("floral"));
    const ultimoNoNome = resultado.map((p) => normalize(p.name).includes("floral")).lastIndexOf(true);
    if (primeiroSoCategoria !== -1) expect(ultimoNoNome).toBeLessThan(primeiroSoCategoria);
  });

  it("respeita o limite de resultados", () => {
    expect(searchProducts("a", 3).length).toBeLessThanOrEqual(3);
  });
});
