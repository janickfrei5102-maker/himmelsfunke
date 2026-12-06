// Setzt die Seiten aus src/seiten/*.html in die Vorlage src/layout.html ein,
// erzeugt aus src/heilsitzungen.js je eine Seite pro Heilsitzung
// und schreibt die fertigen HTML-Dateien ins Hauptverzeichnis.
const fs = require('fs');
const path = require('path');
const { gruppen, heilsitzungen } = require('./src/heilsitzungen');

const pfad = (...teile) => path.join(__dirname, ...teile);
const layout = fs.readFileSync(pfad('src/layout.html'), 'utf8');
const telefon = 'tel:+41627760887';

// "Fr. 130" soll nie am Zeilenende umbrechen.
const fr = (text) => text.replace(/Fr\. (\d)/g, 'Fr.&nbsp;$1');

const pfeil = (klasse) => `<svg class="${klasse}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6"/></svg>`;
const stern = '<svg class="mt-0.5 h-5 w-5 shrink-0 text-magenta-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.3L20 10l-5.8 1.7L12 18l-2.2-6.3L4 10l5.8-1.7z"/></svg>';
const ortIcon = (ort) => ort === 'praxis'
  ? '<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
  : '<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M5 12.5a10 10 0 0 1 14 0M8 15.5a6 6 0 0 1 8 0M2 9.5a14 14 0 0 1 20 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>';

// ---------- Navigation ----------

const hauptseiten = [
  { datei: 'index.html', name: 'Home' },
  { datei: 'heilsitzungen.html', name: 'Heilsitzungen' },
  { datei: 'ueber-mich.html', name: 'Über mich' },
  { datei: 'kontakt.html', name: 'Kontakt' },
];
const istHeilsitzung = (datei) => datei === 'heilsitzungen.html' || heilsitzungen.some((h) => h.datei === datei);

function untermenu(aktiv) {
  const eintraege = heilsitzungen.map((h) => {
    const ist = h.datei === aktiv;
    const farbe = ist ? 'text-magenta-300 md:bg-violett-50 md:text-violett-700' : 'text-violett-50/85 hover:text-magenta-300 md:text-nacht md:hover:bg-violett-50 md:hover:text-violett-700';
    return `            <li><a class="block rounded-lg px-3 py-1.5 text-base md:py-2 ${farbe}" href="${h.datei}"${ist ? ' aria-current="page"' : ''}>${h.kurztitel}</a></li>`;
  }).join('\n');
  return `          <div class="md:invisible md:absolute md:left-1/2 md:top-full md:w-80 md:-translate-x-1/2 md:pt-4 md:opacity-0 md:transition md:group-hover:visible md:group-hover:opacity-100 md:group-focus-within:visible md:group-focus-within:opacity-100">
            <ul class="ml-3 border-l border-white/15 pl-2 md:ml-0 md:rounded-2xl md:border-0 md:bg-white md:p-2 md:shadow-2xl md:ring-1 md:ring-violett-100">
${eintraege}
            </ul>
          </div>`;
}

function navigation(aktiv) {
  return hauptseiten.map(({ datei, name }) => {
    const istAktiv = datei === aktiv;
    const aria = istAktiv ? ' aria-current="page"' : '';
    if (datei === 'kontakt.html') {
      const farbe = istAktiv ? 'bg-magenta-300' : 'bg-white hover:bg-violett-50';
      return `        <li><a class="mt-2 block rounded-full ${farbe} px-5 py-2.5 text-center font-semibold text-nacht md:mt-0" href="${datei}"${aria}>${name}</a></li>`;
    }
    if (datei === 'heilsitzungen.html') {
      const farbe = istHeilsitzung(aktiv) ? 'text-magenta-300' : 'hover:text-magenta-300';
      return `        <li class="group relative">
          <a class="flex items-center gap-1 rounded-xl px-3 py-2 md:p-0 ${farbe}" href="${datei}"${aria}>${name}<svg class="hidden h-4 w-4 transition md:block md:group-hover:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></svg></a>
${untermenu(aktiv)}
        </li>`;
    }
    const farbe = istAktiv ? 'text-magenta-300' : 'hover:text-magenta-300';
    return `        <li><a class="block rounded-xl px-3 py-2 md:p-0 ${farbe}" href="${datei}"${aria}>${name}</a></li>`;
  }).join('\n');
}

