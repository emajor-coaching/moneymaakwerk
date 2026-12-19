import { useState } from "react";
import { Disclaimer, Ext } from "../components/ui";
import { BEDRAGEN, bedragJaar } from "../content/bedragen";
import { ga, useApp } from "../lib/app";

const euro = (n: number) => n.toLocaleString("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const num = (s: string) => Number(s.replace(/\./g, "").replace(",", ".")) || 0;

/**
 * Tariefcalculator met alleen de eigen getallen van de gebruiker.
 * Bewust geen vaste percentages of vuistregels: die hebben geen officiële basis.
 */
export function Tarief() {
  const { data, bewaarBedrijf, toast } = useApp();
  const [v, zet] = useState({ inkomen: "", kosten: "", buffer: "", weken: "", uren: "" });
  const veld = (k: keyof typeof v, label: string, hint: string, ph: string) => (
    <div className="fld">
      <label htmlFor={k}>{label}</label>
      <input id={k} inputMode="decimal" placeholder={ph} value={v[k]} onChange={(e) => zet({ ...v, [k]: e.target.value })} />
      <span className="tiny">{hint}</span>
    </div>
  );
  const jaar = num(v.inkomen) + num(v.kosten) + num(v.buffer);
  const uren = num(v.weken) * num(v.uren);
  const tarief = uren > 0 ? Math.ceil(jaar / uren) : 0;
  const zakelijk = data.profiel.startcheck.klant !== "particulieren";

  return (
    <div className="taskpage">
      <a className="back" href="#/taak/w1-tarief">
        ‹ Terug naar de taak
      </a>
      <p className="kick">Rekenhulp · week 1</p>
      <h1>Tariefcalculator</h1>
      <p className="muted mt8">Vul je eigen getallen in. De calculator rekent alleen; de keuzes zijn van jou.</p>

      <div className="card mt24">
        <div className="calc">
          {veld("inkomen", "Wat wil je per jaar verdienen, vóór belasting?", "Je inkomstenbelasting en Zvw-bijdrage betaal je hiervan.", "45.000")}
          {veld("kosten", "Zakelijke kosten per jaar", "Software, telefoon, verzekeringen, opleiding.", "4.000")}
          {veld("buffer", "Buffer en pensioen per jaar", "Wat je opzij wilt zetten voor ziekte en later.", "6.000")}
          {veld("weken", "Hoeveel weken per jaar werk je?", "Haal vakantie, feestdagen en ziekte eraf.", "44")}
          {veld("uren", "Declarabele uren per week", "Alleen uren die je aan een klant factureert.", "24")}
        </div>
        <p className="small muted">
          Hoeveel belasting je betaalt, hangt af van je winst. Bekijk de tarieven bij de{" "}
          <Ext href="https://www.belastingdienst.nl/wps/wcm/connect/nl/werk-en-inkomen/content/hoeveel-inkomstenbelasting-betalen">Belastingdienst</Ext>.
        </p>
      </div>

      <div className="result mt16" aria-live="polite">
        <b>{tarief ? euro(tarief) : "€ –"}</b>
        <span>minimaal per uur, exclusief btw</span>
      </div>
      {tarief > 0 && (
        <ul className="sum">
          <li>
            <span>Nodig per jaar</span>
            <b>{euro(jaar)}</b>
          </li>
          <li>
            <span>Declarabele uren per jaar</span>
            <b>{uren.toLocaleString("nl-NL")}</b>
          </li>
        </ul>
      )}
      {tarief > 0 && zakelijk && tarief < BEDRAGEN.dba_uurgrens.waarde && (
        <p className="note acc mt16">
          Dit ligt onder {bedragJaar("dba_uurgrens")}. Daaronder wordt bij opdrachten voor bedrijven een arbeidsovereenkomst vermoed. Check dit bij de{" "}
          <Ext href={BEDRAGEN.dba_uurgrens.bron.url}>Rijksoverheid</Ext>.
        </p>
      )}

      <div className="sticky-cta">
        <button
          className="btn acc wide"
          disabled={!tarief}
          onClick={() => {
            bewaarBedrijf({ tarief: String(tarief) }, "w1-tarief");
            toast("Minimumtarief bewaard en taak afgevinkt.");
            ga("week");
          }}
        >
          Bewaar {tarief ? euro(tarief) : ""} als mijn minimumtarief
        </button>
      </div>
      <Disclaimer />
    </div>
  );
}
