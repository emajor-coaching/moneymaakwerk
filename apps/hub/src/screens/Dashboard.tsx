import { useState } from "react";
import { Bar, CheckKnop, Disclaimer, Ext } from "../components/ui";
import { week, type Taak } from "../content/program";
import { useApp } from "../lib/app";
import { isKlaar, isoDatum, overzicht, taak as vindTaak, vandaag, type Overzicht } from "../lib/ritme";
import type { Checkin } from "../lib/types";

function TaakRij({ t, toonWeek }: { t: Taak; toonWeek?: boolean }) {
  const { data, zetTaak, toast } = useApp();
  const klaar = isKlaar(data.voortgang, t.id);
  const doorStartcheck = data.voortgang[t.id]?.door === "startcheck";
  return (
    <li className={"task" + (klaar ? " klaar" : "")}>
      <CheckKnop
        aan={klaar}
        label={klaar ? `Zet "${t.titel}" weer open` : `Vink "${t.titel}" af`}
        onClick={() => {
          zetTaak(t.id, !klaar);
          if (!klaar) toast("Afgevinkt. Lekker bezig.");
        }}
      />
      <a className="t" href={`#/taak/${t.id}`}>
        <b>{t.titel}</b>
        <span className="meta">
          {toonWeek && `Week ${t.week} · `}
          {doorStartcheck ? "al geregeld volgens je startcheck" : `${t.minuten} min`}
          {!klaar && t.hulpmiddel && (t.hulpmiddel === "tarief" ? " · met rekenhulp" : " · met invulhulp")}
        </span>
      </a>
      <a className="chev" href={`#/taak/${t.id}`} aria-hidden="true" tabIndex={-1}>
        ›
      </a>
    </li>
  );
}

function begroeting(o: Overzicht, open: number, voornaam: string) {
  const uur = new Date().getHours();
  const hoi = uur < 12 ? "Goedemorgen" : uur < 18 ? "Goedemiddag" : "Goedenavond";
  let sub: string;
  if (open === 0) sub = `Week ${o.week} is af. Mooi werk.`;
  else if (o.dag === 1) sub = `Nieuwe week. ${open} ${open === 1 ? "taak" : "taken"}, samen ongeveer ${o.minutenOpen} minuten.`;
  else if (o.toonCheckin && !o.checkinGedaan) sub = o.dag === 5 ? "Het is vrijdag. Hoe ging je week?" : "Hoe ging je week? De check-in staat hieronder.";
  else if (o.dag === 7) sub = `Nog ${open} open. Eén taak lukt vandaag misschien nog.`;
  else sub = `Nog ${open} ${open === 1 ? "taak" : "taken"} deze week, samen ongeveer ${o.minutenOpen} minuten.`;
  return { titel: `${hoi}, ${voornaam}`, sub };
}

function CheckinKaart({ o }: { o: Overzicht }) {
  const { data, bewaarCheckin } = useApp();
  const gedaan = data.checkins.find((c) => c.week === o.week);
  const [gevoel, zetGevoel] = useState<Checkin["gevoel"] | null>(null);
  const [vastBij, zetVastBij] = useState("");
  const [tekst, zetTekst] = useState("");

  if (gedaan) {
    const t = gedaan.vastBij ? vindTaak(gedaan.vastBij) : undefined;
    return (
      <div className={"note " + (gedaan.gevoel === "vast" ? "acc" : "ok")}>
        <b>Check-in van week {o.week} staat.</b>{" "}
        {gedaan.gevoel === "vast" ? (
          <>
            Vast bij “{t?.titel ?? "iets anders"}”? Lees eerst de uitleg bij de taak{t?.bronnen[0] && <> of bij de <Ext href={t.bronnen[0].url}>officiële bron</Ext></>}. Kom je er niet uit, kijk dan op het{" "}
            <Ext href="https://ondernemersplein.overheid.nl/">Ondernemersplein</Ext>.
          </>
        ) : (
          "Dank je. Maandag staat je volgende week klaar."
        )}
      </div>
    );
  }

  const open = [...o.inhalen, ...o.dezeWeek].filter((t) => !isKlaar(data.voortgang, t.id));
  return (
    <div className="card" style={{ borderColor: "var(--acc)" }}>
      <p className="kick">Vrijdag-check-in</p>
      <h2>Hoe ging week {o.week}?</h2>
      <div className="moods" role="radiogroup" aria-label="Hoe ging je week">
        {(
          [
            ["goed", "💪", "Goed"],
            ["redelijk", "🙂", "Redelijk"],
            ["vast", "🧱", "Ik zit vast"],
          ] as const
        ).map(([k, e, l]) => (
          <button key={k} type="button" role="radio" aria-checked={gevoel === k} className={"mood" + (gevoel === k ? " on" : "")} onClick={() => zetGevoel(k)}>
            <span aria-hidden="true">{e}</span>
            {l}
          </button>
        ))}
      </div>
      {gevoel === "vast" && (
        <div className="mt16">
          <div className="fld">
            <label htmlFor="vb">Waar zit je vast?</label>
            <select id="vb" value={vastBij} onChange={(e) => zetVastBij(e.target.value)}>
              <option value="">Kies een taak</option>
              {open.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.titel}
                </option>
              ))}
              <option value="anders">Iets anders</option>
            </select>
          </div>
          <div className="fld">
            <label htmlFor="tx">Wil je er iets over kwijt? (optioneel)</label>
            <textarea id="tx" value={tekst} onChange={(e) => zetTekst(e.target.value)} />
          </div>
        </div>
      )}
      {gevoel && (
        <button
          className="btn wide mt12"
          onClick={() => bewaarCheckin({ week: o.week, gevoel, vastBij: vastBij || undefined, tekst: tekst.trim() || undefined, datum: isoDatum(vandaag()) })}
        >
          Verstuur
        </button>
      )}
    </div>
  );
}

