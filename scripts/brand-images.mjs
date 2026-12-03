/* ============================================================
   Картинки брендбука TARGET PRO: примеры слайдов карусели,
   обложка Facebook, обложка WhatsApp Business, обложка Reels, визитка.
   Брендбук: артефакт Design System «TARGET PRO»; там эти файлы
   лежат в разделе Assets (Banners, Carousel, Reels, Print).

   Запуск: NODE_PATH=$(npm root -g) node scripts/brand-images.mjs <папка>
   (нужен Playwright с Chromium и Python с Pillow, как для og-images).

   С 20.11.2026 (владелец: «слишком банально и по-детски», стиль и шрифты
   оставить, бенто-сетку и мазок на ключевых словах тоже) обложки и примеры
   каруселей собраны бенто-сеткой из плиток, как первый экран сайта и обложка
   Reels: заголовок, настоящий скрин из кабинета, настоящие цифры.

   Обложки Facebook и WhatsApp переделаны 02.12.2026 (владелец: «убрать ROAS
   310% во всех местах, переделать обложки»): заголовок как на первом экране
   сайта («Таргет в Instagram и Facebook: запуск за 7 дней», мазок на «запуск
   за 7 дней»), строкой ниже Threads, TikTok, Google и сайты, плитки 240+
   кампаний и 5 100+ переписок в кейсах (как на сайте вместо ROAS), плитка
   «Скриншот из Meta Ads Manager» с 4 617 переписок по $0,57. Без стран и
   городов. ROAS 310% нигде нет: скриншота к нему нет (решение 28.11.2026).
   Аватары и логотипы для соцсетей собирает scripts/social-kit.mjs.

   Проверка бренда командой 02.12.2026: в примерах слова «заявка» (оставил
   контакт) и «переписка» (написал в чат) больше не путаются (у «Новой заявки»
   значок формы, а не WhatsApp; в карусели «Почему перестали писать»), на
   обложке Reels вместо условных 86 заявок настоящий кейс мебели (22 заявки
   по $0,65 за первые 3 дня, скриншот в кейсах сайта). Здесь же визитка: PDF
   для типографии и PNG, на обороте «Таргетолог», WhatsApp, QR в чат и бесплатный
   разбор по скриншоту (нужен Python с segno: pip install segno).

   Правила те же, что на сайте с 18.11.2026 (решение владельца):
   светлая основа, бумага с сеткой 60px, плашка мазком маркера (те же
   картинки .hl-a/b/c из styles.css, тот же выбор варианта по тексту),
   одна жёлтая плашка на картинку, лейблы JetBrains Mono без «//»,
   подпись «TARGET PRO ├──┤ ДЕЙСТВИЕ». Жёлтый никогда не текст,
   лент с крестиками на этих носителях нет.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { CONTACTS } from "../src/config.js";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = require("playwright");
const OUT = path.resolve(process.argv[2] || path.join(ROOT, ".build-brand"));
fs.mkdirSync(OUT, { recursive: true });

/* тот же выбор варианта мазка, что в Mark (src/widgets.jsx) */
function hlVariant(text) {
  let h = 0x811c9dc5;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0; h ^= h >>> 16;
  return "abc"[(h >>> 0) % 3];
}
const mark = (t) => `<span class="hl hl-${hlVariant(t)} show">${t}</span>`;

const font = (pkg, file) => pathToFileURL(path.join(ROOT, "node_modules/@fontsource", pkg, "files", file)).href;
const faces = [];
for (const sub of ["latin", "latin-ext", "cyrillic", "cyrillic-ext"]) {
  faces.push(`@font-face{font-family:Oswald;font-weight:700;src:url(${font("oswald", `oswald-${sub}-700-normal.woff2`)})}`);
  for (const w of [500, 600, 700]) faces.push(`@font-face{font-family:Inter;font-weight:${w};src:url(${font("inter", `inter-${sub}-${w}-normal.woff2`)})}`);
  faces.push(`@font-face{font-family:JBM;font-weight:700;src:url(${font("jetbrains-mono", `jetbrains-mono-${sub}-700-normal.woff2`)})}`);
}
const css = fs.readFileSync(path.join(ROOT, "src/styles.css"), "utf8");
const hlCss = css.slice(css.indexOf("@property --hlp"), css.indexOf("/* моно-лейбл капсом"));
const logoSvg = fs.readFileSync(path.join(ROOT, "img/logo.svg"), "utf8").replace(/width="\d+" height="\d+"/, "");
const logo = (h) => `<span class="logo" style="height:${h}px">${logoSvg}</span>`;
const arrow = (s, c = "#0F1216") => `<svg width="${s * 1.2}" height="${s}" viewBox="0 0 24 20"><path d="M0 10h21M13 2l8 8-8 8" fill="none" stroke="${c}" stroke-width="2.6"/></svg>`;
const arrowUp = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20"><path d="M3 17L17 3M6 3h11v11" fill="none" stroke="${c}" stroke-width="2.4"/></svg>`;
/* значок формы заявки в уведомлении «Новая заявка» (лист с полями): заявка =
   человек оставил контакт в форме; значок WhatsApp только у переписок */
