# Himmelsfunke

Statische Website der Heilpraxis Himmelsfunke (Brigitta Brunner, Unterkulm), gebaut mit Tailwind CSS.

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Home |
| `heilsitzungen.html` | Alle Heilsitzungen mit Preisen |
| `ueber-mich.html` | Werdegang und Ausbildungen |
| `kontakt.html` | Kontaktdaten und Praxisräume |

## Bearbeiten

Die HTML-Dateien im Hauptverzeichnis werden erzeugt. Inhalte werden in `src/seiten/` bearbeitet,
Kopf, Navigation und Fusszeile in `src/layout.html`.

```bash
npm install
npm run build   # Seiten zusammensetzen und CSS bauen
```

Das Polarlicht ist eine Vektorgrafik (`assets/img/aurora.svg`), erzeugt mit `node src/aurora.js`.
Schriften liegen lokal in `assets/fonts/` (keine Verbindung zu Google).

## Veröffentlichen

Die vier HTML-Dateien und der Ordner `assets/` auf den Webserver hochladen.
