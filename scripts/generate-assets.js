/**
 * generate-assets.js
 * Generates original placeholder SVG imagery for the Meridian Supply Co. prototype.
 * Run:  node scripts/generate-assets.js
 * Output: prototype/assets/img/*.svg
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'prototype', 'assets', 'img');

const C = {
  navy900: '#0B2236', navy800: '#0E2E48', navy700: '#123B5A',
  navy600: '#1B4A6E', navy500: '#27608F', navy100: '#E3ECF3',
  brass500: '#B99153', brass600: '#A67E3F', brass400: '#CBA96F', brass100: '#F0E5D3',
  bg: '#F6F4F0', white: '#FFFFFF',
  tan: '#B79A6B', leather: '#8C6B4A', leatherD: '#6B4E33', leatherL: '#A67F57',
  ink: '#2B2B2B', gray: '#C9C2B6', sand: '#E8E0D2'
};

const linear = (id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 1) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
  stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('') +
  `</linearGradient>`;

const defs = (body) => `<defs>${body}</defs>`;

const svg = (w, h, body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${extra}>${body}</svg>`;

const bgFull = (w, h, c1 = '#FBF9F6', c2 = C.sand) =>
  `<rect width="${w}" height="${h}" fill="${c1}"/>` +
  `<rect width="${w}" height="${h}" fill="url(#bgG)"/>`;

const bgDefs = () =>
  defs(
    linear('bgG', [[0, '#FFFFFF'], [1, C.sand]], 0, 0, 1, 1) +
    linear('navyG', [[0, C.navy600], [1, C.navy800]], 0, 0, 1, 1) +
    linear('brassG', [[0, C.brass400], [1, C.brass600]], 0, 0, 1, 1) +
    linear('leathG', [[0, C.leatherL], [1, C.leatherD]], 0, 0, 1, 1)
  );

const floorShadow = (cx, cy, rx, ry = rx * 0.12, a = 0.16) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#123B5A" opacity="${a}"/>`;

function write(name, content) {
  fs.writeFileSync(path.join(OUT, name), content);
  console.log('  ✓', name);
}

/* ------------------------------------------------------------------ */
/* PRODUCT IMAGES (800 x 800)                                          */
/* ------------------------------------------------------------------ */

function briefcase() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 620, 240) +
    `<g>
      <path d="M400 380 q0 -70 60 -70 q60 0 60 70" fill="none" stroke="url(#leathG)" stroke-width="26" stroke-linecap="round"/>
      <rect x="370" y="360" width="60" height="26" rx="13" fill="url(#brassG)"/>
      <rect x="170" y="400" width="460" height="210" rx="18" fill="url(#leathG)"/>
      <rect x="170" y="400" width="460" height="100" rx="18" fill="#ffffff" opacity="0.06"/>
      <rect x="150" y="482" width="500" height="8" rx="4" fill="#4a3524" opacity="0.55"/>
      <rect x="186" y="416" width="428" height="178" rx="10" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.85"/>
      <rect x="355" y="486" width="90" height="34" rx="17" fill="url(#brassG)"/>
      <circle cx="380" cy="503" r="7" fill="#F5E9D5"/>
      <circle cx="420" cy="503" r="7" fill="#F5E9D5"/>
      <circle cx="196" cy="426" r="7" fill="url(#brassG)"/>
      <circle cx="604" cy="426" r="7" fill="url(#brassG)"/>
      <circle cx="196" cy="584" r="7" fill="url(#brassG)"/>
      <circle cx="604" cy="584" r="7" fill="url(#brassG)"/>
    </g>`);
}