const formIcon = `<svg width="22" height="22" viewBox="0 0 22 22"><rect x="4" y="2.5" width="14" height="17" rx="2" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M7.5 8h7M7.5 11.5h7M7.5 15h4" stroke="#FFFFFF" stroke-width="2"/></svg>`;
const play = (s, c) =>`<svg width="${s}" height="${s}" viewBox="0 0 20 20"><path d="M5 2.5v15l12.5-7.5z" fill="${c}"/></svg>`;

const base = `${faces.join("")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:#FAFAF7}
body{--ink:#0F1216;--y-ink:#0F1216;position:relative;overflow:hidden;color:#0F1216;
 background-image:linear-gradient(rgba(15,18,22,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(15,18,22,.05) 1px,transparent 1px);background-size:60px 60px;background-position:-1px -1px}
.logo{display:block}.logo svg{height:100%;width:auto;display:block}
.lbl{font-family:JBM;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#5C6570}
.h{font-family:Oswald;font-weight:700;text-transform:uppercase;letter-spacing:-.005em;color:#0F1216}
.h > div{white-space:nowrap}
.h .hm{margin-top:.16em}
.body{font-family:Inter;font-weight:500;color:#5C6570}
.tile{background:#FFFFFF;border:2px solid #E3E4DF;border-radius:28px}
.sig{position:absolute;display:flex;align-items:center;font-family:JBM;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#0F1216;line-height:1}
.rule{flex:1;border-left:3px solid #0F1216;border-right:3px solid #0F1216;position:relative}
.rule:before{content:'';position:absolute;left:0;right:0;top:50%;height:3px;margin-top:-1.5px;background:#0F1216}
.act{display:flex;align-items:center;gap:12px}
.bx{position:absolute;padding:36px 40px;overflow:hidden}
.bin{background:#F3F3EE;border-radius:18px}
.dark{background:#0F1216;border-radius:28px}
.shot{display:block;border-radius:14px}
.li{display:flex;align-items:center;gap:18px;padding:16px 0;border-top:2px solid #E3E4DF;font-family:Inter;font-weight:600;font-size:28px;color:#0F1216}
.ft{position:relative;padding:34px 40px;overflow:hidden;min-height:0}
${hlCss}`;

const sig = ({ left, right, bottom, size, act, gap = 24, ruleH = 14, withArrow = false }) =>
  `<div class="sig" style="left:${left}px;right:${right}px;bottom:${bottom}px;font-size:${size}px;gap:${gap}px"><span>TARGET PRO</span><span class="rule" style="height:${ruleH}px"></span><span class="act">${act}${withArrow ? arrow(size * 0.8) : ""}</span></div>`;

const SHOT = pathToFileURL(path.join(ROOT, "img/results/meta-4617-conversations.webp")).href;
/* верх слайда карусели: логотип слева, номер слайда справа */
const topbar = (n) => `<div style="position:absolute;left:60px;top:62px">${logo(34)}</div><div class="lbl" style="position:absolute;right:60px;top:64px;font-size:24px;line-height:34px;color:#0F1216">${n}</div>`;
/* цифра и подпись в маленькой плитке */
const stat = (big, cap, size) => `<div class="h" style="font-size:${size}px;line-height:1">${big}</div><div class="lbl" style="font-size:${Math.round(size * 0.27)}px;margin-top:10px">${cap}</div>`;
/* мини-карточка «Бюджет уходит / Переписки 0»: хук примера про тех, кто перестал
   писать, поэтому здесь переписки (заявка = оставил контакт, переписка = написал) */
const budgetCard = (w, pos, what = "Переписки") => `<div class="bin" style="position:absolute;${pos};width:${w}px;padding:20px 22px">
 <div class="lbl" style="font-size:14px">Бюджет</div><div class="h" style="font-size:36px;line-height:1.1">Уходит</div>
 <svg width="${w - 44}" height="40" viewBox="0 0 ${w - 44} 40" style="display:block;margin:8px 0 12px"><path d="M2 36L${(w - 44) * 0.25} 30 ${(w - 44) * 0.48} 22 ${(w - 44) * 0.7} 14 ${w - 46} 4" fill="none" stroke="#0F1216" stroke-width="3"/></svg>
 <div class="lbl" style="font-size:14px">${what}</div><div class="h" style="font-size:36px;line-height:1.1">0</div>
 <svg width="${w - 44}" height="10" viewBox="0 0 ${w - 44} 10" style="display:block;margin-top:8px"><path d="M2 5H${w - 46}" stroke="#6B7480" stroke-width="3" stroke-dasharray="8 8"/></svg></div>`;

/* тексты визитки; номер тот же, что на кнопках сайта (CONTACTS в src/config.js).
   Имени владельца нет нигде (решение владельца 02.12.2026): на обороте «Таргетолог» */
