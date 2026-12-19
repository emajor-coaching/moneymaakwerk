// De inhoud van het programma: 12 weken, elke taak in hetzelfde format.
// Fase 1b: deze inhoud verhuist naar de database (tabellen weeks en tasks, zie supabase/migrations),
// zodat hij zonder programmeren aan te passen is. De vorm hieronder is gelijk aan die tabellen.

import { bedrag, bedragJaar } from "./bedragen";
import type { Startcheck } from "../lib/types";

export type Link = { label: string; url: string };

export type BedrijfVeld = "aanbod" | "naam" | "domein" | "tarief" | "ondernemerscheck" | "kvk" | "btwid" | "kor";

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
  hulpmiddel?: "aanbod" | "tarief";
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
  { nr: 4, titel: "Belasting zonder verrassingen", doel: "Er staat geld klaar voor de belasting en je mist geen deadline.", klaarAls: "De overboeking loopt, de aanslag is aangevraagd en de deadlines staan in je agenda.", sjabloon: "Reserveringscalculator en agenda-export" },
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

  // ---------- Week 2 ----------
  {
    id: "w2-kvk",
    week: 2,
    titel: "Schrijf je in bij de KvK",
    minuten: 20,
    waarom: "Met je inschrijving krijg je je KvK-nummer en je btw-nummers.",
    stappen: ["Maak een afspraak of schrijf je online in.", `Betaal de eenmalige inschrijfvergoeding van ${bedragJaar("kvk_inschrijving")}.`, "Noteer je KvK-nummer."],
    knop: L.kvkOnline,
    bronnen: [L.inschrijven, L.inschrijfvergoeding],
    klaarAls: "Je KvK-nummer staat genoteerd.",
    veld: { key: "kvk", label: "KvK-nummer", placeholder: "12345678" },
  },
  {
    id: "w2-btwid",
    week: 2,
    titel: "Zoek je btw-id op",
    minuten: 10,
    waarom: "Alleen je btw-id hoort op facturen en je website. Je omzetbelastingnummer bevat je BSN.",
    stappen: ["Zoek je btw-id op in de brief van de Belastingdienst, of log in bij Mijn Belastingdienst Zakelijk.", "Noteer alleen het btw-id, niet je omzetbelastingnummer."],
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
    waarom: `Onder ${bedrag("kor_grens")} omzet per jaar kun je de kleineondernemersregeling kiezen. Je rekent dan geen btw, maar je krijgt ook geen btw terug.`,
    stappen: ["Reken uit wat je misloopt aan btw-aftrek.", "Doe je mee? Meld je minstens 4 weken vooraf aan in Mijn Belastingdienst Zakelijk.", "Afmelden kan, maar daarna mag je de rest van dat jaar en het hele volgende jaar niet meer meedoen."],
    knop: L.mijnZakelijk,
    bronnen: [L.korAan, L.korAf],
    klaarAls: "Je KOR-keuze is gemaakt en genoteerd.",
    veld: { key: "kor", label: "Jouw keuze", opties: ["Ik doe mee aan de KOR", "Ik doe niet mee", "Nog aan het uitzoeken"] },
  },
  {
    id: "w2-nevenwerk",
    week: 2,
    titel: "Check of je contract nevenwerk toestaat",
    minuten: 10,
    waarom: "Veel arbeidscontracten zeggen iets over werk naast je baan.",
    stappen: ["Zoek in je contract of personeelsgids naar nevenwerkzaamheden.", "Vraag zo nodig toestemming aan je werkgever."],
    bronnen: [],
    klaarAls: "Je weet of je mag starten naast je baan.",
    alleenAls: (a) => a.naast === "baan",
  },
  {
    id: "w2-bbz",
    week: 2,
    titel: "Vraag je gemeente naar het Bbz",
    minuten: 15,
    waarom: "Vanuit de bijstand kun je met het Bbz starten. Bedrijfskapitaal is een rentedragende lening.",
    stappen: ["Neem contact op met je gemeente.", `Vraag naar de voorwaarden. De lening voor bedrijfskapitaal is in 2027 maximaal ${bedrag("bbz_kapitaal")}.`],
    knop: L.bbz,
    bronnen: [L.bbz, L.bbzKapitaal],
    klaarAls: "Je hebt een afspraak of antwoord van je gemeente.",
    alleenAls: (a) => a.naast === "uitkering",
  },

  // ---------- Week 3 ----------
  { id: "w3-rekening", week: 3, titel: "Open een zakelijke rekening en een belastingrekening", minuten: 20, waarom: "Zakelijk en privé gescheiden maakt je administratie en je belasting veel eenvoudiger.", stappen: ["Open een zakelijke rekening.", "Open daarnaast een spaarrekening alleen voor belasting."], bronnen: [], klaarAls: "Beide rekeningen zijn open." },
  { id: "w3-boekhouding", week: 3, titel: "Kies één boekhoudpakket en koppel je bank", minuten: 20, waarom: "Met een gekoppelde bank komen je transacties vanzelf binnen.", stappen: ["Kies één pakket.", "Koppel je zakelijke rekening."], bronnen: [], klaarAls: "Je bank is gekoppeld." },
  { id: "w3-bonnen", week: 3, titel: "Maak één vaste plek voor bonnen", minuten: 10, waarom: "Je administratie moet je 7 jaar bewaren.", stappen: ["Kies één plek, digitaal of in je pakket.", "Zet je eerste bon erin."], knop: L.bewaren, bronnen: [L.bewaren], klaarAls: "De eerste bon staat erin." },

  // ---------- Week 4 ----------
  { id: "w4-uren", week: 4, titel: "Begin met je urenregistratie", minuten: 15, waarom: `Voor het urencriterium telt ${bedrag("urencriterium")} per jaar, en meer tijd aan je onderneming dan aan ander werk.`, stappen: ["Kies hoe je je uren bijhoudt.", "Schrijf vandaag je eerste uren op."], knop: L.urencriterium, bronnen: [L.urencriterium], klaarAls: "Je eerste uren staan erin.", melding: (a) => (a.naast === "baan" ? "Naast een baan haal je het urencriterium vaak niet. Check bij de Belastingdienst wat dat voor jouw aftrekposten betekent." : null) },
  { id: "w4-reserveren", week: 4, titel: "Zet een automatische overboeking naar je belastingrekening", minuten: 15, waarom: "Reserveer een deel van je winst voor inkomstenbelasting en Zvw-bijdrage, en de btw los daarvan.", stappen: ["Bereken je bedrag met de reserveringscalculator (komt in fase 2).", "Stel een vaste overboeking in."], knop: L.reserveren, bronnen: [L.reserveren], klaarAls: "De overboeking loopt." },
  { id: "w4-voorlopig", week: 4, titel: "Vraag een voorlopige aanslag aan", minuten: 15, waarom: "Zo betaal je je belasting in delen, in plaats van in één keer achteraf.", stappen: ["Log in bij Mijn Belastingdienst.", "Vraag de voorlopige aanslag aan met een schatting van je winst."], knop: L.vaAanvragen, bronnen: [L.voorlopig], klaarAls: "De aanslag is aangevraagd." },
  { id: "w4-deadlines", week: 4, titel: "Zet je btw-deadlines in je agenda", minuten: 10, waarom: "De btw-aangifte moet uiterlijk de laatste dag van de maand na elk kwartaal binnen zijn, ook als je niets omzette.", stappen: ["Zet vier herinneringen in je agenda."], knop: L.btwAangifte, bronnen: [L.btwAangifte, L.btwAangifteBd], klaarAls: "De deadlines staan in je agenda." },

  // ---------- Week 5 ----------
  { id: "w5-aov", week: 5, titel: "Zet AOV, broodfonds en buffer naast elkaar", minuten: 20, waarom: "De verplichte AOV is nog geen wet en heeft geen ingangsdatum. De keuze ligt nu bij jou.", stappen: ["Lees de stand van zaken.", "Zet de drie opties naast elkaar.", "Schrijf je keuze op."], knop: L.aov, bronnen: [L.aov], klaarAls: "Je keuze is opgeschreven." },
  { id: "w5-avb", week: 5, titel: "Check of je een aansprakelijkheidsverzekering nodig hebt", minuten: 15, waarom: "Wettelijk niet verplicht, maar een opdrachtgever of brancheorganisatie kan hem eisen.", stappen: ["Check wat je opdrachtgevers en branche vragen."], knop: L.avb, bronnen: [L.avb], klaarAls: "Je weet of je hem nodig hebt." },
  { id: "w5-pensioen", week: 5, titel: "Noteer je jaarruimte voor pensioen", minuten: 15, waarom: "In 2027 mag je ook ongebruikte jaarruimte van 2017 tot en met 2026 gebruiken.", stappen: ["Bekijk hoe de jaarruimte werkt.", "Noteer je ruimte."], knop: L.lijfrente, bronnen: [L.lijfrente], klaarAls: "Je jaarruimte staat genoteerd." },

  // ---------- Week 6 ----------
  { id: "w6-voorwaarden", week: 6, titel: "Stel algemene voorwaarden op", minuten: 20, waarom: "Je klant moet ze vóór de overeenkomst kunnen lezen. Deponeren bij de KvK is niet genoeg.", stappen: ["Stel je voorwaarden op.", "Spreek af hoe je ze vóór elke opdracht deelt."], knop: L.voorwaardenOpstellen, bronnen: [L.voorwaardenOpstellen, L.voorwaardenDelen], klaarAls: "Je voorwaarden staan klaar." },
  { id: "w6-opdracht", week: 6, titel: "Maak een opdrachtbevestiging", minuten: 20, waarom: "Zo liggen de afspraken per opdracht vast.", stappen: ["Gebruik het sjabloon (komt in fase 2)."], bronnen: [], klaarAls: "Je opdrachtbevestiging staat klaar." },
  { id: "w6-dba", week: 6, titel: "Doe de check op de Wet DBA", minuten: 15, waarom: `Werk je voor meerdere opdrachtgevers, en ligt je tarief bij bedrijven boven ${bedrag("dba_uurgrens")}?`, stappen: ["Lees wat de Rijksoverheid zegt over het rechtsvermoeden.", "Vergelijk met je minimumtarief uit week 1."], knop: L.rechtsvermoeden, bronnen: [L.rechtsvermoeden, L.dba], klaarAls: "Je weet waar je staat.", alleenAls: zakelijk },
  { id: "w6-privacy", week: 6, titel: "Stel een privacyverklaring op", minuten: 20, waarom: "Verwerk je gegevens van klanten, dan leg je uit wat je ermee doet.", stappen: ["Volg de uitleg van het Ondernemersplein."], knop: L.privacy, bronnen: [L.privacy], klaarAls: "Je privacyverklaring staat klaar." },

  // ---------- Week 7 ----------
  { id: "w7-factuur", week: 7, titel: "Maak een factuursjabloon", minuten: 20, waarom: "Een factuur moet aan vaste eisen voldoen. Stuur hem uiterlijk de 15e van de maand na de levering.", stappen: ["Zet erin: doorlopend nummer, je btw-id, het tarief en beide volledige adressen.", "Vermeld de KOR als je die gebruikt."], knop: L.factuur4, bronnen: [L.factuureisen, L.factuur4], klaarAls: "Je hebt een proeffactuur gemaakt." },
  { id: "w7-offerte", week: 7, titel: "Maak een offertesjabloon", minuten: 20, waarom: "Met vaste pakketten offreer je sneller.", stappen: ["Beschrijf je pakketten.", "Zet ze in één sjabloon."], bronnen: [], klaarAls: "Je offertesjabloon staat klaar." },
  { id: "w7-betaalmails", week: 7, titel: "Zet je betaalmails klaar", minuten: 15, waarom: `Betaalt een zakelijke klant te laat, dan mag je minimaal ${bedrag("incasso_minimum")} incassokosten en de handelsrente rekenen (${bedrag("handelsrente")} vanaf 1-1-2027).`, stappen: ["Schrijf een betaaltermijn, een herinnering en een aanmaning."], knop: L.incasso, bronnen: [L.incasso], klaarAls: "De drie mails staan klaar." },

  // ---------- Week 8 ----------
  { id: "w8-logo", week: 8, titel: "Maak een eenvoudig logo", minuten: 20, waarom: "Een woordmerk in één kleur is genoeg, als het ook klein leesbaar is.", stappen: ["Kies een lettertype en één kleur."], bronnen: [], klaarAls: "Je logo staat klaar." },
  { id: "w8-website", week: 8, titel: "Zet een website van één pagina live", minuten: 20, waarom: "Met je aanbod, contact en privacyverklaring. Geen privacygevoelige cookies zonder toestemming.", stappen: ["Gebruik je aanbodzin uit week 1.", "Zet je privacyverklaring erbij."], knop: L.website, bronnen: [L.website, L.cookies], klaarAls: "Je site staat live." },
  { id: "w8-google", week: 8, titel: "Maak je Google-bedrijfsprofiel", minuten: 15, waarom: "Zet naam, adres en telefoon overal precies gelijk.", stappen: ["Maak het profiel aan.", "Check of je gegevens overal gelijk zijn."], knop: L.google, bronnen: [L.gevonden], klaarAls: "Je profiel staat online." },
  { id: "w8-social", week: 8, titel: "Zet je profiel op het kanaal van je klanten", minuten: 15, waarom: "Eén kanaal goed is beter dan vier half.", stappen: ["Kies LinkedIn of het kanaal waar je klanten zitten.", "Gebruik je aanbodzin als bio."], bronnen: [], klaarAls: "Je profiel is af." },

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