function laptopSleeve() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 610, 250) +
    `<g>
      <rect x="180" y="330" width="440" height="270" rx="20" fill="url(#leathG)"/>
      <rect x="180" y="330" width="440" height="96" rx="20" fill="#ffffff" opacity="0.07"/>
      <rect x="200" y="350" width="400" height="230" rx="12" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.8"/>
      <path d="M180 430 q220 78 440 0 v-14 q-220 60 -440 0 z" fill="#7A5A3C"/>
      <path d="M180 430 q220 78 440 0 v-14 q-220 60 -440 0 z" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="8 7" opacity="0.8"/>
      <rect x="330" y="452" width="140" height="34" rx="17" fill="url(#brassG)"/>
      <text x="400" y="474" font-family="Georgia, serif" font-size="15" fill="#fff" text-anchor="middle" letter-spacing="3">MERIDIAN</text>
    </g>`);
}

function weekenderTote() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 640, 250) +
    `<g>
      <path d="M320 350 q0 -70 80 -70 q80 0 80 70" fill="none" stroke="url(#leathG)" stroke-width="22" stroke-linecap="round"/>
      <path d="M400 300 v40" stroke="url(#brassG)" stroke-width="20"/>
      <path d="M220 400 q0 220 20 230 h320 q20 -10 20 -230 z" fill="url(#leathG)"/>
      <path d="M220 400 h360" stroke="#4a3524" stroke-width="8" opacity="0.5"/>
      <path d="M245 420 q155 40 310 0" stroke="#E9D9C3" stroke-width="3" fill="none" stroke-dasharray="9 8" opacity="0.8"/>
      <rect x="330" y="450" width="140" height="38" rx="19" fill="url(#brassG)"/>
      <text x="400" y="474" font-family="Georgia, serif" font-size="15" fill="#fff" text-anchor="middle" letter-spacing="3">MERIDIAN</text>
    </g>`);
}


function deskOrganizer() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 620, 250) +
    `<g>
      <rect x="180" y="500" width="440" height="26" rx="13" fill="url(#brassG)"/>
      <circle cx="210" cy="513" r="6" fill="#F5E9D5"/>
      <circle cx="590" cy="513" r="6" fill="#F5E9D5"/>
      <rect x="210" y="330" width="380" height="175" rx="12" fill="url(#leathG)"/>
      <rect x="210" y="330" width="380" height="52" rx="12" fill="#ffffff" opacity="0.07"/>
      <rect x="232" y="400" width="120" height="84" rx="8" fill="#3A2A1B"/>
      <rect x="368" y="400" width="120" height="84" rx="8" fill="#3A2A1B"/>
      <rect x="504" y="384" width="64" height="100" rx="8" fill="#3A2A1B"/>
      <rect x="258" y="366" width="10" height="30" rx="5" fill="url(#brassG)"/>
      <rect x="282" y="360" width="10" height="36" rx="5" fill="#6B4E33"/>
      <rect x="306" y="370" width="10" height="26" rx="5" fill="#2B2B2B"/>
    </g>`);
}

function brassLamp() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 600, 220) +
    `<g>
      <circle cx="400" cy="330" r="150" fill="url(#brassG)" opacity="0.16"/>
      <circle cx="400" cy="330" r="95" fill="url(#brassG)" opacity="0.16"/>
      <ellipse cx="400" cy="590" rx="130" ry="26" fill="url(#brassG)"/>
      <ellipse cx="400" cy="586" rx="130" ry="26" fill="#fff" opacity="0.15"/>
      <rect x="385" y="520" width="30" height="52" rx="10" fill="url(#brassG)"/>
      <path d="M400 520 q-10 60 70 60 q90 0 100 -90" fill="none" stroke="url(#brassG)" stroke-width="26" stroke-linecap="round"/>
      <path d="M400 300 q-70 0 -70 66 q70 40 140 0 q0 -66 -70 -66 z" fill="url(#brassG)"/>
      <path d="M400 300 q-70 0 -70 66 q70 40 140 0 q0 -66 -70 -66 z" fill="none" stroke="#F5E9D5" stroke-width="3" opacity="0.6"/>
      <path d="M400 366 q-60 0 -30 110 h60 q30 -110 -30 -110 z" fill="#FFF3D6" opacity="0.35"/>
    </g>`);
}

