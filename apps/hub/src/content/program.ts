// De inhoud van het programma: 12 weken, elke taak in hetzelfde format.
// Fase 1b: deze inhoud verhuist naar de database (tabellen weeks en tasks, zie supabase/migrations),
// zodat hij zonder programmeren aan te passen is. De vorm hieronder is gelijk aan die tabellen.

import { bedrag, bedragJaar } from "./bedragen";
import type { Startcheck } from "../lib/types";

export type Link = { label: string; url: string };

export type BedrijfVeld =
  | "aanbod" | "naam" | "domein" | "tarief" | "ondernemerscheck" | "kvk" | "btwid" | "kor"
  | "boekhouding" | "reservering" | "aov" | "website" | "kanaal";

/** Ingebouwde hulpmiddelen, elk met een eigen scherm onder #/hulp/<naam>. */
export type Hulpmiddel = "aanbod" | "tarief" | "kor" | "reserveren";

export const HULPMIDDELEN: Record<Hulpmiddel, { knop: string; soort: string }> = {
  aanbod: { knop: "Schrijf je aanbodzin", soort: "met invulhulp" },
  tarief: { knop: "Open de tariefcalculator", soort: "met rekenhulp" },
  kor: { knop: "Open de KOR-rekenhulp", soort: "met rekenhulp" },
  reserveren: { knop: "Open de reserveringscalculator", soort: "met rekenhulp" },
};

export type Taak = {
  id: string;
  week: number;
  titel: string;
  minuten: number;
  waarom: string;
  stappen: string[];
  /** De knop naar de plek waar je het regelt. */
  knop?: Link;
  /** Officiële bronnen voor de feiten in deze taak. */
  bronnen: Link[];
  klaarAls: string;
  /** Een ingebouwd hulpmiddel in de hub. */
  hulpmiddel?: Hulpmiddel;
  /** Wat je hier invult, komt op je kaart "Mijn bedrijf" en vult later de sjablonen. */
  veld?: { key: BedrijfVeld; label: string; placeholder?: string; opties?: string[] };
  /** Taak alleen tonen als dit klopt voor de gebruiker. */
  alleenAls?: (a: Startcheck) => boolean;
  /** Persoonlijke melding, alleen waar hij geldt. Altijd "check dit", nooit "jij moet". */
  melding?: (a: Startcheck) => string | null;
};

export type Week = {
  nr: number;
  titel: string;
  doel: string;
  klaarAls: string;
  sjabloon: string;
  /** Losse aanvullingen uit officiële bronnen, geen taak. */
  goedOmTeWeten?: { tekst: string; bron: Link }[];
};

export const WEKEN: Week[] = [
  {
    nr: 1,
    titel: "Fundament, naam en aanbod",
    doel: "Je weet wat je verkoopt, onder welke naam, en wat je minimaal moet vragen.",
    klaarAls: "Je naam, domein en minimumtarief liggen vast.",
    sjabloon: "Tariefcalculator",
    goedOmTeWeten: [
      {
        tekst: "De overheid heeft een stappenplan van 13 stappen, waarvan 6 verplicht. Je hoeft het nu niet door te lopen: deze 12 weken dekken het.",
        bron: { label: "Ondernemersplein, stappenplan", url: "https://ondernemersplein.overheid.nl/bedrijf-starten/voorbereiden/stappenplan-eigen-bedrijf-starten/" },
      },
      {
        tekst: "Kosten van vóór je start, zoals advies of een domeinnaam, kunnen aftrekbaar zijn. Bewaar die bonnen vanaf nu.",
        bron: {
          label: "Belastingdienst, kosten in de aanloopfase",
          url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/zakelijke_kosten/kosten_gemaakt_in_de_aanloopfase",
        },
      },
    ],
  },
  { nr: 2, titel: "Inschrijven", doel: "Je staat ingeschreven en weet welk btw-nummer waar hoort.", klaarAls: "Je KvK-nummer en btw-id zijn er en je KOR-keuze is gemaakt.", sjabloon: "KOR-rekenhulp" },
  { nr: 3, titel: "Geld en administratie", doel: "Zakelijk geld staat apart en je boekhouding loopt vanzelf mee.", klaarAls: "Je bank is gekoppeld en de eerste bon staat erin.", sjabloon: "Keuzehulp boekhoudpakket" },
  { nr: 4, titel: "Belasting zonder verrassingen", doel: "Er staat geld klaar voor de belasting en je mist geen deadline.", klaarAls: "De overboeking loopt, de aanslag is aangevraagd en de deadlines staan in je agenda.", sjabloon: "Reserveringscalculator" },
  { nr: 5, titel: "Risico’s en verzekeringen", doel: "Je hebt een bewuste keuze gemaakt over ziekte en aansprakelijkheid.", klaarAls: "Je keuze is bewust gemaakt en opgeschreven.", sjabloon: "Vergelijkingskaart AOV, broodfonds en buffer" },
  { nr: 6, titel: "Voorwaarden en regels", doel: "Je afspraken met klanten liggen vast.", klaarAls: "Voorwaarden, opdrachtbevestiging en privacyverklaring staan klaar.", sjabloon: "Generatoren voor voorwaarden en privacyverklaring" },
  { nr: 7, titel: "Offertes en facturen", doel: "Je kunt een correcte offerte en factuur sturen.", klaarAls: "Je hebt een proeffactuur gemaakt en gecontroleerd.", sjabloon: "Factuur, offerte en drie betaalmails" },
  { nr: 8, titel: "Zichtbaar worden", doel: "Klanten vinden je op je naam en je beroep.", klaarAls: "Je bent online vindbaar op je naam en op je beroep plus je plaats.", sjabloon: "Websitetekst, bio en dienstomschrijving" },
  { nr: 9, titel: "Eerste klanten", doel: "Je eerste gesprekken staan gepland.", klaarAls: "Tien berichten zijn verstuurd en minstens één gesprek staat gepland.", sjabloon: "Berichtteksten en reviewverzoek" },
  { nr: 10, titel: "Buffer en overzicht", doel: "Je ziet elke maand waar je staat.", klaarAls: "Je buffer heeft een doel en een overboeking.", sjabloon: "Maandoverzicht" },
  { nr: 11, titel: "Regelingen", doel: "Je weet welke regelingen voor jou gelden.", klaarAls: "Je weet welke regelingen gelden en ze staan genoteerd voor je aangifte.", sjabloon: "Regelingencheck" },
  { nr: 12, titel: "Kwartaalafsluiting", doel: "Je eerste kwartaal is afgesloten en het volgende staat gepland.", klaarAls: "De aangifte is ingediend en het plan voor het volgende kwartaal staat.", sjabloon: "Kwartaalreview" },
];

