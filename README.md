# ZZP Kickstart (moneymaakwerk)

Twee apps in één repo, elk een eigen project op Vercel:

| Map | Wat | Straks op | Tot er een domein is |
| --- | --- | --- | --- |
| `apps/site` | Homepage met de startcheck (statische HTML) | `domeinnaam.nl` | `zzp-kickstart.vercel.app` |
| `apps/hub` | De ingelogde omgeving (Vite + React) | `hub.domeinnaam.nl` | `zzp-kickstart-hub.vercel.app` |
| `supabase/` | Database: profielen, voortgang, check-ins | | |

Wie op de homepage de startcheck invult, gaat met de antwoorden door naar de hub
(`/#/startcheck?d=…`) en maakt daar het account aan met een e-mailcode.

## Lokaal draaien

```bash
cd apps/hub
npm install
npm run dev        # http://localhost:5173
```

Zonder Supabase-gegevens draait de hub in **demo-modus**: alles blijft in je browser,
elke code van 6 cijfers werkt, en een balk bovenin laat je naar vrijdag, zondag of
de volgende maandag springen om het weekritme te zien.

De homepage is één bestand: open `apps/site/index.html` in je browser.

## Op Vercel zetten

1. Vercel → **Add New → Project** → kies de repo `emajor-coaching/moneymaakwerk`.
2. **Hub**: Root Directory `apps/hub`, Framework Preset *Vite*. Noem het project `zzp-kickstart-hub`.
   Zodra Supabase er is: zet bij Environment Variables `VITE_SUPABASE_URL` en `VITE_SUPABASE_ANON_KEY`.
3. **Site**: nog een project uit dezelfde repo, Root Directory `apps/site`, Framework Preset *Other*.
   Noem het `zzp-kickstart`.
4. Klopt het adres van de hub niet met `https://zzp-kickstart-hub.vercel.app`? Pas dan
   `<meta name="hub-url">` bovenin `apps/site/index.html` aan.

Later met een domein: koppel `domeinnaam.nl` aan het site-project en `hub.domeinnaam.nl`
aan het hub-project (Vercel → Settings → Domains), en zet `hub-url` op het nieuwe adres.

## Supabase (voor echte accounts)

1. Maak een eigen Supabase-project (los van eMAJOR en Alpha Omega).
2. Draai `supabase/migrations/0001_hub.sql` in de SQL-editor.
3. Authentication → Email: zet in de template *Magic Link* zowel `{{ .Token }}` (de code)
   als `{{ .ConfirmationURL }}` (de knop). Op telefoons opent een link vaak in een
   andere browser; de code werkt altijd.
4. Authentication → URL Configuration: zet het hub-adres als Site URL en Redirect URL.

## Inhoud aanpassen

- Weken en taken: `apps/hub/src/content/program.ts` (alle taken in hetzelfde format:
  waarom, doe dit, knop, klaar als, officiële bronnen).
- Bedragen: `apps/hub/src/content/bedragen.ts`, één tabel met jaartal, bron en datum van nalezen.
  Teksten halen hun bedragen hieruit.
- Fase 1b: deze inhoud verhuist naar de tabellen `weeks`, `tasks` en `bedragen` (staan al in de migratie).
