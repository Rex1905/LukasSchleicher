/* ------------------------------------------------------------------
   content.js — die einzige Datei, die du zum Pflegen der Website
   bearbeiten musst.

     site      Name, Rollenzeile, Verfügbarkeit, Kontaktlinks
     ui        feste Oberflächentexte (Navigation, Buttons, ...)
     timeline  Werdegang, neueste Station zuerst
     projects  Projekte, stärkstes zuerst

   Jeder Text existiert zweimal: de und en. Fehlt eine Sprache,
   fällt die Seite automatisch auf die andere zurück.
   Leere Felder ("") werden gar nicht erst gerendert.
   ------------------------------------------------------------------ */

window.CV = {

  /* ---------------------------------------------------------------- */
  site: {
    name: "Lukas Schleicher",

    role: {
      de: "Management & Technology (M.Sc.) an der TU München. Produkt, Strategie und Datenanalyse.",
      en: "Management & Technology (M.Sc.) at TU Munich. Product, strategy and data analysis."
    },

    availability: {
      de: "Vollzeit verfügbar ab Januar 2027, Masterabschluss im März 2027.",
      en: "Available full-time from January 2027; M.Sc. completes March 2027."
    },

    links: [
      { label: "E-Mail",   href: "mailto:lukas@schleicher-aachen.de" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/lukasschleicher" },
      { label: "GitHub",   href: "https://github.com/Rex1905" }
    ]
  },

  /* ---------------------------------------------------------------- */
  ui: {
    navCareer:    { de: "Werdegang", en: "Career" },
    navProjects:  { de: "Projekte",  en: "Projects" },
    careerTitle:  { de: "Werdegang", en: "Career" },
    careerIntro:  {
      de: "Ausbildung und berufliche Stationen, chronologisch von heute rückwärts.",
      en: "Education and professional roles, from today backwards."
    },
    projectsTitle: { de: "Projekte", en: "Projects" },
    projectsIntro: {
      de: "Akademische und berufliche Arbeiten, an denen sich am besten zeigt, womit ich mich beschäftige.",
      en: "Academic and professional work that best shows what I do."
    },
    filterAll:      { de: "Alle",            en: "All" },
    filterAcademic: { de: "Akademisch",      en: "Academic" },
    filterWork:     { de: "Beruflich",       en: "Professional" },
    projectLink:    { de: "Projekt ansehen", en: "View project" },
    contribution:   { de: "Mein Beitrag",    en: "My contribution" },
    outcome:        { de: "Ergebnis",        en: "Outcome" },
    present:        { de: "heute",           en: "present" },
    langLabel:      { de: "Sprache",         en: "Language" },
    skipLink:       { de: "Zum Inhalt springen", en: "Skip to content" },
    empty:          { de: "Hier stehen noch keine Einträge.", en: "Nothing here yet." }
  },

  /* ----------------------------------------------------------------
     WERDEGANG — neueste Station zuerst, sortiert nach Beginn.
     to: ""        bedeutet "bis heute"
     current: true markiert eine laufende Station trotz Enddatum
     ---------------------------------------------------------------- */
  timeline: [
    {
      from: "07/2025", to: "10/2025",
      role:  { de: "Product Manager", en: "Product Manager" },
      org:   { de: "Bits and Pretzels GmbH", en: "Bits and Pretzels GmbH" },
      place: { de: "München", en: "Munich" },
      text:  { de: "", en: "" },
      points: [
        { de: "Über 100 Early- und Growth-Stage-Unternehmen nach Geschäftsmodell, Traktion und Skalierbarkeit bewertet und entschieden, welche davon vor Investoren präsentieren.",
          en: "Screened and evaluated 100+ early- and growth-stage companies on business model, traction and scalability, and decided which of them were put in front of investors." },
        { de: "Erster Ansprechpartner für Gründer auf 50 Investorenveranstaltungen; partnergetriebene Formate mit über 1.200 Teilnehmern koordiniert.",
          en: "Primary contact for founders across 50 investor events; coordinated partner-led formats with 1,200+ attendees." },
        { de: "C-Level-Speaker an den Veranstaltungstagen betreut, darunter die CEOs von Allianz und KfW.",
          en: "Supported C-level speakers on event days, including the CEOs of Allianz and KfW." }
      ]
    },
    {
      from: "01/2025", to: "07/2025",
      role:  { de: "TUM SOMexchange (Erasmus)", en: "TUM SOMexchange (Erasmus)" },
      org:   { de: "Copenhagen Business School", en: "Copenhagen Business School" },
      place: { de: "Kopenhagen", en: "Copenhagen" },
      text:  { de: "Notendurchschnitt 1,1.", en: "Grade average 1.1." },
      points: []
    },
    {
      from: "09/2024", to: "01/2025",
      role:  { de: "Strategisches Produktmanagement", en: "Strategic Product Management" },
      org:   { de: "BMW AG", en: "BMW AG" },
      place: { de: "München", en: "Munich" },
      text:  { de: "", en: "" },
      points: [
        { de: "Wettbewerbsbenchmarks und Ausstattungs-Take-Rate-Analysen über vier Märkte hinweg erstellt und dem Senior Product Management vorgelegt.",
          en: "Built competitive benchmarks and equipment take-rate analyses across four markets and presented them to senior product management." },
        { de: "Die Analysen flossen in Interieur- und Layout-Entscheidungen zur Neuen Klasse ein.",
          en: "The analyses informed interior and layout decisions for the Neue Klasse." }
      ]
    },
    {
      from: "10/2023", to: "03/2027", current: true,
      role:  { de: "M.Sc. Management and Technology", en: "M.Sc. in Management and Technology" },
      org:   { de: "Technische Universität München", en: "Technical University of Munich" },
      place: { de: "München", en: "Munich" },
      text:  {
        de: "Notendurchschnitt 1,3, Dean’s List. Schwerpunkte: Finance & Innovation (Management) und Sustainable Energies (Technology).",
        en: "Grade average 1.3, Dean’s List. Focus areas: Finance & Innovation (Management) and Sustainable Energies (Technology)."
      },
      points: []
    },
    {
      from: "09/2022", to: "01/2023",
      role:  { de: "Auslandssemester", en: "Exchange semester" },
      org:   { de: "University of California, Irvine", en: "University of California, Irvine" },
      place: { de: "Irvine", en: "Irvine" },
      text:  { de: "GPA 4,0.", en: "GPA 4.0." },
      points: []
    },
    {
      from: "09/2019", to: "08/2023",
      role:  { de: "B.Sc. Betriebswirtschaftslehre", en: "B.Sc. in Business Administration" },
      org:   { de: "FH Aachen", en: "University of Applied Sciences Aachen" },
      place: { de: "Aachen", en: "Aachen" },
      text:  { de: "Notendurchschnitt 1,6.", en: "Grade average 1.6." },
      points: []
    },
    {
      from: "05/2017", to: "",
      role:  { de: "Kaufmännisches Back Office", en: "Commercial Back Office" },
      org:   { de: "Familienbetrieb (Handwerk)", en: "Family craft business" },
      place: { de: "Aachen", en: "Aachen" },
      text:  { de: "Neben Schule und Studium.", en: "Alongside school and studies." },
      points: [
        { de: "Rechnungsstellung, Forderungen und Lieferantenverbindlichkeiten.",
          en: "Invoicing, receivables and supplier liabilities." },
        { de: "Wiederkehrende manuelle Schritte durch einen automatisierten Abrechnungsprozess und ein Liquiditätsdashboard ersetzt.",
          en: "Replaced the recurring manual steps with an automated billing process and a liquidity dashboard." }
      ]
    }
  ],

  /* ----------------------------------------------------------------
     PROJEKTE — kind: "academic" oder "work" (steuert den Filter)
     ---------------------------------------------------------------- */
  projects: [
    {
      kind: "academic",
      year: "2026",
      title: {
        de: "PatentLens: Innovationssignale und Frühphasenfinanzierung",
        en: "PatentLens: Innovation Signals and Early-Stage Funding"
      },
      context: { de: "Masterarbeit, TU München", en: "Master’s thesis, TU Munich" },
      text: {
        de: "Wie wirkt sich ein Patentportfolio darauf aus, wie viel Kapital ein Unternehmen in der Frühphase aufnimmt? Um das zu messen, mussten Patente und Startups erst einmal verlässlich zusammengeführt werden.",
        en: "How does a patent portfolio affect how much capital a company raises at the early stage? Measuring that first required reliably matching patents to the startups behind them."
      },
      contribution: {
        de: "Die Datenpipeline Ende zu Ende in Python gebaut und heterogene Quellen über mehrere Länder hinweg auf eine vergleichbare Datenbasis gebracht.",
        en: "Built the data pipeline end to end in Python and brought heterogeneous sources across several countries onto one comparable basis."
      },
      outcome: {
        de: "Europäische Patente werden den haltenden Startups mit rund 98 % Trefferquote zugeordnet. Die Datenqualität trägt jede Aussage der Arbeit.",
        en: "European patents are attributed to the startups holding them at roughly 98% matching confidence. The data quality carries every claim in the thesis."
      },
      tags: [
        "Python",
        { de: "Datenpipeline", en: "Data pipeline" },
        { de: "Patentdaten", en: "Patent data" },
        "Venture Capital"
      ],
      href: "", linkLabel: { de: "", en: "" }
    },
    {
      kind: "academic",
      year: "2025 – 2026",
      title: {
        de: "Off-Grid-Elektrifizierung, Puerto Miguel (Peru)",
        en: "Off-Grid Electrification, Puerto Miguel (Peru)"
      },
      context: {
        de: "TUM-Projektkurs, fünfköpfiges internationales Team",
        en: "TUM project course, five-person international team"
      },
      text: {
        de: "Die Wirtschaftlichkeit der Stromversorgung für eine Gemeinde mit 370 Einwohnern.",
        en: "The economics of electrifying a community of 370 people."
      },
      contribution: {
        de: "Den Wirtschaftlichkeits-Workstream verantwortet: Modell gebaut und Versorgungsoptionen nach Kosten, Zuverlässigkeit und Umsetzungsrisiko priorisiert (OnSSET, URBS).",
        en: "Owned the viability workstream: built the model and ranked supply options by cost, reliability and implementation risk (OnSSET, URBS)."
      },
      outcome: {
        de: "Das solare Mini-Grid hätte einen Batteriespeicher gebraucht, den die Gemeinde nicht finanzieren kann. Empfohlen haben wir ein Hybridsystem — die technisch schwächere Lösung, die tatsächlich gebaut wird.",
        en: "The solar mini-grid would have needed a battery bank the community cannot afford. We recommended a hybrid system: the technically weaker answer that actually gets built."
      },
      tags: [
        "OnSSET", "URBS",
        { de: "Wirtschaftlichkeitsmodell", en: "Viability modelling" },
        { de: "Szenarioanalyse", en: "Scenario analysis" }
      ],
      href: "", linkLabel: { de: "", en: "" }
    },
    {
      kind: "academic",
      year: "2024",
      title: {
        de: "Knorr-Bremse: Circular Value Chain Strategy",
        en: "Knorr-Bremse: Circular Value Chain Strategy"
      },
      context: {
        de: "TUM-Projektkurs in Zusammenarbeit mit Knorr-Bremse",
        en: "TUM project course in cooperation with Knorr-Bremse"
      },
      text: {
        de: "Wie die Industrie Remanufacturing tatsächlich betreibt — und wer daran verdient.",
        en: "How the industry actually runs remanufacturing — and who earns from it."
      },
      contribution: {
        de: "350 Experteninterviews in ganz Europa geführt, unter anderem bei Kearney, Porsche Consulting und Daimler Truck.",
        en: "Ran 350 expert interviews across Europe, including Kearney, Porsche Consulting and Daimler Truck."
      },
      outcome: {
        de: "Widersprüchliche Einschätzungen zu einer Handlungsempfehlung verdichtet und den Nachhaltigkeitsauftrag auf die kommerzielle Frage umgestellt, wer die Marge abschöpft.",
        en: "Synthesised contradictory expert views into one actionable recommendation and reframed a sustainability brief as the commercial question of who captures the margin."
      },
      tags: [
        { de: "Experteninterviews", en: "Expert interviews" },
        { de: "Kreislaufwirtschaft", en: "Circular economy" },
        { de: "Strategie", en: "Strategy" }
      ],
      href: "", linkLabel: { de: "", en: "" }
    },
    {
      kind: "work",
      year: "2024 – 2025",
      title: {
        de: "Wettbewerbsbenchmarks für die Neue Klasse",
        en: "Competitive benchmarks for the Neue Klasse"
      },
      context: {
        de: "BMW AG, Strategisches Produktmanagement",
        en: "BMW AG, Strategic Product Management"
      },
      text: {
        de: "Welche Ausstattung in welchem Markt tatsächlich bestellt wird.",
        en: "Which equipment actually gets ordered, and in which market."
      },
      contribution: {
        de: "Wettbewerbsbenchmarks und Take-Rate-Analysen über vier Märkte hinweg erstellt und dem Senior Product Management vorgelegt.",
        en: "Built competitive benchmarks and take-rate analyses across four markets and presented them to senior product management."
      },
      outcome: {
        de: "Die Analysen flossen in Interieur- und Layout-Entscheidungen zur Neuen Klasse ein. Dasselbe Produktmerkmal wurde je nach Markt sehr unterschiedlich angenommen.",
        en: "The analyses fed interior and layout decisions for the Neue Klasse. The same feature was taken up very differently from market to market."
      },
      tags: [
        "Benchmarking",
        { de: "Take-Rate-Analyse", en: "Take-rate analysis" },
        "Automotive"
      ],
      href: "", linkLabel: { de: "", en: "" }
    },
    {
      kind: "work",
      year: "",
      title: {
        de: "Automatisierte Abrechnung und Liquiditätsdashboard",
        en: "Automated billing and liquidity dashboard"
      },
      context: {
        de: "Familienbetrieb (Handwerk), Aachen",
        en: "Family craft business, Aachen"
      },
      text: {
        de: "Das kaufmännische Back Office lief auf wiederkehrenden manuellen Schritten.",
        en: "The commercial back office ran on recurring manual steps."
      },
      contribution: {
        de: "Den Abrechnungsprozess automatisiert und ein Liquiditätsdashboard gebaut.",
        en: "Automated the billing process and built a liquidity dashboard."
      },
      outcome: {
        de: "Beides ist bis heute täglich im Einsatz.",
        en: "Both are still in daily use."
      },
      tags: [
        { de: "Prozessautomatisierung", en: "Process automation" },
        { de: "Liquiditätsplanung", en: "Liquidity planning" },
        "Excel"
      ],
      href: "", linkLabel: { de: "", en: "" }
    }
  ]
};
