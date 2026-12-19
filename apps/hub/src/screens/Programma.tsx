import { WEKEN } from "../content/program";
import { takenVoor } from "../content/program";
import { useApp } from "../lib/app";
import { huidigeWeek, isKlaar } from "../lib/ritme";

export function Programma() {
  const { data } = useApp();
  const nu = huidigeWeek(data);
  const taken = takenVoor(data.profiel.startcheck);
  return (
    <div style={{ maxWidth: 760 }}>
      <div className="hello">
        <h1>Je programma</h1>
        <p className="muted">Twaalf weken in vaste volgorde. Je dashboard toont alleen de week waarin je zit, maar je mag altijd vooruitkijken.</p>
      </div>
      <div className="weeks mt24">
        {WEKEN.map((w) => {
          const t = taken.filter((x) => x.week === w.nr);
          const k = t.filter((x) => isKlaar(data.voortgang, x.id)).length;
          const af = t.length > 0 && k === t.length;
          return (
            <details key={w.nr} className={"wk" + (w.nr === nu ? " now" : af ? " done" : "")} open={w.nr === nu}>
              <summary>
                <span className="nr">{w.nr}</span>
                <span>
                  <b>{w.titel}</b>
                  <br />
                  <span className="small muted">{w.doel}</span>
                </span>
                <span className={"pill" + (w.nr === nu ? " acc" : af ? " ok" : "")}>
                  {w.nr === nu ? "Nu" : `${k}/${t.length}`}
                </span>
              </summary>
              <div className="body">
                <ul className="tasks" style={{ marginTop: 0 }}>
                  {t.map((x) => (
                    <li key={x.id} className={"task" + (isKlaar(data.voortgang, x.id) ? " klaar" : "")} style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}>
                      <a className="t" href={`#/taak/${x.id}`}>
                        <b>{x.titel}</b>
                        <span className="meta">{x.minuten} min</span>
                      </a>
                      <span className="chev">›</span>
                    </li>
                  ))}
                </ul>
                <p className="small mt12">
                  <b>Sjabloon:</b> <span className="muted">{w.sjabloon}</span>
                  {![1, 2, 4].includes(w.nr) && <span className="tiny"> · komt in fase 2</span>}
                </p>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
