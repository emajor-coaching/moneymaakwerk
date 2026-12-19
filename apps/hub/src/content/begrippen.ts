// Begrippen die in taken en rekenhulpen terugkomen, in gewone taal.
// Feiten verwijzen naar een officiële bron; wat onze werkwijze is, staat er als werkwijze.

import { bedrag, bedragJaar } from "./bedragen";
import type { Link } from "./program";

export type Begrip = { term: string; uitleg: string; zoek: RegExp; bron?: Link };

export const BEGRIPPEN: Begrip[] = [
  {
    term: "Declarabele uren",
    zoek: /declarab/i,
    uitleg: "De uren die je aan een klant factureert. Administratie, klanten zoeken, offertes maken en reizen zijn ook werk, maar die betaalt niemand direct. Je tarief moet die uren dus meedragen.",
  },
  {
    term: "Zakelijke kosten",
    zoek: /zakelijke kosten/i,
    uitleg: "Alles wat je uitgeeft omdat je onderneemt: software, telefoon, verzekeringen, opleiding, materiaal, reiskosten, een boekhoudpakket. Ze gaan van je omzet af voordat er winst overblijft.",
  },
  {
    term: "Minimumtarief",
    zoek: /minimumtarief/i,
    uitleg: "Het laagste uurtarief waarbij je je kosten, je buffer en je inkomen haalt. Je vraagt meestal meer, maar nooit minder. Het is een ondergrens voor jezelf, geen prijs op je site.",
  },
  {
    term: "Exclusief btw",
    zoek: /exclusief btw|excl\. btw/i,
    uitleg: "Het bedrag zonder btw. De btw reken je erbovenop en draag je af aan de Belastingdienst, behalve als je de KOR gebruikt. Btw is dus nooit je inkomen.",
  },
  {
    term: "Inkomstenbelasting",
    zoek: /inkomstenbelasting/i,
    uitleg: "Belasting over je winst en ander inkomen, in schijven. In 2027 is het 35,84% tot € 39.337, 38,02% tot € 80.819 en daarboven 49,50%. Aftrekposten en heffingskortingen maken wat je echt betaalt lager.",
    bron: { label: "Belastingdienst, tarieven", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/werk-en-inkomen/content/hoeveel-inkomstenbelasting-betalen" },
  },
  {
    term: "Zvw-bijdrage",
    zoek: /zvw/i,
    uitleg: "De inkomensafhankelijke bijdrage voor de zorgverzekeringswet. Als ondernemer betaal je die zelf: in 2027 is het 5,02% tot € 82.543. Dit staat los van je premie voor de zorgverzekering.",
    bron: { label: "Belastingdienst, Zvw 2027", url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/inkomensafhankelijke_bijdrage_zorgverzekeringswet" },
  },
  {
    term: "Buffer",
    zoek: /buffer/i,
    uitleg: "Geld voor maanden zonder inkomen, zoals bij ziekte of een stil seizoen. Als zzp'er heb je geen werkgever die doorbetaalt. Onze werkwijze is drie maanden vaste lasten; dat is een keuze, geen regel.",
  },
  {
    term: "Jaarruimte",
    zoek: /jaarruimte/i,
    uitleg: "Het bedrag dat je per jaar voor je pensioen opzij mag zetten met belastingvoordeel, bijvoorbeeld in een lijfrente. Hoeveel dat is, hangt af van je inkomen.",
    bron: { label: "Belastingdienst, lijfrentepremies aftrekken", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/werk_en_inkomen/lijfrente/aftrekken-lijfrentepremies/aftrekken-lijfrentepremies" },
  },
  {
    term: "Btw-id",
    zoek: /btw-id/i,
    uitleg: "Je btw-identificatienummer, zoals NL000000000B01. Dit nummer zet je op facturen en je website. Het bevat je BSN niet.",
    bron: { label: "Ondernemersplein, 2 btw-nummers", url: "https://ondernemersplein.overheid.nl/eenmanszaken-2-nummers-voor-de-btw/" },
  },
  {
    term: "Omzetbelastingnummer",
    zoek: /omzetbelastingnummer/i,
    uitleg: "Je tweede btw-nummer, alleen voor contact met de Belastingdienst. Er zit je BSN in, dus het hoort niet op facturen of je website.",
    bron: { label: "Ondernemersplein, 2 btw-nummers", url: "https://ondernemersplein.overheid.nl/eenmanszaken-2-nummers-voor-de-btw/" },
  },
  {
    term: "KOR",
    zoek: /\bKOR\b|kleineondernemersregeling/,
    uitleg: `De kleineondernemersregeling. Blijft je omzet onder ${bedrag("kor_grens")} per jaar, dan kun je kiezen geen btw te rekenen. Je krijgt dan ook geen btw terug op wat je koopt.`,
    bron: { label: "Belastingdienst, KOR aanmelden", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/aanmelden-kor" },
  },
  {
    term: "Urencriterium",
    zoek: /urencriterium/i,
    uitleg: `Minstens ${bedrag("urencriterium")} per jaar aan je onderneming werken, en meer dan aan ander werk. Haal je het, dan heb je recht op de zelfstandigenaftrek en de startersaftrek.`,
    bron: { label: "Belastingdienst, urencriterium", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/voorwaarden_urencriterium" },
  },
  {
    term: "Voorlopige aanslag",
    zoek: /voorlopige aanslag/i,
    uitleg: "Je betaalt je inkomstenbelasting en Zvw-bijdrage in maandelijkse delen, op basis van een schatting van je winst. Zo komt er achteraf geen grote rekening.",
    bron: { label: "Belastingdienst, voorlopige aanslag", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/waarom-zou-ik-een-voorlopige-aanslag-aanvragen" },
  },
  {
    term: "Rechtsvermoeden",
    zoek: /rechtsvermoeden|arbeidsovereenkomst vermoed/i,
    uitleg: `Werk je voor een bedrijf onder ${bedragJaar("dba_uurgrens")}, dan wordt aangenomen dat het eigenlijk een dienstverband is, tenzij het tegendeel blijkt. Je tarief is dus ook een juridische keuze.`,
    bron: { label: "Rijksoverheid, rechtsvermoeden", url: "https://www.rijksoverheid.nl/themas/werk/zelfstandigen-zonder-personeel-zzp/rechtsvermoeden-arbeidsovereenkomst-op-basis-van-uurtarief" },
  },
  {
    term: "AOV",
    zoek: /\bAOV\b/,
    uitleg: "Arbeidsongeschiktheidsverzekering: een uitkering als je langdurig niet kunt werken. Voor zzp'ers nu niet verplicht; het wetsvoorstel heeft nog geen ingangsdatum.",
    bron: { label: "Ondernemersplein, verplichte AOV", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/zelfstandigen-verplicht-verzekerd-tegen-arbeidsongeschiktheid/" },
  },
  {
    term: "Broodfonds",
    zoek: /broodfonds/i,
    uitleg: "Een groep ondernemers die elkaar bij ziekte een tijd lang een schenking geven. Je legt elke maand zelf een bedrag in.",
  },
  {
    term: "Handelsnaam",
    zoek: /handelsnaam|bedrijfsnaam/i,
    uitleg: "De naam waaronder je bedrijf naar buiten treedt. Die staat in het handelsregister van de KvK. Een merk is iets anders: dat beschermt je naam voor producten of diensten en registreer je bij BOIP.",
    bron: { label: "KvK, handelsnaam en merknaam", url: "https://www.kvk.nl/starten/wat-is-het-verschil-tussen-handelsnaam-en-merknaam/" },
  },
  {
    term: "Mkb-winstvrijstelling",
    zoek: /mkb-winstvrijstelling/i,
    uitleg: `Een deel van je winst waarover je geen inkomstenbelasting betaalt: ${bedragJaar("mkb_winstvrijstelling")}. Geldt voor iedereen die ondernemer is voor de inkomstenbelasting, ook zonder urencriterium.`,
    bron: { label: "Belastingdienst, ondernemersaftrek 2027", url: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek" },
  },
];

export const begrip = (term: string) => BEGRIPPEN.find((b) => b.term === term);

/** Begrippen die in een stuk tekst voorkomen, in de volgorde van de lijst. */
export const begrippenIn = (...teksten: string[]) => {
  const t = teksten.join(" ");
  return BEGRIPPEN.filter((b) => b.zoek.test(t));
};