const fussnavigation = hauptseiten
  .map(({ datei, name }) => `          <li><a class="hover:text-white" href="${datei}">${name}</a></li>`)
  .join('\n');
const fussheilsitzungen = heilsitzungen
  .map((h) => `          <li><a class="hover:text-white" href="${h.datei}">${h.kurztitel}</a></li>`)
  .join('\n');

// ---------- Bausteine aus den Daten ----------

function kacheln() {
  return heilsitzungen.map((h) => `          <a href="${h.datei}" class="group flex items-center gap-4 rounded-2xl bg-white p-3 pr-5 shadow-sm ring-1 ring-violett-100 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-violett-300">
            <img src="assets/img/${h.foto}" alt="" class="h-20 w-20 shrink-0 rounded-xl ${h.fotoKlein ? 'bg-white object-contain p-1' : 'object-cover'}" loading="lazy">
            <span class="min-w-0 font-serif text-2xl leading-tight">${h.kurztitel}</span>
            ${pfeil('ml-auto h-5 w-5 shrink-0 text-violett-500 transition group-hover:translate-x-1')}
          </a>`).join('\n');
}

function uebersicht() {
  return gruppen.map((g) => {
    const liste = heilsitzungen.filter((h) => h.gruppe === g.id);
    const quer = liste.length === 1;
    const raster = quer ? '' : liste.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
    const karten = liste.map((h) => `          <a href="${h.datei}" class="group flex flex-col ${quer ? 'md:flex-row' : ''} overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-violett-100 transition hover:-translate-y-1 hover:shadow-xl hover:ring-violett-300">
            <div class="buehne buehne-klein rounded-none${quer ? ' md:w-2/5 md:shrink-0' : ''}">
${fs.readFileSync(pfad('src/animationen', `${h.id}.svg`), 'utf8').trim()}
            </div>
            <div class="flex flex-1 flex-col p-6">
              <p class="text-sm font-semibold uppercase tracking-wider text-violett-500">${h.zusatz || (h.ort === 'praxis' ? 'In der Praxis' : 'Auch als Fernbehandlung')}</p>
              <h3 class="mt-2 text-3xl leading-tight">${h.kurztitel}</h3>
              <p class="mt-3 text-base text-nacht/80">${quer ? h.lead + ' ' : ''}${h.teaser}</p>
              <p class="mt-auto flex items-center justify-between gap-3 pt-6 text-base">
                <span class="font-semibold text-violett-700">${fr(h.preis)}</span>
                ${pfeil('h-5 w-5 shrink-0 text-violett-500 transition group-hover:translate-x-1')}
              </p>
            </div>
          </a>`).join('\n');
    return `    <section class="mx-auto max-w-6xl px-5 pt-20 md:px-8 md:pt-24" aria-labelledby="gruppe-${g.id}">
      <div class="max-w-2xl">
        <h2 id="gruppe-${g.id}" class="text-4xl md:text-5xl">${g.titel}</h2>
        <p class="mt-3 text-lg text-nacht/80">${g.text}</p>
      </div>
      <div class="mt-10 grid gap-6 ${raster}">
${karten}
      </div>
    </section>`;
  }).join('\n\n');
}

// ---------- Einzelseite einer Heilsitzung ----------

function fotoBlock(h) {
  const bild = h.fotoKlein
    ? `<div class="flex items-center justify-center rounded-[2rem] bg-white p-8 shadow-xl shadow-violett-600/15 ring-1 ring-violett-100">
            <img src="assets/img/${h.foto}" alt="${h.fotoAlt}" class="max-h-80 w-auto max-w-full rounded-xl" loading="lazy">
          </div>`
    : `<img src="assets/img/${h.foto}" alt="${h.fotoAlt}" class="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl shadow-violett-600/25" loading="lazy">`;
  const zweites = h.foto2
    ? `\n          <img src="assets/img/${h.foto2}" alt="${h.foto2Alt}" class="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl shadow-violett-600/20" loading="lazy">`
    : '';
  return `<div class="erscheint space-y-6 md:sticky md:top-28">
          ${bild}${zweites}
        </div>`;
}