const WA = CONTACTS.whatsappNumber;
const CARD = {
  line1: "Таргетированная реклама", line2: "в Instagram и Facebook",
  extra: "Threads · TikTok · Google · Сайты под рекламу",
  qr: `https://wa.me/${WA}`, qrLabel: "Чат в WhatsApp",
  name: "Таргетолог", role: "Веду рекламу сам, без менеджеров",
  phone: `+${WA.slice(0, 3)} ${WA.slice(3, 5)} ${WA.slice(5, 8)} ${WA.slice(8, 10)} ${WA.slice(10)}`,
  site: "targetpro.studio",
  offer: "Пришли скриншот рекламного кабинета: бесплатно скажу, что бы поправил.",
};

const IMAGES = {
  /* обложка карусели: бенто, хук на мазке, мини-карточка и три причины */
  "TARGET_PRO_carousel_example_1.png": {
    w: 1080, h: 1350,
    html: `${topbar("01 / 06")}
<div class="tile bx" style="left:60px;top:140px;width:960px;height:700px">
 <div class="lbl" style="font-size:22px">Почему перестали писать</div>
 ${budgetCard(300, "right:32px;top:32px")}
 <div class="h" style="position:absolute;left:40px;bottom:40px;font-size:100px;line-height:120px">
  <div>Раньше писали</div><div>каждый день,</div><div class="hm">${mark("а теперь тишина")}</div></div>
</div>
<div class="tile bx" style="left:60px;top:860px;width:580px;height:320px">
 <div class="lbl" style="font-size:18px;margin-bottom:14px">Разберу 3 причины</div>
 ${["Креатив выгорел", "Отвечают через час", "Реклама ведёт не туда"].map((t, i) => `<div class="li"><span class="lbl" style="font-size:18px;color:#0F1216">0${i + 1}</span>${t}</div>`).join("")}
</div>
<div class="bx dark" style="left:660px;top:860px;width:360px;height:320px">
 <div style="display:flex;justify-content:flex-end">${arrowUp(34, "#FFFFFF")}</div>
 <div class="h" style="font-size:64px;line-height:1;color:#FFFFFF;margin-top:96px;letter-spacing:.03em">Листай</div>
 <div class="lbl" style="font-size:16px;color:#AEB7C3;margin-top:12px">И что делать с каждой</div>
</div>
${sig({ left: 60, right: 60, bottom: 72, size: 24, act: "Листай" })}`,
  },
  /* слайд с цифрой из кабинета: бенто, цифра, скрин отчёта, расход и срок */
  "TARGET_PRO_carousel_example_2.png": {
    w: 1080, h: 1350,
    html: `${topbar("02 / 06")}
<div class="tile bx" style="left:60px;top:140px;width:960px;height:400px">
 <div class="lbl" style="font-size:22px">Скриншот из Meta Ads Manager</div>
 <div class="h" style="font-size:190px;line-height:1;margin-top:26px">4 617</div>
 <div class="h" style="font-size:60px;line-height:72px;margin-top:14px">Переписок ${mark("по $0,57")}</div>
</div>
<div class="tile bx" style="left:60px;top:560px;width:960px;height:480px">
 <div class="lbl" style="font-size:18px;margin-bottom:18px">Интернет-магазин текстиля · весь период</div>
 <img class="shot" src="${SHOT}" style="width:880px">
</div>
<div class="tile bx" style="left:60px;top:1060px;width:470px;height:130px;padding:26px 32px">${stat("$2 626", "потрачено", 56)}</div>
<div class="tile bx" style="left:550px;top:1060px;width:470px;height:130px;padding:26px 32px">${stat("45 дней", "срок", 56)}</div>
${sig({ left: 60, right: 60, bottom: 72, size: 24, act: "Написать" })}`,
  },
  /* обложка Facebook 1640×624: на компьютере видна целиком (820×312), на телефоне
     только центральные 1110 px (265..1375), плитки с запасом 10 px (275..1365); слева внизу (x до 420, y от 440) лежит
     аватар страницы, там пусто */
  "TARGET_PRO_facebook_cover_1640x624.png": {
    w: 1640, h: 624,
    html: `<div class="tile bx" style="left:275px;top:60px;width:630px;height:340px;padding:30px 36px">
 <div style="display:flex;justify-content:space-between;align-items:center">${logo(26)}<span class="lbl" style="font-size:13px;color:#0F1216">targetpro.studio</span></div>
 <div class="h" style="font-size:46px;line-height:55px;margin-top:30px"><div>Таргет в Instagram</div><div>и Facebook:</div><div class="hm">${mark("запуск за 7 дней")}</div></div>
 <div class="body" style="font-size:18px;margin-top:18px">Threads · TikTok · Google · Сайты под рекламу</div>
</div>
<div class="tile bx" style="left:445px;top:420px;width:220px;height:144px;padding:24px 26px">${stat("240+", "кампаний", 46)}</div>
<div class="tile bx" style="left:685px;top:420px;width:220px;height:144px;padding:24px 26px">${stat("5 100+", "переписок в кейсах", 46)}</div>
<div class="tile bx" style="left:925px;top:60px;width:440px;height:504px;padding:30px 32px;display:flex;flex-direction:column">
 <div class="lbl" style="font-size:14px">Скриншот из Meta Ads Manager</div>
 <div class="h" style="font-size:104px;line-height:1;margin-top:18px">4 617</div>
 <div class="body" style="font-size:18px;margin-top:10px">переписок по $0,57 за 45 дней</div>
 <img class="shot" src="${SHOT}" style="width:372px;margin-top:auto">
</div>`,
  },
  /* обложка WhatsApp Business 16:9 (1920×1080). Как её показывает WhatsApp (скриншот
     владельца 02.12.2026): видна полоса примерно y 117..962 (обрезка ~2,27:1), а аватар
     стоит по центру снизу и закрывает круг с центром (960, 766) и радиусом ~312 px.
     Поэтому заголовок полосой сверху (до y 420), плитки слева и справа от круга
     (x до 600 и от 1320), середина под заголовком пустая. Видимую полосу и круг
     рисует проверка WA_SAFE ниже */
  "TARGET_PRO_whatsapp_cover_1920x1080.png": {
    w: 1920, h: 1080,
    html: `<div class="tile bx" style="left:120px;top:150px;width:1680px;height:270px;padding:34px 50px">
 <div style="display:flex;justify-content:space-between;align-items:center">${logo(40)}<span class="lbl" style="font-size:20px;color:#0F1216">targetpro.studio</span></div>
 <div class="h" style="font-size:66px;line-height:80px;margin-top:24px"><div>Таргет в Instagram и Facebook: ${mark("запуск за 7 дней")}</div></div>
 <div class="body" style="font-size:26px;margin-top:12px">Threads · TikTok · Google · Сайты под рекламу</div>
</div>
<div class="tile bx" style="left:120px;top:444px;width:480px;height:213px;padding:34px 40px">${stat("240+", "рекламных кампаний", 100)}</div>
<div class="tile bx" style="left:120px;top:677px;width:480px;height:213px;padding:34px 40px">${stat("5 100+", "переписок в кейсах", 100)}</div>
<div class="tile bx" style="left:1320px;top:444px;width:480px;height:446px;padding:34px 40px;display:flex;flex-direction:column">
 <div class="lbl" style="font-size:18px">Скриншот из Meta Ads Manager</div>
 <div class="h" style="font-size:116px;line-height:1;margin-top:16px">4 617</div>
 <div class="body" style="font-size:23px;margin-top:10px">переписок по $0,57 за 45 дней</div>
 <img class="shot" src="${SHOT}" style="width:400px;margin-top:auto">
</div>`,
  },
  /* обложка Reels 9:16: всё важное в центре 3:4 (y 240..1680), подпись ниже видна только во вкладке Reels */
  "TARGET_PRO_reels_cover_1080x1920.png": {
    w: 1080, h: 1920,
    html: `<style>
.g{position:absolute;left:60px;width:960px;display:grid;grid-template-columns:repeat(12,1fr);gap:20px}
.t{position:relative;padding:32px 34px;overflow:hidden}
.in{background:#F3F3EE;border-radius:18px}
.note{display:flex;align-items:center;gap:14px;padding:14px 16px;background:#FFFFFF;border:2px solid #E3E4DF;border-radius:16px}
.ic{width:40px;height:40px;border-radius:50%;background:#0F1216;display:grid;place-items:center;flex:0 0 auto}
.ic svg{display:block}
.nt{font-family:Inter;font-weight:600;font-size:20px;line-height:1.2}.ns{font-family:Inter;font-weight:500;font-size:16px;color:#6B7480;margin-top:3px}
.cr{height:118px;border-radius:14px;background:#F3F3EE;position:relative;display:flex;align-items:flex-end;padding:10px;font-family:JBM;font-weight:700;font-size:16px;text-transform:uppercase;color:#6B7480}
.cr.lead{outline:3px solid #0F1216;outline-offset:-3px;background:#FFFFFF;color:#0F1216}
.pill{display:inline-block;font-family:JBM;font-weight:700;font-size:14px;letter-spacing:.06em;text-transform:uppercase;border:2px solid #0F1216;border-radius:999px;padding:6px 12px;line-height:1}
</style>
<div style="position:absolute;left:88px;top:330px">${logo(40)}</div>
<div class="lbl" style="position:absolute;right:88px;top:330px;font-size:30px;line-height:40px;color:#0F1216;display:flex;align-items:center;gap:12px">${play(24, "#0F1216")}Reels</div>
<div class="g" style="top:430px">
 <div class="tile t" style="grid-column:span 12;height:520px">
  <div class="lbl" style="font-size:22px">Разбор за 25 секунд</div>
  <div class="in" style="position:absolute;right:30px;top:30px;width:268px;padding:18px 20px">
   <div class="lbl" style="font-size:14px">Бюджет</div><div class="h" style="font-size:34px;line-height:1.1">Уходит</div>
   <svg width="228" height="40" viewBox="0 0 228 40" style="display:block;margin:8px 0 12px"><path d="M2 36L60 30 110 22 160 14 226 4" fill="none" stroke="#0F1216" stroke-width="3"/></svg>
   <div class="lbl" style="font-size:14px">Заявки</div><div class="h" style="font-size:34px;line-height:1.1">0</div>
   <svg width="228" height="10" viewBox="0 0 228 10" style="display:block;margin-top:8px"><path d="M2 5H226" stroke="#6B7480" stroke-width="3" stroke-dasharray="8 8"/></svg>
  </div>
  <div class="h" style="position:absolute;left:34px;bottom:34px;font-size:96px;line-height:115px">
   <div>Реклама</div><div>крутится,</div><div class="hm">${mark("а заявок нет")}</div></div>
 </div>
 <div class="tile t" style="grid-column:span 6;height:260px">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><span class="lbl" style="font-size:16px">Заявки приходят</span><span class="pill" style="font-size:12px;padding:5px 9px">Условный пример</span></div>
  <div class="note"><span class="ic">${formIcon}</span><span><div class="nt">Новая заявка</div><div class="ns">Кухня 3 м, нужен расчёт</div></span></div>
  <div class="note" style="margin-top:10px;opacity:.45"><span class="ic">${formIcon}</span><span><div class="nt">Новая заявка</div><div class="ns">Шкаф-купе, когда замер?</div></span></div>
 </div>
 <div class="tile t" style="grid-column:span 6;height:260px">
  <div class="lbl" style="font-size:16px">Кейс: мебель на заказ</div>
  <div style="display:flex;align-items:flex-end;gap:18px;margin-top:6px"><div class="h" style="font-size:120px;line-height:1">22</div><div style="padding-bottom:12px"><div class="h" style="font-size:30px;line-height:1">Заявки</div><div class="body" style="font-size:17px;margin-top:6px">по $0,65 с сайта</div></div></div>
  <div class="lbl" style="font-size:14px;margin-top:14px">Первые 3 дня после запуска</div>
 </div>
 <div class="tile t" style="grid-column:span 8;height:240px">
  <div class="lbl" style="font-size:16px;margin-bottom:18px">Тестирую 4 креатива</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
   <div class="cr">A</div><div class="cr">B</div><div class="cr lead">C · лидер</div><div class="cr">D</div></div>
 </div>
 <div class="t" style="grid-column:span 4;height:240px;background:#0F1216;border-radius:28px;color:#FFFFFF">
  <div style="display:flex;justify-content:space-between;align-items:flex-start">
   <span style="width:64px;height:64px;border-radius:50%;border:3px solid #FFFFFF;display:grid;place-items:center;padding-left:4px">${play(26, "#FFFFFF")}</span>${arrowUp(30, "#FFFFFF")}</div>
  <div class="h" style="font-size:58px;line-height:1;color:#FFFFFF;margin-top:30px;letter-spacing:.04em">Смотри</div>
  <div class="lbl" style="font-size:15px;color:#AEB7C3;margin-top:10px">Как я это чиню</div>
 </div>
</div>
${sig({ left: 88, right: 88, bottom: 77, size: 40, act: "Смотри", ruleH: 19, withArrow: true })}`,
  },
};