function cableTray() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 620, 250) +
    `<g>
      <rect x="180" y="380" width="440" height="230" rx="26" fill="#2B2B2B"/>
      <rect x="204" y="404" width="392" height="182" rx="16" fill="#191919"/>
      <path d="M260 500 q60 -70 120 0 q60 70 120 0 q40 -46 80 -8" fill="none" stroke="url(#brassG)" stroke-width="14" stroke-linecap="round"/>
      <path d="M300 540 q60 -50 100 0" fill="none" stroke="#7A5A3C" stroke-width="10" stroke-linecap="round"/>
      <rect x="238" y="430" width="12" height="22" rx="6" fill="url(#brassG)"/>
      <rect x="262" y="424" width="12" height="22" rx="6" fill="url(#brassG)"/>
    </g>`);
}

function ballpoint() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 610, 250) +
    `<g transform="rotate(-32 400 400)">
      <rect x="250" y="318" width="300" height="40" rx="20" fill="url(#leathG)"/>
      <rect x="250" y="318" width="300" height="18" rx="9" fill="#ffffff" opacity="0.12"/>
      <path d="M250 338 l-64 12 q-8 1 -8 -7 v-2 q0 -8 8 -7 z" fill="url(#brassG)"/>
      <rect x="478" y="316" width="90" height="44" rx="22" fill="url(#brassG)"/>
      <rect x="520" y="296" width="10" height="30" rx="5" fill="url(#brassG)"/>
      <rect x="330" y="306" width="8" height="64" rx="4" fill="url(#brassG)"/>
    </g>`);
}

function fountainPen() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 610, 250) +
    `<g transform="rotate(-34 400 400)">
      <rect x="240" y="316" width="320" height="42" rx="21" fill="#20201F"/>
      <rect x="240" y="316" width="320" height="18" rx="9" fill="#ffffff" opacity="0.08"/>
      <path d="M240 337 l-70 14 q-9 2 -9 -7 v0 q0 -9 9 -7 z" fill="url(#brassG)"/>
      <path d="M170 337 q8 16 22 26 l-20 34 q-14 -18 -12 -40 q-4 -6 -2 -12 z" fill="#B9B2A6"/>
      <rect x="494" y="314" width="84" height="46" rx="23" fill="url(#brassG)"/>
      <rect x="320" y="304" width="8" height="66" rx="4" fill="url(#brassG)"/>
    </g>`);
}

function penCase() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 640, 240) +
    `<g>
      <path d="M180 400 q-6 210 8 230 q14 12 16 -230 z" fill="url(#leathG)"/>
      <rect x="200" y="392" width="430" height="250" rx="18" fill="url(#leathG)"/>
      <rect x="200" y="392" width="430" height="250" rx="18" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.8"/>
      <rect x="236" y="424" width="150" height="30" rx="15" fill="#2B2B2B"/>
      <rect x="236" y="480" width="150" height="30" rx="15" fill="url(#leathG)"/>
      <rect x="236" y="536" width="150" height="30" rx="15" fill="url(#brassG)"/>
      <rect x="420" y="424" width="170" height="30" rx="15" fill="#3A2A1B"/>
      <rect x="420" y="480" width="170" height="30" rx="15" fill="#1B1B1B"/>
      <rect x="420" y="536" width="170" height="30" rx="15" fill="url(#brassG)"/>
      <rect x="320" y="404" width="8" height="32" rx="4" fill="url(#brassG)"/>
      <rect x="520" y="404" width="8" height="32" rx="4" fill="url(#brassG)"/>
    </g>`);
}

