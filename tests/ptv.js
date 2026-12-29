/* Тест по Инструкции по проверке, испытанию ПТВ, оборудования, устройств, снаряжения и СИЗ
   (приказ МЧС № 199 от 16.06.2022 в редакции приказа от 28.10.2026 № 332).
   Одинаков для всех должностей: 25 случайных заданий из 52 по всем разделам, варианты ответов перемешиваются. */
(function () {

/* ---------- Общие элементы рисунков ---------- */
const DEFS = (p) => `<defs>
  <linearGradient id="${p}metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#a9b2bc"/><stop offset=".7" stop-color="#dfe4e9"/><stop offset="1" stop-color="#7d8792"/></linearGradient>
  <linearGradient id="${p}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#d1a12f"/><stop offset="1" stop-color="#8a6512"/></linearGradient>
  <linearGradient id="${p}red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8453c"/><stop offset="1" stop-color="#9e1b14"/></linearGradient>
  <linearGradient id="${p}wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98a5a"/><stop offset=".5" stop-color="#d3a676"/><stop offset="1" stop-color="#a0723f"/></linearGradient>
  <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece8e1"/><stop offset="1" stop-color="#d9d2c6"/></linearGradient>
  <linearGradient id="${p}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfc3c7"/><stop offset="1" stop-color="#9ea3a8"/></linearGradient>
  <linearGradient id="${p}weight" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3f46"/><stop offset=".5" stop-color="#6b727b"/><stop offset="1" stop-color="#2c3036"/></linearGradient>
  <linearGradient id="${p}band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f3f7a"/><stop offset=".5" stop-color="#3567b8"/><stop offset="1" stop-color="#1f3f7a"/></linearGradient>
  <pattern id="${p}weave" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#2f5aa3"/><path d="M0 3h6M3 0v6" stroke="#244a8a" stroke-width="1"/></pattern>
  <pattern id="${p}braid" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="10" height="10" fill="#d9472b"/><rect width="5" height="10" fill="#f2c200"/></pattern>
</defs>`;
const lbl = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 13}" font-weight="${o.b ? 700 : 400}" fill="${o.c || "var(--ink)"}">${t}</text>`;
const panel = (ox, w, letter) => `<rect x="${ox + 4}" y="4" width="${w - 8}" height="292" rx="8" fill="var(--surface)" stroke="var(--line)"/><text x="${ox + 18}" y="28" font-size="20" font-weight="700" fill="var(--accent)">${letter}</text>`;
const weight = (x, y, kg, p, w = 56) => `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="34" rx="4" fill="url(#${p}weight)"/><rect x="${x - 6}" y="${y - 8}" width="12" height="9" rx="2" fill="#555"/>${lbl(x, y + 22, kg + " кг", { c: "#fff", b: true })}</g>`;
const hook = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#555" stroke-width="2.5"/>`;

/* 1. Испытание пояса пожарного спасательного */
function beltSvg() {
  const p = "bt", V = [["А", 200, "2 мин"], ["Б", 350, "5 мин"], ["В", 350, "1 мин"]];
  let s = `<svg class="scene" viewBox="0 0 720 300" role="img" aria-label="Три варианта испытания пояса: А — 200 кг 2 минуты, Б — 350 кг 5 минут, В — 350 кг 1 минута">${DEFS(p)}`;
  V.forEach(([L, kg, t], i) => {
    const ox = i * 240, cx = ox + 120;
    s += panel(ox, 240, L) +
      `<rect x="${ox + 20}" y="44" width="200" height="20" fill="url(#${p}wood)"/>
       <circle cx="${cx}" cy="86" r="30" fill="url(#${p}metal)" stroke="#6d7680" stroke-width="2"/>${lbl(cx, 91, "Ø300 мм", { s: 11, b: true })}
       <line x1="${cx}" y1="64" x2="${cx}" y2="56" stroke="#6d7680" stroke-width="10"/>
       <path d="M${cx - 34} 80 C ${cx - 44} 130, ${cx - 22} 156, ${cx} 160 C ${cx + 22} 156, ${cx + 44} 130, ${cx + 34} 80" fill="none" stroke="#2a2a2a" stroke-width="11"/>
       <path d="M${cx - 34} 80 C ${cx - 44} 130, ${cx - 22} 156, ${cx} 160 C ${cx + 22} 156, ${cx + 44} 130, ${cx + 34} 80" fill="none" stroke="#5a5048" stroke-width="7"/>
       <rect x="${cx - 12}" y="150" width="24" height="16" rx="3" fill="url(#${p}metal)" stroke="#555"/>
       <path d="M${cx - 9} 172 q-10 22 9 34 q19 -12 9 -34 z" fill="none" stroke="url(#${p}metal)" stroke-width="6"/>
       ${hook(cx, 206, 222)}${weight(cx, 222, kg, p, 70)}
       ${lbl(cx, 280, "выдержка " + t, { s: 14, b: true })}`;
  });
  return s + `</svg>`;
}

/* 2. Стропы ленточные на стенде */
function strapsSvg() {
  const p = "st";
  const strap = (x, obj, name, o) => {
    let g = `<g class="hs" data-obj="${obj}" data-name="${name}" tabindex="0" role="button">
      <rect x="${x - 4}" y="48" width="8" height="12" rx="3" fill="#777"/>
      <path d="M${x - 14} 60 h28 v34 h-28 z" fill="url(#${p}weave)" stroke="#1b3566"/>
      <path d="M${x - 9} 66 h18 v22 h-18 z" fill="var(--sc-wall)"/>
      <rect x="${x - 14}" y="94" width="28" height="190" fill="url(#${p}weave)" stroke="#1b3566"/>
      <path d="M${x - 14} 102 l28 8 M${x - 14} 110 l28 -8 M${x - 14} 116 l28 8 M${x - 14} 124 l28 -8" stroke="#e9eef6" stroke-width="1.6" fill="none"/>
      <path d="M${x - 14} 254 l28 8 M${x - 14} 262 l28 -8 M${x - 14} 268 l28 8 M${x - 14} 276 l28 -8" stroke="#e9eef6" stroke-width="1.6" fill="none"/>`;
    if (o.oil) g += `<path d="M${x - 12} 160 c8 -10 22 -6 24 6 c2 14 -10 22 -18 16 c-8 4 -14 -10 -6 -22z" fill="#1b1206" opacity=".78"/><path d="M${x - 4} 168 c4 -3 8 -2 9 1" stroke="#6b5a3a" stroke-width="1.5" fill="none" opacity=".8"/>`;
    if (o.torn) g += `<rect x="${x - 13}" y="99" width="26" height="28" fill="url(#${p}weave)"/>
      <path d="M${x - 14} 102 l10 3 M${x + 4} 108 l10 3 M${x - 14} 124 l8 -2" stroke="#e9eef6" stroke-width="1.6"/>
      <path d="M${x - 4} 105 q-6 6 -2 12 q4 6 -3 12 M${x + 4} 110 q8 4 4 10 q-3 6 6 9" stroke="#f4f6fb" stroke-width="1.3" fill="none"/>
      <path d="M${x - 14} 112 l-12 -7 M${x - 14} 114 l-15 1 M${x - 14} 117 l-12 8 M${x + 14} 110 l13 -6 M${x + 14} 113 l15 2 M${x + 14} 116 l11 9" stroke="#f4f6fb" stroke-width="1.5"/>
      <circle cx="${x}" cy="114" r="20" fill="none" stroke="#c8102e" stroke-width="0" />`;
    if (o.tag) g += `<line x1="${x + 14}" y1="140" x2="${x + 30}" y2="150" stroke="#333" stroke-width="1.5"/><rect x="${x + 24}" y="148" width="50" height="34" rx="3" fill="#fff8d6" stroke="#8a7a3a"/>
      ${lbl(x + 49, 160, "ПАСЧ-2", { s: 9, b: true, c: "#333" })}${lbl(x + 49, 171, "№ " + o.tag, { s: 9, c: "#333" })}${lbl(x + 49, 180, "исп. 03.2027", { s: 8, c: "#333" })}`;
    g += lbl(x + 6, 300, name.split(" (")[0], { s: 12 }) + `</g>`;
    return g;
  };
  return `<svg class="scene" viewBox="0 0 760 310" role="group" aria-label="Пять ленточных стропов на стенде">${DEFS(p)}
    <rect x="0" y="0" width="760" height="310" fill="url(#${p}wall)"/>
    <rect x="20" y="36" width="720" height="14" rx="3" fill="url(#${p}wood)"/>
    ${lbl(16, 24, "Стенд хранения стропов ленточных перед заступлением на дежурство", { a: "start", s: 13, c: "var(--muted)" })}
    ${strap(70, "s1", "Строп № 1", { tag: "12-1" })}
    ${strap(220, "s2", "Строп № 2 (пятно масла)", { tag: "12-2", oil: true })}
    ${strap(370, "s3", "Строп № 3 (разорванные нити силового шва петли)", { tag: "12-3", torn: true })}
    ${strap(520, "s4", "Строп № 4 (нет бирки и маркировки)", {})}
    ${strap(670, "s5", "Строп № 5", { tag: "12-5" })}
    <g id="marks"></g></svg>`;
}

/* 3. Проверка электроизолирующих перчаток */
function gloveSvg() {
  const p = "gl";
  const glove = (cx, cy, sc, o = {}) => `<g transform="translate(${cx} ${cy}) scale(${sc})">
     <path d="M-36 70 v-58 c0 -8 4 -14 10 -14 c6 0 9 6 9 12 v-40 c0 -8 5 -13 10 -13 s10 5 10 13 v-6 c0 -8 5 -13 10 -13 s10 5 10 13 v6 c0 -8 5 -12 10 -12 s10 5 10 12 v44 l14 -14 c6 -6 14 -4 16 2 c2 5 0 9 -4 13 l-30 38 v32 z"
       fill="${o.puffed ? "#f1c40f" : "#e5b80b"}" stroke="#8a6d00" stroke-width="2"/>
     ${o.puffed ? `<path d="M-18 -28 c4 -6 14 -6 16 0 M2 -36 c4 -6 14 -6 16 0" stroke="#fff6c0" stroke-width="3" fill="none"/>` : ""}
     <rect x="-40" y="70" width="70" height="${o.rolled ? 14 : 40}" rx="4" fill="#d4a700" stroke="#8a6d00" stroke-width="2"/>
     ${o.rolled ? `<ellipse cx="-5" cy="90" rx="38" ry="12" fill="#c79c00" stroke="#8a6d00" stroke-width="2"/><ellipse cx="-5" cy="100" rx="36" ry="10" fill="#b88f00" stroke="#8a6d00" stroke-width="2"/>` : ""}
   </g>`;
  const hand = (x, y, flip) => `<path d="M${x} ${y} c${flip ? -22 : 22} -4 ${flip ? -34 : 34} 6 ${flip ? -38 : 38} 18 c-6 10 -26 12 -38 6 z" fill="#e8b48a" stroke="#b07a52"/>`;
  let s = `<svg class="scene" viewBox="0 0 720 300" role="img" aria-label="Три способа проверки перчатки: А — растягивание руками, Б — скручивание от манжеты к пальцам, В — надувание ртом">${DEFS(p)}`;
  s += panel(0, 240, "А") + glove(118, 120, 1.1) + hand(40, 230, false) + hand(200, 230, true) +
       `<path d="M70 210 l-22 0 M168 210 l22 0" stroke="var(--accent)" stroke-width="3" marker-end=""/><path d="M48 204 l-8 6 l8 6 M190 204 l8 6 l-8 6" fill="none" stroke="var(--accent)" stroke-width="3"/>` +
       lbl(120, 280, "растягивают руками", { s: 13, b: true });
  s += panel(240, 240, "Б") + glove(358, 110, 1.1, { rolled: true, puffed: true }) +
       `<path d="M330 236 c18 14 40 14 58 0" fill="none" stroke="var(--accent)" stroke-width="3"/><path d="M384 228 l6 9 l-10 3" fill="none" stroke="var(--accent)" stroke-width="3"/>` +
       lbl(360, 266, "скручивают от манжеты к пальцам,", { s: 12, b: true }) + lbl(360, 282, "слушают, не выходит ли воздух", { s: 12, b: true });
  s += panel(480, 240, "В") + glove(598, 100, 1.05) +
       `<ellipse cx="594" cy="250" rx="24" ry="14" fill="#e8b48a" stroke="#b07a52"/><path d="M584 248 q10 6 20 0" stroke="#8a4a3a" stroke-width="3" fill="none"/>` +
       `<path d="M594 236 v-14" stroke="var(--accent)" stroke-width="3"/>` + lbl(600, 285, "надувают ртом", { s: 13, b: true });
  return s + `</svg>`;
}

/* 4. Испытание трёхколенной лестницы */
function l3kSvg() {
  const p = "lk", V = [["А", 80, "top"], ["Б", 75, "each"], ["В", 75, "bottom"]];
  let s = `<svg class="scene" viewBox="0 0 720 300" role="img" aria-label="Три варианта испытания Л-3К: А — 80°, 100 кг на верхней ступени; Б — 75°, по 100 кг посредине каждого колена; В — 75°, 200 кг на нижнем колене">${DEFS(p)}`;
  V.forEach(([L, deg, mode], i) => {
    const ox = i * 240, g = 262, wx = ox + 200, len = 230, rad = deg * Math.PI / 180;
    const bx = wx - len * Math.cos(rad), ty = g - len * Math.sin(rad);
    const at = t => [bx + (wx - bx) * t, g - (g - ty) * t];
    s += panel(ox, 240, L) + `<rect x="${wx}" y="20" width="26" height="${g - 20}" fill="#b9a58a"/><path d="M${wx} 40 h26 M${wx} 70 h26 M${wx} 100 h26 M${wx} 130 h26 M${wx} 160 h26 M${wx} 190 h26 M${wx} 220 h26 M${wx} 250 h26" stroke="#a08c70"/>
      <rect x="${ox + 10}" y="${g}" width="220" height="10" fill="#8f7f68"/>`;
    s += `<line x1="${bx - 5}" y1="${g}" x2="${wx - 5}" y2="${ty}" stroke="url(#${p}wood)" stroke-width="5"/><line x1="${bx + 7}" y1="${g}" x2="${wx + 7}" y2="${ty}" stroke="url(#${p}wood)" stroke-width="5"/>`;
    for (let t = 0.04; t < 1; t += 0.055) { const [x, y] = at(t); s += `<line x1="${x - 5}" y1="${y}" x2="${x + 7}" y2="${y}" stroke="#8a6a44" stroke-width="2.5"/>`; }
    [0.33, 0.66].forEach(t => { const [x, y] = at(t); s += `<rect x="${x - 7}" y="${y - 4}" width="16" height="8" fill="#6a5030"/>`; });
    const r = 26; s += `<path d="M${bx + r} ${g} A ${r} ${r} 0 0 0 ${bx + r * Math.cos(rad)} ${g - r * Math.sin(rad)}" fill="none" stroke="var(--accent)" stroke-width="2"/>${lbl(bx - 24, g - 8, deg + "°", { s: 15, b: true })}`;
    const W = (t, kg) => { const [x, y] = at(t); return hook(x + 1, y + 2, y + 18) + weight(x + 1, y + 18, kg, p, 46); };
    if (mode === "top") s += W(0.93, 100);
    if (mode === "each") s += W(0.165, 100) + W(0.5, 100) + W(0.83, 100);
    if (mode === "bottom") s += W(0.2, 200);
    s += lbl(ox + 120, 290, mode === "each" ? "по 100 кг посредине каждого колена, 2 мин" : mode === "top" ? "100 кг на верхней ступени, 2 мин" : "200 кг на нижнем колене, 2 мин", { s: 10 });
  });
  return s + `</svg>`;
}

/* 5. Испытание лестницы-штурмовки */
function shturmSvg() {
  const p = "sh";
  const ladder = (x, y, h, horizontal) => {
    if (horizontal) {
      let r = `<line x1="${x}" y1="${y}" x2="${x + h}" y2="${y}" stroke="#b98a5a" stroke-width="7"/><line x1="${x}" y1="${y + 30}" x2="${x + h}" y2="${y + 30}" stroke="#b98a5a" stroke-width="7"/>`;
      for (let k = 12; k < h; k += 22) r += `<line x1="${x + k}" y1="${y}" x2="${x + k}" y2="${y + 30}" stroke="#8d969f" stroke-width="3"/>`;
      return r + `<path d="M${x + h} ${y - 2} q22 -2 22 18 q0 12 -12 12" fill="none" stroke="url(#${p}metal)" stroke-width="7"/>`;
    }
    let r = `<path d="M${x - 2} ${y + 10} q-4 -26 16 -30 q22 -2 22 18" fill="none" stroke="url(#${p}metal)" stroke-width="7"/>
      <line x1="${x - 15}" y1="${y + 10}" x2="${x - 15}" y2="${y + h}" stroke="#b98a5a" stroke-width="7"/><line x1="${x + 15}" y1="${y + 10}" x2="${x + 15}" y2="${y + h}" stroke="#b98a5a" stroke-width="7"/>`;
    for (let k = 22; k < h; k += 18) r += `<line x1="${x - 15}" y1="${y + k}" x2="${x + 15}" y2="${y + k}" stroke="#8d969f" stroke-width="3"/>`;
    return r;
  };
  let s = `<svg class="scene" viewBox="0 0 720 300" role="img" aria-label="Три варианта испытания лестницы-штурмовки">${DEFS(p)}`;
  // А: правильно — свободно за крюк, по 80 кг на каждую тетиву у 2-й ступени снизу
  s += panel(0, 240, "А") + `<rect x="40" y="38" width="160" height="14" fill="#6b727b"/>` + ladder(118, 54, 170, false) +
       `<path d="M103 202 q-20 6 -22 14" fill="none" stroke="#555" stroke-width="2.5"/><path d="M133 202 q20 6 22 14" fill="none" stroke="#555" stroke-width="2.5"/>` + weight(78, 216, 80, p, 42) + weight(160, 216, 80, p, 42) + lbl(120, 266, "подвешена за крюк;", { s: 11 }) + lbl(120, 281, "по 80 кг на тетивы у 2-й ступени снизу", { s: 11 });
  // Б: лежит на опорах, груз посредине
  s += panel(240, 240, "Б") + `<rect x="258" y="150" width="20" height="60" fill="#8f7f68"/><rect x="432" y="150" width="20" height="60" fill="#8f7f68"/>` + ladder(262, 120, 180, true) +
       hook(355, 150, 162) + weight(355, 162, 160, p, 52) + lbl(360, 266, "лежит на двух опорах;", { s: 11 }) + lbl(360, 281, "160 кг посредине", { s: 11 });
  // В: подвешена, один груз у верхней ступени
  s += panel(480, 240, "В") + `<rect x="520" y="38" width="160" height="14" fill="#6b727b"/>` + ladder(598, 54, 170, false) +
       hook(583, 82, 92) + weight(600, 92, 160, p, 52) + lbl(600, 266, "подвешена за крюк;", { s: 11 }) + lbl(600, 281, "160 кг на одну тетиву у верхней ступени", { s: 11 });
  return s + `</svg>`;
}

/* 6. Бирка спасательной верёвки */
function tagSvg() {
  const p = "tg";
  let coil = "";
  for (let k = 0; k < 9; k++) coil += `<ellipse cx="190" cy="${150 + k * 3}" rx="${120 - k * 6}" ry="${62 - k * 3}" fill="none" stroke="url(#${p}braid)" stroke-width="9"/>`;
  return `<svg class="scene" viewBox="0 0 760 300" role="img" aria-label="Спасательная верёвка в бухте с биркой">${DEFS(p)}
    <rect width="760" height="300" fill="url(#${p}wall)"/>
    ${coil}
    <path d="M300 150 q30 -6 40 10 q10 18 40 10" fill="none" stroke="url(#${p}braid)" stroke-width="9"/>
    <path d="M380 168 q16 -4 20 8 q4 14 -12 18 q-16 2 -18 -12 z" fill="none" stroke="url(#${p}metal)" stroke-width="5"/>
    <line x1="400" y1="178" x2="440" y2="120" stroke="#444" stroke-width="2"/>
    <rect x="430" y="40" width="300" height="200" rx="10" fill="#fff8d6" stroke="#8a7a3a" stroke-width="2"/>
    <circle cx="450" cy="60" r="7" fill="var(--sc-wall)" stroke="#8a7a3a"/>
    ${lbl(580, 72, "ВЕРЁВКА СПАСАТЕЛЬНАЯ", { s: 15, b: true, c: "#333" })}
    ${lbl(450, 104, "Гарнизон 3, ПАСЧ-2 Фрунзенского РОЧС", { a: "start", s: 14, c: "#333" })}
    ${lbl(450, 134, "Учётный номер: 17", { a: "start", s: 14, c: "#333" })}
    ${lbl(450, 164, "Следующее испытание: 05.2027", { a: "start", s: 14, c: "#333" })}
    ${lbl(450, 194, "Длина: 30 м", { a: "start", s: 14, c: "#333" })}
    ${lbl(580, 226, "Такая же бирка — на втором конце и на чехле", { s: 12, c: "#6b5a2a" })}
  </svg>`;
}

/* 7. Помещение для осмотра альпинистского снаряжения */
function inspectRoomSvg() {
  const p = "ir";
  return `<svg class="scene" viewBox="0 0 760 380" role="group" aria-label="Помещение, где проводят осмотр альпинистского снаряжения">${DEFS(p)}
    <rect width="760" height="290" fill="url(#${p}wall)"/><rect y="290" width="760" height="90" fill="url(#${p}floor)"/>
    ${lbl(16, 24, "Склад: подготовка к годовому осмотру альпинистского снаряжения", { a: "start", s: 13, c: "var(--muted)" })}
    <g class="hs" data-obj="table" data-name="Стол с разложенной верёвкой" tabindex="0" role="button">
      <rect x="220" y="230" width="300" height="14" fill="url(#${p}wood)"/><rect x="232" y="244" width="10" height="70" fill="#8a6a44"/><rect x="498" y="244" width="10" height="70" fill="#8a6a44"/>
      <path d="M240 226 q40 -18 80 0 t80 0 t80 0" fill="none" stroke="url(#${p}braid)" stroke-width="8"/>
      ${lbl(370, 270, "Стол, верёвка на осмотре", { s: 12 })}
    </g>
    <g class="hs" data-obj="lamp" data-name="Светильник над столом" tabindex="0" role="button">
      <line x1="370" y1="0" x2="370" y2="70" stroke="#555" stroke-width="2"/><path d="M340 70 h60 l-12 22 h-36 z" fill="#4b525b"/><ellipse cx="370" cy="94" rx="16" ry="5" fill="#fff3b0"/>
    </g>
    <g class="hs" data-obj="fuel" data-name="Канистра с ГСМ рядом с местом осмотра" tabindex="0" role="button">
      <path d="M540 250 h44 v62 h-44 z" fill="url(#${p}red)" stroke="#6b130e"/><rect x="550" y="240" width="14" height="12" fill="#333"/><path d="M572 244 h12 v8" stroke="#333" stroke-width="4" fill="none"/>
      ${lbl(562, 286, "ГСМ", { s: 12, b: true, c: "#fff" })}${lbl(562, 332, "Канистра", { s: 12 })}
    </g>
    <g class="hs" data-obj="lime" data-name="Мешок с известью у стола" tabindex="0" role="button">
      <path d="M130 250 q-6 30 4 64 h70 q10 -34 4 -64 q-38 -14 -78 0 z" fill="#e7e2d6" stroke="#a69f8d"/><path d="M140 252 q30 -10 60 0" fill="none" stroke="#a69f8d"/>
      ${lbl(169, 290, "ИЗВЕСТЬ", { s: 12, b: true, c: "#555" })}${lbl(169, 332, "Мешок", { s: 12 })}
    </g>
    <g class="hs" data-obj="acid" data-name="Бутыль с кислотой на полке у стола" tabindex="0" role="button">
      <rect x="600" y="150" width="140" height="10" fill="url(#${p}wood)"/>
      <path d="M640 148 v-40 q0 -10 10 -14 v-12 h16 v12 q10 4 10 14 v40 z" fill="#cfe7d6" stroke="#5f8a6c" opacity=".95"/><rect x="641" y="118" width="34" height="18" fill="#fff"/>${lbl(658, 131, "Кислота", { s: 9, b: true, c: "#a01010" })}
      ${lbl(670, 180, "Полка", { s: 12 })}
    </g>
    <g class="hs" data-obj="ext" data-name="Огнетушитель" tabindex="0" role="button">
      <rect x="40" y="226" width="26" height="62" rx="8" fill="url(#${p}red)"/><rect x="46" y="214" width="14" height="14" fill="#555"/>${lbl(53, 310, "Огнетушитель", { s: 11 })}
    </g>
    <g class="hs" data-obj="cabinet" data-name="Шкаф со снаряжением в чехлах" tabindex="0" role="button">
      <rect x="40" y="60" width="150" height="130" fill="#7a8794"/><rect x="50" y="70" width="60" height="110" fill="#8e9ba8"/><rect x="120" y="70" width="60" height="110" fill="#8e9ba8"/>
      ${lbl(115, 52, "Шкаф для АС", { s: 12 })}
    </g>
    <g id="marks"></g></svg>`;
}

/* 8. Стеллаж: снаряжение после применения */
function shelfSvg() {
  const p = "sf";
  const carabiner = (x, y, crack) => `<path d="M${x} ${y} c0 -26 14 -36 30 -36 c18 0 30 12 30 34 v40 c0 22 -14 32 -30 32 c-16 0 -30 -10 -30 -30 z" fill="none" stroke="url(#${p}metal)" stroke-width="9"/>
      <path d="M${x} ${y + 4} v36" stroke="#59626c" stroke-width="4"/>
      <rect x="${x - 6}" y="${y + 6}" width="12" height="26" rx="5" fill="url(#${p}gold)" stroke="#7a5b10"/>
      ${crack ? `<path d="M${x + 56} ${y + 16} l6 4 l-5 4 l6 5 l-4 3" fill="none" stroke="#1a1a1a" stroke-width="2.2"/><path d="M${x + 56} ${y + 16} l6 4 l-5 4 l6 5" fill="none" stroke="#c8102e" stroke-width=".8" opacity=".6"/>` : ""}`;
  const item = (obj, name, x, label, body, y = 182) => `<g class="hs" data-obj="${obj}" data-name="${name}" tabindex="0" role="button">${body}${lbl(x, y, label, { s: 12 })}</g>`;
  let coil = ""; for (let k = 0; k < 6; k++) coil += `<ellipse cx="420" cy="${236 + k * 3}" rx="${56 - k * 5}" ry="${26 - k * 2}" fill="none" stroke="url(#${p}braid)" stroke-width="8"/>`;
  return `<svg class="scene" viewBox="0 0 760 350" role="group" aria-label="Стеллаж со снаряжением после применения">${DEFS(p)}
    <rect width="760" height="350" fill="url(#${p}wall)"/>
    ${lbl(16, 24, "Снаряжение сдано на склад после работ. Найдите изделия, подлежащие отбраковке", { a: "start", s: 13, c: "var(--muted)" })}
    <rect x="20" y="150" width="720" height="12" fill="url(#${p}wood)"/><rect x="20" y="296" width="720" height="12" fill="url(#${p}wood)"/>
    ${item("k1", "Карабин № 1", 75, "Карабин № 1", carabiner(46, 92, false))}
    ${item("k2", "Карабин № 2 с трещиной на корпусе", 185, "Карабин № 2", carabiner(156, 92, true))}
    ${item("helmet", "Защитная каска без подбородочного ремня", 320, "Каска",
      `<path d="M262 140 c0 -58 30 -82 58 -82 s58 24 58 82 z" fill="url(#${p}red)" stroke="#6b130e" stroke-width="2"/><path d="M252 140 h136 v6 h-136 z" fill="#7a120c"/><path d="M296 66 q24 -10 48 0" stroke="#ff8b82" stroke-width="4" fill="none" opacity=".6"/><rect x="306" y="96" width="28" height="16" rx="3" fill="#fff"/>${lbl(320, 108, "№ 4", { s: 9, b: true, c: "#333" })}`)}
    ${item("desc", "Спусковое устройство «восьмёрка»", 485, "Спусковое устройство",
      `<circle cx="485" cy="72" r="26" fill="none" stroke="url(#${p}metal)" stroke-width="14"/><circle cx="485" cy="122" r="16" fill="none" stroke="url(#${p}metal)" stroke-width="12"/>`)}
    ${item("asc", "Зажим (кулачковый)", 640, "Зажим",
      `<path d="M610 50 h54 q10 0 10 10 v74 q0 10 -10 10 h-20 v-30 h-16 v30 h-18 q-10 0 -10 -10 v-74 q0 -10 10 -10z" fill="#2b2f36"/><rect x="618" y="58" width="30" height="40" rx="4" fill="url(#${p}metal)"/><path d="M624 100 l8 10 l8 -10" fill="#c8102e"/>`)}
    ${item("rope", "Верёвка с оплавленным участком", 420, "Верёвка",
      `${coil}<path d="M388 226 c6 -8 18 -10 26 -4 c6 6 2 16 -8 18 c-10 2 -22 -4 -18 -14z" fill="#3b2a1a"/><path d="M394 224 c4 -3 10 -3 14 0" stroke="#d9c7a0" stroke-width="2" fill="none" opacity=".9"/>`, 330)}
    ${item("loop", "Станционная петля, испачканная краской", 600, "Станционная петля",
      `<ellipse cx="600" cy="240" rx="70" ry="26" fill="none" stroke="#e0782a" stroke-width="12"/><path d="M548 236 c6 -10 20 -10 24 0 c4 8 -6 16 -14 14 c-8 4 -14 -6 -10 -14z" fill="#f2f2f2" stroke="#cfcfcf"/><path d="M560 252 v12 M566 250 v8" stroke="#f2f2f2" stroke-width="3"/>`, 330)}
    ${item("helmet2", "Защитная каска № 2", 150, "Каска № 2",
      `<path d="M94 290 c0 -50 26 -72 56 -72 s56 22 56 72 z" fill="#f4f4f2" stroke="#9a9a96" stroke-width="2"/><path d="M84 290 h132 v6 h-132 z" fill="#bdbdb8"/><path d="M110 288 q40 46 80 0" fill="none" stroke="#333" stroke-width="4"/><rect x="138" y="246" width="26" height="14" rx="3" fill="#ffe36a"/>${lbl(151, 257, "№ 6", { s: 9, b: true, c: "#333" })}`, 330)}
    <g id="marks"></g></svg>`;
}

/* 9. Испытание страхующего устройства учебной башни */
function towerSvg() {
  const p = "tw";
  return `<svg class="scene" viewBox="0 0 760 330" role="img" aria-label="Схема испытания страхующего устройства учебной башни">${DEFS(p)}
    <rect width="760" height="330" fill="#e4edf5"/><rect y="300" width="760" height="30" fill="#9aa48c"/>
    <rect x="60" y="30" width="190" height="270" fill="#b5532f"/><path d="M60 100 h190 M60 170 h190 M60 240 h190" stroke="#8f3f22" stroke-width="3"/>
    ${[50, 120, 190].map(y => `<rect x="100" y="${y}" width="40" height="40" fill="#2d3a4a"/><rect x="170" y="${y}" width="40" height="40" fill="#2d3a4a"/>`).join("")}
    <rect x="250" y="18" width="80" height="12" fill="#555"/>
    <circle cx="320" cy="40" r="16" fill="url(#${p}metal)" stroke="#555" stroke-width="2"/><circle cx="320" cy="40" r="4" fill="#333"/>
    ${lbl(370, 30, "верхний блок-ролик", { a: "start", s: 13, b: true })}
    <line x1="336" y1="40" x2="336" y2="190" stroke="#d9472b" stroke-width="4"/>
    <line x1="304" y1="40" x2="304" y2="262" stroke="#d9472b" stroke-width="4"/>
    <rect x="290" y="262" width="30" height="26" rx="3" fill="url(#${p}metal)" stroke="#444"/><rect x="294" y="288" width="22" height="12" fill="#666"/>
    ${lbl(370, 280, "нижний стопор (замок)", { a: "start", s: 13, b: true })}
    <path d="M330 190 q-10 18 6 26 q16 -8 6 -26 z" fill="none" stroke="url(#${p}metal)" stroke-width="5"/>
    ${weight(336, 216, 350, p, 70)}
    ${lbl(392, 214, "статическое: груз на конце верёвки", { a: "start", s: 13 })}
    ${lbl(392, 232, "на карабине, выдержка 5 минут", { a: "start", s: 13 })}
    <path d="M560 70 v120" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><path d="M554 182 l6 10 l6 -10" fill="var(--accent)"/>
    ${weight(560, 36, 100, p, 60)}
    ${lbl(600, 120, "динамическое:", { a: "start", s: 13, b: true })}
    ${lbl(600, 138, "груз сбрасывают", { a: "start", s: 13 })}
    ${lbl(600, 156, "с высоты не менее 2 м", { a: "start", s: 13 })}
    ${lbl(600, 174, "пробуксовка — ?", { a: "start", s: 13 })}
  </svg>`;
}

/* 10. Табличка у входа в шахту ГПМ для сушки рукавов */
function gpmSvg() {
  const p = "gp";
  return `<svg class="scene" viewBox="0 0 760 330" role="img" aria-label="Вход в шахту грузоподъёмного механизма для сушки рукавов и информационная табличка">${DEFS(p)}
    <rect width="760" height="330" fill="url(#${p}wall)"/><rect y="300" width="760" height="30" fill="url(#${p}floor)"/>
    <rect x="40" y="40" width="200" height="260" fill="#6f7d8b" stroke="#4d5966" stroke-width="3"/><rect x="56" y="56" width="168" height="228" fill="#7f8d9b"/>
    <path d="M40 40 l20 0 l-20 20 z M80 40 h20 l-60 60 v-20 z M120 40 h20 l-100 100 v-20 z" fill="#f2c200"/><path d="M60 40 h20 l-40 40 v-20 z M100 40 h20 l-80 80 v-20 z" fill="#111"/>
    <circle cx="210" cy="170" r="7" fill="#c9ced4"/>${lbl(140, 320, "Дверь шахты ГПМ", { s: 12 })}
    <rect x="270" y="30" width="460" height="262" rx="8" fill="#fff" stroke="#1b2a40" stroke-width="3"/>
    <rect x="270" y="30" width="460" height="38" rx="8" fill="#1b2a40"/>${lbl(500, 56, "ГПМ ДЛЯ СУШКИ РУКАВОВ", { s: 16, b: true, c: "#fff" })}
    ${lbl(290, 96, "Рабочая грузоподъёмность: 150 кг", { a: "start", s: 15, c: "#1b2a40" })}
    ${lbl(290, 126, "Рукава Ø 51 — до 20 шт., Ø 77 — до 12 шт.;", { a: "start", s: 15, c: "#1b2a40" })}
    ${lbl(290, 146, "размещать равномерно по схеме", { a: "start", s: 15, c: "#1b2a40" })}
    ${lbl(290, 176, "КТС проведён: 14.03.2026", { a: "start", s: 15, c: "#1b2a40" })}
    ${lbl(290, 206, "Инструкция по эксплуатации и управлению — в папке", { a: "start", s: 15, c: "#1b2a40" })}
    ${lbl(290, 236, "Допуск к управлению: приказ от 02.02.2026 № 45", { a: "start", s: 15, c: "#1b2a40" })}
    ${lbl(290, 266, "Ответственный: ст. мастер Петров И. И.", { a: "start", s: 15, c: "#1b2a40" })}
  </svg>`;
}

/* ---------- Задания ---------- */
const R = "Инструкция";
const BANK_LIST = [
  /* Общие требования (гл. 1–2) */
  { id: "p01", block: "ptv_gen", type: "single", topic: "Неисправное ПТВ", ref: "п. 5",
    prompt: "При заступлении на дежурство обнаружено, что задвижка рукавного разветвления не закрывается до конца. Можно ли оставить разветвление в боевом расчёте до конца смены?",
    options: [ { id: "a", t: "Да, если об этом знает водитель" }, { id: "b", t: "Да, до ближайшего испытания" }, { id: "c", t: "Нет: постановка в боевой расчёт и эксплуатация неисправного ПТВ запрещается" }, { id: "d", t: "Да, если есть запасное разветвление" } ],
    correct: "c", explain: "Постановка в боевой расчёт и эксплуатация ПТВ, АСОиС, СИЗ в неисправном состоянии запрещается." },
  { id: "p02", block: "ptv_gen", type: "number", topic: "Хранение актов испытаний", ref: "п. 8", unit: "года (лет)",
    prompt: "Акт с результатами испытаний ПТВ, АСОиС, СИЗ хранится в ОПЧС в течение … лет с момента его утверждения.",
    answer: 3, explain: "3 года; допускается копия акта в ОПЧС, эксплуатирующем ПТВ, АСОиС, СИЗ." },
  { id: "p03", block: "ptv_gen", type: "multi", topic: "Маркировка ПТВ", ref: "п. 11",
    prompt: "Что указывается в маркировке ПТВ, АСОиС, СИЗ? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Номер гарнизона и подразделения" }, { id: "b", t: "Условный учётный или инвентарный номер" }, { id: "c", t: "Дата следующего испытания" }, { id: "d", t: "Фамилия работника, за которым закреплено изделие" }, { id: "e", t: "Стоимость изделия" } ],
    correct: ["a", "b", "c"], explain: "Маркировка: номер гарнизона и подразделения, условный учётный (не меняется весь период) или инвентарный номер, дата следующего испытания." },
  { id: "p04", block: "ptv_gen", type: "single", topic: "ПТВ без маркировки", ref: "п. 11",
    prompt: "Со склада привезли спасательный пояс без маркировки, но внешне исправный. Как поступить?",
    options: [ { id: "a", t: "Поставить в расчёт, маркировку нанести позже" }, { id: "b", t: "Пояс считается неисправным, комплектовать им ТС боевого расчёта и резервные ТС запрещено" }, { id: "c", t: "Использовать только на учениях" }, { id: "d", t: "Поставить в резервное ТС" } ],
    correct: "b", explain: "ПТВ, АСОиС, СИЗ без маркировки считаются неисправными; комплектовать ими ТС боевого расчёта и резервные ТС запрещено." },
  { id: "p05", block: "ptv_gen", type: "single", topic: "Маркировка однотипного ПТВ", ref: "п. 11",
    prompt: "В подразделении 4 ствола под одним инвентарным номером 15. Как правильно промаркировать третий ствол?",
    options: [ { id: "a", t: "15" }, { id: "b", t: "15-3" }, { id: "c", t: "3/15" }, { id: "d", t: "Ст-3" } ],
    correct: "b", explain: "Маркировка включает учётный (инвентарный) номер и через дефис порядковый номер единицы." },
  { id: "p06", block: "ptv_gen", type: "multi", topic: "Когда проводится испытание", ref: "п. 24",
    prompt: "Когда проводится испытание ПТВ, АСОиС, СИЗ? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Не реже 1 раза в год (если иное не предусмотрено НПА)" }, { id: "b", t: "После ремонта" }, { id: "c", t: "Для вновь поступившего на вооружение" }, { id: "d", t: "Только по указанию начальника подразделения" }, { id: "e", t: "После каждого заступления на дежурство" } ],
    correct: ["a", "b", "c"], explain: "Испытание — не реже 1 раза в год, после ремонта и для вновь поступившего. При заступлении проводится осмотр, а не испытание." },
  { id: "p07", block: "ptv_gen", type: "single", topic: "Допуски при испытании", ref: "п. 25",
    prompt: "Какое отклонение нагрузки от испытательной допускается при испытании тарированными грузами или стендом с ручным (механическим) приводом?",
    options: [ { id: "a", t: "± 1 кг" }, { id: "b", t: "± 5 кг (0,05 кН)" }, { id: "c", t: "± 10 %" }, { id: "d", t: "Отклонение не допускается" } ],
    correct: "b", explain: "± 5 кг (0,05 кН). Для гидравлического стенда или насоса — ± 0,05 МПа от испытательного давления." },
  { id: "p08", block: "ptv_gen", type: "single", topic: "Комиссия по испытаниям", ref: "п. 17",
    prompt: "Кто, как правило, назначается председателем постоянно действующей комиссии по испытанию ПТВ, АСОиС, СИЗ?",
    options: [ { id: "a", t: "Начальник дежурной смены" }, { id: "b", t: "Заместитель начальника ОПЧС, курирующий оперативно-тактическую работу" }, { id: "c", t: "Инженер по охране труда" }, { id: "d", t: "Старший мастер-спасатель" } ],
    correct: "b", explain: "Председатель — заместитель начальника ОПЧС, как правило курирующий оперативно-тактическую работу." },
  { id: "p09", block: "ptv_gen", type: "single", topic: "Выявлен дефект", ref: "п. 14",
    prompt: "При испытании выявлен дефект, который устранить невозможно. Что делать с изделием?",
    options: [ { id: "a", t: "Перевести в резерв" }, { id: "b", t: "Вывести из эксплуатации" }, { id: "c", t: "Использовать до следующего испытания" }, { id: "d", t: "Передать на учения" } ],
    correct: "b", explain: "Дефекты устраняются; если устранить невозможно — изделие выводится из эксплуатации." },
  { id: "p10", block: "ptv_gen", type: "single", topic: "Новое ПТВ на складе", ref: "п. 12",
    prompt: "На склад поступило новое ПТВ, подлежащее испытанию. Что делается до его распределения по подразделениям?",
    options: [ { id: "a", t: "Ничего, оно новое" }, { id: "b", t: "Проводится испытание и (или) выдаётся акт испытаний завода-изготовителя" }, { id: "c", t: "Только осмотр упаковки" }, { id: "d", t: "Испытание проводится через год" } ],
    correct: "b", explain: "Перед распределением проводится испытание и (или) выдаётся акт проведённых испытаний на заводе-изготовителе." },

  /* СИЗ (гл. 3–6) */
  { id: "p11", block: "ptv_siz", type: "multi", topic: "Осмотр СЗО", ref: "п. 26",
    prompt: "Что входит в осмотр специальной защитной одежды пожарного? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Проверка комплектности" }, { id: "b", t: "Соответствие размера антропометрическим данным работника" }, { id: "c", t: "Целостность материала и швов, признаки износа и старения" }, { id: "d", t: "Клеймение и сроки носки" }, { id: "e", t: "Исправность пуговиц, застёжек, оснастки" }, { id: "f", t: "Испытание грузом 350 кг" } ],
    correct: ["a", "b", "c", "d", "e"], explain: "СЗО проверяется осмотром при получении, при заступлении и после ликвидации ЧС. Испытание грузом относится к поясам." },
  { id: "p12", block: "ptv_siz", type: "single", topic: "Сапоги спасателя", ref: "п. 27",
    prompt: "Что дополнительно проверяют при осмотре сапог спасателя?",
    options: [ { id: "a", t: "Вес сапог" }, { id: "b", t: "Соответствие сезону вставок в сапоги" }, { id: "c", t: "Высоту голенища" }, { id: "d", t: "Наличие шнурков" } ],
    correct: "b", explain: "Дополнительно контролируется соответствие сезону вставок в сапоги спасателя." },
  { id: "p13", block: "ptv_siz", type: "imgchoice", topic: "Испытание пояса", ref: "п. 30",
    prompt: "На каком рисунке испытание пояса пожарного спасательного проводится правильно?",
    svg: beltSvg, options: [ { id: "a", t: "А" }, { id: "b", t: "Б" }, { id: "c", t: "В" } ],
    correct: "b", explain: "Пояс застёгивается на конструкции Ø 300 ± 20 мм, подвешивается груз 350 кг (3,43 кН) на 5 минут. После снятия нагрузки — без разрывов и повреждений, затвор карабина открывается свободно и плотно закрывается." },
  { id: "p14", block: "ptv_siz", type: "single", topic: "Учётный номер карабина", ref: "п. 29",
    prompt: "Как присваивается индивидуальный учётный номер карабину пожарному?",
    options: [ { id: "a", t: "Краской на корпусе" }, { id: "b", t: "Гравировкой (в т. ч. лазерной) или тиснением; при её отсутствии — условный номер на бирке или иным способом" }, { id: "c", t: "Только записью в журнале" }, { id: "d", t: "Номер карабину не присваивается" } ],
    correct: "b", explain: "Индивидуальный номер наносится гравировкой (в т. ч. лазерной) или тиснением; иначе присваивается условный номер по п. 11 на бирке или иным способом." },
  { id: "p15", block: "ptv_siz", type: "hotspot", topic: "Стропы ленточные", ref: "пп. 31–32",
    prompt: "Перед заступлением на дежурство вы осматриваете стропы ленточные. Отметьте все стропы, которые нужно вывести из эксплуатации.",
    svg: strapsSvg, correct: ["s2", "s3", "s4"],
    explain: "Строп выводится при пятнах ГСМ и иных веществ, разорванных нитях на силовых швах петли, отсутствии маркировки, а также при истечении срока службы, любых дефектах, остановке падения, отсутствии испытания, следах ремонта." },
  { id: "p16", block: "ptv_siz", type: "multi", topic: "Стропы ленточные", ref: "п. 32",
    prompt: "В каких случаях строп ленточный выводится из эксплуатации? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Строп задействовался для остановки падения" }, { id: "b", t: "Истёк срок службы" }, { id: "c", t: "Не проведено испытание" }, { id: "d", t: "Обнаружены следы ремонта или изменения конструкции" }, { id: "e", t: "Строп использовался на учениях без нагрузки" } ],
    correct: ["a", "b", "c", "d"], explain: "Использование без нагрузки само по себе не является основанием. Остальные варианты прямо названы в п. 32." },
  { id: "p17", block: "ptv_siz", type: "match", topic: "Испытание электрозащитных средств", ref: "п. 35",
    prompt: "Сопоставьте электрозащитное средство с периодичностью его испытания.",
    pairs: [
      { left: "Перчатки электроизолирующие", right: "Не реже 1 раза в 6 месяцев" },
      { left: "Галоши электроизолирующие (до 1000 В)", right: "Не реже 1 раза в 12 месяцев" },
      { left: "Удлиняющие штанги для ручного электроизолирующего инструмента", right: "Не реже 1 раза в 24 месяца" },
      { left: "Боты электроизолирующие", right: "Не реже 1 раза в 36 месяцев" } ],
    explain: "Перчатки — 6 мес., галоши и ручной электроизолирующий инструмент — 12 мес., удлиняющие штанги — 24 мес., боты — 36 мес." },
  { id: "p18", block: "ptv_siz", type: "imgchoice", topic: "Проверка перчаток", ref: "п. 33",
    prompt: "Как правильно проверить электроизолирующие перчатки на отсутствие порывов при заступлении на дежурство?",
    svg: gloveSvg, options: [ { id: "a", t: "А" }, { id: "b", t: "Б" }, { id: "c", t: "В" } ],
    correct: "b", explain: "Перчатку скручивают в сторону пальцев и контролируют возможный выход воздуха через порывы." },
  { id: "p19", block: "ptv_siz", type: "number", topic: "Заземляющие устройства", ref: "п. 34", unit: "%",
    prompt: "Заземление выводится из боевого расчёта при механических дефектах контактных соединений, расплавлении или обрыве более … % проводников.",
    answer: 5, explain: "При обрыве более 5 % проводников, их расплавлении или дефектах контактных соединений заземление изымается из эксплуатации." },
  { id: "p20", block: "ptv_siz", type: "single", topic: "Штампы об испытании", ref: "п. 33",
    prompt: "Для каких электрозащитных средств при осмотре НЕ проверяют наличие штампа об испытании?",
    options: [ { id: "a", t: "Перчатки и боты" }, { id: "b", t: "Коврики и заземления (заземляющие устройства)" }, { id: "c", t: "Ножницы для резки проводов" }, { id: "d", t: "Галоши" } ],
    correct: "b", explain: "Проверка штампов и сроков испытания проводится за исключением ковриков и заземлений." },
  { id: "p21", block: "ptv_siz", type: "single", topic: "Костюмы для защиты от ОХиРВ", ref: "пп. 37–38",
    prompt: "Изолирующий костюм для защиты от ОХиРВ (тип 1а) в течение месяца не применялся. Как часто его осматривают?",
    options: [ { id: "a", t: "Раз в год" }, { id: "b", t: "Один раз в месяц" }, { id: "c", t: "Только после применения" }, { id: "d", t: "Ежедневно" } ],
    correct: "b", explain: "Осмотр — при поступлении, перед и после каждого применения и один раз в месяц при отсутствии применений. На герметичность испытывают при поступлении, после применения в ЧС с ОХиРВ и после ремонта." },
  { id: "p22", block: "ptv_siz", type: "multi", topic: "Костюмы для защиты от ОХиРВ", ref: "п. 37",
    prompt: "Какие признаки при осмотре указывают на воздействие ОХиРВ на материал костюма? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Ломкость" }, { id: "b", t: "Уплотнение" }, { id: "c", t: "Вздутие" }, { id: "d", t: "Слипание материала" }, { id: "e", t: "Пыль в складках" } ],
    correct: ["a", "b", "c", "d"], explain: "Признаки воздействия ОХиРВ — ломкость, уплотнение, вздутие, слипание материала костюма." },

  /* ПТВ и оборудование (гл. 7–11) */
  { id: "p23", block: "ptv_ptv", type: "multi", topic: "Водяное ПТВ", ref: "п. 41",
    prompt: "Какое водяное ПТВ подлежит испытанию? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Ручные пожарные стволы перекрывные" }, { id: "b", t: "Рукавные разветвления" }, { id: "c", t: "Рукавный водосборник" }, { id: "d", t: "Пожарная колонка" }, { id: "e", t: "Всасывающая сетка с обратным клапаном" }, { id: "f", t: "Рукавная задержка" } ],
    correct: ["a", "b", "c", "d", "e"], explain: "Также испытываются перекрывные рукавные вставки. Рукавная задержка — не водяное ПТВ, она испытывается грузом (п. 51)." },
  { id: "p24", block: "ptv_ptv", type: "match", topic: "Гидравлические испытания", ref: "п. 42",
    prompt: "Сопоставьте водяное ПТВ с испытательным давлением.",
    pairs: [
      { left: "Ствол перекрывной, разветвление", right: "0,8 МПа" },
      { left: "Колонка пожарная", right: "Не менее 1 МПа" },
      { left: "Сетка всасывающая", right: "0,2 МПа" } ],
    explain: "В течение 2 минут не допускается струйная течь, капли на наружных поверхностях и в местах соединений." },
  { id: "p25", block: "ptv_ptv", type: "number", topic: "Гидравлические испытания", ref: "п. 42", unit: "мин",
    prompt: "При гидравлическом испытании водяного ПТВ давление выдерживается … минуты, течь и капли не допускаются.",
    answer: 2, explain: "2 минуты." },
  { id: "p26", block: "ptv_ptv", type: "imgchoice", topic: "Испытание Л-3К", ref: "п. 44",
    prompt: "На каком рисунке испытание лестницы ручной трёхколенной проводится правильно?",
    svg: l3kSvg, options: [ { id: "a", t: "А" }, { id: "b", t: "Б" }, { id: "c", t: "В" } ],
    correct: "b", explain: "Л-3К ставят на твёрдый грунт, выдвигают на полную высоту и прислоняют к стене под углом 75°; каждое колено нагружают посредине грузом 100 кг (0,98 кН) на 2 минуты. Угол 75° — для испытания; при работе Л-3К ставят под 80° (Правила безопасности, п. 914)." },
  { id: "p27", block: "ptv_ptv", type: "number", topic: "Испытание Л-3К", ref: "п. 44", unit: "кг",
    prompt: "Верёвка лестницы ручной трёхколенной должна выдержать без деформации натяжение грузом массой … кг.",
    answer: 200, explain: "200 кг или усилие 1,96 кН." },
  { id: "p28", block: "ptv_ptv", type: "imgchoice", topic: "Испытание лестницы-штурмовки", ref: "п. 46",
    prompt: "На каком рисунке испытание лестницы-штурмовки проводится правильно?",
    svg: shturmSvg, options: [ { id: "a", t: "А" }, { id: "b", t: "Б" }, { id: "c", t: "В" } ],
    correct: "a", explain: "Лестницу подвешивают свободно за конец крюка, каждую тетиву на уровне 2-й ступени снизу нагружают грузом 80 кг (всего 160 кг) на 2 минуты. После испытания — без трещин и остаточных деформаций." },
  { id: "p29", block: "ptv_ptv", type: "number", topic: "Испытание лестницы-палки", ref: "п. 47", unit: "кг",
    prompt: "Лестницу-палку при испытании прислоняют под углом 75° и нагружают посредине грузом массой … кг на 2 минуты.",
    answer: 120, explain: "120 кг или усилие 1,18 кН; после снятия нагрузки лестница должна легко и плотно складываться." },
  { id: "p30", block: "ptv_ptv", type: "single", topic: "Верёвка спасательная", ref: "п. 49",
    prompt: "Как часто верёвку спасательную испытывают на прочность?",
    options: [ { id: "a", t: "Не реже 1 раза в год" }, { id: "b", t: "Не реже 1 раза в 6 месяцев" }, { id: "c", t: "Не реже 1 раза в 3 месяца" }, { id: "d", t: "Только после применения" } ],
    correct: "b", explain: "Не реже 1 раза в 6 месяцев: груз 350 кг (3,43 кН) на 5 минут, остаточное удлинение не более 5 %." },
  { id: "p31", block: "ptv_ptv", type: "number", topic: "Верёвка спасательная", ref: "п. 49", unit: "%",
    prompt: "После испытания остаточное удлинение верёвки спасательной не должно превышать … % первоначальной длины.",
    answer: 5, explain: "Не более 5 %." },
  { id: "p32", block: "ptv_ptv", type: "multi", topic: "Бирка верёвки спасательной", ref: "п. 50",
    prompt: "Какие сведения указываются на бирке верёвки спасательной? Отметьте все верные варианты.",
    svg: tagSvg,
    options: [ { id: "a", t: "Наименование подразделения (номер гарнизона и подразделения)" }, { id: "b", t: "Условный учётный (инвентарный) номер" }, { id: "c", t: "Дата следующего испытания" }, { id: "d", t: "Длина" }, { id: "e", t: "Дата изготовления" }, { id: "f", t: "Фамилия ответственного" } ],
    correct: ["a", "b", "c", "d"], explain: "Бирка крепится с каждой стороны верёвки; на чехле — бирка, дублирующая информацию." },
  { id: "p33", block: "ptv_ptv", type: "single", topic: "Рукавная задержка", ref: "п. 51",
    prompt: "Как испытывают рукавную задержку?",
    options: [ { id: "a", t: "Подвешивают крюком на балку, на застёгнутую петлю — груз 200 кг на 5 минут" }, { id: "b", t: "Растягивают руками" }, { id: "c", t: "Груз 350 кг на 2 минуты" }, { id: "d", t: "Гидравлическим давлением 0,8 МПа" } ],
    correct: "a", explain: "Груз 200 кг (1,96 кН) на 5 минут; крюк без деформации, тесьма без разрывов." },
  { id: "p34", block: "ptv_ptv", type: "single", topic: "Приборы РХЗ", ref: "пп. 53–54",
    prompt: "Как часто проводится техническое обслуживание приборов радиационного и химического контроля?",
    options: [ { id: "a", t: "Один раз в неделю, а также при поступлении и перед постановкой в боевой расчёт" }, { id: "b", t: "Раз в год" }, { id: "c", t: "Только при поверке" }, { id: "d", t: "Ежедневно" } ],
    correct: "a", explain: "ТО — раз в неделю, при поступлении и перед постановкой в расчёт; проверка работоспособности — при заступлении и после каждого применения." },
  { id: "p35", block: "ptv_ptv", type: "single", topic: "Иной инструмент", ref: "пп. 57–58",
    prompt: "Гидравлический инструмент осмотрен при заступлении, повреждений нет. Достаточно ли этого?",
    options: [ { id: "a", t: "Да, осмотр заменяет любые проверки" }, { id: "b", t: "Нет: проведение осмотра не исключает необходимости проверки работоспособности" }, { id: "c", t: "Да, если инструмент новый" }, { id: "d", t: "Да, если есть паспорт" } ],
    correct: "b", explain: "Осмотр проводится перед постановкой в расчёт, при заступлении и перед применением; он не исключает проверку работоспособности." },

  /* Альпинистское снаряжение (гл. 12–21) */
  { id: "p36", block: "ptv_as", type: "multi", topic: "Осмотры АС", ref: "п. 60",
    prompt: "Когда проводятся осмотры альпинистского снаряжения? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Не реже 1 раза в год" }, { id: "b", t: "При поступлении в ОПЧС (входной осмотр) и при получении со склада" }, { id: "c", t: "Перед применением" }, { id: "d", t: "После работ на месте их проведения и при приёме на склад" }, { id: "e", t: "Только при поступлении" } ],
    correct: ["a", "b", "c", "d"], explain: "Результаты годовых осмотров отражаются в акте по форме приложения 1." },
  { id: "p37", block: "ptv_as", type: "hotspot", topic: "Место осмотра АС", ref: "п. 65",
    prompt: "Готовятся к осмотру альпинистского снаряжения. Отметьте на рисунке всё, из-за чего проводить осмотр здесь нельзя.",
    svg: inspectRoomSvg, correct: ["fuel", "lime", "acid"],
    explain: "Запрещается проводить осмотр АС на мокрой и пыльной поверхности, вблизи ГСМ, извести, кислот и других агрессивных жидкостей, а также под открытым небом в дождь, снегопад и сырую погоду." },
  { id: "p38", block: "ptv_as", type: "number", topic: "Падение снаряжения", ref: "п. 70", unit: "м",
    prompt: "Эксплуатация АС из металлов или сплавов запрещается после его падения на твёрдую поверхность с высоты более … м.",
    answer: 3, explain: "Более 3 м; бросать элементы АС с высоты запрещено." },
  { id: "p39", block: "ptv_as", type: "number", topic: "Фактор рывка", ref: "пп. 77, 84, 92",
    prompt: "Страховочная система, верёвка, соединительные элементы отбраковываются после срыва с фактором рывка … и более.",
    answer: 1, explain: "Фактор рывка 1 и более." },
  { id: "p40", block: "ptv_as", type: "hotspot", topic: "Отбраковка снаряжения", ref: "пп. 84, 92, 109, 112",
    prompt: "Снаряжение сдано на склад после работ. Отметьте все изделия, которые подлежат отбраковке.",
    svg: shelfSvg, correct: ["k2", "helmet", "rope", "loop"],
    explain: "Карабин с трещиной — отбраковка независимо от размера трещины (п. 92); каска без подбородочного ремня (п. 109); верёвка с оплавленным участком (п. 84); станционная петля, загрязнённая краской (п. 112)." },
  { id: "p41", block: "ptv_as", type: "single", topic: "Повреждение верёвки", ref: "пп. 82–83",
    prompt: "При осмотре у верёвки обнаружено повреждение в 40 см от конца. Как поступить?",
    options: [ { id: "a", t: "Обмотать изолентой и использовать" }, { id: "b", t: "Обрезать повреждённый участок на конце; оставшуюся неповреждённую часть можно использовать" }, { id: "c", t: "Использовать без изменений, если повреждение небольшое" }, { id: "d", t: "Только списать всю верёвку" } ],
    correct: "b", explain: "При повреждении верёвку заменяют, разрезают в месте повреждения или обрезают повреждённый участок на конце; неповреждённые части можно использовать по отдельности." },
  { id: "p42", block: "ptv_as", type: "multi", topic: "Отбраковка верёвки", ref: "п. 84",
    prompt: "При каких дефектах верёвка подлежит отбраковке? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Ржавые пятна" }, { id: "b", t: "Загрязнение краской, битумом, смолой" }, { id: "c", t: "Неоднородности, прощупываемые пальцами" }, { id: "d", t: "Истёк срок службы, даже если верёвка не использовалась" }, { id: "e", t: "Небольшое количество абразивного износа" } ],
    correct: ["a", "b", "c", "d"], explain: "Небольшое количество абразивного износа допустимо." },
  { id: "p43", block: "ptv_as", type: "number", topic: "Соединительные элементы", ref: "п. 92", unit: "мм",
    prompt: "Соединительный элемент (карабин) отбраковывается при видимом износе глубиной более … мм.",
    answer: 1, explain: "Более 1 мм; трещины — независимо от размера." },
  { id: "p44", block: "ptv_as", type: "single", topic: "Спусковые устройства", ref: "пп. 97–98",
    prompt: "Спусковое устройство попало под ударную нагрузку при срыве, но внешне цело. Ваши действия?",
    options: [ { id: "a", t: "Продолжить работу" }, { id: "b", t: "Немедленно исключить из использования до обследования ответственным лицом" }, { id: "c", t: "Использовать только для спуска грузов" }, { id: "d", t: "Смазать и использовать" } ],
    correct: "b", explain: "Устройство не используется в системах страховки и несущих системах, пока ответственное лицо не признает его неповреждённым и пригодным." },
  { id: "p45", block: "ptv_as", type: "multi", topic: "Зажимы", ref: "п. 102",
    prompt: "В каких случаях зажим отбраковывается? Отметьте все верные варианты.",
    options: [ { id: "a", t: "Проскальзывает по верёвке" }, { id: "b", t: "Сломана пружина фиксации кулачка" }, { id: "c", t: "Кулачок неплотно прилегает к верёвке под нагрузкой" }, { id: "d", t: "Потёрт кулачок" }, { id: "e", t: "Используется на верёвке диаметром, предусмотренным производителем" } ],
    correct: ["a", "b", "c", "d"], explain: "Использование на верёвке подходящего диаметра — правильное применение. Запрещено — на верёвках, диаметр которых производитель не предусмотрел (п. 104)." },
  { id: "p46", block: "ptv_as", type: "single", topic: "Выбракованное снаряжение", ref: "п. 113",
    prompt: "Что делают с выбракованным снаряжением (например, станционной петлёй), чтобы его не использовали?",
    options: [ { id: "a", t: "Хранят на складе с пометкой" }, { id: "b", t: "Разрезают и утилизируют в соответствии с законодательством" }, { id: "c", t: "Передают для учебных занятий" }, { id: "d", t: "Отдают в ремонт" } ],
    correct: "b", explain: "Выбракованное оборудование разрезается и утилизируется в соответствии с законодательством." },

  /* Учебная башня (гл. 22) */
  { id: "p47", block: "ptv_tower", type: "scenario", topic: "Ситуация: испытание страхующего устройства башни", ref: "пп. 116–120",
    prompt: "Комиссия проводит ежегодное испытание страхующего устройства учебной башни.",
    svg: towerSvg,
    steps: [
      { sit: "Шаг 1. Статическое испытание. Какой груз подвешивают на конец верёвки и на сколько?",
        options: [ { id: "a", t: "350 кг на 5 минут", fb: "Верно: 350 кг (3,43 кН) на 5 минут, стопор должен прочно удерживать верёвку." }, { id: "b", t: "100 кг на 2 минуты", fb: "Неверно. Статическое испытание — 350 кг на 5 минут." }, { id: "c", t: "200 кг на 5 минут", fb: "Неверно. Статическое испытание — 350 кг на 5 минут." } ], correct: "a" },
      { sit: "Шаг 2. Динамическое испытание. Что делают?",
        options: [ { id: "a", t: "Сбрасывают груз 350 кг с высоты 1 м", fb: "Неверно. Сбрасывают груз 100 кг с высоты не менее 2 м." }, { id: "b", t: "Сбрасывают груз 100 кг с высоты не менее 2 м", fb: "Верно." }, { id: "c", t: "Подвешивают 100 кг на 10 минут", fb: "Неверно. Динамическое испытание — сбрасывание груза 100 кг с высоты не менее 2 м." } ], correct: "b" },
      { sit: "Шаг 3. При сбрасывании груза верёвка пробуксовала на 0,4 м. Вывод комиссии?",
        options: [ { id: "a", t: "Устройство выдержало испытание", fb: "Неверно. Пробуксовка допускается не более 0,3 м." }, { id: "b", t: "Устройство не выдержало испытание и непригодно до устранения причин", fb: "Верно. Пробуксовка не должна превышать 0,3 м; результат отражается в акте по приложению 5." } ], correct: "b" } ],
    explain: "Статика — 350 кг на 5 минут, удлинение верёвки не более 5 %; динамика — 100 кг с высоты не менее 2 м, пробуксовка не более 0,3 м. Испытания — не реже 1 раза в год и после ремонта." },
  { id: "p48", block: "ptv_tower", type: "single", topic: "Верёвка страхующего устройства", ref: "п. 119",
    prompt: "Для страхующего устройства учебной башни предлагают взять спасательную верёвку из боевого расчёта. Допустимо ли это?",
    options: [ { id: "a", t: "Да, если она испытана" }, { id: "b", t: "Нет: использовать находящиеся в эксплуатации альпинистские и спасательные верёвки в страхующих устройствах башни запрещено" }, { id: "c", t: "Да, на время ремонта основной" }, { id: "d", t: "Да, если длина подходит" } ],
    correct: "b", explain: "Запрещается использовать в составе страхующих устройств учебной башни находящиеся в эксплуатации альпинистские и спасательные верёвки." },
  { id: "p49", block: "ptv_tower", type: "number", topic: "Предохранительная подушка", ref: "пп. 122–123", unit: "года",
    prompt: "Обновление предохранительной подушки учебной башни проводится не реже 1 раза в … года и оформляется актом.",
    answer: 2, explain: "Не реже 1 раза в 2 года и по мере необходимости (акт по приложению 6); перед каждым занятием подушку осматривают и взрыхляют верхний слой." },

  /* ГПМ (гл. 23, приложение 7) */
  { id: "p50", block: "ptv_gpm", type: "multi", topic: "Информация у шахты ГПМ", ref: "п. 128",
    prompt: "Какая информация обязательно размещается перед входом в шахту ГПМ для сушки рукавов? Отметьте все верные варианты.",
    svg: gpmSvg,
    options: [ { id: "a", t: "Рабочая грузоподъёмность в килограммах" }, { id: "b", t: "Примерное количество рукавов определённого диаметра и их расположение" }, { id: "c", t: "Дата проведения КТС" }, { id: "d", t: "Инструкция (руководство) по эксплуатации и управлению" }, { id: "e", t: "Копия приказа (выписка) о допуске работников к управлению ГПМ" }, { id: "f", t: "Фамилия ответственного за ГПМ" } ],
    correct: ["a", "b", "c", "d", "e"], explain: "Пункт 128 перечисляет пять видов информации; фамилия ответственного в этот перечень не входит." },
  { id: "p51", block: "ptv_gpm", type: "match", topic: "Испытания ГПМ", ref: "приложение 7, пп. 3–4",
    prompt: "Сопоставьте вид испытания ГПМ с массой груза (если иное не предусмотрено руководством по эксплуатации).",
    pairs: [
      { left: "Статическое испытание (подъём на 20 см на 10 минут)", right: "На 25 % больше грузоподъёмности" },
      { left: "Динамическое испытание (не менее трёх подъёмов и опусканий)", right: "На 10 % больше грузоподъёмности" } ],
    explain: "Статика — груз на 25 % больше грузоподъёмности на высоте около 20 см 10 минут; динамика — на 10 % больше, не менее трёх подъёмов и опусканий на высоту не менее половины высоты подъёма с остановками." },
  { id: "p52", block: "ptv_gpm", type: "single", topic: "Периодический контроль ГПМ", ref: "п. 129",
    prompt: "Как часто ответственный работник проводит периодический контроль ГПМ и где его отражает?",
    options: [ { id: "a", t: "Не реже 1 раза в месяц, в журнале трёхступенчатого контроля, с отметкой «исправен» или «неисправен»" }, { id: "b", t: "Раз в год в акте КТС" }, { id: "c", t: "Ежедневно в книге службы" }, { id: "d", t: "Раз в квартал без записи" } ],
    correct: "a", explain: "Периодический контроль — не реже 1 раза в месяц; КТС — не реже 1 раза в год, акт хранится 3 года (пп. 124, 127)." }
];

