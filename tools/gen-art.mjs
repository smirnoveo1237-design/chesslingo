// Generates rich vector artwork (SVG) for ChessLingo cards and headers.
import { writeFileSync, mkdirSync } from "node:fs";

mkdirSync(new URL("../art/", import.meta.url), { recursive: true });

const PAINT = {
  A0: ["#ffb56b", "#ff7e5f", "#4b2a5e", "#2a1740"],
  A1: ["#8be9a8", "#3fb68b", "#16524b", "#0c2f33"],
  A2: ["#7fd8ff", "#3b8cff", "#1c3a7a", "#101d44"],
  B1: ["#ffd479", "#f08a4b", "#5a2e6e", "#241238"],
  B2: ["#ff8fb1", "#b05bff", "#3d1a63", "#170a2e"]
};

const MOTIF = {
  A0: "pawns",
  A1: "skyline",
  A2: "market",
  B1: "tower",
  B2: "news"
};

function stars(seed, count, w, h, color) {
  let s = seed, out = "";
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < count; i++) {
    const x = (rnd() * w).toFixed(1), y = (rnd() * h * 0.62).toFixed(1);
    const r = (0.8 + rnd() * 2.2).toFixed(1);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${(0.25 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  return out;
}

function knight(color, x, y, scale, opacity) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">
    <path d="M60 190 C60 150 80 138 100 120 C84 118 72 108 72 92 C72 70 94 58 114 62 C118 46 136 40 152 48 C172 56 178 78 170 98 C188 116 200 144 200 190 Z" fill="${color}"/>
    <rect x="52" y="186" width="158" height="18" rx="9" fill="${color}"/>
    <circle cx="118" cy="84" r="6" fill="rgba(0,0,0,0.35)"/>
  </g>`;
}

function palace(tint) {
  return `<g stroke="${tint}" stroke-width="1.4" fill="none" opacity="0.55">
    <path d="M0 0 H320 V200 H0 Z" transform="translate(980 30)"/>
  </g>`;
}

function levelArt(id) {
  const [c1, c2, c3, c4] = PAINT[id];
  const motif = MOTIF[id];
  let scene = "";
  if (motif === "pawns") {
    scene =
      `<circle cx="1000" cy="150" r="110" fill="${c1}" opacity="0.9"/>` +
      `<circle cx="1000" cy="150" r="150" fill="${c1}" opacity="0.18"/>` +
      `<g fill="${c4}" opacity="0.85">
        <path d="M900 600 Q980 470 1120 470 Q1250 470 1340 600 Z"/>
        <rect x="820" y="560" width="560" height="60" rx="16" opacity="0.5"/>
      </g>` +
      knight(c4, 1020, 250, 1.45, 0.9) +
      `<g fill="${c4}" opacity="0.96">
        <path d="M700 640 V520 H740 V640 Z"/><circle cx="720" cy="492" r="34"/>
        <path d="M800 640 V540 H836 V640 Z"/><circle cx="818" cy="516" r="26"/>
        <path d="M600 640 V550 H632 V640 Z"/><circle cx="616" cy="528" r="22"/>
      </g>`;
  } else if (motif === "skyline") {
    scene =
      `<circle cx="250" cy="170" r="95" fill="${c1}" opacity="0.28"/>` +
      `<circle cx="250" cy="170" r="55" fill="${c1}" opacity="0.75"/>` +
      `<g fill="${c4}" opacity="0.92">
        <rect x="70" y="470" width="36" height="220"/><rect x="130" y="410" width="44" height="280"/>
        <rect x="196" y="470" width="30" height="220"/><rect x="880" y="450" width="44" height="240"/>
        <rect x="944" y="380" width="52" height="310"/><rect x="1010" y="470" width="36" height="220"/>
        <rect x="1076" y="430" width="48" height="260"/>
      </g>
      <g fill="${c1}" opacity="0.8">
        <rect x="140" y="430" width="8" height="8"/><rect x="156" y="450" width="8" height="8"/>
        <rect x="958" y="400" width="8" height="8"/><rect x="976" y="426" width="8" height="8"/>
        <rect x="1088" y="448" width="8" height="8"/>
      </g>
      <g fill="${c4}" opacity="0.85">
        <circle cx="500" cy="578" r="52"/><circle cx="566" cy="594" r="52"/><circle cx="436" cy="600" r="40"/>
        <rect x="396" y="600" width="214" height="70" rx="24"/>
      </g>` +
      `<circle cx="260" cy="600" r="22" fill="${c4}" opacity="0.85"/><circle cx="404" cy="600" r="22" fill="${c4}" opacity="0.85"/>` +
      `<g fill="${c4}" opacity="0.85"><rect x="700" y="600" width="20" height="80"/><rect x="760" y="600" width="20" height="80"/><rect x="860" y="560" width="22" height="120"/></g>` +
      `<g fill="${c1}" opacity="0.9"><circle cx="710" cy="560" r="44"/><circle cx="870" cy="520" r="52"/></g>`;
  } else if (motif === "market") {
    scene =
      `<circle cx="800" cy="150" r="120" fill="${c1}" opacity="0.2"/>` +
      `<g opacity="0.92">
        <path d="M0 520 Q220 470 420 510 T900 520 T1280 500 V800 H0 Z" fill="${c4}"/>
        <path d="M0 580 Q240 520 480 560 T960 570 T1280 550 V800 H0 Z" fill="${c3}"/>
      </g>
      <g fill="${c4}" opacity="0.9">
        <rect x="820" y="470" width="26" height="160"/><rect x="900" y="450" width="26" height="180"/>
        <rect x="800" y="430" width="150" height="34" rx="10"/>
        <rect x="990" y="460" width="170" height="20" rx="8"/><rect x="1000" y="480" width="20" height="140"/><rect x="1130" y="480" width="20" height="140"/>
      </g>` +
      knight(c4, 180, 330, 1.15, 0.88) +
      `<g fill="${c1}" opacity="0.85"><circle cx="980" cy="430" r="30"/><circle cx="1040" cy="440" r="26"/><circle cx="1100" cy="428" r="24"/></g>` +
      `<g fill="${c2}" opacity="0.8"><circle cx="700" cy="640" r="58" fill="none" stroke="${c1}" stroke-width="10"/><circle cx="700" cy="640" r="58" fill="none" stroke="${c2}" stroke-width="10" stroke-dasharray="160 210"/><circle cx="700" cy="640" r="14" fill="${c1}"/></g>`;
  } else if (motif === "tower") {
    scene =
      `<circle cx="1060" cy="140" r="120" fill="${c1}" opacity="0.28"/>` +
      `<g fill="${c4}" opacity="0.94">
        <rect x="760" y="300" width="80" height="320"/><rect x="850" y="230" width="96" height="390"/>
        <rect x="958" y="350" width="74" height="270"/><rect x="1042" y="270" width="104" height="350"/>
        <rect x="1158" y="390" width="70" height="230"/>
        <rect x="890" y="180" width="16" height="60"/><rect x="1086" y="216" width="16" height="60"/>
      </g>
      <g fill="${c1}" opacity="0.85">
        <rect x="870" y="260" width="10" height="14"/><rect x="890" y="300" width="10" height="14"/>
        <rect x="910" y="350" width="10" height="14"/><rect x="1064" y="300" width="10" height="14"/>
        <rect x="1090" y="350" width="10" height="14"/><rect x="1116" y="300" width="10" height="14"/>
        <rect x="780" y="330" width="10" height="14"/><rect x="976" y="380" width="10" height="14"/>
      </g>
      <g transform="translate(150 400)" opacity="0.95">
        <rect x="0" y="0" width="190" height="120" rx="16" fill="${c4}"/>
        <rect x="0" y="0" width="190" height="26" rx="10" fill="${c1}"/>
        <path d="M20 26 L60 86 L100 26 Z" fill="${c1}" opacity="0.65"/>
      </g>` +
      `<g fill="${c4}" opacity="0.92">
        <path d="M330 580 h70 v-90 l-20 18 v-26 l-20 18 v-26 l-20 18 v-26 l-20 18 z" fill="${c2}"/>
      </g>` +
      knight(c2, 520, 380, 1.25, 0.95);
  } else {
    scene =
      `<circle cx="1020" cy="170" r="130" fill="${c1}" opacity="0.25"/>` +
      `<g fill="${c4}" opacity="0.95">
        <path d="M0 600 Q200 560 420 590 T880 590 T1280 560 V800 H0 Z"/>
      </g>
      <g fill="${c3}" opacity="0.9">
        <path d="M0 640 Q260 600 520 630 T1040 630 T1280 610 V800 H0 Z"/>
      </g>
      <g transform="translate(820 330)" stroke="${c1}" stroke-width="8" fill="none" opacity="0.9">
        <circle cx="70" cy="70" r="66"/><circle cx="250" cy="70" r="66" opacity="0.6"/>
        <path d="M136 30 H184 M136 70 H184 M136 110 H184"/>
      </g>
      <g fill="${c4}" opacity="0.92">
        <rect x="180" y="360" width="18" height="150" rx="9"/><ellipse cx="189" cy="350" rx="40" ry="28"/>
        <rect x="300" y="330" width="18" height="180" rx="9"/><ellipse cx="309" cy="318" rx="46" ry="32"/>
      </g>
      <g fill="${c1}" opacity="0.8">
        <circle cx="660" cy="360" r="16"/><circle cx="700" cy="330" r="10"/><circle cx="636" cy="320" r="8"/>
      </g>` +
      knight(c1, 470, 360, 1.35, 0.96);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c3}"/><stop offset="0.55" stop-color="${c4}"/><stop offset="1" stop-color="#070b16"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.18" r="0.7">
      <stop offset="0" stop-color="${c2}" stop-opacity="0.55"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#060912" stop-opacity="0.92"/><stop offset="0.62" stop-color="#060912" stop-opacity="0.25"/><stop offset="1" stop-color="#060912" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="800" fill="url(#bg)"/>
  <rect width="1280" height="800" fill="url(#glow)"/>
  ${stars(id.charCodeAt(1) * 977, 46, 1280, 800, c1)}
  <g opacity="0.35"><circle cx="1150" cy="690" r="240" fill="none" stroke="${c1}" stroke-width="1.2"/>
  <circle cx="1150" cy="690" r="320" fill="none" stroke="${c1}" stroke-width="0.8"/></g>
  ${scene}
  <rect width="1280" height="800" fill="url(#fade)"/>
</svg>`;
}

for (const id of Object.keys(PAINT)) {
  writeFileSync(new URL(`../art/level-${id.toLowerCase()}.svg`, import.meta.url), levelArt(id));
}

// Wide headers for chess and idioms tabs, and a course hero.
const heroes = {
  chess: { a: "#ffd479", b: "#c98b3a", c: "#1b2a4a", d: "#0a1224", label: "knight" },
  idioms: { a: "#ff9fc0", b: "#b05bff", c: "#2a1746", d: "#0c0718", label: "reel" },
  course: { a: "#9be7c4", b: "#4bb3a0", c: "#17324a", d: "#081422", label: "books" }
};

function heroArt(name) {
  const h = heroes[name];
  let focal = "";
  if (h.label === "knight") {
    focal =
      knight(h.a, 860, 90, 2.2, 0.95) +
      `<g fill="none" stroke="${h.b}" stroke-width="3" opacity="0.55">
        <circle cx="1040" cy="300" r="180"/><circle cx="1040" cy="300" r="250"/>
      </g>` +
      `<g fill="${h.a}" opacity="0.85">
        <circle cx="240" cy="120" r="5"/><circle cx="330" cy="70" r="3"/><circle cx="540" cy="350" r="4"/>
        <circle cx="120" cy="330" r="3"/><circle cx="420" cy="60" r="4"/>
      </g>`;
  } else if (h.label === "reel") {
    focal =
      `<g transform="translate(880 100)" opacity="0.95">
        <circle cx="140" cy="140" r="130" fill="${h.b}" opacity="0.22"/>
        <circle cx="140" cy="140" r="100" fill="none" stroke="${h.a}" stroke-width="10"/>
        <circle cx="140" cy="140" r="20" fill="${h.a}"/>
        <g fill="${h.a}"><circle cx="140" cy="80" r="16"/><circle cx="140" cy="200" r="16"/><circle cx="80" cy="140" r="16"/><circle cx="200" cy="140" r="16"/></g>
        <path d="M20 270 Q160 220 320 250" stroke="${h.a}" stroke-width="6" fill="none" opacity="0.6"/>
      </g>
      <g fill="${h.a}" opacity="0.8">
        <circle cx="360" cy="90" r="4"/><circle cx="580" cy="140" r="3"/><circle cx="260" cy="220" r="5"/>
        <circle cx="700" cy="70" r="3"/><circle cx="470" cy="250" r="4"/>
      </g>`;
  } else {
    focal =
      `<g transform="translate(870 80)" opacity="0.95">
        <rect x="0" y="150" width="330" height="28" rx="10" fill="${h.a}"/>
        <rect x="30" y="70" width="42" height="110" rx="6" fill="${h.b}"/>
        <rect x="84" y="40" width="46" height="140" rx="6" fill="${h.a}"/>
        <rect x="142" y="84" width="40" height="96" rx="6" fill="#7fd8ff"/>
        <rect x="194" y="56" width="48" height="124" rx="6" fill="${h.a}"/>
        <rect x="254" y="96" width="40" height="84" rx="6" fill="${h.b}"/>
      </g>` +
      knight("#0a1224", 950, 280, 1.05, 0.75) +
      `<g fill="${h.a}" opacity="0.85"><circle cx="420" cy="70" r="4"/><circle cx="610" cy="120" r="3"/><circle cx="300" cy="180" r="3"/><circle cx="740" cy="60" r="4"/></g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 420" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="hbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${h.c}"/><stop offset="1" stop-color="${h.d}"/>
    </linearGradient>
    <radialGradient id="hglow" cx="0.78" cy="0.25" r="0.75">
      <stop offset="0" stop-color="${h.b}" stop-opacity="0.55"/><stop offset="1" stop-color="${h.b}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hfade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#060912" stop-opacity="0.9"/><stop offset="0.55" stop-color="#060912" stop-opacity="0.3"/><stop offset="1" stop-color="#060912" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="420" fill="url(#hbg)"/>
  <rect width="1280" height="420" fill="url(#hglow)"/>
  ${stars(name.charCodeAt(0) * 733, 36, 1280, 420, h.a)}
  <g opacity="0.35" fill="none" stroke="${h.a}" stroke-width="1">
    <path d="M0 380 Q320 320 640 370 T1280 340"/>
    <path d="M0 350 Q320 290 640 340 T1280 310"/>
  </g>
  ${focal}
  <rect width="1280" height="420" fill="url(#hfade)"/>
</svg>`;
}

for (const name of Object.keys(heroes)) {
  writeFileSync(new URL(`../art/hero-${name}.svg`, import.meta.url), heroArt(name));
}

// Two illustration cards for the former video lessons.
writeFileSync(
  new URL("../art/scene-graveyard.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2140"/><stop offset="0.6" stop-color="#4a3b5e"/><stop offset="1" stop-color="#c07a5a"/></linearGradient>
    <radialGradient id="moon" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff3d6"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#sky)"/>
  <circle cx="980" cy="150" r="150" fill="url(#moon)" opacity="0.7"/>
  <circle cx="980" cy="150" r="62" fill="#fff3d6"/>
  <g fill="#12162a">
    <path d="M0 470 Q160 400 300 450 T560 460 T820 430 T1060 460 T1280 430 V720 H0 Z"/>
  </g>
  <g fill="#0a0d1a">
    <path d="M0 560 Q220 500 420 540 T860 540 T1280 510 V720 H0 Z"/>
    <path d="M180 560 V440 M180 470 H240 M180 440 Q210 430 240 440" stroke="#0a0d1a" stroke-width="14" fill="none"/>
    <path d="M980 560 V450 H1040 V560 M990 500 H1030 M990 530 H1030" stroke="#0a0d1a" stroke-width="12" fill="none"/>
  </g>
  <g fill="#0a0d1a" opacity="0.92">
    <rect x="520" y="500" width="70" height="120" rx="34"/><rect x="610" y="490" width="64" height="130" rx="30"/>
    <circle cx="545" cy="486" r="30"/><circle cx="632" cy="476" r="28"/>
  </g>
  <g fill="#ffb86b" opacity="0.85"><circle cx="556" cy="486" r="5"/><circle cx="642" cy="476" r="5"/></g>
  <g stroke="#141a2e" stroke-width="8" opacity="0.8">
    <path d="M120 140 Q180 90 250 130 Q320 80 380 120" fill="none"/>
    <path d="M700 100 Q760 60 820 96 Q880 60 930 92" fill="none"/>
  </g>
  <g fill="#0a0d1a" opacity="0.5">
    <ellipse cx="640" cy="680" rx="520" ry="70"/>
  </g>
</svg>`
);

writeFileSync(
  new URL("../art/scene-news.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="ns" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#101b3a"/><stop offset="1" stop-color="#2a1240"/></linearGradient>
    <radialGradient id="gl" cx="0.5" cy="0.2" r="0.8"><stop offset="0" stop-color="#ff5d7a" stop-opacity="0.35"/><stop offset="1" stop-color="#ff5d7a" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#ns)"/>
  <rect width="1280" height="720" fill="url(#gl)"/>
  <g fill="#0b1026" opacity="0.9">
    <rect x="80" y="120" width="300" height="210" rx="16"/><rect x="440" y="90" width="400" height="250" rx="16"/>
    <rect x="880" y="120" width="320" height="210" rx="16"/>
  </g>
  <g fill="none" stroke="#ffd479" stroke-width="3" opacity="0.6">
    <rect x="100" y="140" width="260" height="170" rx="8"/><rect x="460" y="110" width="360" height="210" rx="8"/>
    <rect x="900" y="140" width="280" height="170" rx="8"/>
    <path d="M120 250 Q200 170 300 230 M480 230 Q580 130 700 210 Q760 180 800 210 M920 250 Q1000 170 1100 220 Q1140 200 1170 190"/>
  </g>
  <g fill="#e8eefc"><circle cx="220" cy="200" r="24"/><circle cx="640" cy="180" r="30"/><circle cx="1030" cy="200" r="26"/></g>
  <g fill="#0a0d1e">
    <rect x="0" y="560" width="1280" height="160"/>
    <path d="M120 600 H1160" stroke="#2a355c" stroke-width="3"/>
  </g>
  <g fill="#ffd479">
    <rect x="600" y="470" width="26" height="110" rx="12"/><ellipse cx="613" cy="452" rx="40" ry="30"/>
  </g>
  <g fill="#ff8fb1"><circle cx="613" cy="450" r="10"/></g>
  <g fill="#0a0d1e" opacity="0.96">
    <rect x="520" y="610" width="140" height="120" rx="46"/><rect x="690" y="590" width="150" height="140" rx="50"/>
    <circle cx="570" cy="580" r="44"/><circle cx="750" cy="560" r="46"/>
  </g>
  <g fill="#ffe7c2" opacity="0.9"><circle cx="582" cy="580" r="6"/><circle cx="762" cy="560" r="6"/></g>
</svg>`
);

console.log("art svg files generated");
