/* ------------------------------------------------------------------
   content.js — die einzige Datei, die du zum Pflegen der Website
   bearbeiten musst. Alles andere bleibt unangetastet.

   Aufbau:
     site      Name, Rolle, Kontaktlinks
     ui        feste Oberflaechentexte (Navigation, Buttons, ...)
     timeline  Werdegang, neueste Station zuerst
     projects  Projekte, wichtigste zuerst

   Jeder Text existiert zweimal: de (Deutsch) und en (Englisch).
   Felder, die du nicht brauchst, loescht du einfach oder laesst sie leer.
   ------------------------------------------------------------------ */

window.CV = {

  /* ---------------------------------------------------------------- */
  site: {
    // Dein Name, erscheint als Seitentitel und in der Navigation.
    name: "Lukas Schleicher",

    // Eine Zeile, die sagt was du tust. Kurz halten.
    role: {
      de: "PLATZHALTER \u2014 z.B. Wirtschaftsingenieur, Schwerpunkt gewerblicher Rechtsschutz",
      en: "PLACEHOLDER \u2014 e.g. Industrial engineer specialising in intellectual property"
    },

    // Kontaktlinks in der Fusszeile. Was du nicht willst, loeschst du.
    links: [
      { label: "E-Mail",   href: "mailto:lukas@schleicher-aachen.de" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/PLATZHALTER" },
      { label: "GitHub",   href: "https://github.com/Rex1905" }
    ]
  },

  /* ---------------------------------------------------------------- */
  ui: {
    navCareer:    { de: "Werdegang",            en: "Career" },
    navProjects:  { de: "Projekte",             en: "Projects" },
    careerTitle:  { de: "Werdegang",            en: "Career" },
    careerIntro:  {
      de: "Ausbildung und berufliche Stationen, chronologisch von heute r\u00fcckw\u00e4rts.",
      en: "Education and professional roles, from today backwards."
    },
    projectsTitle: { de: "Projekte",            en: "Projects" },
    projectsIntro: {
      de: "Akademische und berufliche Arbeiten, an denen sich am besten zeigt, womit ich mich besch\u00e4ftige.",
      en: "Academic and professional work that best shows what I do."
    },
    filterAll:      { de: "Alle",               en: "All" },
    filterAcademic: { de: "Akademisch",         en: "Academic" },
    filterWork:     { de: "Beruflich",          en: "Professional" },
    projectLink:    { de: "Projekt ansehen",    en: "View project" },
    contribution:   { de: "Mein Beitrag",       en: "My contribution" },
    outcome:        { de: "Ergebnis",           en: "Outcome" },
    present:        { de: "heute",              en: "present" },
    langLabel:      { de: "Sprache",            en: "Language" },
    skipLink:       { de: "Zum Inhalt springen", en: "Skip to content" },
    empty:          {
      de: "Hier stehen noch keine Eintr\u00e4ge.",
      en: "Nothing here yet."
    }
  },

  /* ----------------------------------------------------------------
     WERDEGANG
     from / to:  Jahreszahl als Text. to: "" bedeutet "bis heute".
     role:       deine Rolle oder der Abschluss
     org:        Institution, Firma
     place:      Ort (optional)
     text:       ein bis zwei Saetze (optional)
     points:     Stichpunkte (optional, Liste loeschbar)
     ---------------------------------------------------------------- */
  timeline: [
    {
      from: "2024",
      to: "",
      role:  { de: "PLATZHALTER \u2014 Rolle",  en: "PLACEHOLDER \u2014 Role" },
      org:   { de: "PLATZHALTER \u2014 Arbeitgeber", en: "PLACEHOLDER \u2014 Employer" },
      place: { de: "Aachen", en: "Aachen" },
      text:  {
        de: "Ein bis zwei S\u00e4tze dazu, worum es in dieser Station geht und wof\u00fcr du verantwortlich bist.",
        en: "One or two sentences on what this role covers and what you are responsible for."
      },
      points: [
        { de: "Erster Stichpunkt zu einer konkreten Aufgabe oder einem Ergebnis.",
          en: "First bullet on a concrete responsibility or result." },
        { de: "Zweiter Stichpunkt, gerne mit Zahl oder Umfang.",
          en: "Second bullet, ideally with a number or scope." }
      ]
    },
    {
      from: "2021",
      to: "2024",
      role:  { de: "PLATZHALTER \u2014 Studiengang, M.Sc.", en: "PLACEHOLDER \u2014 Programme, M.Sc." },
      org:   { de: "PLATZHALTER \u2014 Hochschule", en: "PLACEHOLDER \u2014 University" },
      place: { de: "Aachen", en: "Aachen" },
      text:  {
        de: "Schwerpunkte, Abschlussnote und Titel der Abschlussarbeit.",
        en: "Focus areas, final grade and thesis title."
      },
      points: []
    },
    {
      from: "2018",
      to: "2021",
      role:  { de: "PLATZHALTER \u2014 Studiengang, B.Sc.", en: "PLACEHOLDER \u2014 Programme, B.Sc." },
      org:   { de: "PLATZHALTER \u2014 Hochschule", en: "PLACEHOLDER \u2014 University" },
      place: { de: "", en: "" },
      text:  { de: "", en: "" },
      points: []
    }
  ],

  /* ----------------------------------------------------------------
     PROJEKTE
     kind:  "academic" oder "work" — steuert den Filter
     year:  Jahr oder Zeitraum als Text
     title, context, text, contribution, outcome: je de/en
     tags:  kurze Schlagworte, gleich in beiden Sprachen
     href / linkLabel: optional, Link loeschen wenn es keinen gibt
     ---------------------------------------------------------------- */
  projects: [
    {
      kind: "work",
      year: "2025",
      title:   { de: "EPO Patent Scraper", en: "EPO Patent Scraper" },
      context: { de: "Eigenes Werkzeug", en: "Personal tool" },
      text: {
        de: "PLATZHALTER \u2014 beschreibe in zwei bis drei S\u00e4tzen, welches Problem das Projekt l\u00f6st und f\u00fcr wen.",
        en: "PLACEHOLDER \u2014 two or three sentences on the problem this solves and for whom."
      },
      contribution: {
        de: "PLATZHALTER \u2014 was genau du gebaut oder entschieden hast.",
        en: "PLACEHOLDER \u2014 what exactly you built or decided."
      },
      outcome: {
        de: "PLATZHALTER \u2014 was dabei herauskam, am besten messbar.",
        en: "PLACEHOLDER \u2014 what came out of it, measurably if possible."
      },
      tags: ["Python", "OPS API", "Patentrecherche"],
      href: "https://github.com/Rex1905/EPO-Patent-Scraper",
      linkLabel: { de: "Auf GitHub ansehen", en: "View on GitHub" }
    },
    {
      kind: "academic",
      year: "2024",
      title:   { de: "PLATZHALTER \u2014 Masterarbeit", en: "PLACEHOLDER \u2014 Master's thesis" },
      context: { de: "PLATZHALTER \u2014 Lehrstuhl, Hochschule", en: "PLACEHOLDER \u2014 Chair, university" },
      text: {
        de: "PLATZHALTER \u2014 Fragestellung und Methodik in zwei bis drei S\u00e4tzen.",
        en: "PLACEHOLDER \u2014 research question and method in two or three sentences."
      },
      contribution: { de: "", en: "" },
      outcome:      { de: "", en: "" },
      tags: ["PLATZHALTER"],
      href: "",
      linkLabel: { de: "", en: "" }
    },
    {
      kind: "academic",
      year: "2021",
      title:   { de: "PLATZHALTER \u2014 Bachelorarbeit", en: "PLACEHOLDER \u2014 Bachelor's thesis" },
      context: { de: "PLATZHALTER \u2014 Lehrstuhl, Hochschule", en: "PLACEHOLDER \u2014 Chair, university" },
      text: {
        de: "PLATZHALTER \u2014 Fragestellung und Methodik.",
        en: "PLACEHOLDER \u2014 research question and method."
      },
      contribution: { de: "", en: "" },
      outcome:      { de: "", en: "" },
      tags: ["PLATZHALTER"],
      href: "",
      linkLabel: { de: "", en: "" }
    }
  ]
};
