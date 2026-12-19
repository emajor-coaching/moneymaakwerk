import { useState, type ReactNode } from "react";
import { BegrippenLijst, Disclaimer, Ext, Info, VeldInfo } from "../components/ui";
import { BEDRAGEN, bedrag, bedragJaar } from "../content/bedragen";
import { begrip } from "../content/begrippen";
import type { Begrip } from "../content/begrippen";
import { ga, useApp } from "../lib/app";

const euro = (n: number) => n.toLocaleString("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const num = (s: string) => Number(s.replace(/\./g, "").replace(",", ".")) || 0;
const fmt = (n: number) => (n ? String(Math.round(n * 10) / 10).replace(".", ",") : "");

const BRON = {
  vakantiegeld: { label: "Rijksoverheid, hoe hoog is mijn vakantiegeld", url: "https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld/vraag-en-antwoord/hoe-hoog-is-mijn-vakantiegeld" },
  feestdagen: { label: "Rijksoverheid, officiële feestdagen", url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/officiele-feestdagen" },
  ibTarieven: { label: "Belastingdienst, hoeveel inkomstenbelasting", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/werk-en-inkomen/content/hoeveel-inkomstenbelasting-betalen" },
};

type Invoer = { inkomen: string; kosten: string; buffer: string; weken: string; uren: string };
const LEEG: Invoer = { inkomen: "", kosten: "", buffer: "", weken: "", uren: "" };

/** Een regel in een rekenhulp: label links, getal rechts. */
function Rij({ label, waarde, zet, ph }: { label: ReactNode; waarde: string; zet: (s: string) => void; ph?: string }) {
  return (
    <label className="rij">
      <span>{label}</span>
      <input inputMode="decimal" value={waarde} placeholder={ph ?? "0"} onChange={(e) => zet(e.target.value)} />
    </label>
  );
}

function Totaal({ tekst, waarde, onGebruik }: { tekst: string; waarde: string; onGebruik: () => void }) {
  return (
    <div className="totaal">
      <span>
        {tekst}: {waarde}
      </span>
      <button type="button" className="btn2" onClick={onGebruik}>
        Neem over
      </button>
    </div>
  );
}

/** Rekenhulp: inkomen vanuit je huidige of gewenste brutoloon. */
function HulpInkomen({ gebruik }: { gebruik: (n: number) => void }) {
  const [maand, zetMaand] = useState("");
  const [vakantiegeld, zetVakantiegeld] = useState(true);
  const jaar = num(maand) * 12 * (vakantiegeld ? 1.08 : 1);
  return (
    <div className="hulp">
      <p className="small muted">Begin bij wat je nu in loondienst verdient, of wat je zou willen verdienen. Kijk op je loonstrook naar je brutoloon per maand.</p>
      <Rij label="Brutoloon per maand" waarde={maand} zet={zetMaand} ph="3.500" />
      <label className="row small" style={{ gap: 8 }}>
        <input type="checkbox" checked={vakantiegeld} onChange={(e) => zetVakantiegeld(e.target.checked)} />
        Tel vakantiegeld mee (wettelijk minimaal 8% van je brutoloon, <Ext href={BRON.vakantiegeld.url}>Rijksoverheid</Ext>)
      </label>
      <Totaal tekst="Per jaar" waarde={euro(jaar)} onGebruik={() => gebruik(Math.round(jaar))} />
    </div>
  );
}

const KOSTENPOSTEN = [
  "Telefoon en internet",
  "Software en abonnementen",
  "Boekhoudpakket",
  "Zakelijke rekening",
  "Zakelijke verzekeringen",
  "Website, domein en mail",
  "Opleiding en vakliteratuur",
  "Reiskosten",
  "Werkplek of materiaal",
  "Marketing",
];

/** Rekenhulp: kosten per maand per post, plus eenmalige aankopen dit jaar. */
function HulpKosten({ gebruik }: { gebruik: (n: number) => void }) {
  const [p, zetP] = useState<Record<string, string>>({});
  const [eenmalig, zetEenmalig] = useState("");
  const perMaand = KOSTENPOSTEN.reduce((s, k) => s + num(p[k] ?? ""), 0);
  const jaar = perMaand * 12 + num(eenmalig);
  return (
    <div className="hulp">
      <p className="small muted">
        Vul per post in wat je per maand kwijt bent. Weet je het niet? Kijk op de prijspagina van de aanbieder of op je bankafschrift. Laat leeg wat je niet hebt.
      </p>
      {KOSTENPOSTEN.map((k) => (
        <Rij key={k} label={`${k} per maand`} waarde={p[k] ?? ""} zet={(s) => zetP({ ...p, [k]: s })} />
      ))}
      <Rij label="Eenmalige aankopen dit jaar (laptop, camera, gereedschap)" waarde={eenmalig} zet={zetEenmalig} />
      <Totaal tekst="Per jaar" waarde={euro(jaar)} onGebruik={() => gebruik(Math.round(jaar))} />
    </div>
  );
}

/** Rekenhulp: buffer uit privé vaste lasten, plus pensioen en AOV of broodfonds. */
function HulpBuffer({ gebruik }: { gebruik: (n: number) => void }) {
  const [lasten, zetLasten] = useState("");
  const [maanden, zetMaanden] = useState("3");
  const [jaren, zetJaren] = useState("1");
  const [pensioen, zetPensioen] = useState("");
  const [aov, zetAov] = useState("");
  const bufferPerJaar = num(jaren) > 0 ? (num(lasten) * num(maanden)) / num(jaren) : 0;
  const jaar = bufferPerJaar + num(pensioen) * 12 + num(aov) * 12;
  return (
    <div className="hulp">
      <p className="small muted">
        Je vaste lasten privé: huur of hypotheek, energie, zorgpremie, verzekeringen, abonnementen. Je bankapp laat vaak per maand zien wat er vast afgaat.
      </p>
      <Rij label="Privé vaste lasten per maand" waarde={lasten} zet={zetLasten} ph="1.800" />
      <Rij label={<>Hoeveel maanden buffer wil je? <span className="tiny">(onze werkwijze: 3)</span></>} waarde={maanden} zet={zetMaanden} />
      <Rij label="In hoeveel jaar wil je die opbouwen?" waarde={jaren} zet={zetJaren} />
      <Rij label="Pensioen: wat wil je per maand opzij zetten?" waarde={pensioen} zet={zetPensioen} />
      <Rij label="AOV-premie of inleg broodfonds per maand" waarde={aov} zet={zetAov} />
      <p className="tiny">
        Hoeveel je met belastingvoordeel voor pensioen mag inleggen, heet je jaarruimte. Die bekijk je in week 5.
      </p>
      <Totaal tekst="Per jaar" waarde={euro(jaar)} onGebruik={() => gebruik(Math.round(jaar))} />
    </div>
  );
}

/** Rekenhulp: werkweken = 52 min vakantie, feestdagen, ziekte en overige vrije weken. */
function HulpWeken({ gebruik }: { gebruik: (n: number) => void }) {
  const [vakantie, zetVakantie] = useState("");
  const [feest, zetFeest] = useState("5");
  const [ziek, zetZiek] = useState("");
  const [overig, zetOverig] = useState("");
  const weken = Math.max(0, 52 - num(vakantie) - (num(feest) + num(ziek)) / 5 - num(overig));
  return (
    <div className="hulp">
      <p className="small muted">Een jaar heeft 52 weken. Haal eraf wat je niet werkt. Een werkweek telt hier 5 dagen.</p>
      <Rij label="Vakantie, in weken" waarde={vakantie} zet={zetVakantie} ph="bijv. 5" />
      <Rij
        label={
          <>
            Feestdagen op een werkdag, in dagen{" "}
            <span className="tiny">
              (2027: 5, of 7 met Goede Vrijdag en 5 mei; <Ext href={BRON.feestdagen.url}>Rijksoverheid</Ext>)
            </span>
          </>
        }
        waarde={feest}
        zet={zetFeest}
      />
      <Rij label="Ziek of zorg voor anderen, in dagen" waarde={ziek} zet={zetZiek} ph="bijv. 10" />
      <Rij label="Bijleren, rustig seizoen of andere vrije weken" waarde={overig} zet={zetOverig} ph="bijv. 1" />
      <p className="tiny">De voorbeelden zijn alleen een begin. Kies getallen die bij jouw leven passen.</p>
      <Totaal tekst="Werkweken per jaar" waarde={fmt(weken) || "0"} onGebruik={() => gebruik(Math.round(weken * 10) / 10)} />
    </div>
  );
}

/** Rekenhulp: declarabele uren = werkuren min uren die je niet factureert. */
function HulpUren({ gebruik, weken }: { gebruik: (n: number) => void; weken: number }) {
  const [totaal, zetTotaal] = useState("");
  const [admin, zetAdmin] = useState("");
  const [klanten, zetKlanten] = useState("");
  const [reizen, zetReizen] = useState("");
  const [leren, zetLeren] = useState("");
  const uren = Math.max(0, num(totaal) - num(admin) - num(klanten) - num(reizen) - num(leren));
  const perJaar = num(totaal) * (weken || 0);
  return (
    <div className="hulp">
      <p className="small muted">Niet elk werkuur kun je factureren. Haal de uren eraf die je aan je eigen bedrijf besteedt.</p>
      <Rij label="Hoeveel uur wil je in totaal per week werken?" waarde={totaal} zet={zetTotaal} ph="bijv. 36" />
      <Rij label="Administratie, facturen en mail per week" waarde={admin} zet={zetAdmin} ph="bijv. 3" />
      <Rij label="Klanten zoeken, offertes en gesprekken per week" waarde={klanten} zet={zetKlanten} ph="bijv. 5" />
      <Rij label="Reizen die je niet factureert per week" waarde={reizen} zet={zetReizen} ph="bijv. 2" />
      <Rij label="Bijleren per week" waarde={leren} zet={zetLeren} ph="bijv. 2" />
      {perJaar > 0 && (
        <p className="tiny">
          Zo werk je ongeveer {Math.round(perJaar).toLocaleString("nl-NL")} uur per jaar. Voor het urencriterium telt {bedrag("urencriterium")} per jaar, en
          daarvoor tellen al deze uren mee, niet alleen de declarabele.
        </p>
      )}
      <Totaal tekst="Declarabele uren per week" waarde={fmt(uren) || "0"} onGebruik={() => gebruik(uren)} />
    </div>
  );
}

/**
 * Tariefcalculator met alleen de eigen getallen van de gebruiker.
 * Bewust geen vaste percentages of vuistregels: die hebben geen officiële basis.
 * Elk veld heeft een rekenhulp, zodat niemand een jaarbedrag uit het niets hoeft te weten.
 */
export function Tarief() {
  const { data, bewaarBedrijf, toast } = useApp();
  const opgeslagen = (() => {
    try {
      return { ...LEEG, ...(JSON.parse(data.profiel.bedrijf.tariefInvoer ?? "{}") as Partial<Invoer>) };
    } catch {
      return LEEG;
    }
  })();
  const [v, zet] = useState<Invoer>(opgeslagen);
  const [hulp, zetHulp] = useState<keyof Invoer | null>(null);

  const jaar = num(v.inkomen) + num(v.kosten) + num(v.buffer);
  const uren = num(v.weken) * num(v.uren);
  const tarief = uren > 0 ? Math.ceil(jaar / uren) : 0;
  const zakelijk = data.profiel.startcheck.klant !== "particulieren";

  const neemOver = (k: keyof Invoer) => (n: number) => {
    zet({ ...v, [k]: fmt(n) || "0" });
    zetHulp(null);
  };

  const veld = (k: keyof Invoer, label: string, b: Begrip | undefined, uitleg: ReactNode, ph: string, hulpEl: ReactNode) => (
    <div className="fld">
      <div>
        <label htmlFor={k}>{label}</label>
        <VeldInfo label={label}>
          {uitleg}
          {b && <> {b.uitleg}</>}
        </VeldInfo>
      </div>
      <input id={k} inputMode="decimal" placeholder={ph} value={v[k]} onChange={(e) => zet({ ...v, [k]: e.target.value })} />
      <button type="button" className="linkknop" aria-expanded={hulp === k} onClick={() => zetHulp(hulp === k ? null : k)}>
        {hulp === k ? "Sluit de rekenhulp" : "Geen idee? Reken het uit"}
      </button>
      {hulp === k && hulpEl}
    </div>
  );

  return (
    <div className="taskpage">
      <a className="back" href="#/taak/w1-tarief">
        ‹ Terug naar de taak
      </a>
      <p className="kick">Rekenhulp · week 1</p>
      <h1>Tariefcalculator</h1>
      <p className="muted mt8">Vul je eigen getallen in. Weet je iets niet, gebruik dan de rekenhulp onder het veld. De calculator rekent alleen; de keuzes zijn van jou.</p>

      <Info titel="Zo werkt deze calculator" label="Hoe rekenen we?">
        <h5>Hoe we rekenen</h5>
        <p>
          <code>(inkomen + kosten + buffer en pensioen) ÷ (werkweken × declarabele uren per week)</code>
        </p>
        <p>De uitkomst ronden we naar boven af op hele euro's. Dat is je minimumtarief per uur, exclusief btw.</p>
        <h5>Waarom zo</h5>
        <ul>
          <li>Je krijgt alleen betaald voor de uren die je factureert. Je vrije weken, je administratie en het zoeken naar klanten moeten dus uit die uren komen.</li>
          <li>
            Je vult je inkomen vóór belasting in. Je inkomstenbelasting en Zvw-bijdrage betaal je daaruit. Hoeveel dat is, hangt af van je hele situatie, zoals aftrekposten
            en ander inkomen. Daarom rekenen we niet met een vast percentage. De tarieven staan bij de <Ext href={BRON.ibTarieven.url}>Belastingdienst</Ext>.
          </li>
          <li>Kosten en buffer tellen we apart op, omdat een werkgever die nu voor je betaalt. Als zzp'er draag je ze zelf.</li>
        </ul>
        <h5>Waar je op let</h5>
        <ul>
          <li>Btw komt er nog bovenop, behalve als je de KOR gebruikt. Btw is nooit je inkomen.</li>
          {zakelijk && (
            <li>
              Werk je voor bedrijven onder {bedragJaar("dba_uurgrens")}, dan wordt een arbeidsovereenkomst vermoed. Check dit bij de{" "}
              <Ext href={BEDRAGEN.dba_uurgrens.bron.url}>Rijksoverheid</Ext>.
            </li>
          )}
          <li>Dit is een ondergrens, geen prijs. Wat je vraagt, hangt ook af van je markt en wat je oplevert.</li>
          <li>In je eerste jaar zijn je declarabele uren vaak lager, omdat je nog klanten zoekt. Reken liever voorzichtig.</li>
          <li>Kijk na je eerste kwartaal opnieuw met je echte cijfers. Dat doe je in week 12.</li>
        </ul>
      </Info>

      <div className="card mt16">
        <div className="calc1">
          {veld(
            "inkomen",
            "Wat wil je per jaar verdienen, vóór belasting?",
            undefined,
            "Het bedrag waar je privé van leeft, vóór inkomstenbelasting en Zvw-bijdrage. Vergelijk het met een brutojaarsalaris.",
            "45.000",
            <HulpInkomen gebruik={neemOver("inkomen")} />,
          )}
          {veld("kosten", "Zakelijke kosten per jaar", begrip("Zakelijke kosten"), null, "4.000", <HulpKosten gebruik={neemOver("kosten")} />)}
          {veld(
            "buffer",
            "Buffer en pensioen per jaar",
            begrip("Buffer"),
            "Wat je per jaar opzij zet voor ziekte, stille maanden en later.",
            "6.000",
            <HulpBuffer gebruik={neemOver("buffer")} />,
          )}
          {veld(
            "weken",
            "Hoeveel weken per jaar werk je?",
            undefined,
            "De weken waarin je echt voor klanten werkt. Vakantie, feestdagen, ziekte en bijleren gaan eraf.",
            "44",
            <HulpWeken gebruik={neemOver("weken")} />,
          )}
          {veld("uren", "Declarabele uren per week", begrip("Declarabele uren"), null, "24", <HulpUren gebruik={neemOver("uren")} weken={num(v.weken)} />)}
        </div>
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
            <b>{Math.round(uren).toLocaleString("nl-NL")}</b>
          </li>
        </ul>
      )}
      {tarief > 0 && zakelijk && tarief < BEDRAGEN.dba_uurgrens.waarde && (
        <p className="note acc mt16">
          Dit ligt onder {bedragJaar("dba_uurgrens")}. Daaronder wordt bij opdrachten voor bedrijven een arbeidsovereenkomst vermoed. Check dit bij de{" "}
          <Ext href={BEDRAGEN.dba_uurgrens.bron.url}>Rijksoverheid</Ext>.
        </p>
      )}

      <div className="block">
        <h3>Begrippen</h3>
        <BegrippenLijst
          lijst={["Minimumtarief", "Declarabele uren", "Zakelijke kosten", "Exclusief btw", "Inkomstenbelasting", "Zvw-bijdrage", "Buffer", "Rechtsvermoeden"]
            .map(begrip)
            .filter((b): b is Begrip => !!b && (zakelijk || b.term !== "Rechtsvermoeden"))}
        />
      </div>

      <div className="sticky-cta">
        <button
          className="btn acc wide"
          disabled={!tarief}
          onClick={() => {
            bewaarBedrijf({ tarief: String(tarief), tariefInvoer: JSON.stringify(v) }, "w1-tarief");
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
