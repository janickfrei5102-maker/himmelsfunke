// Erzeugt assets/img/aurora.svg: ein violettes Polarlicht als Vektorgrafik.
// Aufruf: node src/aurora.js
const fs = require('fs');
const path = require('path');

const B = 1600, H = 1000;

// deterministischer Zufall, damit die Sterne bei jedem Build gleich bleiben
let s = 7;
const zufall = () => ((s = (s * 16807) % 2147483647) / 2147483647);

// Lichtbänder: gekrümmte, nach oben breiter werdende Strahlen aus einem Punkt unten
function band(x0, y0, x1, y1, breiteUnten, breiteOben, kruemmung) {
  const mx = (x0 + x1) / 2 + kruemmung, my = (y0 + y1) / 2;
  return `M${x0 - breiteUnten},${y0} Q${mx - (breiteUnten + breiteOben) / 2},${my} ${x1 - breiteOben},${y1}
    L${x1 + breiteOben},${y1} Q${mx + (breiteUnten + breiteOben) / 2},${my} ${x0 + breiteUnten},${y0} Z`;
}

const baender = [
  // x0, y0, x1, y1, unten, oben, Krümmung, Farbe, Deckkraft, Unschärfe
  [700, 1050, 150, -50, 60, 260, 120, '#8b4fc4', 0.55, 70],
  [760, 1050, 520, -80, 40, 200, -60, '#b77fe0', 0.55, 55],
  [820, 1050, 900, -100, 30, 150, -140, '#f3dcf5', 0.75, 45],
  [860, 1050, 1160, -60, 40, 200, -40, '#d45ac6', 0.65, 55],
  [900, 1050, 1500, 60, 60, 240, -80, '#a34fc0', 0.5, 70],
  [820, 1050, 1350, 650, 30, 160, 60, '#c9a8f0', 0.45, 45],
  [780, 1050, 260, 640, 30, 170, -40, '#c88ad8', 0.4, 50],
];

const filter = new Set(baender.map(b => b[9]));
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
  <radialGradient id="grund" cx="52%" cy="70%" r="85%">
    <stop offset="0" stop-color="#6a3a9e"/>
    <stop offset="0.45" stop-color="#3f2775"/>
    <stop offset="1" stop-color="#170f36"/>
  </radialGradient>
  <radialGradient id="glut" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#f5c8f0" stop-opacity="0.55"/>
    <stop offset="1" stop-color="#f5c8f0" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="stern" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#fff"/>
    <stop offset="0.15" stop-color="#fff" stop-opacity="0.5"/>
    <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
${[...filter].map(u => `  <filter id="u${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${u}"/></filter>`).join('\n')}
</defs>
<rect width="${B}" height="${H}" fill="url(#grund)"/>
<ellipse cx="840" cy="640" rx="520" ry="380" fill="url(#glut)"/>
`;

for (const [x0, y0, x1, y1, bu, bo, k, farbe, op, u] of baender) {
  svg += `<path d="${band(x0, y0, x1, y1, bu, bo, k)}" fill="${farbe}" opacity="${op}" filter="url(#u${u})"/>\n`;
}

// feine Sterne
for (let i = 0; i < 220; i++) {
  const x = (zufall() * B).toFixed(1), y = (zufall() * H).toFixed(1);
  const r = (0.6 + zufall() * 1.4).toFixed(2), o = (0.35 + zufall() * 0.6).toFixed(2);
  svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${o}"/>\n`;
}
// einige helle Sterne mit Schein
for (let i = 0; i < 14; i++) {
  const x = (zufall() * B).toFixed(1), y = (zufall() * H * 0.85).toFixed(1), r = (4 + zufall() * 4).toFixed(1);
  svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#stern)"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>\n`;
}
svg += '</svg>\n';

fs.writeFileSync(path.join(__dirname, '../assets/img/aurora.svg'), svg);
console.log('aurora.svg:', (svg.length / 1024).toFixed(1), 'KB');