const L = {
  ondernemerscheck: { label: "OndernemersCheck", url: "https://www.belastingdienst.nl/ondernemerscheck" },
  // Directe tools en loketten voor de knoppen. Een knop gaat altijd naar de plek waar je het regelt.
  naamchecker: { label: "Open de KvK Naamchecker", url: "https://www.kvk.nl/starten/naamchecker/tool/#/nl" },
  domeincheck: { label: "Check of je domein vrij is (SIDN)", url: "https://www.sidn.nl/whois/" },
  kvkOnline: { label: "Inschrijven bij de KvK (met DigiD)", url: "https://www.kvk.nl/mijninschrijvingen/" },
  mijnZakelijk: { label: "Naar Mijn Belastingdienst Zakelijk", url: "https://mijnzakelijk.belastingdienst.nl/onp" },
  vaAanvragen: { label: "Voorlopige aanslag aanvragen (DigiD)", url: "https://mijn.belastingdienst.nl/mbd-pmb/pmb.html?dl=inkomstenbelasting&tab=va" },
  merkcheck: { label: "Open de BOIP Merkcheck", url: "https://www.boip.int/nl/merkcheck" },
  handelsnaam: { label: "KvK, handelsnaam en merknaam", url: "https://www.kvk.nl/starten/wat-is-het-verschil-tussen-handelsnaam-en-merknaam/" },
  bedrijfsnaam: { label: "KvK, bedrijfsnaam kiezen", url: "https://www.kvk.nl/starten/alles-wat-je-moet-weten-over-een-bedrijfsnaam-kiezen/" },
  domein: { label: "Ondernemersplein, domeinnaam", url: "https://ondernemersplein.overheid.nl/domeinnaam-registreren/" },
  rechtsvermoeden: {
    label: "Rijksoverheid, rechtsvermoeden",
    url: "https://www.rijksoverheid.nl/themas/werk/zelfstandigen-zonder-personeel-zzp/rechtsvermoeden-arbeidsovereenkomst-op-basis-van-uurtarief",
  },
  inschrijven: { label: "Ondernemersplein, inschrijven", url: "https://ondernemersplein.overheid.nl/inschrijven-bij-kvk/" },
  inschrijfvergoeding: { label: "KvK, inschrijfvergoeding", url: "https://www.kvk.nl/inschrijven/inschrijfvergoeding/" },
  btwnummers: { label: "Ondernemersplein, 2 btw-nummers", url: "https://ondernemersplein.overheid.nl/eenmanszaken-2-nummers-voor-de-btw/" },
  korAan: { label: "Belastingdienst, KOR aanmelden", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/aanmelden-kor" },
  nevenwerk: { label: "KvK, verbod op nevenwerk alleen met goede reden", url: "https://www.kvk.nl/wetten-en-regels/verbod-op-nevenwerkzaamheden-alleen-met-goede-reden/" },
  zakelijkeRekening: { label: "KvK, is een zakelijke rekening verplicht?", url: "https://www.kvk.nl/geldzaken/zakelijke-rekening-handig-niet-verplicht/" },
  administratie: { label: "Ondernemersplein, administratie bijhouden", url: "https://ondernemersplein.overheid.nl/bedrijfsvoering/administratie/stappenplan-administratie-onderhouden/" },
  korKeuze: {
    label: "Belastingdienst, wel of niet meedoen aan de KOR",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/hoe_werkt_de_btw/kleineondernemersregeling/wel-of-niet-meedoen-aan-de-kleineondernemersregeling",
  },
  korMeedoen: {
    label: "Belastingdienst, wat betekent meedoen met de KOR",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/hoe_werkt_de_btw/kleineondernemersregeling/wat-betekent-meedoen-met-de-kleineondernemersregeling/wat-betekent-meedoen-met-de-kleineondernemersregeling",
  },
  btwTarief: {
    label: "Belastingdienst, btw-tarieven",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
  },
  ibTarieven: { label: "Belastingdienst, tarieven box 1 2027", url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/belastingberekening" },
  zvw: { label: "Belastingdienst, bijdrage Zvw 2027", url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/inkomensafhankelijke_bijdrage_zorgverzekeringswet" },
  korAf: { label: "Belastingdienst, KOR afmelden", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/afmelden-kor" },
  bbz: { label: "KvK, starten vanuit de bijstand", url: "https://www.kvk.nl/starten/starten-vanuit-bijstand/" },
  bbzKapitaal: {
    label: "Rijksoverheid, Bbz-bedrijfskapitaal",
    url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/bijstand-voor-zelfstandigen-bbz/kan-ik-als-startende-zelfstandige-bedrijfskapitaal-lenen-of-krijgen",
  },
  bewaren: {
    label: "Belastingdienst, administratie bewaren",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/administratie_bijhouden/administratie_bijhouden",
  },
  urencriterium: {
    label: "Belastingdienst, urencriterium",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/voorwaarden_urencriterium",
  },
  reserveren: {
    label: "Belastingdienst, reserveer geld",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/ondernemen/onderneming_starten/reserveer-geld-om-uw-belastingen-te-betalen/",
  },
  voorlopig: {
    label: "Belastingdienst, voorlopige aanslag",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/waarom-zou-ik-een-voorlopige-aanslag-aanvragen",
  },
  btwAangifte: { label: "Ondernemersplein, btw-aangifte", url: "https://ondernemersplein.overheid.nl/btw-aangifte-doen/" },
  aov: { label: "Ondernemersplein, verplichte AOV", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/zelfstandigen-verplicht-verzekerd-tegen-arbeidsongeschiktheid/" },
  avb: { label: "Ondernemersplein, aansprakelijkheidsverzekering", url: "https://ondernemersplein.overheid.nl/bedrijfsvoering/verzekeringen/verzekering-bedrijfsaansprakelijkheid/" },
  lijfrente: {
    label: "Belastingdienst, lijfrentepremies aftrekken",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/werk_en_inkomen/lijfrente/aftrekken-lijfrentepremies/aftrekken-lijfrentepremies",
  },
  voorwaardenDelen: { label: "KvK, voorwaarden delen", url: "https://www.kvk.nl/wetten-en-regels/algemene-voorwaarden-delen-zo-pak-je-dat-aan/" },
  voorwaardenOpstellen: { label: "Ondernemersplein, voorwaarden opstellen", url: "https://ondernemersplein.overheid.nl/algemene-voorwaarden-opstellen" },
  dba: { label: "Belastingdienst, handhaving Wet DBA", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/arbeidsrelaties/content/handhaving" },
  privacy: { label: "Ondernemersplein, privacyverklaring", url: "https://ondernemersplein.overheid.nl/wetten-en-regels/privacyverklaring-opstellen/" },
  factuureisen: {
    label: "Belastingdienst, factuureisen",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/administratie_bijhouden/facturen_maken/factuureisen/factuureisen",
  },
  factuur4: { label: "KvK, factuur in 4 stappen", url: "https://www.kvk.nl/starten/een-factuur-maken-in-4-stappen/" },
  incasso: { label: "Ondernemersplein, incassokosten en rente", url: "https://ondernemersplein.overheid.nl/wetten-en-regels/betalingstermijn-incassokosten-en-wettelijke-rente/" },
  website: { label: "KvK, 9 tips voor je website", url: "https://www.kvk.nl/marketing/een-zakelijke-website-maken-9-tips/" },
  cookies: { label: "Ondernemersplein, cookies", url: "https://ondernemersplein.overheid.nl/wetten-en-regels/gebruik-van-cookies-op-uw-website/" },
  google: { label: "Google-bedrijfsprofiel", url: "https://www.google.com/business/" },
  gevonden: { label: "KvK, online gevonden worden", url: "https://www.kvk.nl/marketing/online-ondernemen-een-website-die-gezien-wordt/" },
  ondernemersaftrek: { label: "Belastingdienst, ondernemersaftrek 2027", url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek" },
  mkb: {
    label: "Belastingdienst, mkb-winstvrijstelling",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/mkb_winstvrijstelling",
  },
  merk: { label: "KvK, merk registreren", url: "https://kvk.nl/wetten-en-regels/je-merk-registreren-dit-zijn-de-voordelen/" },
  btwAangifteBd: {
    label: "Belastingdienst, btw-aangifte",
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_aangifte_doen_en_betalen/btw-aangifte-waar-moet-u-aan-denken/btw-aangifte-waar-moet-u-aan-denken",
  },
} satisfies Record<string, Link>;

const zakelijk = (a: Startcheck) => a.klant !== "particulieren";

export const TAKEN: Taak[] = [
  // ---------- Week 1: volledig uitgewerkt ----------
  {
    id: "w1-ondernemerscheck",
    week: 1,
    titel: "Doe de OndernemersCheck",
    minuten: 10,
    waarom: "In een paar anonieme vragen zie je of de Belastingdienst je waarschijnlijk als ondernemer ziet. Daar hangt veel van af, dus dit gaat vóór de rest.",
    stappen: ["Open de OndernemersCheck met de knop hieronder.", "Beantwoord de vragen. Je hoeft niet in te loggen.", "Noteer de uitkomst hieronder."],
    knop: L.ondernemerscheck,
    bronnen: [L.ondernemerscheck],
    klaarAls: "Je hebt de uitkomst genoteerd.",
    veld: { key: "ondernemerscheck", label: "Uitkomst", opties: ["Waarschijnlijk ondernemer", "Twijfelgeval", "Waarschijnlijk geen ondernemer"] },
  },
  {
    id: "w1-aanbod",
    week: 1,
    titel: "Schrijf je aanbod in één zin",
    minuten: 15,
    waarom: "Met één heldere zin kies je makkelijker een naam, een tarief en je eerste klanten. Hij komt terug op je website en in je berichten.",
    stappen: ["Vul de drie stukjes in: voor wie, met welk probleem, en wat het oplevert.", "Lees de zin hardop. Zou je ideale klant knikken?", "Bewaar hem. Je mag hem later altijd bijschaven."],
    bronnen: [],
    klaarAls: "Je zin staat op je kaart “Mijn bedrijf”.",
    hulpmiddel: "aanbod",
  },
  {
    id: "w1-naam",
    week: 1,
    titel: "Check je bedrijfsnaam",
    minuten: 15,
    waarom: "Gebruikt iemand anders je naam al als handelsnaam of merk, dan loop je het risico dat je later moet veranderen.",
    stappen: ["Zoek je naam op in de Naamchecker: die zoekt in het handelsregister en het merkenregister tegelijk.", "Twijfel je? Kies een naam die duidelijk anders is.", "Noteer je naam hieronder."],
    knop: L.naamchecker,
    bronnen: [L.handelsnaam, L.bedrijfsnaam],
    klaarAls: "Je naam is gecheckt en genoteerd.",
    veld: { key: "naam", label: "Bedrijfsnaam", placeholder: "Bijvoorbeeld: Studio Noord" },
  },
  {
    id: "w1-domein",
    week: 1,
    titel: "Registreer je domeinnaam",
    minuten: 15,
    waarom: "Doe dit vóór je inschrijving bij de KvK. Daarna is je naam openbaar en kan iemand anders het domein vastleggen.",
    stappen: ["Kies een domein dat op je bedrijfsnaam lijkt en check of het vrij is.", "Registreer het bij een registrar naar keuze.", "Noteer het domein hieronder."],
    knop: L.domeincheck,
    bronnen: [L.domein, L.bedrijfsnaam],
    klaarAls: "Je domein staat op jouw naam.",
    veld: { key: "domein", label: "Domeinnaam", placeholder: "studionoord.nl" },
    melding: (a) => (a.geregeld.includes("kvk") ? "Je staat al bij de KvK ingeschreven. Check of je domein nog vrij is, en leg het dan zo snel mogelijk vast." : null),
  },
  {
    id: "w1-tarief",
    week: 1,
    titel: "Reken je minimumtarief uit",
    minuten: 20,
    waarom: "Wie te laag begint, komt daar moeilijk vanaf. Je tarief moet ook je belasting, je vrije weken en de uren dekken die je niet kunt declareren.",
    stappen: ["Open de tariefcalculator.", "Vul je eigen getallen in: wat je wilt verdienen, je kosten en je declarabele uren.", "Bewaar de uitkomst als je minimumtarief."],
    bronnen: [L.reserveren, L.rechtsvermoeden],
    klaarAls: "Je minimumtarief staat op je kaart “Mijn bedrijf”.",
    hulpmiddel: "tarief",
    melding: (a) =>
      zakelijk(a)
        ? `Werk je voor bedrijven? Onder ${bedragJaar("dba_uurgrens")} wordt een arbeidsovereenkomst vermoed. Check dit bij de Rijksoverheid.`
        : null,
  },

  // ---------- Week 2: volledig uitgewerkt ----------
  {
    id: "w2-kvk",
    week: 2,
    titel: "Schrijf je in bij de KvK",
    minuten: 20,
    waarom: "Met je inschrijving in het handelsregister krijg je je KvK-nummer. De Belastingdienst stuurt je daarna je twee btw-nummers.",
    stappen: [
      "Houd je bedrijfsnaam uit week 1, je adres en een korte omschrijving van wat je doet bij de hand.",
      "Schrijf je online in met DigiD via de knop hieronder, of maak een afspraak bij de KvK.",
      `Betaal de eenmalige inschrijfvergoeding (${bedragJaar("kvk_inschrijving")}).`,
      "Noteer je KvK-nummer hieronder. Je btw-nummers komen een paar weken later per post.",
    ],
    knop: L.kvkOnline,
    bronnen: [L.inschrijven, L.inschrijfvergoeding],
    klaarAls: "Je KvK-nummer staat genoteerd.",
    veld: { key: "kvk", label: "KvK-nummer", placeholder: "12345678" },
    melding: (a) => (a.geregeld.includes("domein") ? null : "Je domein staat nog niet vast. Na je inschrijving is je naam openbaar: leg je domein liever eerst vast (week 1)."),
  },
  {
    id: "w2-btwid",
    week: 2,
    titel: "Zoek je btw-id op",
    minuten: 10,
    waarom: "Je krijgt twee btw-nummers. Alleen je btw-id hoort op facturen en je website. Je omzetbelastingnummer bevat je BSN en gebruik je alleen in contact met de Belastingdienst.",
    stappen: [
      "Zoek je btw-id op in de brief van de Belastingdienst, of log in bij Mijn Belastingdienst Zakelijk.",
      "Het btw-id begint met NL, dan 9 cijfers, dan B en 2 cijfers.",
      "Noteer alleen het btw-id hieronder, niet je omzetbelastingnummer.",
    ],
    knop: L.mijnZakelijk,
    bronnen: [L.btwnummers],
    klaarAls: "Je btw-id staat genoteerd.",
    veld: { key: "btwid", label: "Btw-id", placeholder: "NL000000000B01" },
  },
  {
    id: "w2-kor",
    week: 2,
    titel: "Beslis over de KOR",
    minuten: 20,
    waarom: `Blijft je omzet onder ${bedrag("kor_grens")} per jaar, dan kun je de kleineondernemersregeling kiezen. Je rekent dan geen btw, maar je krijgt ook geen btw terug op je kosten.`,
    stappen: [
      "Open de KOR-rekenhulp en vul je verwachte omzet en kosten in.",
      "Kijk wat je wint of misloopt, en of je klanten btw kunnen aftrekken.",
      "Doe je mee? Meld je minstens 4 weken vooraf aan in Mijn Belastingdienst Zakelijk.",
      "Noteer je keuze hieronder.",
    ],
    knop: L.mijnZakelijk,
    bronnen: [L.korAan, L.korAf, L.korKeuze],
    klaarAls: "Je KOR-keuze is gemaakt en genoteerd.",
    hulpmiddel: "kor",
    veld: { key: "kor", label: "Jouw keuze", opties: ["Ik doe mee aan de KOR", "Ik doe niet mee", "Nog aan het uitzoeken"] },
  },
  {
    id: "w2-nevenwerk",
    week: 2,
    titel: "Check of je contract nevenwerk toestaat",
    minuten: 10,
    waarom: "Veel arbeidscontracten en cao's zeggen iets over werk naast je baan. Je werkgever mag nevenwerk alleen verbieden als daar een goede reden voor is.",
    stappen: [
      "Zoek in je contract, cao of personeelsgids naar ‘nevenwerkzaamheden’.",
      "Staat er dat je toestemming nodig hebt? Vraag die dan schriftelijk aan je werkgever.",
      "Bewaar het antwoord bij je administratie.",
    ],
    bronnen: [L.nevenwerk],
    klaarAls: "Je weet of je mag starten naast je baan.",
    alleenAls: (a) => a.naast === "baan",
  },
  {
    id: "w2-bbz",
    week: 2,
    titel: "Vraag je gemeente naar het Bbz",
    minuten: 15,
    waarom: "Vanuit de bijstand kun je met het Bbz starten. Je gemeente beoordeelt je plan. Bedrijfskapitaal is een lening waarover je rente betaalt.",
    stappen: [
      "Neem contact op met je gemeente, nog vóór je inschrijft bij de KvK.",
      `Vraag naar de voorwaarden. De lening voor bedrijfskapitaal is in 2027 maximaal ${bedrag("bbz_kapitaal")}.`,
      "Noteer wat je gemeente nodig heeft, zoals een ondernemingsplan.",
    ],
    knop: L.bbz,
    bronnen: [L.bbz, L.bbzKapitaal],
    klaarAls: "Je hebt een afspraak of antwoord van je gemeente.",
    alleenAls: (a) => a.naast === "uitkering",
  },

  // ---------- Week 3: volledig uitgewerkt ----------
  {
    id: "w3-rekening",
    week: 3,
    titel: "Open een zakelijke rekening en een belastingrekening",
    minuten: 20,
    waarom: "Zakelijk en privé gescheiden maakt je administratie en je belasting veel eenvoudiger. Op een aparte spaarrekening blijft het geld voor de belasting staan.",
    stappen: [
      "Een zakelijke rekening is voor een eenmanszaak niet verplicht, maar wel overzichtelijk. Check ook wat je bank toestaat voor zakelijk gebruik van een privérekening.",
      "Open een zakelijke rekening.",
      "Open daarnaast een spaarrekening, alleen voor belasting. Die vul je in week 4.",
    ],
    bronnen: [L.zakelijkeRekening],
    klaarAls: "Beide rekeningen zijn open.",
  },
  {
    id: "w3-boekhouding",
    week: 3,
    titel: "Kies één boekhoudpakket en koppel je bank",
    minuten: 20,
    waarom: "Met een gekoppelde bank komen je transacties vanzelf binnen. Je hoeft dan alleen nog bonnen te koppelen en facturen te maken.",
    stappen: [
      "Zet op een rij wat je nodig hebt: facturen maken, bonnen fotograferen, btw-aangifte, urenregistratie.",
      "Kies één pakket. De meeste hebben een gratis proefperiode.",
      "Koppel je zakelijke rekening en noteer het pakket hieronder.",
    ],
    bronnen: [L.administratie],
    klaarAls: "Je bank is gekoppeld.",
    veld: { key: "boekhouding", label: "Mijn boekhoudpakket", placeholder: "Naam van het pakket" },
  },
  {
    id: "w3-bonnen",
    week: 3,
    titel: "Maak één vaste plek voor bonnen",
    minuten: 10,
    waarom: "Je moet je administratie 7 jaar bewaren. Met één vaste plek vind je alles terug bij je aangifte of een vraag van de Belastingdienst.",
    stappen: [
      "Kies één plek: in je boekhoudpakket of in één digitale map.",
      "Spreek met jezelf af: elke bon direct erin, op de dag zelf.",
      "Zet je eerste bon erin, bijvoorbeeld die van je KvK-inschrijving.",
    ],
    knop: L.bewaren,
    bronnen: [L.bewaren],
    klaarAls: "De eerste bon staat erin.",
  },

  // ---------- Week 4: volledig uitgewerkt ----------
  {
    id: "w4-uren",
    week: 4,
    titel: "Begin met je urenregistratie",
    minuten: 15,
    waarom: `Voor het urencriterium telt ${bedrag("urencriterium")} per jaar, en meer tijd aan je onderneming dan aan ander werk. Je moet je uren kunnen aantonen.`,
    stappen: [
      "Kies hoe je je uren bijhoudt: in je boekhoudpakket, een app of een spreadsheet.",
      "Schrijf alle uren op, ook administratie, klanten zoeken en bijleren.",
      "Schrijf vandaag je eerste uren op.",
    ],
    knop: L.urencriterium,
    bronnen: [L.urencriterium],
    klaarAls: "Je eerste uren staan erin.",
    melding: (a) => (a.naast === "baan" ? "Naast een baan haal je het urencriterium vaak niet. Check bij de Belastingdienst wat dat voor jouw aftrekposten betekent." : null),
  },
  {
    id: "w4-reserveren",
    week: 4,
    titel: "Zet een automatische overboeking naar je belastingrekening",
    minuten: 15,
    waarom: "Reserveer een deel van je winst voor inkomstenbelasting en Zvw-bijdrage, en de btw los daarvan. Dan ligt het geld klaar als de aanslag komt.",
    stappen: [
      "Open de reserveringscalculator en vul je verwachte omzet en kosten in.",
      "Stel bij je bank een vaste maandelijkse overboeking in naar je belastingrekening.",
      "Noteer het bedrag hieronder.",
    ],
    knop: L.reserveren,
    bronnen: [L.reserveren, L.ibTarieven, L.zvw],
    klaarAls: "De overboeking loopt.",
    hulpmiddel: "reserveren",
    veld: { key: "reservering", label: "Bedrag per maand naar je belastingrekening", placeholder: "€ 600" },
  },
  {
    id: "w4-voorlopig",
    week: 4,
    titel: "Vraag een voorlopige aanslag aan",
    minuten: 15,
    waarom: "Zo betaal je je inkomstenbelasting en Zvw-bijdrage in maandelijkse delen, in plaats van in één keer achteraf.",
    stappen: [
      "Log in bij Mijn Belastingdienst met DigiD via de knop hieronder.",
      "Vul een schatting van je winst in. De uitkomst van de reserveringscalculator helpt daarbij.",
      "Verandert je winst? Pas de aanslag dan later aan.",
    ],
    knop: L.vaAanvragen,
    bronnen: [L.voorlopig],
    klaarAls: "De aanslag is aangevraagd.",
  },
  {
    id: "w4-deadlines",
    week: 4,
    titel: "Zet je btw-deadlines in je agenda",
    minuten: 10,
    waarom: "De btw-aangifte moet uiterlijk de laatste dag van de maand na elk kwartaal binnen zijn en betaald, ook als je niets omzette. Doe je mee aan de KOR, dan doe je geen gewone aangifte.",
    stappen: [
      "Zet vier herinneringen in je agenda: 30 april, 31 juli, 31 oktober en 31 januari.",
      "Zet er een week eerder een tweede herinnering bij om je administratie bij te werken.",
    ],
    knop: L.btwAangifte,
    bronnen: [L.btwAangifte, L.btwAangifteBd],
    klaarAls: "De deadlines staan in je agenda.",
  },

  // ---------- Week 5: volledig uitgewerkt ----------
  {
    id: "w5-aov",
    week: 5,
    titel: "Zet AOV, broodfonds en buffer naast elkaar",
    minuten: 20,
    waarom: "Als zzp'er heb je geen werkgever die doorbetaalt bij ziekte. De verplichte AOV is nog geen wet en heeft geen ingangsdatum. De keuze ligt nu bij jou.",
    stappen: [
      "Lees de stand van zaken bij het Ondernemersplein.",
      "Zet de drie opties naast elkaar: wat kost het per maand, hoe lang keert het uit, en vanaf wanneer?",
      "Kijk wat je buffer uit de tariefcalculator dekt.",
      "Schrijf je keuze hieronder op.",
    ],
    knop: L.aov,
    bronnen: [L.aov],
    klaarAls: "Je keuze is opgeschreven.",
    veld: { key: "aov", label: "Mijn keuze bij ziekte", opties: ["AOV", "Broodfonds", "Eigen buffer", "Een combinatie", "Nog aan het uitzoeken"] },
  },
  {
    id: "w5-avb",
    week: 5,
    titel: "Check of je een aansprakelijkheidsverzekering nodig hebt",
    minuten: 15,
    waarom: "Een bedrijfsaansprakelijkheidsverzekering is wettelijk niet verplicht. Maar een opdrachtgever of brancheorganisatie kan hem wel eisen, en schade bij een klant kan duur zijn.",
    stappen: [
      "Check wat je opdrachtgevers en je branche vragen.",
      "Bedenk wat er mis kan gaan bij je werk, en wat dat zou kosten.",
      "Check ook of je een beroepsaansprakelijkheidsverzekering nodig hebt, als je adviseert.",
    ],
    knop: L.avb,
    bronnen: [L.avb],
    klaarAls: "Je weet of je hem nodig hebt.",
  },
  {
    id: "w5-pensioen",
    week: 5,
    titel: "Noteer je jaarruimte voor pensioen",
    minuten: 15,
    waarom: "Als zzp'er bouw je zelf pensioen op. Met je jaarruimte zie je hoeveel je met belastingvoordeel mag inleggen. In 2027 mag je ook ongebruikte jaarruimte van 2017 tot en met 2026 gebruiken.",
    stappen: [
      "Lees hoe de jaarruimte werkt bij de Belastingdienst.",
      "Reken je jaarruimte uit met de rekenhulp van de Belastingdienst.",
      "Noteer voor jezelf hoeveel je wilt inleggen, en vergelijk dat met je buffer uit de tariefcalculator.",
    ],
    knop: L.lijfrente,
    bronnen: [L.lijfrente],
    klaarAls: "Je jaarruimte staat genoteerd.",
  },

  // ---------- Week 6: volledig uitgewerkt ----------
  {
    id: "w6-voorwaarden",
    week: 6,
    titel: "Stel algemene voorwaarden op",
    minuten: 20,
    waarom: "Je algemene voorwaarden gelden alleen als je klant ze vóór of bij het sluiten van de overeenkomst kon lezen. Deponeren bij de KvK is niet genoeg.",
    stappen: [
      "Kijk of je brancheorganisatie voorwaarden heeft die je mag gebruiken.",
      "Zet erin: betaaltermijn, aansprakelijkheid, annuleren en wat er gebeurt bij te laat betalen.",
      "Spreek af hoe je ze vóór elke opdracht deelt, bijvoorbeeld als bijlage bij je offerte.",
    ],
    knop: L.voorwaardenOpstellen,
    bronnen: [L.voorwaardenOpstellen, L.voorwaardenDelen],
    klaarAls: "Je voorwaarden staan klaar.",
  },
  {
    id: "w6-opdracht",
    week: 6,
    titel: "Maak een opdrachtbevestiging",
    minuten: 20,
    waarom: "Zo liggen de afspraken per opdracht vast: wat je doet, wanneer, voor welk bedrag en onder welke voorwaarden.",
    stappen: [
      "Zet erin: wie, wat, wanneer, tarief of vaste prijs, betaaltermijn en je algemene voorwaarden.",
      "Laat je klant de bevestiging akkoord geven, per mail is genoeg.",
      "Bewaar elke bevestiging bij je administratie.",
    ],
    bronnen: [L.voorwaardenDelen],
    klaarAls: "Je opdrachtbevestiging staat klaar.",
  },
  {
    id: "w6-dba",
    week: 6,
    titel: "Doe de check op de Wet DBA",
    minuten: 15,
    waarom: `De Belastingdienst handhaaft weer op schijnzelfstandigheid. Werk je voor bedrijven onder ${bedragJaar("dba_uurgrens")}, dan wordt een arbeidsovereenkomst vermoed.`,
    stappen: [
      "Lees wat de Rijksoverheid zegt over het rechtsvermoeden.",
      "Vergelijk met je minimumtarief uit week 1.",
      "Kijk ook naar hoe je werkt: bepaal je zelf hoe en wanneer, en heb je meerdere opdrachtgevers?",
    ],
    knop: L.rechtsvermoeden,
    bronnen: [L.rechtsvermoeden, L.dba],
    klaarAls: "Je weet waar je staat.",
    alleenAls: zakelijk,
  },
  {
    id: "w6-privacy",
    week: 6,
    titel: "Stel een privacyverklaring op",
    minuten: 20,
    waarom: "Verwerk je gegevens van klanten, zoals namen en mailadressen, dan leg je uit wat je ermee doet. Die uitleg zet je straks op je website.",
    stappen: [
      "Schrijf op welke gegevens je verzamelt, waarom, en hoe lang je ze bewaart.",
      "Volg de uitleg van het Ondernemersplein voor wat erin moet.",
      "Bewaar hem; in week 8 zet je hem op je website.",
    ],
    knop: L.privacy,
    bronnen: [L.privacy],
    klaarAls: "Je privacyverklaring staat klaar.",
  },

  // ---------- Week 7: volledig uitgewerkt ----------
  {
    id: "w7-factuur",
    week: 7,
    titel: "Maak een factuursjabloon",
    minuten: 20,
    waarom: "Een factuur moet aan vaste eisen voldoen. Stuur hem uiterlijk de 15e van de maand na de levering.",
    stappen: [
      "Zet erin: je naam en adres en die van je klant, je btw-id, je KvK-nummer, de factuurdatum en een doorlopend factuurnummer.",
      "Zet erbij: wat je leverde, wanneer, het bedrag zonder btw, het btw-tarief en het btw-bedrag.",
      "Doe je mee aan de KOR? Dan reken je geen btw en vermeld je dat er een vrijstelling geldt.",
      "Maak een proeffactuur en controleer hem met de lijst van de Belastingdienst.",
    ],
    knop: L.factuureisen,
    bronnen: [L.factuureisen, L.factuur4, L.korMeedoen],
    klaarAls: "Je hebt een proeffactuur gemaakt.",
  },
  {
    id: "w7-offerte",
    week: 7,
    titel: "Maak een offertesjabloon",
    minuten: 20,
    waarom: "Met vaste pakketten offreer je sneller, en je klant ziet meteen wat hij krijgt.",
    stappen: [
      "Beschrijf twee of drie pakketten, met je aanbodzin uit week 1 als basis.",
      "Reken elk pakket uit met je minimumtarief als ondergrens.",
      "Zet ze in één sjabloon, met een geldigheidsduur en je algemene voorwaarden als bijlage.",
    ],
    bronnen: [L.voorwaardenDelen],
    klaarAls: "Je offertesjabloon staat klaar.",
  },
  {
    id: "w7-betaalmails",
    week: 7,
    titel: "Zet je betaalmails klaar",
    minuten: 15,
    waarom: `Spreek je niets af met een zakelijke klant, dan geldt een betaaltermijn van 30 dagen. Betaalt die te laat, dan mag je minimaal ${bedrag("incasso_minimum")} incassokosten en de wettelijke handelsrente rekenen (${bedrag("handelsrente")} vanaf 1-1-2027).`,
    stappen: [
      "Schrijf drie korte mails: een vriendelijke herinnering, een tweede herinnering en een aanmaning.",
      "Bij particulieren stuur je eerst een gratis aanmaning voordat je incassokosten mag rekenen.",
      "Zet in je voorwaarden of op je factuur dat je rente rekent bij te laat betalen.",
    ],
    knop: L.incasso,
    bronnen: [L.incasso],
    klaarAls: "De drie mails staan klaar.",
  },

  // ---------- Week 8: volledig uitgewerkt ----------
  {
    id: "w8-logo",
    week: 8,
    titel: "Maak een eenvoudig logo",
    minuten: 20,
    waarom: "Een woordmerk in één kleur is genoeg, als het ook klein leesbaar is, bijvoorbeeld als profielfoto.",
    stappen: [
      "Kies een lettertype en één kleur.",
      "Zet je bedrijfsnaam erin en bekijk hem op telefoonformaat.",
      "Sla hem op als png met transparante achtergrond.",
    ],
    bronnen: [],
    klaarAls: "Je logo staat klaar.",
  },
  {
    id: "w8-website",
    week: 8,
    titel: "Zet een website van één pagina live",
    minuten: 20,
    waarom: "Met je aanbod, contact en privacyverklaring. Gebruik je cookies die niet strikt nodig zijn, zoals voor statistieken of advertenties, dan vraag je eerst toestemming.",
    stappen: [
      "Zet je aanbodzin uit week 1 bovenaan.",
      "Voeg toe: wat je doet, voor wie, hoe je contact opneemt, je KvK-nummer en je privacyverklaring.",
      "Zet hem live op je domein uit week 1 en noteer het adres hieronder.",
    ],
    knop: L.website,
    bronnen: [L.website, L.cookies],
    klaarAls: "Je site staat live.",
    veld: { key: "website", label: "Adres van je website", placeholder: "https://studionoord.nl" },
  },
  {
    id: "w8-google",
    week: 8,
    titel: "Maak je Google-bedrijfsprofiel",
    minuten: 15,
    waarom: "Zo vinden mensen je als ze zoeken op je beroep plus je plaats. Zet naam, adres en telefoon overal precies gelijk.",
    stappen: [
      "Maak het profiel aan met de knop hieronder.",
      "Gebruik precies dezelfde naam als bij de KvK en op je website.",
      "Werk je vanuit huis? Je kunt je adres verbergen en een werkgebied opgeven.",
    ],
    knop: L.google,
    bronnen: [L.gevonden],
    klaarAls: "Je profiel staat online.",
  },
  {
    id: "w8-social",
    week: 8,
    titel: "Zet je profiel op het kanaal van je klanten",
    minuten: 15,
    waarom: "Eén kanaal goed is beter dan vier half. Kies het kanaal waar je klanten al zitten.",
    stappen: [
      "Kies één kanaal: waar praten je klanten over hun probleem?",
      "Gebruik je aanbodzin als bio en je logo als profielfoto.",
      "Noteer het kanaal hieronder. In week 9 gebruik je het voor je eerste berichten.",
    ],
    bronnen: [],
    klaarAls: "Je profiel is af.",
    veld: { key: "kanaal", label: "Mijn kanaal", placeholder: "LinkedIn, Instagram, …" },
  },

  // ---------- Week 9 ----------
  { id: "w9-lijst", week: 9, titel: "Maak een lijst van vijftig mensen", minuten: 20, waarom: "Je eerste klanten komen bijna altijd uit je eigen netwerk.", stappen: ["Schrijf vijftig mensen op die je kent, of die iemand kennen."], bronnen: [], klaarAls: "De lijst staat." },
  { id: "w9-berichten", week: 9, titel: "Stuur tien persoonlijke berichten", minuten: 20, waarom: "Persoonlijk werkt beter dan een rondmail.", stappen: ["Gebruik de berichttekst als basis.", "Maak elk bericht persoonlijk."], bronnen: [], klaarAls: "Tien berichten zijn verstuurd." },
  { id: "w9-kennismaking", week: 9, titel: "Bied drie mensen een kennismaking aan", minuten: 15, waarom: "Een gesprek is de kortste weg naar een opdracht.", stappen: ["Bied een kennismaking of proefopdracht aan."], bronnen: [], klaarAls: "Minstens één gesprek staat gepland." },
  { id: "w9-review", week: 9, titel: "Vraag na elke opdracht om een review", minuten: 10, waarom: "Reviews helpen nieuwe klanten kiezen.", stappen: ["Zet het reviewverzoek klaar."], bronnen: [], klaarAls: "Je reviewverzoek staat klaar." },

  // ---------- Week 10 ----------
  { id: "w10-scheiden", week: 10, titel: "Scheid privé en zakelijk volledig", minuten: 15, waarom: "Betaal je inkomstenbelasting van je privérekening.", stappen: ["Check of alle zakelijke kosten via je zakelijke rekening gaan."], bronnen: [], klaarAls: "Privé en zakelijk zijn gescheiden." },
  { id: "w10-buffer", week: 10, titel: "Bouw een buffer op", minuten: 15, waarom: "Drie maanden vaste lasten geeft rust.", stappen: ["Bepaal je doel.", "Stel een automatische overboeking in."], bronnen: [], klaarAls: "Je buffer heeft een doel en een overboeking." },
  { id: "w10-cijfers", week: 10, titel: "Kijk je maandcijfers na", minuten: 20, waarom: "Omzet, kosten, uren en gereserveerde belasting op één rij.", stappen: ["Vul het maandoverzicht in."], bronnen: [], klaarAls: "Je maandoverzicht is ingevuld." },

  // ---------- Week 11 ----------
  { id: "w11-urencriterium", week: 11, titel: "Check of je het urencriterium haalt", minuten: 15, waarom: `Dat bepaalt de zelfstandigenaftrek (${bedragJaar("zelfstandigenaftrek")}) en de startersaftrek (${bedragJaar("startersaftrek")}).`, stappen: ["Tel je uren op en reken door naar een jaar."], knop: L.ondernemersaftrek, bronnen: [L.ondernemersaftrek], klaarAls: "Je weet of je het haalt." },
  { id: "w11-mkb", week: 11, titel: "Noteer de mkb-winstvrijstelling en de KIA", minuten: 15, waarom: `De mkb-winstvrijstelling is ${bedragJaar("mkb_winstvrijstelling")}. De grensbedragen van de KIA voor 2027 zijn nog niet gepubliceerd.`, stappen: ["Noteer wat voor jou geldt voor je aangifte."], knop: L.mkb, bronnen: [L.mkb, L.ondernemersaftrek], klaarAls: "Het staat genoteerd voor je aangifte." },
  { id: "w11-extra", week: 11, titel: "Alleen als het voor jou geldt: microkrediet of merk", minuten: 15, waarom: `Een merk bij BOIP kost ${bedrag("boip_merk")} voor één klasse en geldt 10 jaar in de Benelux.`, stappen: ["Sla over als het niet voor jou geldt."], knop: L.merkcheck, bronnen: [L.merk], klaarAls: "Je weet of het voor jou geldt." },

  // ---------- Week 12 ----------
  { id: "w12-aangifte", week: 12, titel: "Doe je btw-aangifte", minuten: 20, waarom: "Je eerste aangifte, met een stappenplan ernaast.", stappen: ["Log in bij Mijn Belastingdienst Zakelijk.", "Volg het stappenplan."], knop: L.mijnZakelijk, bronnen: [L.btwAangifteBd], klaarAls: "De aangifte is ingediend." },
  { id: "w12-review", week: 12, titel: "Bekijk je kwartaal", minuten: 20, waarom: "Haal je je minimumtarief, en passen je uren bij je omzet?", stappen: ["Vul de kwartaalreview in."], bronnen: [], klaarAls: "Je kwartaalreview is ingevuld." },
  { id: "w12-doelen", week: 12, titel: "Kies drie doelen voor het volgende kwartaal", minuten: 15, waarom: "Zo gaat het ritme door na week 12.", stappen: ["Stel je tarief en aanbod bij.", "Kies drie doelen."], bronnen: [], klaarAls: "Je plan voor het volgende kwartaal staat." },
];

/** Welke antwoorden uit de startcheck welke taken al afvinken. */
export const STARTCHECK_VINKT_AF: Record<string, string[]> = {
  naam: ["w1-naam"],
  domein: ["w1-domein"],
  kvk: ["w2-kvk"],
  btwid: ["w2-btwid", "w2-kor"],
  rekening: ["w3-rekening"],
  boekhouding: ["w3-boekhouding"],
  uren: ["w4-uren"],
  apart: ["w4-reserveren"],
  aov: ["w5-aov"],
  voorwaarden: ["w6-voorwaarden"],
  privacy: ["w6-privacy"],
  logo: ["w8-logo"],
  website: ["w8-website"],
  google: ["w8-google"],
  social: ["w8-social"],
};

export function takenVoor(a: Startcheck): Taak[] {
  return TAKEN.filter((t) => !t.alleenAls || t.alleenAls(a));
}

export function week(nr: number): Week {
  return WEKEN[Math.min(Math.max(nr, 1), 12) - 1];
}
