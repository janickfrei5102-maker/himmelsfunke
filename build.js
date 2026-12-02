// Setzt die Seiten aus src/seiten/*.html in die Vorlage src/layout.html ein
// und schreibt die fertigen HTML-Dateien ins Hauptverzeichnis.
const fs = require('fs');
const path = require('path');

const seiten = [
  { datei: 'index.html', name: 'Home' },
  { datei: 'heilsitzungen.html', name: 'Heilsitzungen' },
  { datei: 'ueber-mich.html', name: 'Über mich' },
  { datei: 'kontakt.html', name: 'Kontakt' },
];

const layout = fs.readFileSync(path.join(__dirname, 'src/layout.html'), 'utf8');

function navigation(aktiv) {
  return seiten.map(({ datei, name }) => {
    const istAktiv = datei === aktiv;
    const aria = istAktiv ? ' aria-current="page"' : '';
    if (datei === 'kontakt.html') {
      const farbe = istAktiv ? 'bg-magenta-300' : 'bg-white hover:bg-violett-50';
      return `        <li><a class="mt-2 block rounded-full ${farbe} px-5 py-2.5 text-center font-semibold text-nacht md:mt-0" href="${datei}"${aria}>${name}</a></li>`;
    }
    const farbe = istAktiv ? 'text-magenta-300' : 'hover:text-magenta-300';
    return `        <li><a class="block rounded-xl px-3 py-2 md:p-0 ${farbe}" href="${datei}"${aria}>${name}</a></li>`;
  }).join('\n');
}

const fussnavigation = seiten
  .map(({ datei, name }) => `          <li><a class="hover:text-white" href="${datei}">${name}</a></li>`)
  .join('\n');

for (const { datei } of seiten) {
  const quelle = fs.readFileSync(path.join(__dirname, 'src/seiten', datei), 'utf8');
  const kopf = quelle.match(/^<!--\s*(\{[\s\S]*?\})\s*-->\n?/);
  if (!kopf) throw new Error(`${datei}: Kopfzeile mit Titel und Beschreibung fehlt`);
  const meta = JSON.parse(kopf[1]);
  const html = layout
    .replaceAll('{{titel}}', meta.titel)
    .replaceAll('{{beschreibung}}', meta.beschreibung)
    .replace('{{navigation}}', navigation(datei))
    .replace('{{fussnavigation}}', fussnavigation)
    .replace('{{inhalt}}', quelle.slice(kopf[0].length).trimEnd());
  fs.writeFileSync(path.join(__dirname, datei), html);
  console.log('geschrieben:', datei);
}