function notebook() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 620, 240) +
    `<g>
      <rect x="190" y="330" width="420" height="290" rx="12" fill="url(#leathG)"/>
      <rect x="190" y="330" width="420" height="290" rx="12" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.8"/>
      <rect x="222" y="358" width="356" height="234" rx="6" fill="#F7F3EB"/>
      <rect x="222" y="358" width="356" height="234" rx="6" fill="none" stroke="#DDD5C4" stroke-width="1.5"/>
      <line x1="250" y1="400" x2="460" y2="400" stroke="#B9B2A6" stroke-width="4" stroke-linecap="round"/>
      <line x1="250" y1="428" x2="520" y2="428" stroke="#B9B2A6" stroke-width="4" stroke-linecap="round"/>
      <line x1="250" y1="456" x2="490" y2="456" stroke="#B9B2A6" stroke-width="4" stroke-linecap="round"/>
      <rect x="400" y="360" width="178" height="42" rx="8" fill="url(#brassG)"/>
      <text x="489" y="387" font-family="Georgia, serif" font-size="16" fill="#fff" text-anchor="middle" letter-spacing="2">MERIDIAN</text>
    </g>`);
}

function chargingMat() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 620, 260) +
    `<g>
      <rect x="170" y="400" width="460" height="200" rx="100" fill="#22201C"/>
      <rect x="170" y="400" width="460" height="200" rx="100" fill="none" stroke="#3D3933" stroke-width="3"/>
      <circle cx="400" cy="500" r="46" fill="none" stroke="url(#brassG)" stroke-width="5" stroke-dasharray="14 9"/>
      <path d="M392 478 h16 l-12 20 h12 l-16 22" fill="none" stroke="url(#brassG)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="300" y="512" width="200" height="8" rx="4" fill="#4A463E"/>
      <circle cx="250" cy="500" r="8" fill="#2F7D5B"/>
    </g>`);
}

function valetTray() {
  return svg(800, 800,
    bgDefs() + bgFull(800, 800) + floorShadow(400, 620, 250) +
    `<g>
      <path d="M180 380 q0 -40 40 -40 h360 q40 0 40 40 v150 q0 60 -70 60 h-300 q-70 0 -70 -60 z" fill="url(#leathG)"/>
      <path d="M180 380 q0 -40 40 -40 h360 q40 0 40 40 v150 q0 60 -70 60 h-300 q-70 0 -70 -60 z" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.8"/>
      <circle cx="320" cy="470" r="52" fill="none" stroke="url(#brassG)" stroke-width="8"/>
      <rect x="280" y="416" width="80" height="12" rx="6" fill="url(#brassG)"/>
      <rect x="300" y="430" width="8" height="70" rx="4" fill="url(#brassG)"/>
      <rect x="392" y="448" width="6" height="44" rx="3" fill="url(#brassG)"/>
      <circle cx="395" cy="444" r="9" fill="url(#brassG)"/>
      <circle cx="460" cy="470" r="26" fill="none" stroke="#8C6B4A" stroke-width="7"/>
      <circle cx="460" cy="470" r="26" fill="none" stroke="url(#brassG)" stroke-width="3" stroke-dasharray="6 5"/>
    </g>`);
}


/* ------------------------------------------------------------------ */
/* CATEGORY IMAGES (800 x 600)                                          */
/* ------------------------------------------------------------------ */

const catScene = (art) => svg(800, 600,
  bgDefs() + bgFull(800, 600) + floorShadow(400, 470, 220) + art);

function catBusinessBags() {
  return catScene(
    `<g>
      <path d="M400 300 q0 -58 52 -58 q52 0 52 58" fill="none" stroke="url(#leathG)" stroke-width="20" stroke-linecap="round"/>
      <rect x="230" y="300" width="340" height="160" rx="14" fill="url(#leathG)"/>
      <rect x="245" y="315" width="310" height="130" rx="10" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="9 8" opacity="0.8"/>
      <rect x="360" y="360" width="80" height="26" rx="13" fill="url(#brassG)"/>
    </g>`);
}