/* ---- Instagram и Facebook: закреплённые посты, сторис, обложки актуального (02.12.2026,
   владелец: «баннеры для Facebook и Instagram»). В профиле Instagram места под баннер нет:
   его роль играют 3 закреплённых поста (верхний ряд сетки) и обложки актуального. Сетка
   профиля показывает посты 3:4, поэтому для Instagram 1080×1440; лента Facebook показывает
   вертикаль до 4:5, поэтому те же посты и в 1080×1350. Сторис 1080×1920: сверху и снизу
   по 250 px без важного (там имя профиля и поле ответа). Каждый пост читается сам по себе
   и вместе с соседями даёт ряд: кто я, доказательство, первый шаг. Одна жёлтая плашка на
   картинку, цифры только настоящие (раздел «Тексты» брендбука). */
const pinPage = (body, padTop, padBottom, right = 60) => `
<div style="position:absolute;left:60px;right:${right}px;top:${padTop}px;display:flex;justify-content:space-between;align-items:center">${logo(36)}<span class="lbl" style="font-size:22px;color:#0F1216">targetpro.studio</span></div>
<div class="col" style="position:absolute;left:60px;right:${right}px;top:${padTop + 76}px;bottom:${padBottom + 64}px;display:flex;flex-direction:column;gap:20px">${body}</div>
${sig({ left: 60, right, bottom: padBottom, size: 24, act: "Написать" })}`;
const PINS = {
  /* 1: кто я и что делаю, фирменная строка */
  who: `<div class="tile ft" style="flex:1;display:flex;flex-direction:column">
 <div class="lbl" style="font-size:22px">Частный таргетолог</div>
 <div class="h" style="font-size:100px;line-height:120px;margin-top:auto"><div>Таргет в Instagram</div><div>и Facebook:</div><div class="hm">${mark("запуск за 7 дней")}</div></div>
 <div class="body" style="font-size:31px;line-height:1.4;margin-top:26px;color:#2E353D">Веду рекламу сам и до запуска считаю, сколько можно платить за заявку.</div>
 <div class="body" style="font-size:26px;margin-top:14px">Threads · TikTok · Google · Сайты под рекламу</div>
</div>
<div style="display:flex;gap:20px">
 <div class="tile ft" style="flex:1">${stat("240+", "кампаний", 80)}</div>
 <div class="tile ft" style="flex:1">${stat("5 100+", "переписок в кейсах", 80)}</div>
</div>`,
  /* 2: доказательство, настоящий скриншот */
  proof: `<div class="tile ft">
 <div class="lbl" style="font-size:22px">Скриншот из Meta Ads Manager</div>
 <div class="h" style="font-size:180px;line-height:1;margin-top:22px">4 617</div>
 <div class="h" style="font-size:60px;line-height:72px;margin-top:12px">Переписок ${mark("по $0,57")}</div>
</div>
<div class="tile ft" style="flex:1;display:flex;flex-direction:column">
 <div class="lbl" style="font-size:18px;margin-bottom:18px">Интернет-магазин текстиля · 45 дней</div>
 <div style="flex:1;display:flex;align-items:center"><img class="shot" src="${SHOT}" style="width:100%"></div>
</div>
<div style="display:flex;gap:20px">
 <div class="tile ft" style="flex:1;padding:24px 32px">${stat("$2 626", "потрачено", 56)}</div>
 <div class="tile ft" style="flex:1;padding:24px 32px">${stat("5 100+", "переписок в кейсах", 56)}</div>
</div>`,
  /* 3: первый шаг, бесплатный разбор */
  start: `<div class="tile ft" style="flex:1;display:flex;flex-direction:column">
 <div class="lbl" style="font-size:22px">С чего начать</div>
 <div class="h" style="font-size:136px;line-height:158px;margin-top:auto"><div>Разбор</div><div>рекламы</div><div class="hm">${mark("бесплатно")}</div></div>
</div>
<div class="tile ft" style="padding-top:20px;padding-bottom:20px">
 ${["Пришли скриншот кабинета в WhatsApp", "Скажу, что бы поправил", "Решишь работать: от $350 в месяц"].map((t, i) => `<div class="li" style="${i ? "" : "border-top:0"}"><span class="lbl" style="font-size:18px;color:#0F1216">0${i + 1}</span>${t}</div>`).join("")}
</div>
<div style="display:flex;gap:20px">
 <div class="tile ft" style="flex:1.3"><div class="lbl" style="font-size:18px">Гарантия запуска</div><div class="body" style="font-size:25px;line-height:1.35;margin-top:12px;color:#0F1216">Запуск за 7 дней после доступа к кабинету. Не успел: верну оплату за месяц.</div></div>
 <div class="dark ft" style="flex:1;display:flex;flex-direction:column"><div style="display:flex;justify-content:flex-end">${arrowUp(30, "#FFFFFF")}</div><div class="h" style="font-size:54px;line-height:1;color:#FFFFFF;margin-top:auto;letter-spacing:.03em">Написать</div><div class="lbl" style="font-size:15px;color:#AEB7C3;margin-top:10px">Отвечу сам в течение дня</div></div>
</div>`,
};
const PIN_N = { who: 1, proof: 2, start: 3 };
for (const [k, body] of Object.entries(PINS)) {
  IMAGES[`TARGET_PRO_instagram_pin_${PIN_N[k]}_${k}_1080x1440.png`] = { w: 1080, h: 1440, html: pinPage(body, 60, 60) };
  IMAGES[`TARGET_PRO_facebook_post_${PIN_N[k]}_${k}_1080x1350.png`] = { w: 1080, h: 1350, html: pinPage(body, 56, 56) };
}
IMAGES["TARGET_PRO_story_razbor_1080x1920.png"] = { w: 1080, h: 1920, html: pinPage(PINS.start, 250, 250) };

