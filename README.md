# Himmelsfunke

Statische Website der Heilpraxis Himmelsfunke (Brigitta Brunner, Unterkulm), gebaut mit Tailwind CSS.

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Home |
| `heilsitzungen.html` | Übersicht aller Heilsitzungen |
| `ueber-mich.html` | Werdegang und Ausbildungen |
| `kontakt.html` | Kontaktdaten |
| acht weitere `*.html` | je eine Seite pro Heilsitzung, erzeugt aus `src/heilsitzungen.js` |

## Bearbeiten

Die HTML-Dateien im Hauptverzeichnis werden erzeugt und nicht von Hand bearbeitet.

- `src/heilsitzungen.js`: Texte, Preise und Fotos der acht Heilsitzungen. Daraus entstehen Einzelseiten, Übersicht, Kacheln, Menü und Fusszeile.
- `src/seiten/`: die vier Hauptseiten. Die erste Zeile enthält Titel und Beschreibung.
- `src/layout.html`: Kopf, Menü, Fusszeile, Skripte. Hier stehen auch die Telefonzeiten (`telefonzeit`), nach denen sich die Anrufknöpfe richten.
- `src/animationen/`: die animierten SVG-Grafiken der Heilsitzungen.

```bash
npm install
npm run build   # Seiten zusammensetzen und CSS bauen
```

Das Polarlicht ist eine Vektorgrafik (`assets/img/aurora.svg`), erzeugt mit `node src/aurora.js`.
Schriften liegen lokal in `assets/fonts/` (keine Verbindung zu Google).

## Veröffentlichen

Der Workflow `.github/workflows/deploy.yml` baut die Seite und lädt sie per FTPS (lftp) in den Ordner `/httpdocs/`
des Webhostings (Plesk bei Metanet). Hochgeladen werden alle HTML-Dateien, `favicon.ico`, `.htaccess` und `assets/`.
Der Workflow lädt nur hoch und überschreibt geänderte Dateien. Auf dem Server löscht er nie etwas.

Einrichtung in GitHub unter Settings, Secrets and variables, Actions:

| Typ | Name | Inhalt |
|---|---|---|
| Secret | `FTP_SERVER` | Servername, auf den das FTP-Zertifikat lautet (der Plesk-Server, nicht die Domain) |
| Secret | `FTP_USERNAME` | FTP-Benutzer |
| Secret | `FTP_PASSWORD` | FTP-Passwort |
| Variable (optional) | `FTP_DIR` | Zielordner, Standard `/httpdocs/` |
| Variable | `DEPLOY_AKTIV` | `true` lädt bei jedem Push auf `main` automatisch hoch, sonst nur von Hand |

Von Hand starten: Actions, „Auf Webhosting hochladen (FTPS)“, „Run workflow“. Mit aktivem Testlauf zeigt das
Protokoll nur, was hochgeladen würde.

Ohne GitHub: `npm run build` ausführen und die oben genannten Dateien per FTPS in `/httpdocs/` laden.
Die Seite braucht weder Datenbank noch PHP.
