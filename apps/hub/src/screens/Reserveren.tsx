import { useState } from "react";
import { BegrippenLijst, Disclaimer, Ext, Info, VeldInfo } from "../components/ui";
import { euro, Keuze, num, pct, Rij } from "../components/reken";
import { BEDRAGEN as B, bedrag } from "../content/bedragen";
import { begrip, type Begrip } from "../content/begrippen";
import { ga, useApp } from "../lib/app";

type JaNee = "ja" | "nee";
type Btw = "hoog" | "laag" | "geen";
type Invoer = { omzet: string; kosten: string; kostenBtw: string; loon: string; btw: Btw; uren: JaNee; starter: JaNee };

const p = (n: number) => n / 100;

/** Inkomstenbelasting box 1 over een bedrag, met de schijven van dit jaar (onder de AOW-leeftijd), zonder heffingskortingen. */
export function ibOver(x: number) {
  const g1 = B.ib_grens1.waarde;
  const g2 = B.ib_grens2.waarde;
  const s1 = Math.min(x, g1) * p(B.ib_tarief1.waarde);
  const s2 = Math.max(0, Math.min(x, g2) - g1) * p(B.ib_tarief2.waarde);
  const s3 = Math.max(0, x - g2) * p(B.ib_tarief3.waarde);
  return Math.max(0, s1 + s2 + s3);
}

/** Schatting van wat je opzij zet: belasting en Zvw over je winst, en de btw los daarvan. */
export function reservering(v: Invoer, kor: boolean) {
  const omzetJaar = num(v.omzet) * 12;
  const kostenJaar = num(v.kosten) * 12;
  const loon = num(v.loon);
  const winst = Math.max(0, omzetJaar - kostenJaar);
  const aftrek = v.uren === "ja" ? B.zelfstandigenaftrek.waarde + (v.starter === "ja" ? B.startersaftrek.waarde : 0) : 0;
  const naAftrek = Math.max(0, winst - aftrek);
  const belastbaar = naAftrek * (1 - p(B.mkb_winstvrijstelling.waarde));
  const ib = ibOver(loon + belastbaar) - ibOver(loon);
  const zvw = Math.max(0, Math.min(belastbaar, B.zvw_max.waarde - loon)) * p(B.zvw_tarief.waarde);
  const tarief = v.btw === "hoog" ? p(B.btw_hoog.waarde) : v.btw === "laag" ? p(B.btw_laag.waarde) : 0;
  const btwMaand = kor || !tarief ? 0 : Math.max(0, num(v.omzet) * tarief - num(v.kostenBtw));
  const ibMaand = (ib + zvw) / 12;
  const totaal = Math.ceil((ibMaand + btwMaand) / 10) * 10;
  const binnen = num(v.omzet) * (1 + (kor ? 0 : tarief));
  return { winst, aftrek, belastbaar, ib, zvw, ibMaand, btwMaand, totaal, binnen, deel: binnen ? (totaal / binnen) * 100 : 0 };
}

