import { useState } from "react";
import { Logo } from "../components/ui";
import { CodeForm } from "../components/CodeForm";
import { OPTIES, STAPPEN, type Vraag } from "../content/startcheck";
import { store } from "../lib/store";
import { zetWachtend } from "../lib/onboarding";
import { hashParam } from "../lib/app";
import type { Startcheck } from "../lib/types";

type Antw = Record<Vraag["key"], string | string[]> & { omschrijving: string };
const LEEG: Antw = { beroep: "", fase: "", naast: "", admin: [], merk: [], klant: "", zorg: "", omschrijving: "" };
const VERPLICHT: Vraag["key"][][] = [["beroep"], ["fase", "naast"], [], ["klant"], ["zorg"]];
const geldig = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

/**
 * Antwoorden die de homepage meestuurt (#/startcheck?d=<base64 JSON>).
 * Dan hoeft niemand de startcheck twee keer in te vullen.
 */
type VanSite = Partial<Antw> & { voornaam?: string; email?: string; akkoord?: boolean };
function vanSite(): VanSite | null {
  const d = hashParam("d");
  if (!d) return null;
  try {
    const j = JSON.parse(decodeURIComponent(escape(atob(d)))) as Record<string, unknown>;
    const str = (k: string) => (typeof j[k] === "string" ? (j[k] as string) : "");
    const lijst = (k: string) => (Array.isArray(j[k]) ? (j[k] as unknown[]).filter((x): x is string => typeof x === "string") : []);
    return {
      beroep: str("beroep"), omschrijving: str("omschrijving"), fase: str("fase"), naast: str("naast"),
      admin: lijst("admin"), merk: lijst("merk"), klant: str("klant"), zorg: str("zorg"),
      voornaam: str("voornaam"), email: str("email"), akkoord: j.akkoord === true,
    };
  } catch {
    return null;
  }
}

function Opties({ v, a, zet }: { v: Vraag; a: Antw; zet: (k: Vraag["key"], w: string | string[]) => void }) {
  const waarde = a[v.key];
  return (
    <div className="opts">
      {v.opties.map(([w, t]) => {
        const id = `${v.key}-${w}`;
        const aan = Array.isArray(waarde) ? waarde.includes(w) : waarde === w;
        return (
          <div className="opt" key={w}>
            <input
              type={v.type}
              id={id}
              name={v.key}
              checked={aan}
              onChange={() => {
                if (v.type === "radio") zet(v.key, w);
                else {
                  const lijst = waarde as string[];
                  zet(v.key, aan ? lijst.filter((x) => x !== w) : [...lijst, w]);
                }
              }}
            />
            <label htmlFor={id}>{t}</label>
          </div>
        );
      })}
    </div>
  );
}

/**
 * De startcheck als onboarding: 5 vragen, dan naam en e-mail, dan de code uit de mail.
 * Wie al is ingelogd maar nog geen profiel heeft, slaat de code over.
 */