/* ---- картинки для рекламы на переписки в WhatsApp (04.12.2026, пункт 5 плана запуска):
   три объявления из документа «TARGET PRO: план запуска» (разбор, расчёт, кейс) в 4:5 для
   лент и 9:16 для Stories и Reels. В 9:16 по правилам таргетолога сверху 14% (270 px) и
   снизу ~20% (400 px) без важного, справа 100 px под кнопки Reels. Хук «Сколько можно
   платить за заявку?» про продукт, а не про человека: такие Meta пропускает (раздел
   «Тексты» брендбука). Пример расчёта помечен «Условный пример», как на калькуляторе */
const RASCHET = `<div class="tile ft" style="flex:1;display:flex;flex-direction:column">
 <div class="lbl" style="font-size:22px">Расчёт до запуска</div>
 <div class="h" style="font-size:108px;line-height:128px;margin-top:auto"><div>Сколько можно</div><div>платить</div><div class="hm">${mark("за заявку?")}</div></div>
</div>
<div class="tile ft">
 <div class="lbl" style="font-size:18px">Формула</div>
 <div class="body" style="font-size:29px;line-height:1.4;margin-top:12px;color:#0F1216">Средний чек × доля чека на рекламу × сколько заявок покупают</div>
 <div class="lbl" style="font-size:16px;margin-top:22px">Условный пример</div>
 <div class="h" style="font-size:50px;line-height:1.15;margin-top:8px">$300 × 20% × 1 из 10 = до $6</div>
</div>
<div style="display:flex;gap:20px">
 <div class="tile ft" style="flex:1.3"><div class="lbl" style="font-size:18px">Бесплатно</div><div class="body" style="font-size:25px;line-height:1.35;margin-top:12px;color:#0F1216">Пришли средний чек в WhatsApp: посчитаю твою цифру.</div></div>
 <div class="dark ft" style="flex:1;display:flex;flex-direction:column"><div style="display:flex;justify-content:flex-end">${arrowUp(30, "#FFFFFF")}</div><div class="h" style="font-size:54px;line-height:1;color:#FFFFFF;margin-top:auto;letter-spacing:.03em">Написать</div><div class="lbl" style="font-size:15px;color:#AEB7C3;margin-top:10px">Отвечу сам в течение дня</div></div>
</div>`;
const ADS = { razbor: PINS.start, raschet: RASCHET, keis: PINS.proof };
for (const [k, body] of Object.entries(ADS)) {
  IMAGES[`TARGET_PRO_ad_${k}_4x5_1080x1350.png`] = { w: 1080, h: 1350, html: pinPage(body, 56, 56) };
  IMAGES[`TARGET_PRO_ad_${k}_9x16_1080x1920.png`] = { w: 1080, h: 1920, html: pinPage(body, 270, 400, 100) };
}

