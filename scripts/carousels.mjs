/* ============================================================
   Карусели TARGET PRO: 10 старых каруселей LeadBoost в новом стиле
   (02.12.2026). Тексты в scripts/carousels-data.mjs.

   Запуск: NODE_PATH=$(npm root -g) node scripts/carousels.mjs <папка>
   (Playwright с Chromium и Python с Pillow, как для og-images и
   brand-images). В папке: 01/01-1.png … 10/10-6.png (1080×1350) и
   превью каждой карусели NN-preview.jpg (6 слайдов в ряд).

   Оформление по правилам каруселей (документ проекта
   claude/leadboost-carousel-rules.md) и примерам брендбука
   (scripts/brand-images.mjs): бумага #FAFAF7 с сеткой 60px, бенто из
   белых плиток с обводкой 2px и скруглением 28, логотип TARGET PRO и
   номер слайда сверху, заголовок Oswald Bold капсом, мазок маркера
   (те же картинки .hl-a/b/c, что на сайте) на одной строке, лейблы
   JetBrains Mono без «//», текст Inter, внизу подпись
   «TARGET PRO ├──┤ ЛИСТАЙ» (на последнем слайде «НАПИСАТЬ»).
   Жёлтый только мазок, лент нет. Слайды:
   - cover: тема, мини-карточка, хук, внизу список пунктов, переписка в
     директе, крупная цифра из кейса или скрин из кабинета (обложки
     чередуются, правило 7 каруселей), чёрная «Листай»;
   - text: пункт с номером, правило с цифрой (если есть), текст и, если
     есть, плитка с цифрой из кейса;
   - shot: хук и настоящий скриншот Meta Ads Manager (любой из SHOTS,
     те же, что в кейсах сайта) с тегом и рамкой вокруг цены;
   - cta: призыв, кодовое слово в чёрной плитке (в директ или в
     комментарии), «отвечаю сам, в течение дня», настоящие цифры.
   Ещё картинка чек-листа для слова ЧЕКЛИСТ: 07/07-checklist.png.
   Заголовок сам уменьшается, если строка не влезает (не меньше 60px);
   скрипт падает, если текст вылезает из плитки или мазок переносится.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { CAROUSELS, PROOF, CHECKLIST } from "./carousels-data.mjs";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = require("playwright");
const OUT = path.resolve(process.argv[2] || path.join(ROOT, ".build-carousels"));
const ONLY = process.argv[3] || null; /* можно собрать одну карусель: … <папка> 03 */
fs.mkdirSync(OUT, { recursive: true });

const W = 1080, H = 1350;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* тот же выбор варианта мазка, что в Mark (src/widgets.jsx) */
function hlVariant(text) {
  let h = 0x811c9dc5;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0; h ^= h >>> 16;
  return "abc"[(h >>> 0) % 3];
}
/* заголовок: строки, строка в *звёздочках* на мазке */
const heading = (lines, max, style = "") => `<div class="h" data-max="${max}" style="${style}">${lines.map((l) => {
  const m = /^\*(.+)\*$/.exec(l);
  if (m) return `<div class="hm"><span class="hl hl-${hlVariant(m[1])} show">${esc(m[1])}</span></div>`;
  /* Ё и Й в строке: чуть больше зазор сверху, иначе хвост У, Д, Ц, Щ из строки выше
     почти касается точек и крышечки (правило 11 каруселей) */
  return `<div${/[ЁЙ]/i.test(l) ? ' class="hx"' : ""}>${esc(l)}</div>`;
}).join("")}</div>`;

const font = (pkg, file) => pathToFileURL(path.join(ROOT, "node_modules/@fontsource", pkg, "files", file)).href;
const faces = [];
for (const sub of ["latin", "latin-ext", "cyrillic", "cyrillic-ext"]) {
  faces.push(`@font-face{font-family:Oswald;font-weight:700;src:url(${font("oswald", `oswald-${sub}-700-normal.woff2`)})}`);
  for (const w of [500, 600]) faces.push(`@font-face{font-family:Inter;font-weight:${w};src:url(${font("inter", `inter-${sub}-${w}-normal.woff2`)})}`);
  faces.push(`@font-face{font-family:JBM;font-weight:700;src:url(${font("jetbrains-mono", `jetbrains-mono-${sub}-700-normal.woff2`)})}`);
}
const css = fs.readFileSync(path.join(ROOT, "src/styles.css"), "utf8");
const hlCss = css.slice(css.indexOf("@property --hlp"), css.indexOf("/* моно-лейбл капсом"));
const logoSvg = fs.readFileSync(path.join(ROOT, "img/logo.svg"), "utf8").replace(/width="\d+" height="\d+"/, "");
/* скрины из кабинета (те же, что в кейсах сайта, src/data.jsx SHOTS); frame: рамка
   вокруг цены за переписку или заявку в пикселях исходника 764 px */
