import { Logo } from "../components/ui";
import { week } from "../content/program";
import { ZORG_TEKST } from "../content/startcheck";
import { bedragJaar } from "../content/bedragen";
import { useApp } from "../lib/app";
import { isKlaar, overzicht } from "../lib/ritme";

/** Eenmalig, direct na de eerste keer inloggen: waar je begint en hoe je week eruitziet. */
export function Welkom() {
  const { data } = useApp();
  const p = data.profiel;
  const o = overzicht(data);
  const w = week(o.week);
  const eerste = o.dezeWeek.filter((t) => !isKlaar(data.voortgang, t.id));
  const meldingen = [
    p.startcheck.naast === "baan" && "Naast een baan haal je het urencriterium vaak niet. Dat komt terug in week 4.",
    p.startcheck.naast === "uitkering" && "Start je vanuit de bijstand? In week 2 staat een taak over het Bbz.",
    p.startcheck.klant !== "particulieren" && `Werk je voor bedrijven? Onder ${bedragJaar("dba_uurgrens")} wordt een arbeidsovereenkomst vermoed. Neem dat mee in je tarief.`,
  ].filter(Boolean) as string[];

  return (
    <div className="solo">
      <div className="solo-head">
        <span className="logo">
          <Logo />
          ZZP Kickstart
        </span>
      </div>
      <div className="solo-body wide">
        <div className="card pad-lg">
          <p className="kick">Je startoverzicht</p>
          <h1>
            {p.voornaam}, je begint in week {o.week}.
          </h1>
          <p className="muted mt8">
            {w.titel}: {w.doel.toLowerCase()}
          </p>
          <div className="big">
            <b>
              {o.klaarTotaal}/{o.totaal}
            </b>
            <p>{o.klaarTotaal > 0 ? "taken heb je al gedaan. Die zijn afgevinkt, die hoef je niet meer te doen." : "taken. Je begint met een schone lei, in de goede volgorde."}</p>
          </div>

          <h2 style={{ fontSize: 19 }}>Zo werkt je week</h2>
          <ul className="sum">
            <li>
              <span>
                <b>Maandag</b> je taken van de week, ook in je mail
              </span>
            </li>
            <li>
              <span>
                <b>Wanneer het jou uitkomt</b> taak voor taak, elk hooguit 20 minuten
              </span>
            </li>
            <li>
              <span>
                <b>Vrijdag</b> één vraag: hoe ging het?
              </span>
            </li>
            <li>
              <span>
                <b>Zondag</b> een seintje, alleen als er nog iets openstaat
              </span>
            </li>
          </ul>

          <h2 style={{ fontSize: 19, marginTop: 24 }}>Deze week</h2>
          <ul className="tasks">
            {eerste.slice(0, 5).map((t) => (
              <li className="task" key={t.id} style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}>
                <span className="t">
                  <b>{t.titel}</b>
                  <span className="meta"> · {t.minuten} min</span>
                </span>
              </li>
            ))}
          </ul>

          {p.startcheck.zorg && <p className="note acc mt16">{ZORG_TEKST[p.startcheck.zorg]}</p>}
          {meldingen.map((m) => (
            <p className="note mt8" key={m}>
              {m}
            </p>
          ))}

          <a className="btn acc wide mt24" href="#/week">
            Naar deze week
          </a>
        </div>
      </div>
    </div>
  );
}