function catDeskAccessories() {
  return catScene(
    `<g>
      <circle cx="400" cy="240" r="96" fill="url(#brassG)" opacity="0.14"/>
      <path d="M400 380 q-8 46 54 46 q70 0 78 -70" fill="none" stroke="url(#brassG)" stroke-width="22" stroke-linecap="round"/>
      <path d="M400 180 q-54 0 -54 52 q54 32 108 0 q0 -52 -54 -52 z" fill="url(#brassG)"/>
      <rect x="180" y="420" width="440" height="22" rx="11" fill="url(#brassG)"/>
      <rect x="230" y="330" width="300" height="94" rx="10" fill="url(#leathG)"/>
      <rect x="250" y="356" width="92" height="52" rx="7" fill="#3A2A1B"/>
      <rect x="356" y="356" width="92" height="52" rx="7" fill="#3A2A1B"/>
      <rect x="462" y="346" width="46" height="62" rx="7" fill="#3A2A1B"/>
    </g>`);
}

function catWriting() {
  return catScene(
    `<g transform="rotate(-28 400 310)">
      <rect x="250" y="290" width="300" height="40" rx="20" fill="url(#leathG)"/>
      <path d="M250 310 l-64 12 q-8 1 -8 -7 v-2 q0 -8 8 -7 z" fill="url(#brassG)"/>
      <rect x="478" y="288" width="90" height="44" rx="22" fill="url(#brassG)"/>
      <rect x="520" y="268" width="10" height="30" rx="5" fill="url(#brassG)"/>
      <rect x="330" y="278" width="8" height="64" rx="4" fill="url(#brassG)"/>
    </g>
    <g transform="rotate(-28 400 310)">
      <rect x="250" y="290" width="300" height="40" rx="20" fill="#20201F"/>
      <path d="M250 310 l-64 12 q-8 1 -8 -7 v-2 q0 -8 8 -7 z" fill="url(#brassG)"/>
      <rect x="478" y="288" width="90" height="44" rx="22" fill="url(#brassG)"/>
      <rect x="330" y="278" width="8" height="64" rx="4" fill="url(#brassG)"/>
    </g>`);
}

function catOffice() {
  return catScene(
    `<g>
      <rect x="180" y="330" width="440" height="150" rx="75" fill="#22201C"/>
      <circle cx="400" cy="405" r="36" fill="none" stroke="url(#brassG)" stroke-width="4" stroke-dasharray="12 7"/>
      <path d="M393 390 h12 l-10 15 h10 l-12 17" fill="none" stroke="url(#brassG)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="330" y="240" width="140" height="110" rx="8" fill="url(#leathG)"/>
      <rect x="346" y="256" width="108" height="78" rx="4" fill="#F7F3EB"/>
      <line x1="360" y1="280" x2="430" y2="280" stroke="#B9B2A6" stroke-width="4" stroke-linecap="round"/>
      <line x1="360" y1="300" x2="420" y2="300" stroke="#B9B2A6" stroke-width="4" stroke-linecap="round"/>
    </g>`);
}


/* ------------------------------------------------------------------ */
/* HERO / ABOUT / LOGO / MISC                                          */
/* ------------------------------------------------------------------ */