const SHOTS = {
  s4617: { file: "meta-4617-conversations.webp", w: 764, h: 308, frame: [266, 12, 238, 110] },
  s165: { file: "meta-165-conversations.webp", w: 764, h: 308, frame: [266, 12, 238, 110] },
  s52: { file: "meta-52-conversations.webp", w: 764, h: 308, frame: [266, 12, 238, 110] },
  s75: { file: "meta-75-conversations.webp", w: 764, h: 336, frame: [266, 12, 238, 110] },
  s22: { file: "meta-22-site-leads.webp", w: 764, h: 348, frame: [266, 12, 238, 80] },
};
/* скрин с рамкой: ширину подгоняет fitAndCheck по свободной высоте (data-ratio),
   рамка в процентах, поэтому садится на цену при любом размере */
function shotImg(key, frame) {
  const S = SHOTS[key];
  if (!S) throw new Error(`Нет скрина ${key}`);
  const src = pathToFileURL(path.join(ROOT, "img/results", S.file)).href;
  const [x, y, w, h] = S.frame;
  const pct = (v, of) => `${(v / of * 100).toFixed(3)}%`;
  const fr = frame ? `<div style="position:absolute;left:${pct(x, S.w)};top:${pct(y, S.h)};width:${pct(w, S.w)};height:${pct(h, S.h)};border:3px solid #0F1216;border-radius:10px;box-shadow:0 0 0 3px #FFFFFF"></div>` : "";
  return `<div class="shotbox"><div class="shotwrap" data-ratio="${S.w / S.h}"><img class="shot" src="${src}">${fr}</div></div>`;
}
const arrow = (s, c = "#0F1216") => `<svg width="${s * 1.2}" height="${s}" viewBox="0 0 24 20"><path d="M0 10h21M13 2l8 8-8 8" fill="none" stroke="${c}" stroke-width="2.6"/></svg>`;
const arrowUp = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20"><path d="M3 17L17 3M6 3h11v11" fill="none" stroke="${c}" stroke-width="2.4"/></svg>`;

const base = `${faces.join("")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:#FAFAF7}
body{width:${W}px;height:${H}px;--ink:#0F1216;--y-ink:#0F1216;position:relative;overflow:hidden;color:#0F1216;
 background-image:linear-gradient(rgba(15,18,22,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(15,18,22,.05) 1px,transparent 1px);background-size:60px 60px;background-position:-1px -1px}
.logo{position:absolute;left:60px;top:62px;height:34px}.logo svg{height:100%;width:auto;display:block}
.num{position:absolute;right:60px;top:64px;font-family:JBM;font-weight:700;font-size:24px;line-height:34px;letter-spacing:.06em}
.lbl{font-family:JBM;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#5C6570;font-size:22px;line-height:1.3}
.h{font-family:Oswald;font-weight:700;text-transform:uppercase;letter-spacing:-.005em;color:#0F1216;line-height:1.2}
.h > div{white-space:nowrap}
.h .hm{margin-top:.16em}
.h .hx:not(:first-child){margin-top:.07em}
.stage{position:absolute;left:60px;top:140px;width:960px;height:1090px;display:flex;flex-direction:column;gap:20px}
.row{display:flex;gap:20px}
.tile{position:relative;background:#FFFFFF;border:2px solid #E3E4DF;border-radius:28px;padding:36px 40px;overflow:hidden}
.grow{flex:1 1 auto;min-height:0}
.bin{background:#F3F3EE;border-radius:18px;padding:20px 22px}
.dark{background:#0F1216;border-color:#0F1216;color:#FFFFFF}
.body{font-family:Inter;font-weight:500;font-size:33px;line-height:1.45;color:#2E353D}
.pill{display:inline-block;font-family:JBM;font-weight:700;font-size:17px;letter-spacing:.06em;text-transform:uppercase;border:2px solid #0F1216;border-radius:999px;padding:7px 14px;line-height:1;color:#0F1216}
.li{display:flex;align-items:center;gap:18px;padding:15px 0;border-top:2px solid #E3E4DF;font-family:Inter;font-weight:600;font-size:27px;line-height:1.2;color:#0F1216;white-space:nowrap}
.li .lbl{font-size:18px;color:#0F1216}
.sig{position:absolute;left:60px;right:60px;bottom:72px;display:flex;align-items:center;gap:24px;font-family:JBM;font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:24px;line-height:1;color:#0F1216}
.rule{flex:1;height:14px;border-left:3px solid #0F1216;border-right:3px solid #0F1216;position:relative}
.rule:before{content:'';position:absolute;left:0;right:0;top:50%;height:3px;margin-top:-1.5px;background:#0F1216}
.act{display:flex;align-items:center;gap:12px}
.shot{display:block;width:100%;border-radius:14px}
.shotbox{flex:1 1 auto;min-height:0;display:flex;align-items:flex-start}
.shotwrap{position:relative;width:100%}
.bub{max-width:88%;font-family:Inter;font-weight:500;font-size:24px;line-height:1.3;padding:14px 18px;border-radius:22px;background:#F3F3EE;color:#0F1216}
.bub.me{margin-left:auto;background:#0F1216;color:#FFFFFF}
.bt{font-family:JBM;font-weight:700;font-size:15px;letter-spacing:.06em;color:#6B7480;margin:6px 4px 0}
.bt.me{text-align:right}
.big{font-family:Oswald;font-weight:700;line-height:1;color:#0F1216}
.cap{font-family:Inter;font-weight:600;color:#2E353D;line-height:1.3}
.statn{font-family:Oswald;font-weight:700;font-size:64px;line-height:1;color:#0F1216}
${hlCss}`;

