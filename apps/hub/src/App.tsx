import { useCallback, useEffect, useMemo, useState } from "react";
import { AppCtx, ga, useHash, type Ctx } from "./lib/app";
import { store } from "./lib/store";
import type { Data, TaakStatus } from "./lib/types";
import { isoDatum, vandaag } from "./lib/ritme";
import { maakProfiel, pakWachtend, wisWachtend } from "./lib/onboarding";
import { Shell } from "./components/Shell";
import { Start } from "./screens/Start";
import { Login } from "./screens/Login";
import { StartcheckScherm } from "./screens/Startcheck";
import { Welkom } from "./screens/Welkom";
import { Dashboard } from "./screens/Dashboard";
import { TaakScherm } from "./screens/TaakScherm";
import { Programma } from "./screens/Programma";
import { Bedrijf } from "./screens/Bedrijf";
import { Account } from "./screens/Account";
import { Kor } from "./screens/Kor";
import { Reserveren } from "./screens/Reserveren";
import { Tarief } from "./screens/Tarief";
import { Aanbod } from "./screens/Aanbod";

type Fase = { s: "laden" } | { s: "uit" } | { s: "geenprofiel"; email: string } | { s: "in"; data: Data };

export default function App() {
  const [fase, zetFase] = useState<Fase>({ s: "laden" });
  const [melding, zetMelding] = useState<string | null>(null);
  const [, zetTik] = useState(0);
  const pad = useHash();

  const toast = useCallback((t: string) => {
    zetMelding(t);
    setTimeout(() => zetMelding(null), 2200);
  }, []);

  const laad = useCallback(async () => {
    const email = await store.sessie();
    if (!email) return zetFase({ s: "uit" });
    let data = await store.laad();
    const w = pakWachtend();
    if (!data && w) {
      // Eerste keer ingelogd na de startcheck: profiel aanmaken.
      const { profiel, voortgang } = maakProfiel({ ...w, email });
      await store.bewaarProfiel(profiel);
      await store.bewaarTaken(voortgang);
      wisWachtend();
      data = { profiel, voortgang, checkins: [] };
      ga("welkom");
    }
    if (!data) return zetFase({ s: "geenprofiel", email });
    zetFase({ s: "in", data });
  }, []);

  useEffect(() => {
    laad();
  }, [laad]);

  const ctx: Ctx | null = useMemo(() => {
    if (fase.s !== "in") return null;
    const data = fase.data;
    const zet = (d: Data) => zetFase({ s: "in", data: d });
    const fout = (e: unknown) => toast(e instanceof Error ? e.message : "Opslaan lukte niet. Probeer het opnieuw.");
    return {
      data,
      store,
      zetTaak(id, klaar) {
        const s: TaakStatus | null = klaar ? { klaar: true, door: "zelf", datum: isoDatum(vandaag()) } : null;
        const v = { ...data.voortgang };
        if (s) v[id] = s;
        else delete v[id];
        zet({ ...data, voortgang: v });
        store.bewaarTaken({ [id]: s }).catch(fout);
      },
      bewaarBedrijf(patch, klaarTaak) {
        const profiel = { ...data.profiel, bedrijf: { ...data.profiel.bedrijf, ...patch } };
        const v = { ...data.voortgang };
        if (klaarTaak) v[klaarTaak] = { klaar: true, door: "zelf", datum: isoDatum(vandaag()) };
        zet({ ...data, profiel, voortgang: v });
        store.bewaarProfiel(profiel).catch(fout);
        if (klaarTaak) store.bewaarTaken({ [klaarTaak]: v[klaarTaak] }).catch(fout);
      },
      bewaarProfiel(p) {
        zet({ ...data, profiel: p });
        store.bewaarProfiel(p).catch(fout);
      },
      bewaarCheckin(c) {
        zet({ ...data, checkins: [...data.checkins.filter((x) => x.week !== c.week), c] });
        store.bewaarCheckin(c).catch(fout);
      },
      toast,
      async uitloggen() {
        await store.uitloggen();
        zetFase({ s: "uit" });
        ga("");
      },
      ververs() {
        zetTik((n) => n + 1);
      },
    };
  }, [fase, toast]);

  const toastEl = melding && (
    <div className="toast" role="status">
      {melding}
    </div>
  );

  if (fase.s === "laden") return null;

  if (fase.s === "uit" || fase.s === "geenprofiel") {
    const naIn = () => laad();
    let scherm;
    if (pad[0] === "startcheck" || fase.s === "geenprofiel")
      scherm = <StartcheckScherm ingelogdAls={fase.s === "geenprofiel" ? fase.email : null} klaar={naIn} />;
    else if (pad[0] === "inloggen") scherm = <Login klaar={naIn} />;
    else scherm = <Start />;
    return (
      <>
        {scherm}
        {toastEl}
      </>
    );
  }

  const [p0, p1] = pad;
  let scherm;
  if (p0 === "welkom") scherm = <Welkom />;
  else if (p0 === "taak" && p1) scherm = <TaakScherm id={p1} />;
  else if (p0 === "programma") scherm = <Programma />;
  else if (p0 === "bedrijf") scherm = <Bedrijf />;
  else if (p0 === "account") scherm = <Account />;
  else if (p0 === "hulp" && p1 === "tarief") scherm = <Tarief />;
  else if (p0 === "hulp" && p1 === "aanbod") scherm = <Aanbod />;
  else if (p0 === "hulp" && p1 === "kor") scherm = <Kor />;
  else if (p0 === "hulp" && p1 === "reserveren") scherm = <Reserveren />;
  else scherm = <Dashboard />;

  return (
    <AppCtx.Provider value={ctx}>
      {p0 === "welkom" ? scherm : <Shell tab={p0 || "week"}>{scherm}</Shell>}
      {toastEl}
    </AppCtx.Provider>
  );
}
