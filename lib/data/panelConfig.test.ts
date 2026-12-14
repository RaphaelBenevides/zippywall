import { describe, expect, it } from "vitest";
import { computePanelPlan, metersToCm, PANEL_MAX_STRIP_SIZE_CM } from "./panelConfig";

describe("metersToCm", () => {
  it("aceita vírgula ou ponto e converte metros para centímetros", () => {
    expect(metersToCm("2,7")).toBe(270);
    expect(metersToCm(" 3.05 ")).toBe(305);
  });

  it("devolve null para vazio, texto ou valores não positivos", () => {
    expect(metersToCm("")).toBeNull();
    expect(metersToCm("abc")).toBeNull();
    expect(metersToCm("0")).toBeNull();
    expect(metersToCm("-2")).toBeNull();
  });
});

describe("computePanelPlan", () => {
  it("divide a largura em faixas de no máximo 45 cm, com a última menor", () => {
    const plano = computePanelPlan(100, 250);
    expect(plano.ok).toBe(true);
    if (!plano.ok) return;
    expect(plano.strips).toBe(3);
    expect(plano.stripSizesCm).toEqual([45, 45, 10]);
    expect(plano.stripSizesCm.reduce((a, b) => a + b, 0)).toBe(100);
    expect(plano.areaM2).toBe(2.5);
  });

  it("nenhuma faixa passa do tamanho máximo", () => {
    const plano = computePanelPlan(437, 280);
    if (!plano.ok) throw new Error("deveria ser válido");
    expect(Math.max(...plano.stripSizesCm)).toBeLessThanOrEqual(PANEL_MAX_STRIP_SIZE_CM);
  });

  it("explica o motivo quando a medida não é aceita", () => {
    expect(computePanelPlan(null, 250)).toEqual({ ok: false, reason: "empty" });
    expect(computePanelPlan(1001, 250)).toEqual({ ok: false, reason: "too-wide" });
    expect(computePanelPlan(40, 250)).toEqual({ ok: false, reason: "too-narrow" });
    expect(computePanelPlan(200, 401)).toEqual({ ok: false, reason: "too-tall" });
    expect(computePanelPlan(200, 40)).toEqual({ ok: false, reason: "too-short" });
  });
});