/* обложки актуального Instagram: Instagram режет центр картинки в маленький круг
   (около 64 px на телефоне), поэтому значок крупно по центру, без текста: название
   актуального пишется под кругом. Бумага без сетки, значок чернилами. */
const ink = "#0F1216";
const HIGHLIGHTS = {
  keisy: `<svg width="400" height="400" viewBox="0 0 100 100"><rect x="14" y="54" width="16" height="32" fill="${ink}"/><rect x="42" y="34" width="16" height="52" fill="${ink}"/><rect x="70" y="14" width="16" height="72" fill="${ink}"/><path d="M6 92H94" stroke="${ink}" stroke-width="6"/></svg>`,
  tarify: `<div class="h" style="font-size:420px;line-height:1">$</div>`,
  razbor: `<svg width="400" height="400" viewBox="0 0 100 100"><circle cx="42" cy="42" r="27" fill="none" stroke="${ink}" stroke-width="9"/><path d="M62 62L88 88" stroke="${ink}" stroke-width="11" stroke-linecap="round"/></svg>`,
  kak_rabotayu: `<svg width="400" height="400" viewBox="0 0 100 100">${[22, 50, 78].map((y) => `<path d="M8 ${y}l7 7 12-14" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="square"/><path d="M38 ${y + 1}H94" stroke="${ink}" stroke-width="7"/>`).join("")}</svg>`,
  voprosy: `<div class="h" style="font-size:420px;line-height:1">?</div>`,
};
for (const [k, icon] of Object.entries(HIGHLIGHTS)) {
  IMAGES[`TARGET_PRO_highlight_${k}_1080x1920.png`] = { w: 1080, h: 1920, html: `<style>body{background-image:none}</style><div style="position:absolute;inset:0;display:grid;place-items:center">${icon}</div>` };
}

