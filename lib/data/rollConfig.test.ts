import { describe, expect, it } from "vitest";
import { computeRollPlan } from "./rollConfig";

// Rolo da Olivia: 0,45 m de largura × 3 m de comprimento
const rolo = { widthCm: 45, lengthCm: 300 };

describe("computeRollPlan", () => {
  it("arredonda para cima a quantidade de rolos pela largura da parede", () => {
    const plano = computeRollPlan(270, 260, rolo);
    expect(plano).toMatchObject({ ok: true, rolls: 6, coveredWidthCm: 270, rollsAreaM2: 8.1 });
  });

  it("uma sobra pequena na largura já exige mais um rolo", () => {
    const plano = computeRollPlan(271, 260, rolo);
    expect(plano).toMatchObject({ ok: true, rolls: 7 });
  });

  it("recusa parede mais alta que o comprimento do rolo", () => {
    expect(computeRollPlan(200, 301, rolo)).toEqual({ ok: false, reason: "too-tall" });
  });
});