const BLOCKS = {
  ptv_gen: { title: "Общие требования и организация испытаний", short: "общие требования" },
  ptv_siz: { title: "Средства индивидуальной защиты", short: "СИЗ" },
  ptv_ptv: { title: "ПТВ, лестницы, верёвки, приборы", short: "ПТВ и оборудование" },
  ptv_as: { title: "Альпинистское снаряжение", short: "альпинистское снаряжение" },
  ptv_tower: { title: "Страхующие устройства учебной башни", short: "учебная башня" },
  ptv_gpm: { title: "Грузоподъёмные механизмы", short: "ГПМ" }
};

/* Выборка: PICK заданий из банка, пропорционально по разделам (каждый раздел представлен),
   не меньше MIN_PICS заданий с рисунками. Порядок — по разделам Инструкции. */
const PICK = 25, MIN_PICS = 4;
function buildPtv() {
  const order = Object.keys(BLOCKS);
  const by = Object.fromEntries(order.map(b => [b, BANK_LIST.filter(q => q.block === b).map(q => q.id)]));
  // квоты по методу наибольших остатков, минимум 1 на раздел
  const raw = order.map(b => ({ b, x: by[b].length * PICK / BANK_LIST.length }));
  raw.forEach(r => { r.n = Math.max(1, Math.floor(r.x)); });
  let left = PICK - raw.reduce((s, r) => s + r.n, 0);
  raw.slice().sort((a, c) => (c.x - Math.floor(c.x)) - (a.x - Math.floor(a.x))).forEach(r => { if (left > 0 && r.n < by[r.b].length) { r.n++; left--; } });
  const quota = Object.fromEntries(raw.map(r => [r.b, r.n]));
  let chosen = order.flatMap(b => shuffle(by[b]).slice(0, quota[b]));
  // добрать задания с рисунками, заменяя задания без рисунка из того же раздела
  const isPic = id => !!BANK_LIST.find(q => q.id === id).svg;
  for (const id of shuffle(BANK_LIST.filter(q => q.svg).map(q => q.id))) {
    if (chosen.filter(isPic).length >= MIN_PICS) break;
    if (chosen.includes(id)) continue;
    const blk = BANK_LIST.find(q => q.id === id).block;
    const out = chosen.find(x => !isPic(x) && BANK_LIST.find(q => q.id === x).block === blk);
    if (out) chosen = chosen.map(x => x === out ? id : x);
  }
  const pos = id => BANK_LIST.findIndex(q => q.id === id);
  return { prof: "ptv", ids: chosen.sort((a, c) => pos(a) - pos(c)) };
}

registerTest({
  id: "ptv",
  title: "Проверка и испытание ПТВ, АСОиС, СИЗ",
  refName: R,
  minutes: 20,
  doc: "Инструкция по проверке, испытанию пожарно-технического вооружения, оборудования, устройств, снаряжения и СИЗ ОПЧС (приказ МЧС № 199 от 16.06.2022 в редакции приказа № 332 от 28.10.2026)",
  about: `${PICK} заданий, выбранных случайно из банка в ${BANK_LIST.length} заданий (из каждого раздела Инструкции), одинаково для всех должностей, около 20 минут.`,
  perAttempt: PICK,
  bank: BANK_LIST,
  blocks: BLOCKS,
  build: buildPtv
});
})();
