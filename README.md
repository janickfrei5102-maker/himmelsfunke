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

Die Seite wird bei jedem Push auf `main` automatisch per FTPS auf das Webhosting (Plesk) hochgeladen
(`.github/workflows/deploy.yml`). Hochgeladen werden die vier HTML-Dateien, `favicon.ico`, `.htaccess` und `assets/`.

Einrichtung in GitHub unter Settings, Secrets and variables, Actions:

| Typ | Name | Inhalt |
|---|---|---|
| Secret | `FTP_SERVER` | FTP-Servername laut Plesk, z. B. `ftp.example.ch` |
| Secret | `FTP_USERNAME` | FTP-Benutzer |
| Secret | `FTP_PASSWORD` | FTP-Passwort |
| Variable (optional) | `FTP_DIR` | Zielordner, Standard `/httpdocs/`. Bei einem FTP-Konto, das nur auf `httpdocs` zeigt: `/` |
| Variable (optional) | `FTP_PROTOCOL` | `ftps` (Standard), `ftp` oder `ftps-legacy` |
| Variable | `DEPLOY_AKTIV` | `true` schaltet den Upload bei jedem Push ein |

Ablauf der ersten Inbetriebnahme:

1. WordPress in Plesk über das WordPress Toolkit entfernen (nach einem Backup).
2. Secrets anlegen.
3. Unter Actions den Workflow "Auf Webhosting hochladen" von Hand starten, mit aktivem Testlauf. Das Protokoll zeigt, was hochgeladen würde.
4. Nochmals von Hand starten, mit ausgeschaltetem Testlauf.
5. Variable `DEPLOY_AKTIV` auf `true` setzen.

Der Workflow merkt sich auf dem Server, was er hochgeladen hat, und löscht nur Dateien, die er selbst früher hochgeladen hat.
