import { useId, useState, type ReactNode } from "react";
import type { Begrip } from "../content/begrippen";

export const Logo = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
    <circle cx="13" cy="13" r="12" fill="none" stroke="#141414" strokeWidth="2" />
    <path d="M13 1a12 12 0 0 1 12 12H13Z" fill="#ff5a1f" />
  </svg>
);

export const Vink = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 7.5l2.5 2.5L11 4.5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function CheckKnop({ aan, onClick, label }: { aan: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" className={"check" + (aan ? " on" : "")} onClick={onClick} aria-pressed={aan} aria-label={label}>
      {aan && <Vink />}
    </button>
  );
}

export const Bar = ({ deel, totaal }: { deel: number; totaal: number }) => (
  <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={totaal} aria-valuenow={deel}>
    <i style={{ width: `${totaal ? (deel / totaal) * 100 : 0}%` }} />
  </div>
);

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

export const Disclaimer = () => <p className="tiny mt24">ZZP Kickstart geeft uitleg en volgorde, geen fiscaal of juridisch advies.</p>;

/** Ronde "i"-knop die een uitlegblok open- en dichtklapt. */
export function Info({ titel, children, label = "Uitleg" }: { titel: string; children: ReactNode; label?: string }) {
  const [open, zetOpen] = useState(false);
  const id = useId();
  return (
    <div className={"info" + (open ? " open" : "")}>
      <button type="button" className="info-knop" aria-expanded={open} aria-controls={id} onClick={() => zetOpen(!open)}>
        <i aria-hidden="true">i</i>
        <span>{open ? "Sluit uitleg" : label}</span>
      </button>
      {open && (
        <div className="info-paneel" id={id}>
          <h4>{titel}</h4>
          {children}
        </div>
      )}
    </div>
  );
}

/** Kleine "i" naast een veld of term, met de uitleg eronder. */
export function VeldInfo({ children, label }: { children: ReactNode; label: string }) {
  const [open, zetOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" className="i-mini" aria-expanded={open} aria-controls={id} aria-label={`Uitleg: ${label}`} onClick={() => zetOpen(!open)}>
        i
      </button>
      {open && (
        <span className="i-uitleg" id={id}>
          {children}
        </span>
      )}
    </>
  );
}

/** Lijst met begrippen: tik op een term voor de uitleg. */
export function BegrippenLijst({ lijst }: { lijst: Begrip[] }) {
  if (!lijst.length) return null;
  return (
    <ul className="begrippen">
      {lijst.map((b) => (
        <li key={b.term}>
          <details>
            <summary>{b.term}</summary>
            <p>{b.uitleg}</p>
            {b.bron && (
              <p className="tiny">
                Bron: <Ext href={b.bron.url}>{b.bron.label}</Ext>
              </p>
            )}
          </details>
        </li>
      ))}
    </ul>
  );
}
