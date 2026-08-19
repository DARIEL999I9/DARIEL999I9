import { describe, expect, it } from "vitest";
import { aCentavos, aPesos, calcularItbis, formatearDinero } from "./dinero";
import { TASAS_ITBIS } from "@/config/fiscal";

describe("dinero", () => {
  it("convierte pesos a centavos sin perder precision", () => {
    expect(aCentavos(19.99)).toBe(1999);
    expect(aCentavos(0.1)).toBe(10);
    expect(aCentavos(1234.56)).toBe(123456);
  });

  it("no acumula error al sumar muchos importes pequenos", () => {
    // En punto flotante, sumar 0.10 diez veces no da exactamente 1.00.
    const centavos = Array.from({ length: 10 }, () => aCentavos(0.1));
    const total = centavos.reduce((suma, valor) => suma + valor, 0);

    expect(total).toBe(100);
    expect(aPesos(total)).toBe(1);
  });

  it("calcula el ITBIS general sobre el precio base", () => {
    // RD$100.00 base + 18% = RD$18.00 de ITBIS
    expect(calcularItbis(aCentavos(100), TASAS_ITBIS.GENERAL)).toBe(1800);
  });

  it("calcula ITBIS cero para productos exentos", () => {
    expect(calcularItbis(aCentavos(100), TASAS_ITBIS.EXENTO)).toBe(0);
  });

  it("redondea el ITBIS al centavo mas cercano", () => {
    // RD$19.99 * 0.18 = 3.5982 -> RD$3.60
    expect(calcularItbis(1999, TASAS_ITBIS.GENERAL)).toBe(360);
  });

  it("formatea importes en pesos dominicanos", () => {
    expect(formatearDinero(123456)).toContain("1,234.56");
  });
});