const browser = await chromium.launch();
try {
  for (const [name, d] of Object.entries(IMAGES)) {
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${base}body{width:${d.w}px;height:${d.h}px}</style></head><body>${d.html}</body></html>`;
    const file = path.join(OUT, name.replace(/\.png$/, ".html"));
    fs.writeFileSync(file, html);
    const p = await browser.newPage({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: 1 });
    await p.goto(pathToFileURL(file).href);
    await p.evaluate(() => document.fonts.ready);
    /* проверки: строки не вылезают за картинку, мазок не переносится */
    const bad = await p.evaluate(() => {
      const out = [];
      for (const e of document.querySelectorAll(".h > div, .h, .body, .lbl, .sig")) {
        const r = e.getBoundingClientRect();
        if (r.right > innerWidth - 40 || r.left < 0) out.push(`вылезает: ${e.textContent.trim().slice(0, 30)} (${Math.round(r.right)})`);
      }
      for (const e of document.querySelectorAll(".hl")) if (e.getClientRects().length > 1) out.push(`мазок переносится: ${e.textContent}`);
      for (const e of document.querySelectorAll(".ft, .col")) if (e.scrollHeight > e.clientHeight + 1) out.push(`не влезает по высоте: ${e.textContent.trim().slice(0, 30)} (${e.scrollHeight} > ${e.clientHeight})`);
      return out;
    });
    if (bad.length) throw new Error(`${name}: ${bad.join("; ")}`);
    const png = path.join(OUT, name);
    await p.screenshot({ path: png });
    await p.close();
    execFileSync("python3", ["-c", `from PIL import Image; im=Image.open(${JSON.stringify(png)}).convert("RGB"); im.save(${JSON.stringify(png)}, optimize=True)`]);
    fs.rmSync(file);
    console.log(path.relative(process.cwd(), png));
  }

  /* визитка 90×50 мм, PDF для типографии с вылетами по 3 мм (лист 96×56 мм) и PNG
     300 dpi для просмотра. Фон белый: в печати это сама бумага, без краски.
     02.12.2026 (проверка бренда командой): на обороте появились «Таргетолог», WhatsApp и
     первый шаг (бесплатный разбор по скриншоту), QR ведёт в чат WhatsApp: сайт
     пока не опубликован, а чат работает сразу. Всё важное не ближе 5 мм к резу. */
  const qr = execFileSync("python3", ["-c", `import io, sys, segno
q = segno.make(sys.argv[1], error="m"); b = io.BytesIO()
q.save(b, kind="svg", border=0, dark="#0F1216", light=None, xmldecl=False, omitsize=True)
print(b.getvalue().decode())`, CARD.qr]).toString().replace("<svg ", '<svg style="width:100%;height:100%;display:block" ');
  const cardCss = `${faces.join("")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:96mm;height:56mm;background:#FFFFFF;overflow:hidden;color:#0F1216}
.a{position:absolute}
.logo{display:block}.logo svg{height:100%;width:auto;display:block}
.lbl{font-family:JBM;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#5C6570}
.h{font-family:Oswald;font-weight:700;text-transform:uppercase;letter-spacing:-.005em}
.t{font-family:Inter;font-weight:500;line-height:1.35}`;
  const CARDS = {
    TARGET_PRO_card_front: `<div class="a" style="left:8mm;top:8mm;height:6.4mm"><span class="logo" style="height:6.4mm">${logoSvg}</span></div>
<div class="a" style="left:8mm;bottom:8mm">
 <div class="t" style="font-size:9.5pt">${CARD.line1}<br>${CARD.line2}</div>
 <div class="t" style="font-size:7pt;color:#5C6570;margin-top:1.4mm">${CARD.extra}</div></div>`,
    TARGET_PRO_card_back: `<div class="a" style="left:8mm;top:11mm;width:24mm;height:24mm">${qr}</div>
<div class="a lbl" style="left:8mm;top:37mm;width:24mm;font-size:5.2pt;text-align:center">${CARD.qrLabel}</div>
<div class="a" style="left:38mm;top:10.5mm;right:8mm">
 <div class="h" style="font-size:15pt;line-height:1.1">${CARD.name}</div>
 <div class="t" style="font-size:7.5pt;color:#5C6570;margin-top:.6mm">${CARD.role}</div>
 <div class="lbl" style="font-size:5.5pt;margin-top:3.6mm">WhatsApp</div>
 <div class="t" style="font-size:9.5pt;font-weight:600;margin-top:.4mm">${CARD.phone}</div>
 <div class="lbl" style="font-size:8pt;color:#0F1216;margin-top:2.2mm;letter-spacing:.02em;text-transform:none">${CARD.site}</div>
 <div class="t" style="font-size:6.6pt;color:#5C6570;margin-top:3mm">${CARD.offer}</div></div>`,
  };
  for (const [name, body] of Object.entries(CARDS)) {
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${cardCss}</style></head><body>${body}</body></html>`;
    const file = path.join(OUT, `${name}.html`);
    fs.writeFileSync(file, html);
    const p = await browser.newPage({ viewport: { width: 363, height: 212 }, deviceScaleFactor: 300 / 96 });
    await p.goto(pathToFileURL(file).href); /* шрифты грузятся с file://, поэтому страница тоже из файла */
    await p.evaluate(() => document.fonts.ready);
    const missing = await p.evaluate(async () => {
      const fonts = ["700 10px Oswald", "700 10px JBM", "500 10px Inter", "600 10px Inter"];
      await Promise.all(fonts.map((f) => document.fonts.load(f, "Таргетолог WhatsApp")));
      return fonts.filter((f) => !document.fonts.check(f, "Таргетолог WhatsApp"));
    });
    if (missing.length) throw new Error(`${name}: не загрузились шрифты ${missing.join(", ")}`);
    /* проверка: всё внутри безопасного поля (5 мм от реза = 8 мм от края листа) */
    const bad = await p.evaluate(() => {
      const mm = 96 / 25.4, out = [];
      for (const e of document.querySelectorAll("body *")) {
        if (e.closest("svg") && e.tagName !== "svg") continue;
        const r = e.getBoundingClientRect();
        if (!r.width) continue;
        if (r.left < 8 * mm - .5 || r.top < 8 * mm - .5 || r.right > 88 * mm + .5 || r.bottom > 48 * mm + .5) out.push(`${e.textContent.trim().slice(0, 24) || e.tagName} (${(r.left / mm).toFixed(1)}..${(r.right / mm).toFixed(1)} × ${(r.top / mm).toFixed(1)}..${(r.bottom / mm).toFixed(1)} мм)`);
      }
      return out;
    });
    if (bad.length) throw new Error(`${name}: выходит из безопасного поля: ${bad.join("; ")}`);
    await p.pdf({ path: path.join(OUT, `${name}.pdf`), width: "96mm", height: "56mm", printBackground: true, pageRanges: "1" });
    await p.screenshot({ path: path.join(OUT, `${name}.png`) });
    await p.close();
    fs.rmSync(file);
    console.log(path.relative(process.cwd(), path.join(OUT, `${name}.pdf`)), "+ .png");
  }
} finally {
  await browser.close();
}
