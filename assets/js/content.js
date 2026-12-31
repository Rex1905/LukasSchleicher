/* ------------------------------------------------------------------
   content.js: die einzige Datei, die du zum Pflegen der Website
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
      de: "Produkt, Strategie und die Datenarbeit, die Zahlen erst vergleichbar macht.",
      en: "Product, strategy, and the data work that makes numbers comparable."
    },

    // Leitsatz im schwarzen Band. Das Wort zwischen *Sternchen*
    // erscheint kursiv und rot, genau eins pro Satz, sonst verpufft es.
    quote: {
      de: "Die eleganteste Lösung ist selten die, die *gebaut* wird. Ich arbeite an der, die es wird.",
      en: "The most elegant solution is rarely the one that gets *built*. I work on the one that does."
    },

    // Abschlussband. lead ist der Fließtext, points die drei Stichpunkte.
    looking: {
      lead: {
        de: "Ab März 2027 in Vollzeit, in München. Mich interessieren Rollen, in denen aus technischen Fragen kommerzielle Entscheidungen werden: Produkt und Strategie, Corporate Development, frühphasiges Investment.",
        en: "Full-time from March 2027, in Munich. I am drawn to roles where technical questions turn into commercial decisions: product and strategy, corporate development, early-stage investment."
      },
      points: [
        { de: "Felder, in denen die Technik das eigentliche Asset ist: Deep Tech, Energie, Industrie.",
          en: "Fields where the technology is the actual asset: deep tech, energy, industrials." },
        { de: "Arbeit, bei der Zahlen erst vergleichbar gemacht werden müssen, bevor jemand entscheiden kann.",
          en: "Work where the numbers have to be made comparable before anyone can decide." },
        { de: "Teams, in denen eine Empfehlung begründet und verteidigt wird, nicht nur abgegeben.",
          en: "Teams where a recommendation gets argued and defended, not just handed over." }
      ]
    },

    // Downloads im Abschlussband. Dateien liegen unter assets/files/.
    // Eintrag entfernen, dann verschwindet der Knopf.
    downloads: [
      { label: { de: "Lebenslauf als PDF", en: "CV as PDF" },
        href: "assets/files/Lebenslauf_Lukas_Schleicher.pdf" }
    ],

    // Porträt im schwarzen Band. src leeren, um es auszublenden.
    portrait: {
      src: "assets/img/lukas-schleicher.webp",
      alt: { de: "Porträt von Lukas Schleicher", en: "Portrait of Lukas Schleicher" }
    },

    // Faktenzeile unter dem Namen: was ein Leser zuerst sucht.
    facts: [
      { lead: { de: "München", en: "Munich" },
        detail: { de: "Vollzeit ab März 2027", en: "Full-time from March 2027" } },
      { lead: { de: "TU München", en: "TU Munich" },
        detail: { de: "M.Sc. Management & Technology, Abschluss 03/2027", en: "M.Sc. Management & Technology, completing 03/2027" } },
      { lead: { de: "Deutsch & Englisch", en: "German & English" },
        detail: { de: "Muttersprache, verhandlungssicher", en: "Native, fluent" } },
      { lead: { de: "Produkt & Strategie", en: "Product & strategy" },
        detail: { de: "mit eigenen Datenpipelines", en: "with my own data pipelines" } }
    ],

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
    groupEducation: { de: "Ausbildung", en: "Education" },
    groupWork:      { de: "Berufserfahrung", en: "Professional experience" },
    careerIntro:  {
      de: "Zuerst die akademischen, dann die beruflichen Stationen. Innerhalb beider Gruppen von heute rückwärts.",
      en: "Education first, then professional roles. Within each group, from today backwards."
    },
    projectsTitle: { de: "Projekte", en: "Projects" },
    projectsIntro: {
      de: "Akademische und berufliche Arbeiten, an denen sich am besten zeigt, womit ich mich beschäftige.",
      en: "Academic and professional work that best shows what I do."
    },
    filterAll:      { de: "Alle",            en: "All" },
    filterAcademic: { de: "Akademisch",      en: "Academic" },
    filterWork:     { de: "Beruflich",       en: "Professional" },
    navEngagement:  { de: "Engagement", en: "Community" },
    navLooking:     { de: "Was ich suche", en: "What I want" },
    caseEyebrow:    { de: "Im Detail", en: "In depth" },
    lookingTitle:   { de: "Was ich suche", en: "What I'm looking for" },
    lookingCta:     { de: "Melden Sie sich gerne", en: "Feel free to get in touch" },
    engagementTitle: { de: "Engagement & Führung", en: "Leadership & Community" },
    engagementIntro: {
      de: "Wo ich neben Studium und Beruf Verantwortung übernehme, und wie ich in die Münchner Gründerszene hineingewachsen bin.",
      en: "Where I take on responsibility beyond study and work, and how I grew into the Munich founder scene."
    },
    projectLink:    { de: "Projekt ansehen", en: "View project" },
    contribution:   { de: "Mein Beitrag",    en: "My contribution" },
    outcome:        { de: "Ergebnis",        en: "Outcome" },
    present:        { de: "heute",           en: "present" },
    langLabel:      { de: "Sprache",         en: "Language" },
    skipLink:       { de: "Zum Inhalt springen", en: "Skip to content" },
    empty:          { de: "Hier stehen noch keine Einträge.", en: "Nothing here yet." }
  },

  /* ----------------------------------------------------------------
     WERDEGANG: neueste Station zuerst, sortiert nach Beginn.
     to: ""        bedeutet "bis heute"
     current: true markiert eine laufende Station trotz Enddatum
     ---------------------------------------------------------------- */
  timeline: [
    {
      from: "01/2025", to: "07/2025",
      group: "education",
      role:  { de: "TUM SOMexchange (Erasmus)", en: "TUM SOMexchange (Erasmus)" },
      org:   { de: "Copenhagen Business School", en: "Copenhagen Business School" },
      place: { de: "Kopenhagen", en: "Copenhagen" },
      text:  {
        de: "Vier Module, 30 ECTS, Notendurchschnitt 1,1.",
        en: "Four modules, 30 ECTS, grade average 1.1."
      },
      // Modultitel sind Eigennamen und bleiben in beiden Sprachen englisch.
      points: [
        "Global Innovation Strategies",
        "Consulting for Sustainability: Harnessing Business Models and Innovation",
        "Sport Management and Marketing",
        "Consumer Psychology"
      ]
    },
    {
      from: "10/2023", to: "03/2027", current: true,
      group: "education",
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
      group: "education",
      role:  { de: "Auslandssemester", en: "Exchange semester" },
      // Ort weggelassen: steckt bereits im Namen der Hochschule.
      org:   { de: "University of California, Irvine", en: "University of California, Irvine" },
      place: { de: "", en: "" },
      text:  {
        de: "Certificate in Innovation Management and Entrepreneurship, verliehen im Dezember 2022. Fünf Module, 15 Quarter Units, GPA 4,0.",
        en: "Certificate in Innovation Management and Entrepreneurship, awarded December 2022. Five modules, 15 quarter units, GPA 4.0."
      },
      // Modultitel sind Eigennamen und bleiben in beiden Sprachen englisch.
      points: [
        "Design Thinking and Innovation",
        "Entrepreneurship Ecosystem and Economics",
        "Business Model Design",
        "Marketing and Business Development",
        "Managing Innovative Teams"
      ]
    },
    {
      from: "09/2019", to: "08/2023",
      group: "education",
      role:  { de: "B.Sc. Betriebswirtschaftslehre", en: "B.Sc. in Business Administration" },
      org:   { de: "FH Aachen", en: "University of Applied Sciences Aachen" },
      place: { de: "Aachen", en: "Aachen" },
      text:  { de: "Notendurchschnitt 1,6.", en: "Grade average 1.6." },
      points: []
    },
    {
      from: "2018", to: "", current: false,
      group: "education",
      role:  { de: "Abitur", en: "Abitur" },
      org:   { de: "Anne-Frank-Gymnasium", en: "Anne-Frank-Gymnasium" },
      place: { de: "Aachen", en: "Aachen" },
      text:  {
        de: "Notendurchschnitt 1,4. Leistungskurse Englisch und Geographie.",
        en: "German university entrance qualification, final grade 1.4 on a scale where 1.0 is best. Advanced courses in English and Geography."
      },
      points: []
    },
    {
      from: "07/2025", to: "10/2025",
      group: "work",
      role:  { de: "Product Manager", en: "Product Manager" },
      org:   { de: "Bits and Pretzels GmbH", en: "Bits and Pretzels GmbH" },
      place: { de: "München", en: "Munich" },
      text:  { de: "", en: "" },
      points: [
        { de: "Über 100 Early- und Growth-Stage-B2B-Startups nach Geschäftsmodell, Traktion und Skalierbarkeit bewertet und entschieden, welche davon vor Investoren präsentieren. Tägliches Priorisieren unter Zeitdruck, mit einer Begründung, die danach zu vertreten ist.",
          en: "Assessed 100+ early- and growth-stage B2B startups on business model, traction and scalability and decided which of them went in front of investors. Daily prioritisation under time pressure, with reasoning that has to hold up afterwards." },
        { de: "Erster Ansprechpartner für Gründer auf 50 Investorenveranstaltungen; partnergetriebene Formate mit über 1.200 Teilnehmern koordiniert.",
          en: "Primary contact for founders across 50 investor events; coordinated partner-led formats with 1,200+ attendees." },
        { de: "C-Level-Speaker an den Veranstaltungstagen betreut, darunter die CEOs von Allianz und KfW.",
          en: "Supported C-level speakers on event days, including the CEOs of Allianz and KfW." },
        { de: "Das Screening war dabei die leichtere Hälfte. Gründer beschreiben präzise, was sie gebaut haben, und benennen ungern, was ihnen fehlt. Nützlich wird das Gespräch erst, wenn diese Lücke sichtbar ist.",
          en: "Screening was the easier half. Founders describe what they have built accurately and name what they are missing badly; the conversation only becomes useful once that gap shows itself." }
      ]
    },
    {
      from: "09/2024", to: "01/2025",
      group: "work",
      role:  { de: "Strategisches Produktmanagement", en: "Strategic Product Management" },
      org:   { de: "BMW AG", en: "BMW AG" },
      place: { de: "München", en: "Munich" },
      text:  { de: "", en: "" },
      points: [
        { de: "Wettbewerbsbenchmarks und Ausstattungs-Take-Rate-Analysen über vier Märkte hinweg erstellt und dem Senior Product Management vorgelegt.",
          en: "Built competitive benchmarks and equipment take-rate analyses across four markets and presented them to senior product management." },
        { de: "Die Analysen flossen in Interieur- und Layout-Entscheidungen zur Neuen Klasse ein.",
          en: "The analyses informed interior and layout decisions for the Neue Klasse." },
        { de: "Fünf Monate auf der Industrieseite des Tisches, gegenüber jedem Startup, das in einen Konzern hinein verkaufen will.",
          en: "Five months on the industrial side of the table, opposite every startup trying to sell into a corporate group." }
      ]
    },
    {
      from: "05/2017", to: "",
      group: "work",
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
     PROJEKTE: kind: "academic" oder "work" (steuert den Filter)
     ---------------------------------------------------------------- */
  projects: [
    {
      kind: "academic",
      year: "2026",
      title: {
        de: "PatentLens: Innovationssignale und Frühphasenfinanzierung",
        en: "PatentLens: Innovation Signals and Early-Stage Funding"
      },
      context: { de: "Eigenes Werkzeug, TU München", en: "A tool of my own, TU Munich" },
      text: {
        de: "Wie wirkt sich ein Patentportfolio darauf aus, wie viel Kapital ein Unternehmen in der Frühphase aufnimmt? Die Zuordnung ist dabei der schwierige Teil: Firmennamen in Patentregistern stimmen fast nie mit denen in Finanzierungsdaten überein.",
        en: "How does a patent portfolio affect how much capital a company raises at the early stage? The attribution is the hard part: company names in patent registers almost never match the ones in funding data."
      },
      contribution: {
        de: "Die Pipeline Ende zu Ende in Python gebaut. Sechs Monate standen hinter zehntausenden Einzelfallentscheidungen, mit denen heterogene Quellen aus mehreren Ländern auf eine Basis kamen, auf der eine Kennzahl überall dasselbe bedeutet.",
        en: "Built the pipeline end to end in Python. Six months went into standing behind tens of thousands of judgement calls, bringing heterogeneous sources from several countries onto a basis where one metric means the same thing everywhere."
      },
      outcome: {
        de: "Rund 98 % Trefferquote bei der Zuordnung europäischer Patente zu den haltenden Startups. Für eine belastbare Aussage in der Masterarbeit war das zu ungenau, deshalb ist das Werkzeug dort nicht eingeflossen.",
        en: "Roughly 98% matching confidence attributing European patents to the startups holding them. Too imprecise to carry a claim in the thesis, so the tool never went into it."
      },
      tags: [
        "Python",
        "EPO API",
        { de: "Datenpipeline", en: "Data pipeline" },
        "Venture Capital"
      ],
      href: "", linkLabel: { de: "", en: "" }
    },
    {
      kind: "academic",
      year: "2025–2026",
      title: {
        de: "Off-Grid-Elektrifizierung, Puerto Miguel (Peru)",
        en: "Off-Grid Electrification, Puerto Miguel (Peru)"
      },
      context: {
        de: "TUM-Projektkurs, fünfköpfiges internationales Team",
        en: "TUM project course, five-person international team"
      },
      text: {
        de: "Die Wirtschaftlichkeit der Stromversorgung für eine Gemeinde mit 370 Einwohnern im peruanischen Amazonasgebiet.",
        en: "The economics of electrifying a 370-person community in the Peruvian Amazon."
      },
      contribution: {
        de: "Den Wirtschaftlichkeits-Workstream verantwortet: Modell gebaut und Versorgungsoptionen nach Kosten, Zuverlässigkeit und Umsetzungsrisiko priorisiert (OnSSET, URBS).",
        en: "Owned the viability workstream: built the model and ranked supply options by cost, reliability and implementation risk (OnSSET, URBS)."
      },
      outcome: {
        de: "Das solare Mini-Grid hätte einen Batteriespeicher gebraucht, den die Gemeinde nie hätte finanzieren können. Empfohlen haben wir ein Hybridsystem und die technisch schwächere Lösung bewusst in Kauf genommen, weil sie als einzige gebaut und am Laufen gehalten würde. Zwischen der eleganten Konfiguration und der, die mit einem Budget in Kontakt kommt, entscheidet selten die Technik.",
        en: "The solar mini-grid would have needed a battery bank the community could never have afforded. We recommended a hybrid and deliberately accepted the technically weaker system, because it was the only one that would be built and stay running. Between the elegant configuration and the one that survives contact with a budget, it is rarely the engineering that decides."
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
        de: "Wie die Industrie Remanufacturing tatsächlich betreibt, und wer daran verdient.",
        en: "How the industry actually runs remanufacturing, and who earns from it."
      },
      contribution: {
        de: "350 Experteninterviews in ganz Europa geführt, unter anderem bei Kearney, Porsche Consulting und Daimler Truck. Dabei aus erster Hand gesehen, wie unterschiedlich dieselbe Frage in Italien, Frankreich und Deutschland beantwortet wird.",
        en: "Ran 350 expert interviews across Europe, including Kearney, Porsche Consulting and Daimler Truck, and saw first hand how differently the same question gets answered in Italy, France and Germany."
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
      year: "2024–2025",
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
        de: "Die Analysen flossen in Interieur- und Layout-Entscheidungen zur Neuen Klasse ein. Die eigentliche Lektion war Verdichtung, nicht Analyse: Die Arbeit zu streichen, auf die ich am stolzesten war, weil sie an der Empfehlung nichts änderte, war schwerer, als sie zu erstellen.",
        en: "The analyses fed interior and layout decisions for the Neue Klasse. The real lesson was compression rather than analysis: cutting the work I was proudest of because it did not change the recommendation was harder than producing it."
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
  ],

  /* ----------------------------------------------------------------
     FALLSTUDIE: ein Projekt ausführlich. Reihenfolge ist eine echte
     Abfolge, deshalb sind die Schritte nummeriert.
     ---------------------------------------------------------------- */
  caseStudy: {
    title:   { de: "PatentLens", en: "PatentLens" },
    context: {
      de: "Eigenes Python-Werkzeug, entstanden rund um meine Masterarbeit an der TU München. Arbeitet gegen die offene Schnittstelle des Europäischen Patentamts.",
      en: "A Python tool of my own, built around my master’s thesis at TU Munich. Works against the European Patent Office’s open API."
    },
    figure:  "98 %",
    caption: {
      de: "Trefferquote bei der Zuordnung europäischer Patente zu den haltenden Startups. Für eine belastbare Aussage zu wenig.",
      en: "Matching confidence attributing European patents to the startups holding them. Not enough to carry a claim."
    },
    steps: [
      {
        head: { de: "Die Frage", en: "The question" },
        text: {
          de: "Wie wirkt sich ein Patentportfolio darauf aus, wie viel Kapital ein Unternehmen in der Frühphase aufnimmt? Die Vermutung ist naheliegend, nachweisen lässt sie sich nur, wenn Patente und Finanzierungsrunden demselben Unternehmen zugeordnet sind.",
          en: "How does a patent portfolio affect how much capital a company raises at the early stage? The hunch is obvious; proving it requires patents and funding rounds to be attached to the same company."
        }
      },
      {
        head: { de: "Warum das schwer ist", en: "Why that is hard" },
        text: {
          de: "Firmennamen in Patentregistern stimmen fast nie mit denen in Finanzierungsdaten überein. Rechtsformen, Umbenennungen, Tochtergesellschaften und Schreibweisen über mehrere Länder hinweg machen die Zuordnung zur eigentlichen Arbeit, nicht zum Nebenschauplatz.",
          en: "Company names in patent registers almost never match the ones in funding data. Legal forms, renamings, subsidiaries and spellings across several countries make the attribution the actual work, not a side quest."
        }
      },
      {
        head: { de: "Wie ich vorgegangen bin", en: "How I went about it" },
        text: {
          de: "Ein Python-Skript gegen die EPO-Schnittstelle, das heterogene Quellen aus mehreren Ländern auf eine Basis bringt, auf der eine Kennzahl überall dasselbe bedeutet. Dahinter stehen zehntausende Einzelfallentscheidungen, für die ich jeweils geradestehen musste.",
          en: "A Python script against the EPO API that brings heterogeneous sources from several countries onto a basis where one metric means the same thing everywhere. Behind it sit tens of thousands of individual judgement calls I had to stand behind."
        }
      },
      {
        head: { de: "Was dabei herauskommt", en: "What it produces" },
        text: {
          de: "Kein Datensatz, sondern ein Werkzeug: ein Forschungssignal, übersetzt in eine gerankte Liste von Unternehmen. Dieselbe Logik taugt zum Sourcing: Welche forschungsstarken Firmen fallen auf, bevor sie in der Finanzierungspresse auftauchen?",
          en: "Not a dataset but a tool: a research signal turned into a ranked list of companies. The same logic serves sourcing: which research-heavy companies stand out before they show up in the funding press?"
        }
      },
      {
        head: { de: "Warum es nicht in die Arbeit einging", en: "Why it never went into the thesis" },
        text: {
          de: "98 % klingen gut, tragen aber keine wissenschaftliche Aussage. Bei zwei von hundert Unternehmen stimmt die Zuordnung womöglich nicht, und genau daran hätte das Ergebnis gehangen. Die Zeit, die Quote weiter zu heben, hatte ich nicht. Also habe ich das Werkzeug nicht verwendet. Laufen tut es trotzdem.",
          en: "98% sounds good but carries no scientific claim. For two companies in a hundred the attribution may be wrong, and the result would have rested on exactly those. I did not have the time to push the rate higher, so I did not use the tool. It still runs."
        }
      }
    ]
  },

  /* ----------------------------------------------------------------
     ENGAGEMENT: nicht chronologisch, sondern nach Gewicht sortiert.
     ---------------------------------------------------------------- */
  engagement: [
    {
      period: { de: "seit 05/2024", en: "since 05/2024" },
      org:    { de: "Family Business Club", en: "Family Business Club" },
      note:   { de: "FamilienUnternehmerTUM, München", en: "FamilienUnternehmerTUM, Munich" },
      role:   { de: "Partnermanagement", en: "Partner management" },
      text: {
        de: "Zehn Partnerschaften mit familien- und eigentümergeführten Unternehmen, darunter Armira und Sixt.",
        en: "Ten partnerships with family- and owner-led companies, including Armira and Sixt."
      }
    },
    {
      period: { de: "seit 11/2025", en: "since 11/2025" },
      org:    { de: "START Munich", en: "START Munich" },
      note:   { de: "München", en: "Munich" },
      role:   { de: "Eventmanagement", en: "Event management" },
      text: {
        de: "Munich Hacking Legal mit über 100 Teilnehmern mitorganisiert.",
        en: "Co-organised Munich Hacking Legal with over 100 participants."
      }
    },
    {
      period: { de: "09/2026–11/2026", en: "09/2026–11/2026" },
      org:    { de: "Slush 2026", en: "Slush 2026" },
      note:   { de: "Helsinki", en: "Helsinki" },
      role:   { de: "Volunteer Lead, Driver Operations", en: "Volunteer Lead, Driver Operations" },
      text: {
        de: "Zehn Fahrer rekrutiert und die Auswahlgespräche selbst geführt.",
        en: "Recruited ten drivers and ran the interviews myself."
      }
    }
  ]
};
