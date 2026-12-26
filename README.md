# Persönliche Website — Lukas Schleicher

Statisch, zweisprachig (DE/EN), ohne Build-Schritt und ohne Abhängigkeiten.
Nur HTML, CSS und etwas JavaScript. Was du im Browser öffnest, ist genau
das, was im Repository liegt.

---

## Welche Datei macht was

| Datei | Inhalt | Fasst du an? |
|---|---|---|
| `assets/js/content.js` | **Alle deine Inhalte.** Name, Leitsatz, Fakten, Werdegang, Projekte, Links | **Ja, hier pflegst du** |
| `assets/css/site.css` | Gesamtes Design: Farben, Schriftgrößen, Abstände | Nur für Farben |
| `index.html` | Leeres Seitengerüst, das zur Laufzeit gefüllt wird | Selten |
| `assets/js/site.js` | Baut die Seite aus `content.js` auf | Nein |

Für neunzig Prozent aller Änderungen reicht `content.js`.

---

## Die Grundregeln von `content.js`

**Jeder Text steht zweimal da**, einmal `de` und einmal `en`:

```js
role: { de: "Produktmanager", en: "Product Manager" }
```

Pflegst du nur eine Sprache, fällt die Seite automatisch auf die andere
zurück — leer bleibt nie etwas stehen.

**Leere Felder verschwinden.** Schreibst du `text: { de: "", en: "" }`,
wird der Absatz gar nicht erst erzeugt. Du musst nichts löschen, um etwas
wegzulassen.

**Eigennamen brauchen keine Übersetzung.** Statt eines Objekts darf überall
auch ein einfacher Text stehen:

```js
tags: ["Python", { de: "Datenpipeline", en: "Data pipeline" }]
```

**Achte auf Kommas.** Zwischen zwei Einträgen steht ein Komma, nach dem
letzten keins. Ein fehlendes oder überzähliges Komma lässt die ganze Seite
leer. Siehe „Wenn die Seite weiß bleibt" ganz unten.

---

## Die häufigsten Änderungen

### Den Leitsatz ändern

Im Block `site`. Das Wort zwischen `*Sternchen*` erscheint kursiv und rot —
genau eins pro Satz, sonst verpufft die Wirkung.

```js
quote: {
  de: "Die eleganteste Lösung ist selten die, die *gebaut* wird. …",
  en: "The most elegant solution is rarely the one that gets *built*. …"
},
```

### Eine Station im Werdegang ergänzen

Neues Objekt in `timeline`, **nach Beginn sortiert, neueste zuerst**:

```js
{
  from: "03/2027", to: "",
  role:  { de: "Consultant", en: "Consultant" },
  org:   { de: "Firmenname", en: "Firmenname" },
  place: { de: "München", en: "Munich" },
  text:  { de: "Ein bis zwei Sätze.", en: "One or two sentences." },
  points: [
    { de: "Ein Stichpunkt.", en: "A bullet." }
  ]
},
```

- `to: ""` bedeutet „bis heute" und markiert die Station als laufend —
  sie bekommt den roten Punkt.
- `current: true` markiert eine laufende Station, die trotzdem ein
  geplantes Enddatum trägt, etwa ein Studium mit Abschlusstermin.
