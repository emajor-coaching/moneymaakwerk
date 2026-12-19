import type { BedrijfVeld } from "../content/program";

export type Startcheck = {
  beroep: string;
  omschrijving: string;
  fase: string;
  naast: string; // baan | fulltime | uitkering
  geregeld: string[]; // sleutels uit STARTCHECK_VINKT_AF
  klant: string; // bedrijven | particulieren | beide
  zorg: string;
};

export type Bedrijf = Partial<Record<BedrijfVeld, string>> & {
  aanbodVoorWie?: string;
  aanbodProbleem?: string;
  aanbodResultaat?: string;
  /** De invoer van de tariefcalculator (JSON), zodat je later verder kunt rekenen. */
  tariefInvoer?: string;
  korBerekening?: string;
  reserveringInvoer?: string;
};

export type Voorkeuren = { mailMaandag: boolean; mailVrijdag: boolean; mailZondag: boolean };

export type Profiel = {
  voornaam: string;
  email: string;
  startcheck: Startcheck;
  /** Datum waarop het programma voor deze gebruiker begon (YYYY-MM-DD). */
  startdatum: string;
  /** De week waarin de gebruiker volgens de startcheck begon. */
  startweek: number;
  /** Weken die de gebruiker zelf al eerder heeft geopend. */
  vooruit: number;
  bedrijf: Bedrijf;
  voorkeuren: Voorkeuren;
};

export type TaakStatus = { klaar: boolean; door: "startcheck" | "zelf"; datum: string };
export type Voortgang = Record<string, TaakStatus>;

export type Checkin = {
  week: number;
  gevoel: "goed" | "redelijk" | "vast";
  vastBij?: string;
  tekst?: string;
  datum: string;
};

export type Data = { profiel: Profiel; voortgang: Voortgang; checkins: Checkin[] };