export function Dashboard() {
  const { data, bewaarProfiel } = useApp();
  const p = data.profiel;
  const o = overzicht(data);
  const w = week(o.week);
  const klaarDeze = o.dezeWeek.filter((t) => isKlaar(data.voortgang, t.id)).length;
  const open = o.dezeWeek.length - klaarDeze;
  const g = begroeting(o, open, p.voornaam);
  const b = p.bedrijf;

  return (
    <div className="grid">
      <div className="stack">
        <div className="hello">
          <h1>{g.titel}</h1>
          <p className="muted">{g.sub}</p>
        </div>

        {o.toonCheckin && <CheckinKaart o={o} />}

        <section className="card" aria-labelledby="wk">
          <div className="weekhead">
            <span>Week {o.week} van 12</span>
            <span>
              {klaarDeze} van {o.dezeWeek.length} klaar
            </span>
          </div>
          <Bar deel={klaarDeze} totaal={o.dezeWeek.length} />
          <h2 id="wk" className="mt16" style={{ fontSize: 24 }}>
            {w.titel}
          </h2>
          <p className="muted small mt8">{w.doel}</p>
          <ul className="tasks">
            {o.dezeWeek.map((t) => (
              <TaakRij key={t.id} t={t} />
            ))}
          </ul>
          <p className="small mt16">
            <b>Klaar als:</b> <span className="muted">{w.klaarAls}</span>
          </p>
          {open === 0 && o.week < 12 && (
            <div className="note ok mt16 row between wrap">
              <span>Alles van deze week is af. Maandag gaat week {o.week + 1} open.</span>
              <button className="btn2" onClick={() => bewaarProfiel({ ...p, vooruit: p.vooruit + 1 })}>
                Nu al beginnen
              </button>
            </div>
          )}
        </section>

        {o.inhalen.length > 0 && (
          <section className="card" aria-labelledby="ih">
            <h2 id="ih">Nog open uit eerdere weken</h2>
            <p className="muted small mt8">Deze taken sloeg je over of staan nog open. Pak ze op wanneer het uitkomt.</p>
            <ul className="tasks">
              {o.inhalen.map((t) => (
                <TaakRij key={t.id} t={t} toonWeek />
              ))}
            </ul>
          </section>
        )}
      </div>

      <aside className="stack">
        <section className="card">
          <div className="row between">
            <h3>Mijn bedrijf</h3>
            <a className="small muted" href="#/bedrijf">
              Bekijk
            </a>
          </div>
          <dl className="kv">
            {(
              [
                ["Naam", b.naam],
                ["Domein", b.domein],
                ["Minimumtarief", b.tarief && `€ ${b.tarief} per uur`],
                ["Aanbod", b.aanbod],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className={v ? "" : "leeg"}>{v || "nog niet ingevuld"}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="card">
          <h3>Je programma</h3>
          <div className="weekdots" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className={i + 1 === o.week ? "now" : i + 1 < o.week ? "done" : ""} />
            ))}
          </div>
          <p className="small muted mt12">
            {o.klaarTotaal} van {o.totaal} taken klaar. <a href="#/programma">Alle 12 weken</a>
          </p>
        </section>

        {w.goedOmTeWeten && (
          <section className="card">
            <h3>Goed om te weten</h3>
            <div className="stack mt12">
              {w.goedOmTeWeten.map((x) => (
                <p className="small" key={x.tekst}>
                  {x.tekst}{" "}
                  <Ext className="muted" href={x.bron.url}>
                    {x.bron.label}
                  </Ext>
                </p>
              ))}
            </div>
          </section>
        )}
        <Disclaimer />
      </aside>
    </div>
  );
}