function seiteHeilsitzung(h, index) {
  const vorher = heilsitzungen[(index + heilsitzungen.length - 1) % heilsitzungen.length];
  const nachher = heilsitzungen[(index + 1) % heilsitzungen.length];
  const svg = fs.readFileSync(pfad('src/animationen', `${h.id}.svg`), 'utf8').trim();

  const absaetze = h.absaetze.map((a) => `            <p>${a}</p>`).join('\n');
  const anwendung = h.anwendung ? `
          <div class="mt-10">
            <h2 class="text-3xl">${h.anwendungTitel}</h2>
            <ul class="mt-5 flex flex-wrap gap-2">
${h.anwendung.map((a) => `              <li class="rounded-full bg-violett-50 px-4 py-2 text-base text-violett-700 ring-1 ring-violett-100">${a}</li>`).join('\n')}
            </ul>
          </div>` : '';
  const schritte = h.schritte.map(([t, b], i) => `              <li class="flex gap-4"><span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violett-600 font-serif text-xl text-white">${i + 1}</span><span><strong class="block">${t}</strong><span class="text-base text-nacht/80">${b}</span></span></li>`).join('\n');
  const fakt = h.fakt ? `
          <p class="mt-10 flex gap-3 rounded-2xl bg-violett-50 p-5 text-base">${stern}<span>${h.fakt}</span></p>` : '';
  const hinweise = h.hinweise ? `
          <ul class="mt-6 space-y-2 text-base text-nacht/80">
${h.hinweise.map((t) => `            <li class="flex gap-3"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violett-500"></span><span>${t}</span></li>`).join('\n')}
          </ul>` : '';

  return `    <section class="aurora-bg schimmer relative isolate overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
      <div class="absolute inset-0 -z-10 bg-gradient-to-b from-nacht/55 via-nacht/30 to-nacht/65"></div>
      <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div class="text-white">
          <a href="heilsitzungen.html" class="inline-flex items-center gap-2 text-base text-violett-100 hover:text-white"><svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m15 6-6 6 6 6"/></svg>Alle Heilsitzungen</a>
          <p class="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-magenta-300">${h.prinzip}</p>
          <h1 class="mt-3 text-5xl leading-[1.05] md:text-6xl">${h.titel}</h1>${h.zusatz ? `
          <p class="mt-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-base font-semibold ring-1 ring-white/30">${h.zusatz}</p>` : ''}
          <p class="mt-5 max-w-xl text-xl text-violett-50/90">${h.lead}</p>
          <div class="mt-8 flex flex-wrap gap-3 text-base">
            <span class="glas inline-flex items-center gap-2 rounded-full px-4 py-2">${ortIcon(h.ort)}${h.ortText}</span>
            <span class="inline-flex items-center rounded-full bg-white px-4 py-2 font-semibold text-nacht">${fr(h.preis)}</span>
          </div>
        </div>
        <figure class="mx-auto w-full max-w-md">
          <div class="buehne shadow-2xl shadow-nacht/50 ring-1 ring-white/25">
${svg}
          </div>
          <figcaption class="mt-3 text-center text-sm text-violett-100/80">${h.animationText}</figcaption>
        </figure>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div class="grid items-start gap-12 md:grid-cols-2 md:gap-16">
        ${fotoBlock(h)}
        <div class="erscheint">
          <div class="space-y-5 text-lg">
${absaetze}
          </div>${anwendung}
          <h2 class="mt-12 text-3xl">${h.schritteTitel}</h2>
          <ol class="mt-6 space-y-5">
${schritte}
          </ol>${fakt}${hinweise}
          <div class="mt-10 rounded-2xl border border-violett-200 p-5">
            <p class="text-sm uppercase tracking-widest text-violett-500">Dauer und Preis</p>
            <p class="mt-1 text-xl font-semibold text-nacht">${fr(h.preis)}</p>
            <p class="mt-1 text-base text-nacht/70">${h.ortText}</p>
          </div>
        </div>
      </div>
    </section>

    <nav class="border-t border-violett-100 bg-violett-50" aria-label="Weitere Heilsitzungen">
      <div class="mx-auto grid max-w-6xl gap-4 px-5 py-10 sm:grid-cols-2 md:px-8">
        <a href="${vorher.datei}" class="group flex items-center gap-3 rounded-2xl bg-white p-5 ring-1 ring-violett-100 transition hover:ring-violett-300">
          <svg class="h-5 w-5 shrink-0 text-violett-500 transition group-hover:-translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m15 6-6 6 6 6"/></svg>
          <span><span class="block text-sm text-nacht/60">Vorherige</span><span class="font-serif text-2xl leading-tight">${vorher.kurztitel}</span></span>
        </a>
        <a href="${nachher.datei}" class="group flex items-center justify-end gap-3 rounded-2xl bg-white p-5 text-right ring-1 ring-violett-100 transition hover:ring-violett-300">
          <span><span class="block text-sm text-nacht/60">Nächste</span><span class="font-serif text-2xl leading-tight">${nachher.kurztitel}</span></span>
          ${pfeil('h-5 w-5 shrink-0 text-violett-500 transition group-hover:translate-x-1')}
        </a>
      </div>
    </nav>

    <section class="aurora-bg schimmer relative isolate overflow-hidden py-20 text-white md:py-24">
      <div class="absolute inset-0 -z-10 bg-nacht/45"></div>
      <div class="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <h2 class="text-4xl md:text-5xl">Rufen Sie mich an</h2>
          <p class="mt-3 max-w-xl text-lg text-violett-50/90">Sie erreichen mich von 9 bis 18 Uhr. Im Gespräch finden wir gemeinsam einen Termin. Falls das Telefon gerade nicht bedient ist, rufe ich Sie zurück.</p>
        </div>
        <a href="${telefon}" data-anruf class="btn-hell">062 776 08 87</a>
      </div>
    </section>`;
}

// ---------- Schreiben ----------

function schreibe(datei, meta, inhalt) {
  const html = layout
    .replaceAll('{{titel}}', meta.titel)
    .replaceAll('{{beschreibung}}', meta.beschreibung)
    .replace('{{navigation}}', navigation(datei))
    .replace('{{fussnavigation}}', fussnavigation)
    .replace('{{fussheilsitzungen}}', fussheilsitzungen)
    .replace('{{inhalt}}', inhalt);
  fs.writeFileSync(pfad(datei), html);
  console.log('geschrieben:', datei);
}

for (const { datei } of hauptseiten) {
  const quelle = fs.readFileSync(pfad('src/seiten', datei), 'utf8');
  const kopf = quelle.match(/^<!--\s*(\{[\s\S]*?\})\s*-->\n?/);
  if (!kopf) throw new Error(`${datei}: Kopfzeile mit Titel und Beschreibung fehlt`);
  const inhalt = quelle.slice(kopf[0].length).trimEnd()
    .replace('{{kacheln}}', kacheln())
    .replace('{{uebersicht}}', uebersicht());
  schreibe(datei, JSON.parse(kopf[1]), inhalt);
}

heilsitzungen.forEach((h, i) => {
  schreibe(h.datei, {
    titel: `${h.kurztitel} · Himmelsfunke`,
    beschreibung: `${h.titel} bei Brigitta Brunner, Heilpraxis Himmelsfunke in Unterkulm. ${h.teaser}`,
  }, seiteHeilsitzung(h, i));
});

// Alte Einzelseiten aus früheren Builds entfernen, die es nicht mehr gibt.
const gueltig = new Set([...hauptseiten.map((s) => s.datei), ...heilsitzungen.map((h) => h.datei)]);
for (const f of fs.readdirSync(__dirname)) {
  if (f.endsWith('.html') && !gueltig.has(f)) console.warn('Hinweis: veraltete Datei', f);
}
