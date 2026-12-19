import type { ReactNode } from "react";
import { useApp } from "../lib/app";
import { DAGEN, demoDagen, huidigeWeek, vandaag, weekdag, zetDemoDagen } from "../lib/ritme";
import { Logo } from "./ui";

const TABS: [string, string, ReactNode][] = [
  ["week", "Deze week", <path key="a" d="M4 6h16M4 12h16M4 18h10" />],
  ["programma", "Programma", <path key="b" d="M5 4h14v16H5zM9 8h6M9 12h6M9 16h3" />],
  ["bedrijf", "Mijn bedrijf", <path key="c" d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />],
  ["account", "Account", <path key="d" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />],
];

function DemoBalk() {
  const { store, data, ververs } = useApp();
  if (!store.demo) return null;
  const nu = vandaag();
  const spring = (n: number) => {
    zetDemoDagen(n);
    ververs();
  };
  // Spring naar de eerstvolgende vrijdag of zondag, of naar de volgende maandag.
  const naar = (dag: number) => {
    const d = (dag - weekdag(nu) + 7) % 7 || 7;
    spring(demoDagen() + d);
  };
  return (
    <div className="demobar">
      <div className="demobar-in">
        <b>Demo</b>
        <span>
          Het is {DAGEN[weekdag(nu)]} {nu.toLocaleDateString("nl-NL", { day: "numeric", month: "long" })}, week {huidigeWeek(data)}.
        </span>
        <span>Spring naar:</span>
        <button onClick={() => naar(5)}>vrijdag</button>
        <button onClick={() => naar(7)}>zondag</button>
        <button onClick={() => naar(1)}>volgende maandag</button>
        {demoDagen() !== 0 && <button onClick={() => spring(0)}>terug naar vandaag</button>}
      </div>
    </div>
  );
}

export function Shell({ tab, children }: { tab: string; children: ReactNode }) {
  const { data } = useApp();
  const v = data.profiel.voornaam;
  return (
    <div className="shell">
      <DemoBalk />
      <header className="topbar">
        <div className="topbar-in">
          <a className="logo" href="#/week">
            <Logo />
            ZZP Kickstart
          </a>
          <nav className="tabs" aria-label="Hoofdmenu">
            {TABS.slice(0, 3).map(([k, l]) => (
              <a key={k} href={"#/" + k} className={tab === k ? "on" : ""} aria-current={tab === k ? "page" : undefined}>
                {l}
              </a>
            ))}
          </nav>
          <a className="who" href="#/account" aria-label="Account">
            <span>{v}</span>
            <span className="avatar" aria-hidden="true">
              {v.slice(0, 1).toUpperCase()}
            </span>
          </a>
        </div>
      </header>
      <main className="page">{children}</main>
      <nav className="bottomnav" aria-label="Hoofdmenu">
        {TABS.map(([k, l, icon]) => (
          <a key={k} href={"#/" + k} className={tab === k ? "on" : ""} aria-current={tab === k ? "page" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {icon}
            </svg>
            {l}
          </a>
        ))}
      </nav>
    </div>
  );
}
