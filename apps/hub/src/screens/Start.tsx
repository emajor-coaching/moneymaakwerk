import { Logo } from "../components/ui";

/** Wat je ziet als je niet bent ingelogd. In productie komt de salespagina hiervoor. */
export function Start() {
  return (
    <div className="solo">
      <div className="solo-head">
        <span className="logo">
          <Logo />
          ZZP Kickstart
        </span>
        <a href="#/inloggen">Inloggen</a>
      </div>
      <div className="solo-body">
        <div className="card pad-lg mt24">
          <p className="kick">Twaalf weken, één vast moment per week</p>
          <h1>Doe gewoon je vak. Wij zetten de rest op volgorde.</h1>
          <p className="muted mt12">Begin met de startcheck van twee minuten. Daarna zie je in welke week je begint en wat je deze week doet.</p>
          <div className="stack mt24">
            <a className="btn acc wide" href="#/startcheck">
              Doe de startcheck
            </a>
            <a className="btn2" href="#/inloggen">
              Ik heb al een account
            </a>
          </div>
        </div>
        <ul className="trust">
          <li>Geen wachtwoord nodig</li>
          <li>Geen BSN of bankgegevens</li>
          <li>Uitleg, geen belastingadvies</li>
        </ul>
      </div>
    </div>
  );
}
