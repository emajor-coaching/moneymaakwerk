import { useState } from "react";
import { BegrippenLijst, Disclaimer, Ext, Info, VeldInfo } from "../components/ui";
import { euro, Keuze, num, Rij } from "../components/reken";
import { BEDRAGEN, bedrag } from "../content/bedragen";
import { begrip, type Begrip } from "../content/begrippen";
import { ga, useApp } from "../lib/app";

const BRON_KEUZE =
  "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/hoe_werkt_de_btw/kleineondernemersregeling/wel-of-niet-meedoen-aan-de-kleineondernemersregeling";

type Tarief = "hoog" | "laag";

/**
 * KOR-rekenhulp. Zet twee dingen naast elkaar: de btw die je bij particulieren mag houden als je prijs gelijk blijft,
 * en de btw op je kosten die je niet meer terugkrijgt. Alleen eigen getallen en de officiële btw-tarieven.
 */
export function Kor() {
  const { data, bewaarBedrijf, toast } = useApp();
  const klant = data.profiel.startcheck.klant;
  const [omzet, zetOmzet] = useState("");
  const [particulier, zetParticulier] = useState(klant === "particulieren" ? "100" : klant === "bedrijven" ? "0" : "50");
  const [tarief, zetTarief] = useState<Tarief>("hoog");
  const [kostenBtw, zetKostenBtw] = useState("");
  const [investBtw, zetInvestBtw] = useState("");

  const t = (tarief === "hoog" ? BEDRAGEN.btw_hoog.waarde : BEDRAGEN.btw_laag.waarde) / 100;
  const o = num(omzet);
  const deel = Math.min(100, Math.max(0, num(particulier))) / 100;
  const houden = o * deel * t;
  const mislopen = num(kostenBtw) + num(investBtw);
  const saldo = houden - mislopen;
  const boven = o > BEDRAGEN.kor_grens.waarde;
  const ingevuld = o > 0;

  return (
    <div className="taskpage">
      <a className="back" href="#/taak/w2-kor">
        ‹ Terug naar de taak
      </a>
      <p className="kick">Rekenhulp · week 2</p>
      <h1>KOR-rekenhulp</h1>
      <p className="muted mt8">Zie in een paar getallen wat de kleineondernemersregeling jou oplevert of kost. De keuze blijft van jou.</p>

      <Info titel="Zo werkt deze rekenhulp" label="Hoe rekenen we?">
        <h5>Hoe we rekenen</h5>
        <p>
          <code>btw die je bij particulieren houdt − btw op kosten en aankopen die je niet terugkrijgt</code>
        </p>
        <ul>
          <li>Btw die je houdt: je omzet bij particulieren × het btw-tarief. Dat geldt als je prijs voor particulieren gelijk blijft.</li>
          <li>Btw die je misloopt: de btw op je kosten en aankopen. Met de KOR mag je die niet meer aftrekken.</li>
        </ul>
        <h5>Waarom zo</h5>
        <ul>
          <li>Zakelijke klanten kunnen btw meestal aftrekken. Voor hen maakt de KOR je niet goedkoper, dus daar win je niets.</li>
          <li>Particulieren kunnen btw niet aftrekken. Met de KOR kun je je prijs gelijk houden en de btw zelf houden, of goedkoper worden.</li>
          <li>Zo kijkt ook de Belastingdienst ernaar: kunnen je klanten btw aftrekken, en betaal je per saldo btw of krijg je terug?</li>
        </ul>
        <h5>Waar je op let</h5>
        <ul>
          <li>Kom je in een jaar boven {bedrag("kor_grens")} omzet, dan moet je je direct afmelden. Je mag dan de rest van dat jaar en het jaar erna niet meer meedoen.</li>
          <li>Ga je dit jaar grote aankopen doen, zoals een laptop of bus? Dan loop je meer btw mis.</li>
          <li>Met de KOR doe je geen gewone btw-aangifte en zet je geen btw op je facturen. Dat scheelt tijd, en misschien kosten voor hulp bij je administratie.</li>
          <li>Meld je minstens 4 weken voor je wilt beginnen aan.</li>
        </ul>
        <p className="tiny">
          Bron: <Ext href={BRON_KEUZE}>Belastingdienst, wel of niet meedoen aan de KOR</Ext>
        </p>
      </Info>

      <div className="card mt16">
        <div className="hulp vast">
          <Rij
            label={
              <>
                Verwachte omzet per jaar, zonder btw
                <VeldInfo label="Omzet">Alles wat je klanten je betalen voor je werk, zonder de btw. Weet je het niet? Neem je minimumtarief × je declarabele uren per jaar uit de tariefcalculator.</VeldInfo>
              </>
            }
            waarde={omzet}
            zet={zetOmzet}
            ph="15.000"
          />
          <Rij
            label={
              <>
                Welk deel komt van particulieren? (%)
                <VeldInfo label="Particulieren">Particulieren kunnen geen btw aftrekken. Overheden, zorg en onderwijs vaak ook niet. Tel die hierbij als je ze verwacht.</VeldInfo>
              </>
            }
            waarde={particulier}
            zet={zetParticulier}
          />
          <Keuze<Tarief>
            label={
              <>
                Jouw btw-tarief
                <VeldInfo label="Btw-tarief">
                  De meeste diensten vallen onder {bedrag("btw_hoog")}. Sommige onder {bedrag("btw_laag")}. Twijfel je, check het bij de{" "}
                  <Ext href={BEDRAGEN.btw_hoog.bron.url}>Belastingdienst</Ext>. Is je werk vrijgesteld van btw, dan speelt de KOR niet.
                </VeldInfo>
              </>
            }
            waarde={tarief}
            zet={zetTarief}
            opties={[
              ["hoog", bedrag("btw_hoog")],
              ["laag", bedrag("btw_laag")],
            ]}
          />
          <Rij
            label={
              <>
                Btw op je kosten per jaar
                <VeldInfo label="Btw op kosten">
                  De btw die je betaalt op software, telefoon, materiaal en andere zakelijke kosten. Op een bon staat hij apart. Bij 21% is het 21/121 van het bedrag dat je betaalt.
                </VeldInfo>
              </>
            }
            waarde={kostenBtw}
            zet={zetKostenBtw}
            ph="400"
          />
          <Rij label="Btw op grote aankopen dit jaar (laptop, camera, bus)" waarde={investBtw} zet={zetInvestBtw} />
        </div>
      </div>

      {ingevuld && boven && (
        <p className="note acc mt16">
          Je verwachte omzet ligt boven {bedrag("kor_grens")}. Dan kun je niet meedoen aan de KOR. Check de voorwaarden bij de{" "}
          <Ext href={BEDRAGEN.kor_grens.bron.url}>Belastingdienst</Ext>.
        </p>
      )}

      {ingevuld && !boven && (
        <>
          <div className="result mt16" aria-live="polite">
            <b>
              {saldo >= 0 ? "+" : "−"} {euro(Math.abs(saldo))}
            </b>
            <span>per jaar met de KOR, als je prijs voor particulieren gelijk blijft</span>
          </div>
          <ul className="sum">
            <li>
              <span>Btw die je bij particulieren houdt</span>
              <b>{euro(houden)}</b>
            </li>
            <li>
              <span>Btw op kosten en aankopen die je misloopt</span>
              <b>− {euro(mislopen)}</b>
            </li>
          </ul>
          <p className="small muted mt8">
            {saldo > 0
              ? "Met jouw getallen levert de KOR je per saldo iets op. Tel daar de tijd bij op die je bespaart op btw-aangiftes."
              : deel === 0
                ? "Je werkt alleen voor bedrijven. Die kunnen btw meestal aftrekken, dus de KOR maakt je voor hen niet goedkoper. Je verliest wel de btw op je kosten."
                : "Met jouw getallen loop je met de KOR meer btw mis dan je houdt. Weeg dat af tegen de tijd die je bespaart."}
          </p>
        </>
      )}

      <div className="block">
        <h3>Begrippen</h3>
        <BegrippenLijst lijst={["KOR", "Exclusief btw", "Btw-id"].map(begrip).filter((b): b is Begrip => !!b)} />
      </div>

      <div className="sticky-cta">
        <button
          className="btn acc wide"
          onClick={() => {
            if (ingevuld && !boven) bewaarBedrijf({ korBerekening: JSON.stringify({ omzet, particulier, tarief, kostenBtw, investBtw }) });
            toast(ingevuld ? "Berekening bewaard. Noteer je keuze in de taak." : "Vul eerst je omzet in.");
            if (ingevuld) ga("taak/w2-kor");
          }}
        >
          Terug naar de taak en kies
        </button>
      </div>
      <Disclaimer />
    </div>
  );
}
