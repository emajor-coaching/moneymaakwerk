import { bepaalStartweek, isoDatum, vandaag, vinktAf } from "./ritme";
import type { Profiel, Startcheck, TaakStatus } from "./types";

// Antwoorden van de startcheck wachten hier tot de gebruiker is ingelogd.
// Zo werkt het ook als iemand op de link in de mail tikt in plaats van de code in te vullen.
const WACHT = "zzpk-startcheck";
export type Wachtend = { voornaam: string; email: string; startcheck: Startcheck };
export const zetWachtend = (w: Wachtend) => localStorage.setItem(WACHT, JSON.stringify(w));
export const wisWachtend = () => localStorage.removeItem(WACHT);
export const pakWachtend = (): Wachtend | null => {
  try {
    return JSON.parse(localStorage.getItem(WACHT) || "") as Wachtend;
  } catch {
    return null;
  }
};

export function maakProfiel(w: Wachtend): { profiel: Profiel; voortgang: Record<string, TaakStatus> } {
  const nu = isoDatum(vandaag());
  const voortgang: Record<string, TaakStatus> = {};
  for (const id of vinktAf(w.startcheck)) voortgang[id] = { klaar: true, door: "startcheck", datum: nu };
  return {
    profiel: {
      voornaam: w.voornaam,
      email: w.email,
      startcheck: w.startcheck,
      startdatum: nu,
      startweek: bepaalStartweek(w.startcheck),
      vooruit: 0,
      bedrijf: {},
      voorkeuren: { mailMaandag: true, mailVrijdag: true, mailZondag: true },
    },
    voortgang,
  };
}
