import { describe, expect, it } from "vitest";
import { leerEntorno } from "./env";

describe("leerEntorno", () => {
  it("acepta una configuracion valida", () => {
    const entorno = leerEntorno({
      NODE_ENV: "test",
      DATABASE_URL: "postgresql://usuario:clave@localhost:5432/cuadre",
    });

    expect(entorno.DATABASE_URL).toContain("postgresql://");
    expect(entorno.NODE_ENV).toBe("test");
  });

  it("usa development cuando NODE_ENV no esta definido", () => {
    const entorno = leerEntorno({
      DATABASE_URL: "postgres://localhost:5432/cuadre",
    });

    expect(entorno.NODE_ENV).toBe("development");
  });

  it("falla cuando falta DATABASE_URL", () => {
    expect(() => leerEntorno({})).toThrow(
      /DATABASE_URL es obligatoria/,
    );
  });

  it("falla cuando DATABASE_URL no es PostgreSQL", () => {
    expect(() =>
      leerEntorno({
        DATABASE_URL: "mysql://localhost:3306/cuadre",
      }),
    ).toThrow(/cadena de conexion de PostgreSQL/);
  });
});