export function StartcheckScherm({ ingelogdAls, klaar }: { ingelogdAls: string | null; klaar: () => void }) {
  const [site] = useState(vanSite);
  const compleet = !!site && VERPLICHT.flat().every((k) => site[k]);
  const [stap, zetStap] = useState(compleet ? STAPPEN.length : 0);
  const [a, zetA] = useState<Antw>(site ? { ...LEEG, ...site } as Antw : LEEG);
  const [voornaam, zetVoornaam] = useState(site?.voornaam ?? "");
  const [email, zetEmail] = useState(ingelogdAls ?? site?.email ?? "");
  const [akkoord, zetAkkoord] = useState(site?.akkoord ?? false);
  const [fout, zetFout] = useState("");
  const [bezig, zetBezig] = useState(false);
  const totaal = STAPPEN.length + 1;

  const zet = (k: Vraag["key"], w: string | string[]) => {
    zetA((x) => ({ ...x, [k]: w }));
    zetFout("");
  };

  const startcheck = (): Startcheck => ({
    beroep: a.beroep as string,
    omschrijving: a.omschrijving,
    fase: a.fase as string,
    naast: a.naast as string,
    geregeld: [...(a.admin as string[]), ...(a.merk as string[])],
    klant: a.klant as string,
    zorg: a.zorg as string,
  });

  async function volgende(e: React.FormEvent) {
    e.preventDefault();
    if (stap < STAPPEN.length) {
      if (VERPLICHT[stap].some((k) => !a[k])) return zetFout("Kies een antwoord om verder te gaan.");
      zetStap(stap + 1);
      window.scrollTo(0, 0);
      return;
    }
    if (!voornaam.trim()) return zetFout("Vul je voornaam in.");
    if (!geldig(email)) return zetFout("Dit e-mailadres lijkt niet te kloppen.");
    if (!akkoord) return zetFout("Vink aan dat we je antwoorden mogen bewaren.");
    zetWachtend({ voornaam: voornaam.trim(), email: email.trim(), startcheck: startcheck() });
    if (ingelogdAls) return klaar();
    zetBezig(true);
    try {
      await store.stuurCode(email.trim());
      zetStap(stap + 1);
    } catch (err) {
      zetFout(err instanceof Error ? err.message : "Versturen lukte niet.");
    } finally {
      zetBezig(false);
    }
  }

  const s = STAPPEN[stap];
  return (
    <div className="solo">
      <div className="solo-head">
        <a className="logo" href="#/">
          <Logo />
          ZZP Kickstart
        </a>
        {!ingelogdAls && <a href="#/inloggen">Ik heb al een account</a>}
      </div>
      <div className="solo-body wide">
        <div className="card pad-lg">
          {stap > STAPPEN.length ? (
            <CodeForm email={email.trim()} klaar={klaar} terug={() => zetStap(STAPPEN.length)} />
          ) : (
            <form onSubmit={volgende} noValidate>
              <div className="fprog">
                <span>
                  Vraag {stap + 1} van {totaal}
                </span>
                <div>
                  <i style={{ width: `${((stap + 1) / totaal) * 100}%` }} />
                </div>
              </div>
              {s ? (
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend className="legend">{s.titel}</legend>
                  <p className="muted" style={{ marginBottom: 18 }}>
                    {s.hint}
                  </p>
                  <Opties v={OPTIES[s.vragen[0]]} a={a} zet={zet} />
                  {stap === 0 && (
                    <div className="fld mt16">
                      <label htmlFor="oms">In een paar woorden (optioneel)</label>
                      <input id="oms" value={a.omschrijving} onChange={(e) => zetA({ ...a, omschrijving: e.target.value })} placeholder="Bijvoorbeeld: personal trainer voor vrouwen na de zwangerschap" />
                    </div>
                  )}
                  {s.vragen[1] && (
                    <>
                      <p style={{ fontWeight: 600, margin: "22px 0 10px" }}>{s.sub}</p>
                      <Opties v={OPTIES[s.vragen[1]]} a={a} zet={zet} />
                    </>
                  )}
                </fieldset>
              ) : (
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend className="legend">{ingelogdAls ? "Hoe mogen we je noemen?" : compleet ? "Je startcheck is binnen. Maak je account" : "Maak je account"}</legend>
                  <p className="muted" style={{ marginBottom: 18 }}>
                    {ingelogdAls ? "Daarna zie je meteen je eerste week." : "Geen wachtwoord: we mailen je een code om in te loggen."}
                  </p>
                  <div className="fld">
                    <label htmlFor="vn">Voornaam</label>
                    <input id="vn" autoComplete="given-name" value={voornaam} onChange={(e) => zetVoornaam(e.target.value)} />
                  </div>
                  {!ingelogdAls && (
                    <div className="fld">
                      <label htmlFor="em">E-mailadres</label>
                      <input id="em" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => zetEmail(e.target.value)} />
                    </div>
                  )}
                  <label className="cons">
                    <input type="checkbox" checked={akkoord} onChange={(e) => zetAkkoord(e.target.checked)} />
                    <span>Ik vind het goed dat ZZP Kickstart mijn antwoorden bewaart en me op maandag, vrijdag en zondag een korte mail stuurt. Afmelden kan altijd.</span>
                  </label>
                </fieldset>
              )}
              <p className="err" aria-live="polite">
                {fout}
              </p>
              <div className="fnav">
                {stap > 0 && (
                  <button type="button" className="btn2" onClick={() => zetStap(stap - 1)}>
                    Vorige
                  </button>
                )}
                <button className="btn" disabled={bezig}>
                  {stap < STAPPEN.length ? "Volgende" : ingelogdAls ? "Naar mijn eerste week" : bezig ? "Versturen…" : "Stuur mij een code"}
                </button>
              </div>
            </form>
          )}
        </div>
        <ul className="trust">
          <li>Gratis en vrijblijvend</li>
          <li>Geen BSN of bankgegevens nodig</li>
          <li>Uitleg, geen belastingadvies</li>
        </ul>
      </div>
    </div>
  );
}