const topbar = (n) => `<span class="logo">${logoSvg}</span><div class="num">${n}</div>`;
const sig = (act) => `<div class="sig"><span>TARGET PRO</span><span class="rule"></span><span class="act">${act}${arrow(19)}</span></div>`;

/* мини-карточка обложки: график («Бюджет уходит / Заявки 0») или строки «подпись · значение» */
function card(c) {
  const w = 300, iw = w - 44;
  if (c.kind === "chart") {
    const up = c.trend !== "down";
    const pathTop = up ? `M2 36L${iw * 0.25} 30 ${iw * 0.48} 22 ${iw * 0.7} 14 ${iw - 2} 4` : `M2 4L${iw * 0.25} 10 ${iw * 0.5} 16 ${iw * 0.72} 26 ${iw - 2} 36`;
    return `<div class="bin" style="position:absolute;right:32px;top:32px;width:${w}px">
 <div class="lbl" style="font-size:15px">${esc(c.top[0])}</div><div class="h" style="font-size:38px;line-height:1.1">${esc(c.top[1])}</div>
 <svg width="${iw}" height="40" viewBox="0 0 ${iw} 40" style="display:block;margin:8px 0 12px"><path d="${pathTop}" fill="none" stroke="#0F1216" stroke-width="3"/></svg>
 <div class="lbl" style="font-size:15px">${esc(c.bottom[0])}</div><div class="h" style="font-size:38px;line-height:1.1">${esc(c.bottom[1])}</div>
 <svg width="${iw}" height="10" viewBox="0 0 ${iw} 10" style="display:block;margin-top:8px"><path d="M2 5H${iw - 2}" stroke="#6B7480" stroke-width="3" stroke-dasharray="8 8"/></svg></div>`;
  }
  return `<div class="bin" style="position:absolute;right:32px;top:32px;width:${w}px">
 ${c.rows.map(([k, v], i) => `<div style="${i ? "margin-top:16px;padding-top:16px;border-top:2px solid #E3E4DF" : ""}"><div class="lbl" style="font-size:15px">${esc(k)}</div><div class="h" style="font-size:38px;line-height:1.1;white-space:normal">${esc(v)}</div></div>`).join("")}
 ${c.example ? `<div style="margin-top:16px"><span class="pill" style="font-size:13px;padding:6px 10px">Условный пример</span></div>` : ""}</div>`;
}

/* обложка: левая нижняя плитка (правило 7: обложки чередуются) */
const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
function coverBottom(s) {
  const kind = s.bottom || "list";
  if (kind === "list") return `<div class="tile" style="flex:1.7 1 0">
   <div class="lbl" style="font-size:18px;margin-bottom:12px">${esc(s.listTitle)}</div>
   ${s.list.map((t, k) => `<div class="li"><span class="lbl">0${k + 1}</span>${esc(t)}</div>`).join("")}
  </div>`;
  if (kind === "chat") {
    const gap = mins(s.chat[1].time) - mins(s.chat[0].time);
    const gapTxt = gap >= 60 ? `${Math.floor(gap / 60)} ч ${gap % 60} мин` : `${gap} мин`;
    return `<div class="tile" style="flex:1.7 1 0;display:flex;flex-direction:column">
   <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><span class="lbl" style="font-size:18px">${esc(s.chatTitle)}</span><span class="pill" style="font-size:13px;padding:6px 10px">Условный пример</span></div>
   ${s.chat.map((m) => `<div><div class="bub${m.me ? " me" : ""}">${esc(m.t)}</div><div class="bt${m.me ? " me" : ""}">${esc(m.time)}</div></div>`).join('<div style="height:10px"></div>')}
   <div class="lbl" style="font-size:16px;color:#0F1216;margin-top:auto">Ответ через ${gapTxt}</div>
  </div>`;
  }
  if (kind === "proof") return `<div class="tile" style="flex:1.7 1 0;display:flex;flex-direction:column">
   <div class="lbl" style="font-size:18px">${esc(s.proof.label)}</div>
   <div class="big" style="font-size:150px;margin-top:auto">${esc(s.proof.big)}</div>
   <div class="cap" style="font-size:26px;margin-top:12px">${esc(s.proof.cap)}</div>
  </div>`;
  if (kind === "shot") return `<div class="tile" style="flex:1.7 1 0;display:flex;flex-direction:column">
   <div class="lbl" style="font-size:18px;margin-bottom:16px">Скриншот из Meta Ads Manager</div>
   ${shotImg(s.shot, false)}
  </div>`;
  throw new Error(`Неизвестная обложка ${kind}`);
}
/* плитка с цифрой из кейса под текстом слайда: цифра слева, кейс и подпись справа */
const proofTile = (p) => `<div class="tile" style="display:flex;align-items:center;gap:32px;padding:26px 40px">
  <div class="big" style="font-size:80px;flex-shrink:0">${esc(p.big)}</div>
  <div><div class="lbl" style="font-size:16px">${esc(p.label)}</div><div class="cap" style="font-size:24px;margin-top:6px">${esc(p.cap)}</div></div>
 </div>`;

function slideHtml(c, s, i) {
  const n = `${String(i + 1).padStart(2, "0")} / ${String(c.slides.length).padStart(2, "0")}`;
  const last = i === c.slides.length - 1;
  let inner = "";
  if (s.type === "cover") {
    inner = `<div class="stage">
 <div class="tile grow">
  <div class="lbl">${esc(c.label)}</div>
  ${card(s.card)}
  ${heading(s.h, 100, "position:absolute;left:40px;right:40px;bottom:36px")}
 </div>
 <div class="row" style="height:360px">
  ${coverBottom(s)}
  <div class="tile dark" style="flex:1 1 0;display:flex;flex-direction:column">
   <div style="display:flex;justify-content:flex-end">${arrowUp(34, "#FFFFFF")}</div>
   <div class="h" style="font-size:64px;line-height:1;color:#FFFFFF;margin-top:auto;letter-spacing:.03em">Листай</div>
   <div class="lbl" style="font-size:16px;color:#AEB7C3;margin-top:12px;white-space:normal">${esc(s.swipe)}</div>
  </div>
 </div>
</div>`;
  } else if (s.type === "text") {
    inner = `<div class="stage">
 <div class="tile grow">
  <div class="lbl">${esc(c.label)} · ${String(i).padStart(2, "0")}</div>
  ${s.example ? `<div style="margin-top:18px"><span class="pill">Условный пример</span></div>` : ""}
  ${s.rule ? `<div class="bin" style="position:absolute;right:32px;top:32px;width:320px"><div class="lbl" style="font-size:15px">${esc(s.rule[0])}</div><div class="h" style="font-size:40px;line-height:1.12;margin-top:4px;white-space:normal">${esc(s.rule[1])}</div></div>` : ""}
  ${heading(s.h, 104, "position:absolute;left:40px;right:40px;bottom:36px")}
 </div>
 <div class="tile"><div class="body">${esc(s.body)}</div></div>
 ${s.proof ? proofTile(s.proof) : ""}
</div>`;
  } else if (s.type === "shot") {
    inner = `<div class="stage">
 <div class="tile">
  <div class="lbl">${esc(c.label)} · ${String(i).padStart(2, "0")}</div>
  ${s.quote ? `<div style="font-family:Inter;font-weight:600;font-size:30px;line-height:1.3;color:#0F1216;margin-top:20px">${esc(s.quote)}</div>` : ""}
  ${heading(s.h, 88, "margin-top:20px")}
  <div class="body" style="margin-top:18px">${esc(s.body)}</div>
 </div>
 <div class="tile grow" style="display:flex;flex-direction:column">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px"><span class="pill">${esc(s.tag)}</span><span class="lbl" style="font-size:16px">Скриншот из Meta Ads Manager</span></div>
  ${shotImg(s.shot, s.frame)}
  <div class="lbl" style="font-size:16px;margin-top:18px">${esc(s.cap)}</div>
 </div>
</div>`;
  } else if (s.type === "cta") {
    inner = `<div class="stage">
 <div class="tile grow">
  <div class="lbl">Следующий шаг</div>
  ${heading(s.h, 92, "margin-top:26px")}
  <div class="body" style="margin-top:22px">${esc(s.body)}</div>
 </div>
 <div class="tile dark" style="height:230px;display:flex;flex-direction:column">
  <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div class="lbl" style="font-size:18px;color:#FFFFFF">${s.where === "comments" ? "Напиши в комментариях слово" : "Напиши в директ слово"}</div><div class="lbl" style="font-size:16px;color:#AEB7C3;margin-top:8px">${s.where === "comments" ? "Отвечу в директ сам, в течение дня" : "Отвечаю сам, в течение дня"}</div></div>${arrowUp(34, "#FFFFFF")}</div>
  <div class="h" style="font-size:96px;line-height:1;color:#FFFFFF;margin-top:auto;letter-spacing:.02em">«${esc(s.word)}»</div>
 </div>
 <div class="row" style="height:150px">
  ${PROOF.map((p) => `<div class="tile" style="flex:1 1 0;padding:26px 32px"><div class="statn">${esc(p.big)}</div><div class="lbl" style="font-size:17px;margin-top:10px">${esc(p.cap)}</div></div>`).join("")}
 </div>
</div>`;
  } else throw new Error(`Неизвестный тип слайда ${s.type}`);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${topbar(n)}${inner}${sig(last ? "Написать" : "Листай")}</body></html>`;
}

