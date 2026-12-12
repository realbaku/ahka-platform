/**
 * ALLE TEKSTEN VAN DE SITE
 * ------------------------
 * Je mag hier alleen de tekst TUSSEN de aanhalingstekens "..." aanpassen.
 * Laat de woorden vóór de dubbele punt (zoals `titel:`) en de komma's staan.
 * Wil je een aanhalingsteken in je tekst? Gebruik dan ‘ of ’.
 * Schrijf op B1-niveau: korte zinnen, je/jij, geen moeilijke woorden.
 */
export const teksten = {
  algemeen: {
    inloggen: "Inloggen",
    uitloggen: "Uitloggen",
    dashboard: "Mijn overzicht",
    profiel: "Mijn profiel",
    account: "Account",
    opslaan: "Opslaan",
    opgeslagen: "Opgeslagen",
    bezig: "Even geduld…",
    binnenkort: "Binnenkort",
    gratisZonderAccount: "Gratis, zonder account",
    naarHoofdinhoud: "Naar de inhoud",
  },

  modules: {
    "sollicitatie-kit": {
      naam: "Sollicitatie-kit",
      kort: "Vul je profiel één keer in. Maak daarna een cv op maat, een motivatiebrief en je LinkedIn-tekst.",
      actie: "Maak je cv",
    },
    abonnementen: {
      naam: "Abonnementen-opruimer",
      kort: "Kies het bestand van je bank. Het blijft op je telefoon. Je ziet meteen wat je per jaar kwijt bent aan abonnementen.",
      actie: "Check je abonnementen",
    },
    loonstrook: {
      naam: "Loonstrook-uitlegger",
      kort: "Snap elke regel op je loonstrook. En zie of er iets niet klopt.",
      actie: "Leg mijn loonstrook uit",
    },
    meldingen: {
      naam: "Meldingen",
      kort: "Een mailtje op tijd: voor vacatures, opzeggen, proefperiodes en deadlines.",
      actie: "Zet meldingen aan",
    },
  },

  home: {
    label: "Voor mbo, bbl en je eerste baan",
    titel: "Papierwerk voor werk en geld.",
    titelAccent: "Gewoon geregeld.",
    intro: "Maak een cv dat past bij de vacature. Zie welke abonnementen je elke maand betaalt. Snel, in gewone taal.",
    knop: "Begin gratis",
    onderKnop: "Geen betaalgegevens nodig",
    // Voorbeeldkaart in de bovenkant van de pagina. Bedragen in centen (1399 = € 13,99).
    voorbeeldTitel: "Voorbeeld: jouw abonnementen",
    voorbeeldRegels: [
      { naam: "Streamingdienst", centenPerMaand: 1399 },
      { naam: "Sportschool", centenPerMaand: 2499 },
      { naam: "Muziek-app", centenPerMaand: 1199 },
    ],
    voorbeeldPerMaand: "/mnd",
    voorbeeldPerJaar: "Per jaar",
    modulesTitel: "Wat kun je doen?",
    prijsTitel: "Wat kost het?",
    privacyTitel: "Jouw gegevens blijven van jou",
    privacyTekst: "We bewaren zo weinig mogelijk. Je bankbestand gaat nooit naar ons. Je kunt alles downloaden of wissen met één knop.",
    faqTitel: "Vragen",
  },

  // {aantal} wordt automatisch ingevuld vanuit de instellingen. Laat {aantal} staan.
  // Regels over meldingen verschijnen pas als Meldingen live is.
  prijzen: {
    gratisNaam: "Gratis",
    gratisAi: "Elke AI-tool {aantal} keer per maand",
    gratisMeldingen: "{aantal} meldingen",
    abonnementenGratis: "Abonnementen-opruimer altijd gratis",
    proNaam: "Pro",
    proAi: "{aantal} keer AI per maand, voor alle tools samen",
    proMeldingen: "Onbeperkt meldingen",
    proOpzeggen: "Opzeggen met 2 klikken",
    perMaand: "/maand",
    inclBtw: "Prijs incl. btw.",
    geenVerborgenKosten: "Geen verborgen kosten.",
  },

  faq: [
    {
      vraag: "Is het echt gratis?",
      antwoord: "Ja. Met een gratis account gebruik je elke AI-tool 1 keer per maand. De abonnementen-opruimer is altijd gratis, ook zonder account.",
    },
    {
      vraag: "Hoe zeg ik Pro op?",
      antwoord: "Op je accountpagina. Met 2 klikken ben je klaar. Je krijgt een mail als bevestiging.",
    },
    {
      vraag: "Wat doen jullie met mijn gegevens?",
      antwoord: "We bewaren zo weinig mogelijk. Je bankbestand lezen we alleen op je eigen telefoon of computer. Je kunt je gegevens altijd downloaden of wissen.",
    },
    {
      vraag: "Vanaf welke leeftijd kan ik meedoen?",
      antwoord: "Vanaf 16 jaar.",
    },
  ],

  inloggen: {
    titel: "Inloggen of account maken",
    intro: "Vul je e-mailadres in. Je krijgt een mail met een link. Klik op de link en je bent binnen. Geen wachtwoord nodig.",
    emailLabel: "E-mailadres",
    knop: "Stuur mij een link",
    of: "of",
    google: "Verder met Google",
    verstuurdTitel: "Check je mail",
    verstuurd: "We hebben een link gestuurd naar {email}. Open de link in deze browser, op dit apparaat. Zie je niets? Kijk ook in je spam.",
    foutAlgemeen: "Dat lukte niet. Probeer het over een paar minuten nog eens.",
    foutTeVaak: "Je hebt te vaak een link aangevraagd. Wacht even (tot een uur) en probeer het dan opnieuw.",
    foutLink: "Deze link werkt niet. Vraag een nieuwe link aan.",
    foutVerlopen: "Deze link is verlopen. Vraag een nieuwe link aan.",
    foutAndereBrowser: "Open de link in dezelfde browser waarin je hebt ingelogd, of vraag een nieuwe link aan.",
    foutLeeftijd: "Je moet minimaal 16 jaar zijn om een account te maken. We hebben je gegevens gewist.",
  },

  welkom: {
    titel: "Welkom!",
    intro: "Nog één ding. Wat is je geboortedatum? We gebruiken die om te checken of je 16 bent. Later ook om je minimumloon te berekenen.",
    geboortedatumLabel: "Geboortedatum",
    knop: "Verder",
  },

  profiel: {
    titel: "Mijn profiel",
    intro: "Vul dit één keer in. Al onze tools gebruiken deze gegevens. Je kunt alles later nog aanpassen.",
    persoonlijk: "Over jou",
    voornaam: "Voornaam",
    achternaam: "Achternaam",
    email: "E-mail (voor op je cv)",
    telefoon: "Telefoonnummer",
    woonplaats: "Woonplaats",
    opleiding: "Opleiding",
    niveau: "Mbo-niveau",
    niveauKies: "Kies je niveau",
    richting: "Opleiding of richting",
    richtingVoorbeeld: "Bijvoorbeeld: Kok, Verzorgende IG, Monteur",
    crebo: "Crebo-nummer (als je het weet)",
    leerweg: "Leerweg",
    bbl: "BBL (werken en leren)",
    bol: "BOL (school met stage)",
    school: "School",
    werkervaring: "Werkervaring",
    werkervaringLeeg: "Nog geen werk gehad? Geen probleem. Een bijbaan, vrijwilligerswerk of oppassen telt ook.",
    stages: "Stages",
    functie: "Functie",
    werkgever: "Bedrijf",
    van: "Van",
    tot: "Tot (leeg = nu)",
    omschrijving: "Wat deed je?",
    toevoegen: "Toevoegen",
    verwijderen: "Verwijderen",
    talen: "Talen",
    taal: "Taal",
    taalNiveau: "Niveau",
    taalNiveaus: { moedertaal: "Moedertaal", vloeiend: "Vloeiend", goed: "Goed", basis: "Basis" },
    skills: "Vaardigheden",
    skillsUitleg: "Eén per regel. Bijvoorbeeld: klantvriendelijk, kassa, Excel.",
    hobbies: "Hobby’s",
    hobbiesUitleg: "Eén per regel.",
    fout: "Er klopt iets niet. Kijk de rode velden na.",
  },

  account: {
    titel: "Account",
    ingelogdAls: "Je bent ingelogd als {email}.",
    downloadTitel: "Download mijn gegevens",
    downloadTekst: "Je krijgt een bestand met alles wat we over je bewaren.",
    downloadKnop: "Download mijn gegevens",
    wisTitel: "Verwijder mijn account en alle data",
    wisTekst: "Dit wist je account en al je gegevens. Dit kun je niet terugdraaien.",
    wisCheck: "Ik snap dat alles wordt gewist",
    wisKnop: "Verwijder alles",
    gewistTitel: "Account verwijderd",
    gewist: "Je account en al je gegevens zijn gewist. Je bent uitgelogd.",
    naarHome: "Naar de homepage",
  },

  dashboard: {
    hallo: "Hoi {naam}!",
    halloZonderNaam: "Hoi!",
    profielNietAf: "Maak je profiel af. Dan werken de tools beter.",
    naarProfiel: "Naar mijn profiel",
  },

  footer: {
    privacy: "Privacy",
    voorwaarden: "Voorwaarden",
    cookies: "Cookies",
  },
} as const;

/** Fills {placeholders} in a text, e.g. vul(teksten.account.ingelogdAls, { email }). */
export function vul(tekst: string, waarden: Record<string, string>): string {
  return tekst.replace(/\{(\w+)\}/g, (_, key: string) => waarden[key] ?? `{${key}}`);
}
