import { TAKEN } from "../content/program";
import { useApp } from "../lib/app";

const RIJEN: [key: "naam" | "domein" | "tarief" | "aanbod" | "ondernemerscheck" | "kvk" | "btwid" | "kor", label: string][] = [
  ["naam", "Bedrijfsnaam"],
  ["domein", "Domeinnaam"],
  ["aanbod", "Aanbod"],
  ["tarief", "Minimumtarief"],
  ["ondernemerscheck", "OndernemersCheck"],
  ["kvk", "KvK-nummer"],
  ["btwid", "Btw-id"],
  ["kor", "KOR-keuze"],
];

/** Alles wat je in de taken invult, op één plek. Dit vult straks de sjablonen. */
export function Bedrijf() {
  const { data } = useApp();
  const b = data.profiel.bedrijf;
  const bron = (k: string) => TAKEN.find((t) => t.veld?.key === k || (k === "aanbod" && t.hulpmiddel === "aanbod") || (k === "tarief" && t.hulpmiddel === "tarief"));
  return (
    <div style={{ maxWidth: 680 }}>
      <div className="hello">
        <h1>Mijn bedrijf</h1>
        <p className="muted">Wat je in de taken invult, komt hier. Straks vult dit je factuur, voorwaarden en website-tekst vooraf in.</p>
      </div>
      <div className="card mt24">
        <dl className="kv" style={{ marginTop: 0 }}>
          {RIJEN.map(([k, l]) => {
            const t = bron(k);
            const v = k === "tarief" && b.tarief ? `€ ${b.tarief} per uur` : b[k];
            return (
              <div key={k}>
                <dt>{l}</dt>
                <dd className={v ? "" : "leeg"}>
                  {v || "nog niet ingevuld"}
                  {t && (
                    <>
                      {" "}
                      <a className="tiny" href={`#/taak/${t.id}`}>
                        {v ? "wijzig" : `week ${t.week}`}
                      </a>
                    </>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
      <p className="note mt16 small">We vragen nooit om je BSN, je omzetbelastingnummer of bankgegevens. Je btw-id is het nummer dat op je facturen hoort.</p>
    </div>
  );
}
