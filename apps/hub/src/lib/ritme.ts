// Het weekritme: welke programmaweek het is, welke dag, en wat het dashboard dan toont.

import { STARTCHECK_VINKT_AF, TAKEN, takenVoor, type Taak } from "../content/program";
import type { Data, Startcheck, Voortgang } from "./types";

// In de demo kun je de tijd vooruit zetten om het ritme te zien.
const OFFSET_KEY = "zzpk-demo-dagen";
export const demoDagen = () => Number(localStorage.getItem(OFFSET_KEY) || 0);
export const zetDemoDagen = (n: number) => localStorage.setItem(OFFSET_KEY, String(n));

export function vandaag(): Date {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + demoDagen());
  return d;
}

export const isoDatum = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const vanIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
};

/** 1 = maandag ... 7 = zondag */
export const weekdag = (d: Date) => ((d.getDay() + 6) % 7) + 1;

/**
 * Elke maandag na de start gaat de gebruiker een week verder.
 * Wie op vrijdag, zaterdag of zondag start, houdt de eerste maandag dezelfde week:
 * zo heeft iedereen minstens een volle week voor de eerste week.
 */
export function maandagenSindsStart(startdatum: string, nu = vandaag()): number {
  const start = vanIso(startdatum);
  const eersteMaandag = new Date(start);
  eersteMaandag.setDate(start.getDate() + ((8 - weekdag(start)) % 7 || 7));
  if (nu < eersteMaandag) return 0;
  const n = Math.floor((nu.getTime() - eersteMaandag.getTime()) / (7 * 864e5)) + 1;
  return weekdag(start) >= 5 ? n - 1 : n;
}

export function huidigeWeek(d: Data, nu = vandaag()): number {
  const p = d.profiel;
  return Math.min(12, p.startweek + maandagenSindsStart(p.startdatum, nu) + p.vooruit);
}

/** Taken die de startcheck al afvinkt. */
export function vinktAf(a: Startcheck): string[] {
  return a.geregeld.flatMap((k) => STARTCHECK_VINKT_AF[k] ?? []);
}

/** De week waarin iemand begint: de eerste week met een open taak die de startcheck kent. */
export function bepaalStartweek(a: Startcheck): number {
  const klaar = new Set(vinktAf(a));
  const gekend = new Set(Object.values(STARTCHECK_VINKT_AF).flat());
  const open = takenVoor(a).filter((t) => gekend.has(t.id) && !klaar.has(t.id));
  return open.length ? Math.min(...open.map((t) => t.week)) : 9;
}

export const isKlaar = (v: Voortgang, id: string) => !!v[id]?.klaar;

export type Overzicht = {
  week: number;
  dag: number;
  dezeWeek: Taak[];
  inhalen: Taak[];
  klaarTotaal: number;
  totaal: number;
  checkinGedaan: boolean;
  /** Vrijdag tot en met zondag, maar niet als je pas net begonnen bent. */
  toonCheckin: boolean;
  minutenOpen: number;
};

export function overzicht(d: Data, nu = vandaag()): Overzicht {
  const week = huidigeWeek(d, nu);
  const alle = takenVoor(d.profiel.startcheck);
  const dezeWeek = alle.filter((t) => t.week === week);
  // Open taken uit eerdere weken, ook uit weken die de startcheck heeft overgeslagen.
  const inhalen = alle.filter((t) => t.week < week && !isKlaar(d.voortgang, t.id));
  return {
    week,
    dag: weekdag(nu),
    dezeWeek,
    inhalen,
    klaarTotaal: alle.filter((t) => isKlaar(d.voortgang, t.id)).length,
    totaal: alle.length,
    checkinGedaan: d.checkins.some((c) => c.week === week),
    toonCheckin: weekdag(nu) >= 5 && (nu.getTime() - vanIso(d.profiel.startdatum).getTime()) / 864e5 >= 3,
    minutenOpen: dezeWeek.filter((t) => !isKlaar(d.voortgang, t.id)).reduce((s, t) => s + t.minuten, 0),
  };
}

export const taak = (id: string) => TAKEN.find((t) => t.id === id);

export const DAGEN = ["", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"];
