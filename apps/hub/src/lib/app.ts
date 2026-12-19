import { createContext, useContext, useEffect, useState } from "react";
import type { Bedrijf, Checkin, Data, Profiel } from "./types";
import type { Store } from "./store";

export type Ctx = {
  data: Data;
  store: Store;
  zetTaak(id: string, klaar: boolean): void;
  bewaarBedrijf(patch: Bedrijf, klaarTaak?: string): void;
  bewaarProfiel(p: Profiel): void;
  bewaarCheckin(c: Checkin): void;
  toast(tekst: string): void;
  uitloggen(): void;
  /** Hertekent na een sprong in de demo-tijd. */
  ververs(): void;
};

export const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp buiten AppCtx");
  return c;
};

/** Eenvoudige hash-router: #/week, #/taak/w1-naam, ... */
export function useHash(): string[] {
  const lees = () => location.hash.replace(/^#\/?/, "").split("?")[0].split("/").filter(Boolean);
  const [h, zet] = useState(lees);
  useEffect(() => {
    const f = () => {
      zet(lees());
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return h;
}

export const ga = (pad: string) => {
  location.hash = "#/" + pad;
};

/** Leest een parameter uit het deel na "?" in de hash, bijvoorbeeld #/startcheck?d=... */
export const hashParam = (k: string) => new URLSearchParams(location.hash.split("?")[1] ?? "").get(k);
