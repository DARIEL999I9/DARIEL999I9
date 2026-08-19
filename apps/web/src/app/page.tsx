import { MARCA } from "@/config/marca";

const fases = [
  { numero: 0, nombre: "Fundamentos", estado: "en curso" },
  { numero: 1, nombre: "Nucleo multi-empresa", estado: "pendiente" },
  { numero: 2, nombre: "Catalogo maestro", estado: "pendiente" },
  { numero: 3, nombre: "Inventario", estado: "pendiente" },
  { numero: 4, nombre: "POS en linea", estado: "pendiente" },
  { numero: 5, nombre: "Hardware y perifericos", estado: "pendiente" },
  { numero: 6, nombre: "Offline-first", estado: "pendiente" },
  { numero: 7, nombre: "Reportes y cierre", estado: "pendiente" },
  { numero: 8, nombre: "Modulos verticales", estado: "pendiente" },
  { numero: 9, nombre: "Capa SaaS", estado: "pendiente" },
  { numero: 10, nombre: "Enchufe e-CF", estado: "pendiente" },
  { numero: 11, nombre: "Produccion", estado: "pendiente" },
];

export default function Inicio() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-sm uppercase tracking-widest text-[var(--tenue)]">
        Nombre provisional
      </p>
      <h1 className="mt-2 text-4xl font-bold">{MARCA.nombre}</h1>
      <p className="mt-2 text-lg text-[var(--tenue)]">
        {MARCA.descripcionCorta}
      </p>

      <div className="mt-10 rounded-lg border border-[var(--borde)] p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--tenue)]">
          Avance del proyecto
        </h2>
        <ol className="mt-4 space-y-2">
          {fases.map((fase) => (
            <li
              key={fase.numero}
              className="flex items-center justify-between border-b border-[var(--borde)] pb-2 last:border-0"
            >
              <span>
                <span className="text-[var(--tenue)]">Fase {fase.numero} — </span>
                {fase.nombre}
              </span>
              <span
                className={
                  fase.estado === "en curso"
                    ? "text-xs font-semibold text-[var(--acento)]"
                    : "text-xs text-[var(--tenue)]"
                }
              >
                {fase.estado}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-8 text-sm text-[var(--tenue)]">
        Esta pantalla es temporal. Se reemplaza por el inicio de sesion en la
        Fase 1.
      </p>
    </main>
  );
}
