# Persönliche Website — Lukas Schleicher

Statische, zweisprachige (DE/EN) Website für Werdegang und Projekte.
Kein Build-Schritt, keine Abhängigkeiten: HTML, CSS und etwas JavaScript.

## Inhalte pflegen

Du bearbeitest nur eine einzige Datei:

```
assets/js/content.js
```

Darin liegen vier Blöcke:

| Block      | Inhalt                                        |
|------------|-----------------------------------------------|
| `site`     | Name, Rollenzeile, Kontaktlinks                |
| `ui`       | feste Oberflächentexte (Navigation, Buttons)   |
| `timeline` | Werdegang, **neueste Station zuerst**          |
| `projects` | Projekte, wichtigste zuerst                    |

Jeder Text steht zweimal da, als `de` und `en`:

```js
role: { de: "Patentingenieur", en: "Patent engineer" }
```

Pflegst du eine Sprache nicht, fällt die Seite automatisch auf die andere
zurück — sie bleibt also nie leer. Felder, die du nicht brauchst, lässt du
leer (`""`); das zugehörige Element wird dann gar nicht erst gerendert.

### Eine Station ergänzen

Ein neues Objekt oben in `timeline` einfügen. `to: ""` bedeutet „bis heute"
und markiert den Eintrag als laufend — er bekommt den blauen Punkt.

### Ein Projekt ergänzen

Ein neues Objekt in `projects` einfügen. `kind` steuert den Filter und muss
`"academic"` oder `"work"` sein. Ohne `href` wird kein Link angezeigt.

Alles, was noch `PLATZHALTER` heißt, ist zum Überschreiben gedacht. Links,
deren Adresse `PLATZHALTER` enthält, blendet die Seite automatisch aus.

## Lokal ansehen

`index.html` im Browser öffnen genügt. Oder mit einem kleinen Server:

```bash
python3 -m http.server 8000
```

Dann http://localhost:8000 aufrufen.

## Veröffentlichen über GitHub Pages

1. Im Repository auf **Settings → Pages**.
2. Unter *Build and deployment* als Quelle **Deploy from a branch** wählen.
3. Branch auf `main` und Ordner auf `/ (root)` stellen, speichern.

Die leere Datei `.nojekyll` sorgt dafür, dass GitHub die Dateien
unverändert ausliefert.

Die Seite liegt danach unter **https://rex1905.github.io/Personalwebsite/**.
Alle Pfade im Projekt sind relativ, der Unterpfad macht also keine Probleme.
Willst du die Adresse ohne Unterpfad, benenne das Repository in
`rex1905.github.io` um — dann liegt sie direkt unter `https://rex1905.github.io`.

Für eine eigene Domain (etwa `schleicher-aachen.de`) trägst du diese unter
*Settings → Pages → Custom domain* ein und setzt beim DNS-Anbieter die von
GitHub genannten Einträge.

## Aufbau

```
index.html             Seitengerüst, leere Container
assets/css/site.css    gesamtes Design
assets/js/content.js   deine Inhalte  ← hier pflegst du
assets/js/site.js      baut die Seite aus content.js auf
```

## Gestaltung

Apples Systemwerte: eine Schriftfamilie (SF Pro über den System-Stack),
starker Größen- und Gewichtskontrast, negatives Tracking in Headlines,
980 px Inhaltsspalte, genau ein Akzentblau. Dark Mode folgt der
Systemeinstellung.

Barrierefreiheit: alle Textkontraste erfüllen WCAG 2.1 AA, es gibt einen
Sprunglink, sichtbare Fokusringe und eine saubere Überschriftenhierarchie.
Die Timeline-Animation wird bei `prefers-reduced-motion: reduce`
abgeschaltet; scheitert sie, erscheinen die Inhalte trotzdem.

Die Seite lässt sich als Lebenslauf ausdrucken — Navigation und
Bedienelemente werden dabei ausgeblendet.
