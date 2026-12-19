// Uitleg bij de externe tools waar een taakknop naartoe gaat: wat de tool doet, wat je ermee krijgt en waar je op let.
// Gekoppeld op url, zodat de uitleg overal verschijnt waar dezelfde tool terugkomt.

export type ToolUitleg = { wat: string; letOp: string[] };

export const TOOL_UITLEG: Record<string, ToolUitleg> = {
  "https://www.belastingdienst.nl/ondernemerscheck": {
    wat: "Een anonieme vragenlijst van de Belastingdienst. Je hoeft niet in te loggen. Aan het eind zie je of je voor de inkomstenbelasting waarschijnlijk ondernemer bent.",
    letOp: [
      "De uitkomst is een indicatie, geen besluit. De Belastingdienst beoordeelt het pas echt bij je aangifte.",
      "Beantwoord de vragen voor hoe je het komende jaar gaat werken, niet hoe het vandaag is.",
      "Twijfelgeval? Bel de BelastingTelefoon of bekijk de uitleg bij de check.",
    ],
  },
  "https://www.kvk.nl/starten/naamchecker/tool/#/nl": {
    wat: "De Naamchecker van de KvK zoekt in één keer in het handelsregister en in het merkenregister van BOIP naar namen die op de jouwe lijken.",
    letOp: [
      "Geen treffer betekent niet dat je naam vrij is van elk risico. Of een naam botst, hangt ook af van je branche en regio.",
      "Een naam die lijkt op een geregistreerd merk kan ook een probleem zijn, niet alleen een exacte match.",
      "Een handelsnaam leg je vast met je KvK-inschrijving. Een merk is een aparte registratie bij BOIP.",
    ],
  },
  "https://www.sidn.nl/whois/": {
    wat: "De whois van SIDN, de beheerder van .nl. Je ziet direct of een .nl-domein nog vrij is.",
    letOp: [
      "SIDN registreert zelf geen domeinen. Dat doe je bij een registrar of hostingpartij naar keuze.",
      "Check ook de varianten: met en zonder streepje, en de .com als je ook buiten Nederland werkt.",
      "Zet het domein op je eigen naam, niet op die van een webbouwer.",
    ],
  },
  "https://www.kvk.nl/mijninschrijvingen/": {
    wat: "Hier schrijf je je eenmanszaak online in bij de KvK. Je logt in met DigiD.",
    letOp: [
      "Houd je bedrijfsnaam, je adres en een korte omschrijving van je activiteiten bij de hand.",
      "Je betaalt een eenmalige inschrijfvergoeding.",
      "Je btw-nummers krijg je daarna per post van de Belastingdienst.",
    ],
  },
  "https://mijnzakelijk.belastingdienst.nl/onp": {
    wat: "Mijn Belastingdienst Zakelijk: de omgeving voor je btw. Als eenmanszaak log je in met DigiD.",
    letOp: [
      "Hier vind je je btw-id, doe je je btw-aangifte en meld je je aan of af voor de KOR.",
      "Zet alleen je btw-id op facturen en je website, nooit je omzetbelastingnummer.",
    ],
  },
  "https://mijn.belastingdienst.nl/mbd-pmb/pmb.html?dl=inkomstenbelasting&tab=va": {
    wat: "In Mijn Belastingdienst (privé, met DigiD) vraag je een voorlopige aanslag inkomstenbelasting aan. Je geeft een schatting van je winst op.",
    letOp: [
      "Een schatting is genoeg. Je kunt hem later aanpassen als je winst anders uitvalt.",
      "Je betaalt dan in maandelijkse termijnen, in plaats van achteraf in één keer.",
    ],
  },
  "https://www.google.com/business/": {
    wat: "Google Bedrijfsprofiel: je gratis vermelding in Google Zoeken en Maps, met je openingstijden, contact en reviews.",
    letOp: [
      "Google vraagt je je bedrijf te verifiëren, bijvoorbeeld met een code of een korte video.",
      "Werk je vanuit huis? Je kunt je adres verbergen en een werkgebied opgeven.",
      "Gebruik precies dezelfde naam, hetzelfde adres en telefoonnummer als bij de KvK en op je website.",
    ],
  },
  "https://www.boip.int/nl/merkcheck": {
    wat: "De Merkcheck van BOIP zoekt in het merkenregister voor de Benelux.",
    letOp: [
      "Kijk ook naar merken die lijken op je naam, in dezelfde soort producten of diensten.",
      "Een merk registreren kost geld en geldt per klasse. De taak noemt het bedrag en de bron.",
    ],
  },
};