export function Reserveren() {
  const { data, bewaarBedrijf, toast } = useApp();
  const sc = data.profiel.startcheck;
  const b = data.profiel.bedrijf;
  const kor = b.kor === "Ik doe mee aan de KOR";
  const begin: Invoer = (() => {
    const std: Invoer = { omzet: "", kosten: "", kostenBtw: "", loon: "", btw: "hoog", uren: sc.naast === "baan" ? "nee" : "ja", starter: "ja" };
    try {
      return { ...std, ...(JSON.parse(b.reserveringInvoer ?? "{}") as Partial<Invoer>) };
    } catch {
      return std;
    }
  })();
  const [v, zet] = useState<Invoer>(begin);
  const z = <K extends keyof Invoer>(k: K) => (w: Invoer[K]) => zet({ ...v, [k]: w });
  const r = reservering(v, kor);
  const ingevuld = num(v.omzet) > 0;

  return (
    <div className="taskpage">
      <a className="back" href="#/taak/w4-reserveren">
        ‹ Terug naar de taak
      </a>
      <p className="kick">Rekenhulp · week 4</p>
      <h1>Reserveringscalculator</h1>
      <p className="muted mt8">Een schatting van wat je elke maand naar je belastingrekening zet. Met je eigen getallen en de officiële tarieven van {B.ib_tarief1.jaar}.</p>

      <Info titel="Zo werkt deze calculator" label="Hoe rekenen we?">
        <h5>Hoe we rekenen</h5>
        <ol>
          <li>Winst = (omzet − kosten) × 12.</li>
          <li>
            Haal je het urencriterium, dan gaat de zelfstandigenaftrek ({bedrag("zelfstandigenaftrek")} in 2027) eraf, en als starter ook de startersaftrek ({bedrag("startersaftrek")}).
          </li>
          <li>Daarna gaat de mkb-winstvrijstelling ({bedrag("mkb_winstvrijstelling")}) eraf. Wat overblijft, is je belastbare winst.</li>
          <li>
            Over je belastbare winst rekenen we inkomstenbelasting met de schijven van {B.ib_tarief1.jaar} ({bedrag("ib_tarief1")}, {bedrag("ib_tarief2")} en {bedrag("ib_tarief3")}),
            bovenop je loon als je dat hebt.
          </li>
          <li>Daarbij komt de Zvw-bijdrage: {bedrag("zvw_tarief")} tot {bedrag("zvw_max")}.</li>
          <li>De btw rekenen we apart: de btw op je omzet min de btw op je kosten. Met de KOR is dat nul.</li>
        </ol>
        <h5>Waarom zo</h5>
        <ul>
          <li>Je rekent met je eigen omzet en de echte tarieven, niet met een vast percentage. Zo past de uitkomst bij jouw situatie.</li>
          <li>
            We laten heffingskortingen weg, zoals de algemene heffingskorting en de arbeidskorting. Die verlagen wat je echt betaalt. De uitkomst is dus eerder te hoog dan te laag,
            en dat is bij reserveren veiliger.
          </li>
          <li>Btw is nooit van jou. Je int het voor de Belastingdienst, dus zet je het meteen apart.</li>
        </ul>
        <h5>Waar je op let</h5>
        <ul>
          <li>Heb je een voorlopige aanslag, dan is het maandbedrag daarvan je beste richtpunt voor de inkomstenbelasting. Leg die naast deze uitkomst.</li>
          <li>Dit is een schatting. Je echte aanslag hangt ook af van je partner, aftrekposten, investeringen en andere inkomsten.</li>
          <li>Ben je de AOW-leeftijd al bereikt? Dan gelden andere tarieven en klopt deze schatting niet.</li>
          <li>Kijk elk kwartaal opnieuw met je echte cijfers.</li>
        </ul>
        <p className="tiny">
          Bronnen: <Ext href={B.ib_tarief1.bron.url}>tarieven 2027</Ext>, <Ext href={B.zvw_tarief.bron.url}>bijdrage Zvw 2027</Ext>,{" "}
          <Ext href={B.zelfstandigenaftrek.bron.url}>ondernemersaftrek 2027</Ext>.
        </p>
      </Info>

      <div className="card mt16">
        <div className="hulp vast">
          <Rij
            label={
              <>
                Omzet per maand, zonder btw
                <VeldInfo label="Omzet">
                  Wat je klanten je gemiddeld per maand betalen, zonder btw. Nog geen idee? Neem je minimumtarief × je declarabele uren per week × je werkweken, gedeeld door 12.
                  {b.tarief ? ` Je minimumtarief is € ${b.tarief}.` : ""}
                </VeldInfo>
              </>
            }
            waarde={v.omzet}
            zet={z("omzet")}
            ph="4.000"
          />
          <Rij
            label={
              <>
                Zakelijke kosten per maand, zonder btw
                <VeldInfo label="Kosten">Je kunt het jaarbedrag uit de tariefcalculator delen door 12.</VeldInfo>
              </>
            }
            waarde={v.kosten}
            zet={z("kosten")}
            ph="350"
          />
          <Keuze<Btw>
            label="Jouw btw-tarief"
            waarde={v.btw}
            zet={z("btw")}
            opties={[
              ["hoog", bedrag("btw_hoog")],
              ["laag", bedrag("btw_laag")],
              ["geen", "vrijgesteld"],
            ]}
          />
          {!kor && v.btw !== "geen" && (
            <Rij
              label={
                <>
                  Btw op je kosten per maand
                  <VeldInfo label="Btw op kosten">Die btw mag je aftrekken. Hij gaat af van wat je moet afdragen.</VeldInfo>
                </>
              }
              waarde={v.kostenBtw}
              zet={z("kostenBtw")}
              ph="60"
            />
          )}
          <Keuze<JaNee>
            label={
              <>
                Haal je het urencriterium?
                <VeldInfo label="Urencriterium">{begrip("Urencriterium")?.uitleg}</VeldInfo>
              </>
            }
            waarde={v.uren}
            zet={z("uren")}
            opties={[
              ["ja", "ja"],
              ["nee", "nee"],
            ]}
          />
          {v.uren === "ja" && (
            <Keuze<JaNee>
              label={
                <>
                  Ben je starter?
                  <VeldInfo label="Starter">
                    Voor de startersaftrek: je was in een of meer van de vijf jaar ervoor geen ondernemer, en je had in die jaren maximaal twee keer zelfstandigenaftrek. In 2027 is hij nog maar € 10.
                  </VeldInfo>
                </>
              }
              waarde={v.starter}
              zet={z("starter")}
              opties={[
                ["ja", "ja"],
                ["nee", "nee"],
              ]}
            />
          )}
          <Rij
            label={
              <>
                Loon of uitkering per jaar, bruto (als je dat hebt)
                <VeldInfo label="Ander inkomen">
                  Je winst komt bovenop je loon. Daardoor kan hij in een hogere schijf vallen. De belasting over je loon zelf houdt je werkgever al in.
                </VeldInfo>
              </>
            }
            waarde={v.loon}
            zet={z("loon")}
          />
          {kor && <p className="tiny">Je doet mee aan de KOR (week 2), dus je reserveert geen btw.</p>}
        </div>
      </div>

      {ingevuld && (
        <>
          <div className="result mt16" aria-live="polite">
            <b>{euro(r.totaal)}</b>
            <span>per maand naar je belastingrekening</span>
          </div>
          <ul className="sum">
            <li>
              <span>Inkomstenbelasting en Zvw per maand</span>
              <b>{euro(r.ibMaand)}</b>
            </li>
            <li>
              <span>Btw per maand (afdragen per kwartaal)</span>
              <b>{euro(r.btwMaand)}</b>
            </li>
            <li>
              <span>Belastbare winst per jaar</span>
              <b>{euro(r.belastbaar)}</b>
            </li>
          </ul>
          <p className="small muted mt8">
            Dat is ongeveer {pct(r.deel)} van wat er per maand binnenkomt. Dit percentage komt uit jouw eigen getallen; het verandert als je omzet of kosten veranderen.
          </p>
        </>
      )}

      <div className="block">
        <h3>Begrippen</h3>
        <BegrippenLijst
          lijst={["Inkomstenbelasting", "Zvw-bijdrage", "Mkb-winstvrijstelling", "Urencriterium", "Voorlopige aanslag", "KOR"].map(begrip).filter((x): x is Begrip => !!x)}
        />
      </div>

      <div className="sticky-cta">
        <button
          className="btn acc wide"
          disabled={!ingevuld}
          onClick={() => {
            bewaarBedrijf({ reservering: euro(r.totaal), reserveringInvoer: JSON.stringify(v) }, "w4-reserveren");
            toast("Bedrag bewaard en taak afgevinkt. Stel nu de overboeking in bij je bank.");
            ga("week");
          }}
        >
          Bewaar {ingevuld ? euro(r.totaal) : ""} per maand
        </button>
      </div>
      <Disclaimer />
    </div>
  );
}
