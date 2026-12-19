import { useState } from "react";
import { store } from "../lib/store";

/** Stap 2 van inloggen: de 6 cijfers uit de mail. De link in dezelfde mail werkt ook. */
export function CodeForm({ email, klaar, terug }: { email: string; klaar: () => void; terug: () => void }) {
  const [code, zetCode] = useState("");
  const [fout, zetFout] = useState("");
  const [bezig, zetBezig] = useState(false);
  const [opnieuw, zetOpnieuw] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        zetBezig(true);
        zetFout("");
        try {
          await store.checkCode(email, code.trim());
          klaar();
        } catch (err) {
          zetFout(err instanceof Error ? err.message : "Deze code klopt niet. Probeer het opnieuw.");
        } finally {
          zetBezig(false);
        }
      }}
    >
      <p className="kick">Check je mail</p>
      <h1>Vul je code in</h1>
      <p className="muted mt8">
        We stuurden een code van 6 cijfers naar <b>{email}</b>. Op je telefoon kun je ook op de knop in de mail tikken.
      </p>
      {store.demo && <p className="note acc mt16 small">Demo: er gaat geen mail uit. Elke code van 6 cijfers werkt, bijvoorbeeld 123456.</p>}
      <div className="fld mt16">
        <label htmlFor="code">Code</label>
        <input id="code" className="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => zetCode(e.target.value.replace(/\D/g, ""))} autoFocus />
      </div>
      <p className="err" aria-live="polite">
        {fout}
      </p>
      <button className="btn acc wide mt8" disabled={bezig || code.length !== 6}>
        {bezig ? "Even checken…" : "Inloggen"}
      </button>
      <div className="row between mt16 small">
        <button type="button" className="link" onClick={terug}>
          Ander e-mailadres
        </button>
        <button
          type="button"
          className="link"
          disabled={opnieuw}
          onClick={async () => {
            await store.stuurCode(email).catch(() => {});
            zetOpnieuw(true);
          }}
        >
          {opnieuw ? "Nieuwe code verstuurd" : "Stuur een nieuwe code"}
        </button>
      </div>
    </form>
  );
}