/* чек-лист для слова ЧЕКЛИСТ (07): одна картинка, её прикладывают к ответу в директе */
function checklistHtml(k) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${base}
.ck{font-family:Inter;font-weight:600;font-size:21px;line-height:1.35;color:#0F1216}
.ckg{display:grid;grid-template-columns:250px 1fr 1fr 1.3fr;gap:22px;align-items:start}
.ckg .lbl{font-size:14px;margin-bottom:6px}
</style></head><body><span class="logo">${logoSvg}</span><div class="num" style="text-transform:uppercase">Чек-лист</div>
<div class="stage">
 <div class="tile" style="padding:30px 40px 34px">
  <div class="lbl">${esc(k.label)}</div>
  ${heading(k.h, 64, "margin-top:14px")}
 </div>
 ${k.rows.map((r, n) => `<div class="tile" style="padding:24px 32px 26px"><div class="ckg">
  <div><div class="lbl" style="color:#0F1216">0${n + 1}</div><div class="h" style="font-size:32px;line-height:1.1;white-space:normal">${esc(r.name)}</div><div class="ck" style="font-size:16px;font-weight:500;color:#5C6570;margin-top:6px">${esc(r.where)}</div></div>
  <div><div class="lbl">Норма</div><div class="ck">${esc(r.ok)}</div></div>
  <div><div class="lbl">Красная зона</div><div class="ck">${esc(r.bad)}</div></div>
  <div><div class="lbl">Что делать</div><div class="ck">${esc(r.fix)}</div></div>
 </div></div>`).join("")}
 <div class="tile dark" style="margin-top:auto;padding:28px 40px">
  <div class="ck" style="color:#FFFFFF;font-size:24px;font-weight:500">${esc(k.rule)}</div>
  <div class="lbl" style="color:#FFFFFF;font-size:19px;margin-top:16px">${esc(k.ask)}</div>
 </div>
</div>${sig("Написать")}</body></html>`;
}

/* в браузере: подогнать заголовки по ширине и проверить, что ничего не вылезает */
const fitAndCheck = () => {
  const out = [];
  for (const h of document.querySelectorAll(".h[data-max]")) {
    const max = +h.dataset.max;
    h.style.fontSize = max + "px";
    const avail = h.clientWidth || h.parentElement.clientWidth - 80;
    const widest = Math.max(...[...h.children].map((d) => d.scrollWidth));
    if (widest > avail) {
      const size = Math.floor(max * avail / widest);
      if (size < 60) out.push(`заголовок слишком длинный: ${h.textContent.slice(0, 40)}`);
      h.style.fontSize = Math.max(60, size) + "px";
    }
  }
  /* скрин: по ширине плитки, но не выше свободного места */
  for (const w of document.querySelectorAll(".shotwrap")) {
    const box = w.parentElement, ratio = +w.dataset.ratio;
    const width = Math.min(box.clientWidth, box.clientHeight * ratio);
    w.style.width = Math.floor(width) + "px";
    if (width < box.clientWidth * 0.7) out.push(`скрин слишком мелкий: ${Math.round(width)}px`);
  }
  for (const e of document.querySelectorAll(".hl")) if (e.getClientRects().length > 1) out.push(`мазок переносится: ${e.textContent}`);
  for (const t of document.querySelectorAll(".tile")) {
    const r = t.getBoundingClientRect();
    for (const e of t.querySelectorAll(".h > div, .body, .lbl, .li, .bin, .pill, .statn, .big, .cap, .bub, .bt, .ck, img")) {
      const q = e.getBoundingClientRect();
      if (q.right > r.right - 20 || q.bottom > r.bottom - 14 || q.left < r.left) out.push(`вылезает: ${(e.textContent || e.tagName).trim().slice(0, 40)}`);
    }
  }
  /* заголовок внизу плитки не должен наезжать на лейбл, пометку и правило сверху */
  for (const h of document.querySelectorAll(".tile > .h[style*='bottom']")) {
    const top = h.getBoundingClientRect().top;
    for (const e of h.parentElement.querySelectorAll(":scope > .lbl, :scope > div > .pill, :scope > .bin")) {
      if (e.getBoundingClientRect().bottom > top - 12) out.push(`заголовок наезжает на «${e.textContent.trim().slice(0, 30)}»`);
    }
  }
  return out;
};

const browser = await chromium.launch();
const problems = [];
try {
  for (const c of CAROUSELS) {
    if (ONLY && c.id !== ONLY) continue;
    const dir = path.join(OUT, c.id);
    fs.mkdirSync(dir, { recursive: true });
    const pngs = [];
    for (const [i, s] of c.slides.entries()) {
      const file = path.join(dir, `${c.id}-${i + 1}.html`);
      fs.writeFileSync(file, slideHtml(c, s, i));
      const p = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
      await p.goto(pathToFileURL(file).href);
      await p.evaluate(() => document.fonts.ready);
      const bad = await p.evaluate(fitAndCheck);
      if (bad.length) problems.push(`${c.id}-${i + 1}: ${bad.join("; ")}`);
      const png = path.join(dir, `${c.id}-${i + 1}.png`);
      await p.screenshot({ path: png });
      await p.close();
      fs.rmSync(file);
      pngs.push(png);
    }
    /* превью: 6 слайдов в ряд */
    const prev = path.join(OUT, `${c.id}-preview.jpg`);
    execFileSync("python3", ["-c", `
import sys
from PIL import Image
files = sys.argv[1:]
th = [Image.open(f).convert("RGB").resize((360, 450)) for f in files]
sheet = Image.new("RGB", (len(th) * 372 + 12, 474), (227, 228, 223))
for k, im in enumerate(th): sheet.paste(im, (12 + k * 372, 12))
sheet.save(${JSON.stringify(prev)}, quality=86)
for f in files:
    Image.open(f).convert("RGB").save(f, optimize=True)
`, ...pngs]);
    console.log(`${c.id} ${c.name}: ${pngs.length} слайдов`);
    if (c.id === "07") {
      const file = path.join(dir, "07-checklist.html");
      fs.writeFileSync(file, checklistHtml(CHECKLIST));
      const p = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
      await p.goto(pathToFileURL(file).href);
      await p.evaluate(() => document.fonts.ready);
      const bad = await p.evaluate(fitAndCheck);
      if (bad.length) problems.push(`07-checklist: ${bad.join("; ")}`);
      await p.screenshot({ path: path.join(dir, "07-checklist.png") });
      await p.close();
      fs.rmSync(file);
      console.log("07 чек-лист: 07/07-checklist.png");
    }
  }
} finally {
  await browser.close();
}
if (problems.length) { console.error("ПРОБЛЕМЫ:\n" + problems.join("\n")); process.exitCode = 1; }