- `place` leer lassen, wenn der Ort schon im Namen steckt
  (zum Beispiel „University of California, Irvine").
- `points: []` lässt die Stichpunktliste weg.

### Ein Projekt ergänzen

Neues Objekt in `projects`, **stärkstes zuerst** — das ist die Reihenfolge,
in der sie erscheinen:

```js
{
  kind: "academic",          // "academic" oder "work", steuert den Filter
  year: "2027",              // leer lassen, wenn unbekannt
  title:        { de: "…", en: "…" },
  context:      { de: "Wo und in welchem Rahmen", en: "…" },
  text:         { de: "Worum ging es?", en: "…" },
  contribution: { de: "Was hast du gemacht?", en: "…" },
  outcome:      { de: "Was kam dabei heraus?", en: "…" },
  tags:         ["Python", { de: "Modellierung", en: "Modelling" }],
  href:         "",          // leer = kein Link, kein Trennstrich
  linkLabel:    { de: "", en: "" }
},
```

`kind` muss exakt `"academic"` oder `"work"` heißen, sonst taucht das
Projekt in keinem Filter auf.

### Faktenzeile und Kontaktlinks

Beides im Block `site`. Die Faktenzeile verträgt vier Einträge gut; bei mehr
wird sie zweizeilig. Ein Link, dessen Adresse noch `PLATZHALTER` enthält,
wird automatisch ausgeblendet.

---

## Farben ändern

Ganz oben in `assets/css/site.css`:

```css
:root {
  --paper:  #ffffff;   /* helle Bänder          */
  --ink:    #000000;   /* Text auf Hell         */
  --grey:   #5c5c5c;   /* Nebentext auf Hell    */
  --rule:   #e2e2e2;   /* Haarlinien auf Hell   */
  --red:    #d92415;   /* Akzent auf Hell       */

  --night:   #0a0a0a;  /* dunkle Bänder         */
  --ink-up:  #ffffff;  /* Text auf Dunkel       */
  --grey-up: #9a9a9a;  /* Nebentext auf Dunkel  */
  --rule-up: #2b2b2b;  /* Haarlinien auf Dunkel */
  --red-up:  #ff4b3a;  /* Akzent auf Dunkel     */
}
```

Es gibt **zwei Rottöne**, weil kein einzelnes Rot auf Weiß und auf Schwarz
zugleich lesbar genug ist. Änderst du eines, prüfe beide gegen den
Hintergrund, auf dem es steht: ein Kontrastverhältnis von mindestens
**4,5 : 1** für normalen Text, **3 : 1** für sehr große Schrift. Prüfen
kannst du das zum Beispiel auf
[webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/).

Welcher Abschnitt dunkel ist, steht in `index.html`: die Klasse
`band--dark` macht ein Band schwarz und schreibt alle Farbvariablen darin
automatisch um. Du kannst sie verschieben oder entfernen.

---

## Drei Wege zu arbeiten

### 1. Direkt auf GitHub — am einfachsten, nichts zu installieren

1. [`assets/js/content.js` öffnen](https://github.com/Rex1905/Personalwebsite/blob/main/assets/js/content.js)
2. Oben rechts auf das **Stift-Symbol**
3. Ändern, unten **Commit changes**

Läuft GitHub Pages, ist die Änderung nach ein bis zwei Minuten live.
Gut für Textkorrekturen, unpraktisch für größere Umbauten — du siehst das
Ergebnis erst nach dem Speichern.

### 2. Lokal auf dem Mac — zum Ausprobieren

```bash
git clone https://github.com/Rex1905/Personalwebsite.git
cd Personalwebsite
python3 -m http.server 8000
```

Dann [localhost:8000](http://localhost:8000) öffnen. Nach jeder Änderung
im Browser neu laden. Wenn es passt:

```bash
git add -A
git commit -m "Station ergänzt"
git push
```

Den kleinen Server beendest du mit `Strg + C`.

> `index.html` per Doppelklick zu öffnen, funktioniert auch — nur laden
> manche Browser dann die Dateien aus `assets/` nicht. Der Server oben
> vermeidet das.

### 3. Mit Claude Code

```bash
cd Personalwebsite
claude
```

Dann in normalem Deutsch beschreiben, was sich ändern soll.

---

## Veröffentlichen über GitHub Pages

1. **Settings → Pages**
2. *Build and deployment* → Source: **Deploy from a branch**
3. Branch **main**, Ordner **/ (root)** → **Save**

Danach liegt die Seite unter
**https://rex1905.github.io/Personalwebsite/** und aktualisiert sich bei
jedem Push von selbst. Die leere Datei `.nojekyll` sorgt dafür, dass GitHub
die Dateien unverändert ausliefert.

Für die Adresse ohne Unterpfad benenne das Repository in `rex1905.github.io`
um. Für eine eigene Domain: *Settings → Pages → Custom domain*.

---

## Wenn die Seite weiß bleibt

Fast immer ein Tippfehler in `content.js` — ein fehlendes Komma, eine nicht
geschlossene Klammer oder ein `"` mitten im Text.

So findest du ihn: Seite im Browser öffnen, Rechtsklick → **Untersuchen** →
Reiter **Console**. Dort steht die Zeilennummer.

Ein `"` innerhalb eines Textes muss mit einem Backslash geschützt werden:

```js
text: { de: "Er nannte es \"Projekt Nord\".", en: "…" }
```

Zurücksetzen kannst du jederzeit — jede Version liegt in der
[Commit-Historie](https://github.com/Rex1905/Personalwebsite/commits/main).

---

## Was die Seite sonst noch kann

- **Sprache** wird beim ersten Besuch aus dem Browser erkannt und danach
  im Gerät gemerkt.
- **Barrierefreiheit:** alle Textkontraste erfüllen WCAG 2.1 AA, es gibt
  einen Sprunglink, sichtbare Fokusringe und eine saubere
  Überschriftenhierarchie.
- **Bewegung:** die Timeline blendet beim Scrollen ein. Bei
  `prefers-reduced-motion: reduce` ist das aus; scheitert die Animation,
  erscheinen die Inhalte trotzdem.
- **Drucken:** `Cmd + P` erzeugt eine aufgeräumte Fassung ohne Navigation
  und Bedienelemente — brauchbar als Lebenslauf-PDF.
