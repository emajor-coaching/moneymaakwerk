// Alle bedragen staan hier, los van de teksten. Een jaarlijkse update raakt alleen dit bestand.
// Bron: stappenplan "ZZP Kickstart: stappenplan en platformopzet", nagelezen op 19 december 2026.

export type Bedrag = {
  label: string;
  waarde: number;
  eenheid: "euro" | "procent" | "uur" | "euro_per_uur";
  jaar: number;
  bron: { label: string; url: string };
  nagelezen: string; // ISO-datum
  volgendeControle: string; // ISO-datum
  let_op?: string;
};

const NAGELEZEN = "2026-12-19";
const CONTROLE = "2027-01-15";

export const BEDRAGEN = {
  kvk_inschrijving: {
    label: "Inschrijfvergoeding KvK",
    waarde: 85.15,
    eenheid: "euro",
    jaar: 2026,
    bron: { label: "KvK, inschrijfvergoeding", url: "https://www.kvk.nl/inschrijven/inschrijfvergoeding/" },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
    let_op: "Het tarief voor 2027 is nog niet gepubliceerd.",
  },
  kor_grens: {
    label: "Omzetgrens KOR",
    waarde: 20000,
    eenheid: "euro",
    jaar: 2027,
    bron: { label: "Belastingdienst, KOR aanmelden", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/aanmelden-kor" },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  dba_uurgrens: {
    label: "Uurtarief rechtsvermoeden arbeidsovereenkomst",
    waarde: 39,
    eenheid: "euro_per_uur",
    jaar: 2027,
    bron: {
      label: "Rijksoverheid, rechtsvermoeden",
      url: "https://www.rijksoverheid.nl/themas/werk/zelfstandigen-zonder-personeel-zzp/rechtsvermoeden-arbeidsovereenkomst-op-basis-van-uurtarief",
    },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  urencriterium: {
    label: "Urencriterium",
    waarde: 1225,
    eenheid: "uur",
    jaar: 2027,
    bron: {
      label: "Belastingdienst, urencriterium",
      url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/voorwaarden_urencriterium",
    },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  zelfstandigenaftrek: {
    label: "Zelfstandigenaftrek",
    waarde: 900,
    eenheid: "euro",
    jaar: 2027,
    bron: {
      label: "Belastingdienst, ondernemersaftrek 2027",
      url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek",
    },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  startersaftrek: {
    label: "Startersaftrek",
    waarde: 10,
    eenheid: "euro",
    jaar: 2027,
    bron: {
      label: "Belastingdienst, ondernemersaftrek 2027",
      url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek",
    },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
    let_op: "Verdwijnt naar verwachting op 1-1-2028.",
  },
  mkb_winstvrijstelling: {
    label: "Mkb-winstvrijstelling",
    waarde: 12.7,
    eenheid: "procent",
    jaar: 2027,
    bron: {
      label: "Belastingdienst, ondernemersaftrek 2027",
      url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek",
    },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  bbz_kapitaal: {
    label: "Maximale lening Bbz-bedrijfskapitaal",
    waarde: 49656,
    eenheid: "euro",
    jaar: 2027,
    bron: {
      label: "Rijksoverheid, Bbz-bedrijfskapitaal",
      url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/bijstand-voor-zelfstandigen-bbz/kan-ik-als-startende-zelfstandige-bedrijfskapitaal-lenen-of-krijgen",
    },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  incasso_minimum: {
    label: "Minimale incassokosten",
    waarde: 40,
    eenheid: "euro",
    jaar: 2027,
    bron: { label: "Ondernemersplein, incassokosten en rente", url: "https://ondernemersplein.overheid.nl/wetten-en-regels/betalingstermijn-incassokosten-en-wettelijke-rente/" },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  handelsrente: {
    label: "Wettelijke handelsrente vanaf 1-1-2027",
    waarde: 10.9,
    eenheid: "procent",
    jaar: 2027,
    bron: { label: "Rijksoverheid, wettelijke rente", url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/schulden/hoogte-wettelijke-rente" },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
  boip_merk: {
    label: "Merk registreren bij BOIP, één klasse",
    waarde: 244,
    eenheid: "euro",
    jaar: 2027,
    bron: { label: "BOIP, tarieven", url: "https://www.boip.int/en/entrepreneurs/trademarks/fees" },
    nagelezen: NAGELEZEN,
    volgendeControle: CONTROLE,
  },
} satisfies Record<string, Bedrag>;

export type BedragKey = keyof typeof BEDRAGEN;

const euro = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2 });
const getal = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 2 });

/** Een bedrag als tekst, bijvoorbeeld "€ 85,15". */
export function bedrag(key: BedragKey): string {
  const b: Bedrag = BEDRAGEN[key];
  switch (b.eenheid) {
    case "euro":
      return euro.format(b.waarde);
    case "euro_per_uur":
      return `${euro.format(b.waarde)} per uur`;
    case "procent":
      return `${getal.format(b.waarde)}%`;
    case "uur":
      return `${getal.format(b.waarde)} uur`;
  }
}

/** Een bedrag met jaartal, bijvoorbeeld "€ 85,15 (2026)". */
export function bedragJaar(key: BedragKey): string {
  return `${bedrag(key)} (${BEDRAGEN[key].jaar})`;
}
