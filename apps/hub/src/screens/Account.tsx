import { useState } from "react";
import { useApp } from "../lib/app";
import type { Voorkeuren } from "../lib/types";

export function Account() {
  const { data, store, bewaarProfiel, uitloggen, toast } = useApp();
  const p = data.profiel;
  const [weg, zetWeg] = useState(false);
  const zetVk = (k: keyof Voorkeuren) => bewaarProfiel({ ...p, voorkeuren: { ...p.voorkeuren, [k]: !p.voorkeuren[k] } });
  const mails: [keyof Voorkeuren, string, string][] = [
    ["mailMaandag", "Maandag", "Je taken van de week"],
    ["mailVrijdag", "Vrijdag", "De check-in"],
    ["mailZondag", "Zondag", "Een seintje als er nog iets openstaat"],
  ];
  return (
    <div style={{ maxWidth: 680 }}>
      <div className="hello">
        <h1>Account</h1>
        <p className="muted">
          Ingelogd als {p.email}. {store.demo && "(demo)"}
        </p>
      </div>

      <section className="card mt24">
        <h2>Mails</h2>
        <div className="stack mt12">
          {mails.map(([k, d, t]) => (
            <label key={k} className="cons" style={{ color: "var(--ink)" }}>
              <input type="checkbox" checked={p.voorkeuren[k]} onChange={() => zetVk(k)} />
              <span>
                <b>{d}</b> <span className="muted">· {t}</span>
              </span>
            </label>
          ))}
        </div>
      </section>

      <section className="card mt16">
        <h2>Je gegevens</h2>
        <p className="muted small mt8">Je startcheck, je voortgang, je check-ins en wat je bij “Mijn bedrijf” invulde.</p>
        <div className="row wrap mt16">
          <button
            className="btn2"
            onClick={() => {
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
              a.download = "zzp-kickstart-gegevens.json";
              a.click();
            }}
          >
            Download mijn gegevens
          </button>
          {!weg ? (
            <button className="btn2" onClick={() => zetWeg(true)}>
              Verwijder mijn account
            </button>
          ) : (
            <button
              className="btn"
              style={{ background: "var(--acc-dk)" }}
              onClick={async () => {
                await store.verwijderAlles().catch(() => toast("Verwijderen lukte niet."));
                location.hash = "#/";
                location.reload();
              }}
            >
              Ja, verwijder alles definitief
            </button>
          )}
        </div>
      </section>

      <button className="btn2 mt24" onClick={uitloggen}>
        Uitloggen
      </button>
    </div>
  );
}
