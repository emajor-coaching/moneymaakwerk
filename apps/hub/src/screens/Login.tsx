import { useState } from "react";
import { Logo } from "../components/ui";
import { CodeForm } from "../components/CodeForm";
import { store } from "../lib/store";

const geldig = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

export function Login({ klaar }: { klaar: () => void }) {
  const [email, zetEmail] = useState("");
  const [verstuurd, zetVerstuurd] = useState(false);
  const [fout, zetFout] = useState("");
  const [bezig, zetBezig] = useState(false);
  return (
    <div className="solo">
      <div className="solo-head">
        <a className="logo" href="#/">
          <Logo />
          ZZP Kickstart
        </a>
        <a href="#/startcheck">Nog geen account?</a>
      </div>
      <div className="solo-body">
        <div className="card pad-lg mt24">
          {verstuurd ? (
            <CodeForm email={email.trim()} klaar={klaar} terug={() => zetVerstuurd(false)} />
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!geldig(email)) return zetFout("Dit e-mailadres lijkt niet te kloppen.");
                zetBezig(true);
                try {
                  await store.stuurCode(email.trim());
                  zetVerstuurd(true);
                } catch (err) {
                  zetFout(err instanceof Error ? err.message : "Versturen lukte niet.");
                } finally {
                  zetBezig(false);
                }
              }}
            >
              <p className="kick">Welkom terug</p>
              <h1>Inloggen</h1>
              <p className="muted mt8">Geen wachtwoord: we mailen je een code.</p>
              <div className="fld mt24">
                <label htmlFor="em">E-mailadres</label>
                <input id="em" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => zetEmail(e.target.value)} autoFocus />
              </div>
              <p className="err" aria-live="polite">
                {fout}
              </p>
              <button className="btn acc wide mt8" disabled={bezig}>
                {bezig ? "Versturen…" : "Stuur mij een code"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
