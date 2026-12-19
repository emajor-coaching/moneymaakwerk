import type { ReactNode } from "react";

// Gedeelde stukjes voor de rekenhulpen.

export const euro = (n: number) => n.toLocaleString("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
/** Leest Nederlandse getallen: "45.000", "12,5" en "€ 600". */
export const num = (s: string) => Number(s.replace(/[€\s]/g, "").replace(/\./g, "").replace(",", ".")) || 0;
export const fmt = (n: number) => (n ? String(Math.round(n * 10) / 10).replace(".", ",") : "");
export const pct = (n: number) => `${(Math.round(n * 10) / 10).toLocaleString("nl-NL")}%`;

/** Een regel in een rekenhulp: label links, getal rechts. */
export function Rij({ label, waarde, zet, ph }: { label: ReactNode; waarde: string; zet: (s: string) => void; ph?: string }) {
  return (
    <label className="rij">
      <span>{label}</span>
      <input inputMode="decimal" value={waarde} placeholder={ph ?? "0"} onChange={(e) => zet(e.target.value)} />
    </label>
  );
}

/** Ja/nee- of meerkeuzevraag als knoppen. */
export function Keuze<T extends string>({ label, waarde, zet, opties }: { label: ReactNode; waarde: T; zet: (v: T) => void; opties: [T, string][] }) {
  return (
    <div className="rij">
      <span>{label}</span>
      <span className="segment" role="radiogroup">
        {opties.map(([v, l]) => (
          <button type="button" key={v} role="radio" aria-checked={waarde === v} className={waarde === v ? "on" : ""} onClick={() => zet(v)}>
            {l}
          </button>
        ))}
      </span>
    </div>
  );
}

export function Totaal({ tekst, waarde, onGebruik }: { tekst: string; waarde: string; onGebruik: () => void }) {
  return (
    <div className="totaal">
      <span>
        {tekst}: {waarde}
      </span>
      <button type="button" className="btn2" onClick={onGebruik}>
        Neem over
      </button>
    </div>
  );
}

