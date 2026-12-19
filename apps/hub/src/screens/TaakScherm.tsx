import { useState } from "react";
import { BegrippenLijst, Disclaimer, Ext, Info } from "../components/ui";
import { begrippenIn } from "../content/begrippen";
import { TOOL_UITLEG } from "../content/tools";
import { HULPMIDDELEN } from "../content/program";
import { useApp } from "../lib/app";
import { isKlaar, taak } from "../lib/ritme";

export function TaakScherm({ id }: { id: string }) {
  const { data, zetTaak, bewaarBedrijf, toast } = useApp();
  const t = taak(id);
  const [waarde, zetWaarde] = useState((t?.veld && data.profiel.bedrijf[t.veld.key]) || "");
  if (!t) return <p>Deze taak bestaat niet (meer). <a href="#/week">Terug naar deze week</a></p>;
  const klaar = isKlaar(data.voortgang, t.id);
  const melding = t.melding?.(data.profiel.startcheck);
  const doorStartcheck = data.voortgang[t.id]?.door === "startcheck";
  const tool = t.knop ? TOOL_UITLEG[t.knop.url] : undefined;
  const begrippen = begrippenIn(t.titel, t.waarom, ...t.stappen, t.klaarAls, melding ?? "");

  return (
    <div className="taskpage">
      <a className="back" href="#/week">
        ‹ Deze week
      </a>
      <div className="row wrap" style={{ gap: 8 }}>
        <span className="pill">Week {t.week}</span>
        <span className="pill">{t.minuten} min</span>
        {klaar && <span className="pill ok">{doorStartcheck ? "Al geregeld volgens je startcheck" : "Klaar"}</span>}
      </div>
      <h1>{t.titel}</h1>

      <div className="block">
        <h3>Waarom</h3>
        <p>{t.waarom}</p>
      </div>

      {melding && <p className="note acc mt16">{melding}</p>}

      <div className="block">
        <h3>Doe dit</h3>
        <ol className="steps">
          {t.stappen.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>

      {(t.knop || t.hulpmiddel) && (
        <div className="block row wrap">
          {t.hulpmiddel && (
            <a className="btn acc" href={`#/hulp/${t.hulpmiddel}`}>
              {HULPMIDDELEN[t.hulpmiddel].knop}
            </a>
          )}
          {t.knop && (
            <Ext className={t.hulpmiddel ? "btn2" : "btn acc"} href={t.knop.url}>
              {t.knop.label} ↗
            </Ext>
          )}
        </div>
      )}
      {tool && t.knop && (
        <Info titel={`Over ${t.knop.label.replace(/^(Open de |Naar |Check of je domein vrij is )/, "")}`} label="Wat doe je daar?">
          <p>{tool.wat}</p>
          <h5>Waar je op let</h5>
          <ul>
            {tool.letOp.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Info>
      )}

      {t.veld && (
        <form
          className="block card"
          onSubmit={(e) => {
            e.preventDefault();
            if (!waarde.trim()) return;
            bewaarBedrijf({ [t.veld!.key]: waarde.trim() }, t.id);
            toast("Bewaard op Mijn bedrijf en afgevinkt.");
          }}
        >
          <div className="fld" style={{ marginBottom: 10 }}>
            <label htmlFor="veld">{t.veld.label}</label>
            {t.veld.opties ? (
              <select id="veld" value={waarde} onChange={(e) => zetWaarde(e.target.value)}>
                <option value="">Kies…</option>
                {t.veld.opties.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input id="veld" value={waarde} placeholder={t.veld.placeholder} onChange={(e) => zetWaarde(e.target.value)} />
            )}
            <span className="tiny">Komt op je kaart “Mijn bedrijf” en vult straks je sjablonen.</span>
          </div>
          <button className="btn2" disabled={!waarde.trim()}>
            Bewaar en vink af
          </button>
        </form>
      )}

      <div className="block">
        <h3>Klaar als</h3>
        <p>{t.klaarAls}</p>
      </div>

      {begrippen.length > 0 && (
        <div className="block">
          <h3>Begrippen in deze taak</h3>
          <BegrippenLijst lijst={begrippen} />
        </div>
      )}

      {t.bronnen.length > 0 && (
        <div className="block">
          <h3>Officiële bronnen</h3>
          <ul className="srcs">
            {t.bronnen.map((b) => (
              <li key={b.url}>
                <Ext href={b.url}>{b.label}</Ext>
              </li>
            ))}
          </ul>
          <p className="tiny mt8">Nagelezen op 19 december 2026.</p>
        </div>
      )}

      <div className="sticky-cta">
        <button className={klaar ? "btn2" : "btn wide"} onClick={() => zetTaak(t.id, !klaar)}>
          {klaar ? "Zet weer open" : "Markeer als klaar"}
        </button>
      </div>
      <Disclaimer />
    </div>
  );
}