function heroMain() {
  const body =
    defs(
      linear('hbg', [[0, C.navy800], [1, C.navy600]], 0, 0, 1, 1) +
      linear('brassG', [[0, C.brass400], [1, C.brass600]], 0, 0, 1, 1) +
      linear('leathG', [[0, C.leatherL], [1, C.leatherD]], 0, 0, 1, 1)
    ) +
    `<rect width="1200" height="900" fill="url(#hbg)"/>
     <circle cx="1020" cy="120" r="300" fill="#FFFFFF" opacity="0.04"/>
     <circle cx="60" cy="840" r="260" fill="#FFFFFF" opacity="0.03"/>
     <g>
       <ellipse cx="400" cy="690" rx="210" ry="24" fill="#000" opacity="0.25"/>
       <path d="M400 450 q0 -62 55 -62 q55 0 55 62" fill="none" stroke="url(#leathG)" stroke-width="24" stroke-linecap="round"/>
       <rect x="180" y="470" width="440" height="210" rx="16" fill="url(#leathG)"/>
       <rect x="180" y="470" width="440" height="96" rx="16" fill="#fff" opacity="0.07"/>
       <rect x="158" y="552" width="484" height="8" rx="4" fill="#0A2A3F" opacity="0.6"/>
       <rect x="198" y="490" width="404" height="170" rx="10" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.7"/>
       <rect x="352" y="556" width="96" height="32" rx="16" fill="url(#brassG)"/>
       <circle cx="380" cy="572" r="6" fill="#F5E9D5"/>
       <circle cx="420" cy="572" r="6" fill="#F5E9D5"/>
     </g>
     <g transform="rotate(-30 880 560)">
       <rect x="760" y="538" width="240" height="34" rx="17" fill="#20201F"/>
       <path d="M760 555 l-54 10 q-7 1 -7 -6 v-2 q0 -7 7 -6 z" fill="url(#brassG)"/>
       <rect x="952" y="536" width="72" height="38" rx="19" fill="url(#brassG)"/>
     </g>`;
  return svg(1200, 900, body);
}

function aboutStory() {
  const body =
    bgDefs() + bgFull(1200, 900) +
    `<rect x="150" y="140" width="900" height="620" rx="20" fill="#FFFFFF" stroke="#E5E1DA" stroke-width="2"/>
     <rect x="150" y="140" width="900" height="140" rx="20" fill="url(#navyG)"/>
     <rect x="150" y="260" width="900" height="20" fill="url(#navyG)"/>
     <rect x="220" y="330" width="330" height="370" rx="12" fill="url(#leathG)"/>
     <rect x="240" y="352" width="290" height="326" rx="8" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.8"/>
     <rect x="560" y="330" width="300" height="26" rx="13" fill="url(#brassG)"/>
     <rect x="560" y="380" width="240" height="20" rx="10" fill="#C9C2B6"/>
     <rect x="560" y="414" width="290" height="20" rx="10" fill="#C9C2B6"/>
     <rect x="560" y="448" width="200" height="20" rx="10" fill="#C9C2B6"/>
     <rect x="560" y="500" width="150" height="26" rx="13" fill="url(#brassG)"/>
     <rect x="560" y="560" width="290" height="18" rx="9" fill="#DDD5C4"/>
     <rect x="560" y="592" width="260" height="18" rx="9" fill="#DDD5C4"/>
     <rect x="560" y="624" width="280" height="18" rx="9" fill="#DDD5C4"/>
     <rect x="560" y="656" width="180" height="18" rx="9" fill="#DDD5C4"/>`;
  return svg(1200, 900, body);
}

function whyUs() {
  const body =
    bgDefs() + bgFull(1200, 900) +
    `<rect x="160" y="180" width="400" height="400" rx="14" fill="url(#leathG)"/>
     <rect x="180" y="200" width="360" height="360" rx="10" fill="none" stroke="#E9D9C3" stroke-width="3" stroke-dasharray="10 8" opacity="0.8"/>
     <rect x="230" y="240" width="260" height="30" rx="15" fill="url(#brassG)"/>
     <rect x="230" y="300" width="220" height="20" rx="10" fill="#F0E5D3"/>
     <rect x="230" y="340" width="250" height="20" rx="10" fill="#F0E5D3"/>
     <circle cx="330" cy="460" r="70" fill="#F5E9D5"/>
     <path d="M300 455 h60 l-30 40 v-20 h-30 z" fill="url(#brassG)"/>
     <rect x="680" y="220" width="360" height="60" rx="30" fill="url(#brassG)"/>
     <rect x="680" y="320" width="360" height="18" rx="9" fill="#C9C2B6"/>
     <rect x="680" y="356" width="300" height="18" rx="9" fill="#C9C2B6"/>
     <rect x="680" y="392" width="330" height="18" rx="9" fill="#C9C2B6"/>
     <rect x="680" y="460" width="360" height="18" rx="9" fill="#DDD5C4"/>
     <rect x="680" y="494" width="340" height="18" rx="9" fill="#DDD5C4"/>
     <rect x="680" y="528" width="280" height="18" rx="9" fill="#DDD5C4"/>
     <rect x="680" y="600" width="200" height="14" rx="7" fill="#DDD5C4"/>
     <rect x="680" y="630" width="240" height="14" rx="7" fill="#DDD5C4"/>`;
  return svg(1200, 900, body);
}

