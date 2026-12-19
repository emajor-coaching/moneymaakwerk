import { useState } from "react";
import { Info } from "../components/ui";
import { ga, useApp } from "../lib/app";

export function Aanbod() {
  const { data, bewaarBedrijf, toast } = useApp();
  const b = data.profiel.bedrijf;
  const [voorWie, zetVoorWie] = useState(b.aanbodVoorWie ?? "");
  const [probleem, zetProbleem] = useState(b.aanbodProbleem ?? "");
  const [resultaat, zetResultaat] = useState(b.aanbodResultaat ?? "");
  const zin = `Ik help ${voorWie || "___"} met ${probleem || "___"} zodat ${resultaat || "___"}.`;
  const compleet = voorWie.trim() && probleem.trim() && resultaat.trim();
  return (
    <div className="taskpage">
      <a className="back" href="#/taak/w1-aanbod">
        ‹ Terug naar de taak
      </a>
      <p className="kick">Hulpmiddel · week 1</p>
      <h1>Je aanbod in één zin</h1>
      <Info titel="Zo werkt deze invulhulp" label="Hoe werkt dit?">
        <h5>Hoe het werkt</h5>
        <p>Je vult drie stukjes in. De hub zet ze in één zin: <i>Ik help [voor wie] met [probleem] zodat [resultaat].</i></p>
        <h5>Waarom zo</h5>
        <ul>
          <li>Een klant koopt een oplossing voor zijn probleem, niet je beroep. De zin dwingt je om vanuit de klant te denken.</li>
          <li>Je gebruikt de zin straks opnieuw: op je website, als bio, op je Google-profiel en in je eerste berichten (week 8 en 9).</li>
          <li>Dit format is onze werkwijze, geen regel. Past een andere zin beter, schrijf die dan.</li>
        </ul>
        <h5>Waar je op let</h5>
        <ul>
          <li>Kies één groep. “Iedereen” of “ondernemers” is te breed om iemand te laten knikken.</li>
          <li>Schrijf het probleem in de woorden van je klant, zonder vakjargon.</li>
          <li>Maak het resultaat concreet: wat kan je klant daarna wat hij nu niet kan?</li>
          <li>Lees de zin hardop. Klinkt het als iets wat je in een gesprek zou zeggen? Dan zit je goed.</li>
        </ul>
      </Info>
      <div className="card mt24">
        <div className="fld">
          <label htmlFor="a1">Voor wie werk je?</label>
          <input id="a1" value={voorWie} onChange={(e) => zetVoorWie(e.target.value)} placeholder="vrouwen die net moeder zijn" />
        </div>
        <div className="fld">
          <label htmlFor="a2">Met welk probleem help je ze?</label>
          <input id="a2" value={probleem} onChange={(e) => zetProbleem(e.target.value)} placeholder="weer sterk en fit worden" />
        </div>
        <div className="fld">
          <label htmlFor="a3">Wat levert het ze op?</label>
          <input id="a3" value={resultaat} onChange={(e) => zetResultaat(e.target.value)} placeholder="ze zonder pijn met hun kind kunnen spelen" />
        </div>
      </div>
      <div className="note dark mt16" aria-live="polite">
        <span className="muted small">Jouw zin</span>
        <p style={{ fontFamily: "Inter Tight", fontSize: 21, lineHeight: 1.3, marginTop: 4 }}>{zin}</p>
      </div>
      <div className="sticky-cta">
        <button
          className="btn acc wide"
          disabled={!compleet}
          onClick={() => {
            bewaarBedrijf({ aanbod: zin, aanbodVoorWie: voorWie.trim(), aanbodProbleem: probleem.trim(), aanbodResultaat: resultaat.trim() }, "w1-aanbod");
            toast("Aanbod bewaard en taak afgevinkt.");
            ga("week");
          }}
        >
          Bewaar mijn zin
        </button>
      </div>
    </div>
  );
}
