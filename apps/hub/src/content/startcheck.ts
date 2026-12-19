// De zes vragen van de startcheck. Gelijk aan de startcheck op de salespagina,
// zodat antwoorden van de site straks één-op-één in de hub passen.

export type Optie = [waarde: string, tekst: string];
export type Vraag = { key: "beroep" | "fase" | "naast" | "admin" | "merk" | "klant" | "zorg"; type: "radio" | "checkbox"; opties: Optie[] };

export const OPTIES: Record<Vraag["key"], Vraag> = {
  beroep: { key: "beroep", type: "radio", opties: [["zorg", "Zorg en welzijn"], ["coach", "Coaching en training"], ["creatief", "Creatief en media"], ["bouw", "Bouw, techniek en klussen"], ["it", "IT en advies"], ["anders", "Iets anders"]] },
  fase: { key: "fase", type: "radio", opties: [["orient", "Ik oriënteer me nog"], ["binnen3", "Ik start binnen drie maanden"], ["net", "Net gestart, korter dan een half jaar"], ["langer", "Langer bezig, ik wil het op orde"]] },
  naast: { key: "naast", type: "radio", opties: [["baan", "Ik houd (deels) mijn baan"], ["fulltime", "Ik ga fulltime voor mezelf"], ["uitkering", "Ik start vanuit een uitkering"]] },
  admin: { key: "admin", type: "checkbox", opties: [["kvk", "Ingeschreven bij de KvK"], ["btwid", "Btw-id gevonden en KOR-keuze gemaakt"], ["rekening", "Zakelijke rekening geopend"], ["boekhouding", "Boekhoudpakket gekozen"], ["uren", "Ik houd mijn uren bij"], ["apart", "Ik zet geld apart voor belasting"], ["aov", "Keuze gemaakt over arbeidsongeschiktheid"], ["voorwaarden", "Algemene voorwaarden klaar"]] },
  merk: { key: "merk", type: "checkbox", opties: [["naam", "Naam gecheckt bij de KvK en BOIP"], ["domein", "Domeinnaam geregistreerd"], ["logo", "Logo"], ["website", "Website"], ["google", "Google-bedrijfsprofiel"], ["privacy", "Privacyverklaring"], ["social", "Actief op één social kanaal"]] },
  klant: { key: "klant", type: "radio", opties: [["bedrijven", "Vooral bedrijven"], ["particulieren", "Vooral particulieren"], ["beide", "Allebei"]] },
  zorg: { key: "zorg", type: "radio", opties: [["belasting", "Belasting en wat ik apart moet zetten"], ["admin", "Mijn administratie"], ["klanten", "Genoeg klanten vinden"], ["verzekering", "Verzekeringen en ziek worden"], ["prijs", "Wat ik moet vragen"], ["regels", "Regels zoals Wet DBA"]] },
};

export const STAPPEN: { titel: string; hint: string; vragen: Vraag["key"][]; sub?: string }[] = [
  { titel: "Wat voor werk ga je doen?", hint: "Kies wat het meest in de buurt komt.", vragen: ["beroep"] },
  { titel: "Waar sta je nu?", hint: "Zo weten we of je bij week 1 begint of verderop.", vragen: ["fase", "naast"], sub: "En daarnaast?" },
  { titel: "Wat heb je al geregeld?", hint: "Vink alles aan wat klaar is. Dat hoef je straks niet meer te doen.", vragen: ["admin"] },
  { titel: "Hoe staat het met je merk en marketing?", hint: "Ook hier: vink aan wat er al is.", vragen: ["merk", "klant"], sub: "Voor wie werk je vooral?" },
  { titel: "Waar lig je het meest wakker van?", hint: "Daar leggen we in je overzicht de nadruk op.", vragen: ["zorg"] },
];

export const ZORG_TEKST: Record<string, string> = {
  belasting: "Week 4 is voor jou de belangrijkste: daar regel je je belastingrekening en voorlopige aanslag.",
  admin: "Week 3 haalt de meeste stress weg: één pakket, gekoppeld aan je bank, en een vaste plek voor bonnen.",
  klanten: "In week 1 scherp je je aanbod en in week 8 en 9 zorg je dat klanten je vinden.",
  verzekering: "In week 5 zet je AOV, broodfonds en een eigen buffer naast elkaar.",
  prijs: "In week 1 reken je je minimumtarief uit, met je eigen getallen.",
  regels: "In week 6 leg je je voorwaarden en opdrachten vast, en check je de Wet DBA.",
};