function ctaBand() {
  const body =
    defs(linear('cbg', [[0, C.navy900], [1, C.navy700]], 0, 0, 1, 1) + linear('brassG', [[0, C.brass400], [1, C.brass600]], 0, 0, 1, 1)) +
    `<rect width="1600" height="420" fill="url(#cbg)"/>
     <circle cx="1200" cy="0" r="420" fill="#FFFFFF" opacity="0.04"/>
     <circle cx="0" cy="420" r="360" fill="#FFFFFF" opacity="0.03"/>
     <g transform="rotate(-28 300 240)">
       <rect x="180" y="222" width="240" height="34" rx="17" fill="url(#brassG)"/>
       <rect x="180" y="222" width="240" height="16" rx="8" fill="#fff" opacity="0.15"/>
     </g>`;
  return svg(1600, 420, body);
}


function favicon() {
  const body =
    defs(linear('fg', [[0, C.brass400], [1, C.brass600]], 0, 0, 1, 1)) +
    `<rect width="64" height="64" rx="14" fill="url(#navyG)"/>
     <path d="M20 44 V22 h6 l6 14 6 -14 h6 v22 h-6 v-13 l-6 13 -6 -13 v13 z" fill="#fff"/>
     <circle cx="45" cy="26" r="6" fill="url(#fg)"/>`;
  return svg(64, 64, body);
}

function logo() {
  const body =
    defs(linear('lg', [[0, C.brass400], [1, C.brass600]], 0, 0, 1, 1)) +
    `<g>
      <rect width="40" height="40" rx="9" fill="url(#navyG)"/>
      <path d="M13 27 V13 h4 l4 8 4 -8 h4 v14 h-4 v-8 l-4 8 -4 -8 v8 z" fill="#fff"/>
      <circle cx="28" cy="16" r="3.5" fill="url(#lg)"/>
    </g>`;
  return svg(40, 40, body);
}

/* ------------------------------------------------------------------ */
/* MAIN                                                                */
/* ------------------------------------------------------------------ */

if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const files = [
  // products
  ['executive-leather-briefcase.svg', briefcase()],
  ['slim-laptop-sleeve.svg', laptopSleeve()],
  ['weekender-tote.svg', weekenderTote()],
  ['heritage-desk-organizer.svg', deskOrganizer()],
  ['brass-desk-lamp.svg', brassLamp()],
  ['cable-management-tray.svg', cableTray()],
  ['walnut-brass-ballpoint.svg', ballpoint()],
  ['onyx-fountain-pen.svg', fountainPen()],
  ['executive-pen-case.svg', penCase()],
  ['leather-notebook-cover.svg', notebook()],
  ['wireless-charging-mat.svg', chargingMat()],
  ['desk-valet-tray.svg', valetTray()],
  // categories
  ['cat-business-bags.svg', catBusinessBags()],
  ['cat-desk-accessories.svg', catDeskAccessories()],
  ['cat-writing-instruments.svg', catWriting()],
  ['cat-office-essentials.svg', catOffice()],
  // misc
  ['hero-main.svg', heroMain()],
  ['about-story.svg', aboutStory()],
  ['why-us.svg', whyUs()],
  ['cta-band.svg', ctaBand()],
  ['favicon.svg', favicon()],
  ['logo.svg', logo()]
];

console.log('Generating prototype images into', OUT);
files.forEach(([name, content]) => write(name, content));
console.log('Done —', files.length, 'images generated.');

