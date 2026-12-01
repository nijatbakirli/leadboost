/* ============================================================
   Сборка готового сайта в public/ (её запускает Vercel: npm run build:site)

   1. Бандл для браузера с хэшем в имени (public/assets/main-XXXX.js|css),
      чтобы файлы можно было кэшировать навсегда.
   2. Готовый HTML для каждого языка: / и /en/. Страница рендерится
      React-ом заранее, поэтому поисковики и превью ссылок в мессенджерах
      видят весь текст без JavaScript. В браузере React её "оживляет".
   3. В <head> каждой страницы: title, description, canonical, hreflang,
      Open Graph, Twitter и JSON-LD (src/seo.js).
   4. robots.txt, sitemap.xml, site.webmanifest, favicon.ico, 404.html.
   5. Отдельные страницы без React: политика конфиденциальности и
      калькулятор цены заявки для рекламы (/raschet/, /en/calculator/).

   Адрес сайта для canonical/sitemap: SITE_URL, иначе домен проекта на
   Vercel (VERCEL_PROJECT_PRODUCTION_URL, Vercel задаёт его сам: если
   подключить свой домен, он подставится при следующей сборке).
   ============================================================ */
import { build, transform } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, copyFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const OUT = "public";
const TMP = ".build";
const prodDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = (process.env.SITE_URL || (prodDomain ? `https://${prodDomain}` : "https://leadboost.vercel.app")).replace(/\/+$/, "");
if (!process.env.SITE_URL && !prodDomain) console.warn(`! SITE_URL не задан, в canonical и sitemap будет ${SITE}`);

const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

rmSync(OUT, { recursive: true, force: true });
rmSync(TMP, { recursive: true, force: true });
mkdirSync(`${OUT}/assets`, { recursive: true });

/* ---------- 1. бандл для браузера ---------- */
const shared = {
  bundle: true,
  jsx: "automatic",
  loader: { ".png": "dataurl", ".woff2": "file", ".woff": "file" },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
};
const client = await build({
  ...shared,
  entryPoints: ["src/main.jsx"],
  outdir: `${OUT}/assets`,
  entryNames: "[name]-[hash]",
  assetNames: "[name]-[hash]",
  publicPath: "/assets/",
  minify: true,
  target: ["es2019"],
  /* тексты лицензий (React, иконки Lucide и т.п.) уходят в отдельный файл
     рядом со скриптом (*.LEGAL.txt), в самом JS только ссылка на него */
  legalComments: "linked",
  metafile: true,
});
const outputs = Object.keys(client.metafile.outputs).map((p) => "/" + p.replace(/^public\//, ""));
const JS = outputs.find((p) => p.endsWith(".js"));
const CSS = outputs.find((p) => p.endsWith(".css"));
/* стили встраиваются прямо в HTML: на один запрос меньше до первой отрисовки */
const CSS_TEXT = readFileSync(OUT + CSS, "utf8");
/* шрифты первого экрана грузим заранее: заголовок (Oswald) и текст (Inter) */
const font = (re) => outputs.find((p) => re.test(p));
const PRELOAD = {
  cyrillic: [font(/oswald-cyrillic-700-normal-[^/]+\.woff2$/), font(/inter-cyrillic-500-normal-[^/]+\.woff2$/)],
  latin: [font(/oswald-latin-700-normal-[^/]+\.woff2$/), font(/inter-latin-500-normal-[^/]+\.woff2$/)],
};
for (const f of [...PRELOAD.cyrillic, ...PRELOAD.latin]) if (!f) throw new Error("Не нашёл файлы шрифтов для preload");

/* ---------- 2. рендер страниц в Node ---------- */
await build({
  ...shared,
  entryPoints: ["src/prerender.jsx"],
  outfile: `${TMP}/prerender.cjs`,
  platform: "node",
  format: "cjs",
  target: ["node18"],
});
const pre = createRequire(import.meta.url)(resolve(`${TMP}/prerender.cjs`));
const { render, CONTENT, UI, CONTACTS, SEO, LANG_PATHS, LOCALES, structuredData } = pre;
const LANGS = Object.keys(LANG_PATHS);
/* калькулятор цены заявки, лид-магнит для рекламы (страница собирается в конце) */
const CALC_PATH = { ru: "/raschet/", en: "/en/calculator/" };
for (const l of LANGS) if (!CALC_PATH[l] || !CONTENT[l].CALC) throw new Error(`Нет адреса или текстов калькулятора для языка ${l}`);

const template = readFileSync("index.html", "utf8");
const START = template.indexOf("<!-- seo:start");
const END = template.indexOf("<!-- seo:end -->") + "<!-- seo:end -->".length;
if (START < 0 || END < START) throw new Error("В index.html нет блока <!-- seo:start --> ... <!-- seo:end -->");

function head(lang) {
  const s = SEO[lang];
  const url = SITE + LANG_PATHS[lang];
  const img = `${SITE}/img/og/og-${lang}.jpg`;
  const ld = JSON.stringify(structuredData({ site: SITE, lang, content: CONTENT[lang], contacts: CONTACTS })).replace(/</g, "\\u003c");
  const preload = PRELOAD[lang === "en" ? "latin" : "cyrillic"]
    .map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin />`);
  return [
    ...preload,
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE + LANG_PATHS[l]}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TARGET PRO" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(s.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(s.ogDescription)}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(s.ogImageAlt)}" />`,
    `<meta property="og:locale" content="${LOCALES[lang]}" />`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LOCALES[l]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(s.ogTitle)}" />`,
    `<meta name="twitter:description" content="${esc(s.ogDescription)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].join("\n  ");
}

function page(lang) {
  let html = template.slice(0, START) + head(lang) + template.slice(END);
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
  const cssLink = '<link rel="stylesheet" href="/dist/main.css" />';
  if (!html.includes(cssLink) || !html.includes('src="/dist/main.js"')) throw new Error("Не нашёл /dist/main.css или /dist/main.js в index.html");
  html = html.replace(cssLink, () => `<style>${CSS_TEXT}</style>`);
  html = html.replace('src="/dist/main.js"', `src="${JS}"`);
  html = html.replace('<div id="root"></div>', `<div id="root">${render(lang)}</div>`);
  return html;
}

for (const lang of LANGS) {
  const dir = OUT + LANG_PATHS[lang];
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}index.html`, page(lang));
}

/* ---------- 3. статика и служебные файлы ---------- */
cpSync("img", `${OUT}/img`, { recursive: true });
copyFileSync("img/icons/favicon.ico", `${OUT}/favicon.ico`);

writeFileSync(`${OUT}/robots.txt`, [
  "User-agent: *",
  "Allow: /",
  "Disallow: /api/",
  "",
  `Sitemap: ${SITE}/sitemap.xml`,
  "",
].join("\n"));

const today = new Date().toISOString().slice(0, 10);
const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE + LANG_PATHS[l]}"/>`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`).join("\n");
const calcAlternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE + CALC_PATH[l]}"/>`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE + CALC_PATH.ru}"/>`).join("\n");
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `  <url>
    <loc>${SITE + LANG_PATHS[l]}</loc>
    <lastmod>${today}</lastmod>
${alternates}
  </url>`).join("\n")}
${LANGS.map((l) => `  <url>
    <loc>${SITE + CALC_PATH[l]}</loc>
    <lastmod>${today}</lastmod>
${calcAlternates}
  </url>`).join("\n")}
</urlset>
`);

writeFileSync(`${OUT}/site.webmanifest`, JSON.stringify({
  name: "TARGET PRO",
  short_name: "TARGET PRO",
  lang: "ru",
  start_url: "/",
  display: "browser",
  background_color: "#FAFAF7",
  theme_color: "#FAFAF7",
  icons: [
    { src: "/img/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/img/icons/icon-512.png", sizes: "512x512", type: "image/png" },
  ],
}, null, 2));

writeFileSync(`${OUT}/404.html`, `<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>Страница не найдена | TARGET PRO</title>
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="stylesheet" href="${CSS}" />
  <style>
    html,body{margin:0;background:#FAFAF7;color:#2E353D;font:500 17px/1.55 Inter,-apple-system,'Segoe UI',sans-serif}
    body{min-height:100vh;display:flex;align-items:center;background-image:linear-gradient(rgba(15,18,22,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(15,18,22,.05) 1px,transparent 1px);background-size:60px 60px}
    main{max-width:640px;margin:0 auto;padding:40px max(16px,env(safe-area-inset-left,0px))}
    .lbl{font:700 14px/1.3 'JetBrains Mono',monospace;letter-spacing:.06em;color:#5C6570;margin:0 0 18px}
    h1{font:700 clamp(40px,9vw,72px)/1.2 Oswald,'Arial Narrow',sans-serif;text-transform:uppercase;color:#0F1216;margin:0 0 18px}
    h1{--ink:#0F1216;--y-ink:#0F1216}
    a{display:inline-block;margin-top:10px;background:#0F1216;color:#fff;text-decoration:none;font:700 18px/1 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.06em;padding:16px 22px;border-radius:14px}
    a:hover{background:#F0E60D;color:#0F1216}
    a:focus-visible{outline:3px solid #0F1216;outline-offset:3px}
  </style>
</head>
<body>
  <main>
    <p class="lbl">404</p>
    <h1>Такой страницы <span class="hl hl-a show">нет</span></h1>
    <p>Возможно, ссылка устарела. Всё про рекламу и сайты TARGET PRO на главной.</p>
    <a href="/">На главную</a>
  </main>
</body>
</html>
`);

/* политика конфиденциальности: /privacy/ и /en/privacy/ (с 26.11.2026).
   Тексты в CONTENT[lang].PRIVACY (data.jsx), ссылки на страницу в подвале и
   под кнопкой формы. Статичная страница без React: только текст */
const PRIVACY_PATH = (l) => `${LANG_PATHS[l]}privacy/`;
function privacyPage(lang) {
  const P = CONTENT[lang].PRIVACY;
  const url = SITE + PRIVACY_PATH(lang);
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(P.title)} | TARGET PRO</title>
  <meta name="description" content="${esc(P.intro)}" />
  <link rel="canonical" href="${url}" />
  ${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE + PRIVACY_PATH(l)}" />`).join("\n  ")}
  <meta name="theme-color" content="#FAFAF7" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="stylesheet" href="${CSS}" />
  <style>
    html,body{margin:0;background:#FAFAF7;color:#2E353D;font:500 17px/1.6 Inter,-apple-system,'Segoe UI',sans-serif}
    body{background-image:linear-gradient(rgba(15,18,22,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(15,18,22,.05) 1px,transparent 1px);background-size:60px 60px}
    .wrap{max-width:720px;margin:0 auto;padding:28px 16px 64px}
    header{padding:4px 0 40px}
    header a{display:inline-block}
    header img{display:block;width:121px;height:17px}
    .upd{font:700 14px/1.3 'JetBrains Mono',monospace;letter-spacing:.06em;text-transform:uppercase;color:#5C6570;margin:0 0 16px}
    h1{font:700 clamp(36px,8vw,60px)/1.15 Oswald,'Arial Narrow',sans-serif;text-transform:uppercase;color:#0F1216;margin:0 0 20px}
    .lead{font-size:18px;color:#0F1216;margin:0 0 28px}
    section{padding:20px 0;border-top:2px solid #E3E4DF}
    h2{font:700 22px/1.25 Oswald,'Arial Narrow',sans-serif;text-transform:uppercase;color:#0F1216;margin:0 0 8px}
    section p{margin:0}
    .back{display:inline-block;margin-top:28px;background:#0F1216;color:#fff;text-decoration:none;font:700 18px/1 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.06em;padding:16px 22px;border-radius:14px}
    .back:hover{background:#F0E60D;color:#0F1216}
    a:focus-visible{outline:3px solid #0F1216;outline-offset:3px}
  </style>
</head>
<body>
  <div class="wrap">
    <header><a href="${LANG_PATHS[lang]}" aria-label="TARGET PRO"><img src="/img/logo.svg" alt="TARGET PRO" width="121" height="17" /></a></header>
    <main>
      <p class="upd">${esc(P.updated)}</p>
      <h1>${esc(P.title)}</h1>
      <p class="lead">${esc(P.intro)}</p>
${P.sections.map((x) => `      <section>
        <h2>${esc(x.h)}</h2>
        <p>${esc(x.p)}</p>
      </section>`).join("\n")}
      <a class="back" href="${LANG_PATHS[lang]}">${esc(P.back)}</a>
    </main>
  </div>
</body>
</html>
`;
}
for (const lang of LANGS) {
  const dir = OUT + PRIVACY_PATH(lang);
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}index.html`, privacyPage(lang));
}

/* ---------- лид-магнит: калькулятор цены заявки (с 02.12.2026) ----------
   /raschet/ и /en/calculator/: страница для рекламы, готовый HTML без React,
   чтобы открывалась быстро. Общие стили (styles.css: токены, плитки, кнопки,
   поля, мазок маркера) плюс src/calc.css, скрипт src/calc-page.js целиком в
   странице. Тексты CONTENT[lang].CALC (data.jsx), подписи полей формы и
   подвал из UI[lang] (i18n.jsx). Заявка уходит в Telegram через /api/telegram */
const CALC_CSS = (await transform(readFileSync("src/calc.css", "utf8"), { loader: "css", minify: true })).code;
const CALC_JS = (await transform(readFileSync("src/calc-page.js", "utf8"), { loader: "js", minify: true, target: "es2019" })).code;
const THEME_SCRIPT = (template.match(/<script>try\{if\(localStorage\.getItem\("tp-theme"\)[\s\S]*?<\/script>/) || [])[0];
if (!THEME_SCRIPT) throw new Error("Не нашёл в index.html скрипт темы (tp-theme)");
const MONO = font(/jetbrains-mono-latin-700-normal-[^/]+\.woff2$/);
const svg = (d, w = 2.4, cls = "btn-ic") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="${d}" stroke="currentColor" stroke-width="${w}" stroke-linecap="square" stroke-linejoin="miter"/></svg>`;
const ARROW_RIGHT = "M3 12h17M13 5l7 7-7 7";
const SHARES = [10, 20, 30, 40, 50];          /* доля чека на рекламу, % (по умолчанию 20) */
const CONV_VALUES = [0.05, 0.1, 0.2, 0.3, 0.5]; /* «1 из 20» … «5 из 10» (по умолчанию 1 из 10) */

function calcPage(lang) {
  const C = CONTENT[lang].CALC, U = UI[lang], F = U.contact.form;
  const url = SITE + CALC_PATH[lang];
  const home = LANG_PATHS[lang];
  const waEmpty = `https://wa.me/${CONTACTS.whatsappNumber}?text=${encodeURIComponent(C.waMsgEmpty)}`;
  const data = {
    locale: lang === "en" ? "en-US" : "ru-RU",
    wa: CONTACTS.whatsappNumber,
    convValues: CONV_VALUES,
    t: { empty: C.empty, upTo: C.upTo, from: C.from, explain: C.explain, waMsg: C.waMsg, waMsgEmpty: C.waMsgEmpty, submit: C.submit, sending: C.sending, convs: C.convs },
    /* в Telegram всё по-русски: заявку читает владелец */
    ru: {
      tg: CONTENT.ru.CALC.tg, convs: CONTENT.ru.CALC.convs, other: UI.ru.contact.form.other,
      niches: Object.fromEntries(Object.entries(CONTENT.ru.NICHE_DATA).map(([k, v]) => [k, v.label])),
    },
  };
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const preload = [...PRELOAD[lang === "en" ? "latin" : "cyrillic"], MONO].filter(Boolean)
    .map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin />`).join("\n  ");
  const K = CONTENT[lang].CASES.find((c) => c.id === C.caseId);
  if (!K) throw new Error(`Калькулятор: нет кейса ${C.caseId} в CASES (${lang})`);
  const shot = K.shots[0];
  const faqLink = (f) => !f.link ? "" : ` <a href="${f.link === "privacy" ? PRIVACY_PATH(lang) : home + f.link}">${esc(f.linkText)}</a>`;
  const chips = (name, labels, values, def) => labels.map((label, i) => `<label class="calc-chip"><input type="radio" name="${name}" value="${values[i]}"${values[i] === def ? " checked" : ""} /><span>${esc(label)}</span></label>`).join("");
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${preload}
  <title>${esc(C.metaTitle)}</title>
  <meta name="description" content="${esc(C.metaDescription)}" />
  <link rel="canonical" href="${url}" />
  ${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE + CALC_PATH[l]}" />`).join("\n  ")}
  <link rel="alternate" hreflang="x-default" href="${SITE + CALC_PATH.ru}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="TARGET PRO" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(C.ogTitle)}" />
  <meta property="og:description" content="${esc(C.metaDescription)}" />
  <meta property="og:image" content="${SITE}/img/og/og-calc-${lang}.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="${LOCALES[lang]}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="#FAFAF7" />
  ${THEME_SCRIPT}
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="/img/icons/favicon-32.png" />
  <link rel="apple-touch-icon" href="/img/icons/apple-touch-icon.png" />
  <style>*{margin:0;padding:0}html,body{margin:0;background:#FAFAF7}html[data-theme=dark],html[data-theme=dark] body{background:#0F1216}</style>
  <style>${CSS_TEXT}${CALC_CSS}</style>
</head>
<body>
<div class="cl-root calc-page">
  <header class="wrap calc-top">
    <a class="calc-logo" href="${home}" aria-label="TARGET PRO"><img class="logo-lt" src="/img/logo.svg" alt="TARGET PRO" width="121" height="17" /><img class="logo-dk" src="/img/logo-dark.svg" alt="" width="121" height="17" /></a>
  </header>
  <main class="wrap calc-main">
    <h1 class="hd calc-hd">${C.h1.map((l) => `<span class="hd-line">${esc(l)}</span>`).join(" ")} <span class="hd-line"><span class="hl hl-a show">${esc(C.h1Mark)}</span></span></h1>
    <p class="calc-lead">${esc(C.lead)}</p>
    <noscript><p class="calc-noscript">${esc(C.noscript)} <a href="${esc(waEmpty)}">WhatsApp</a></p></noscript>
    <section class="tile calc-card" aria-label="${esc(C.resLabel)}">
      <form id="calc-form" class="calc-inputs" autocomplete="off">
        <label class="field">
          <span class="field-lbl">${esc(C.checkLabel)}</span>
          <input class="input" id="c-check" name="check" inputmode="decimal" placeholder="${esc(C.checkPh)}" aria-describedby="c-check-hint" />
          <span class="calc-hint" id="c-check-hint">${esc(C.checkHint)}</span>
        </label>
        <fieldset class="calc-set">
          <legend class="field-lbl">${esc(C.shareLabel)}</legend>
          <div class="calc-chips">${chips("share", SHARES.map((v) => v + "%"), SHARES, 20)}</div>
          <p class="calc-hint">${esc(C.shareHint)}</p>
        </fieldset>
        <fieldset class="calc-set">
          <legend class="field-lbl">${esc(C.convLabel)}</legend>
          <div class="calc-chips">${chips("conv", C.convs, CONV_VALUES.map((_, i) => i), 1)}</div>
          <p class="calc-hint">${esc(C.convHint)}</p>
        </fieldset>
      </form>
      <div class="calc-res" aria-live="polite">
        <div class="lbl lbl-sm">${esc(C.resLabel)}</div>
        <p class="calc-big"><span class="calc-upto">${esc(C.upTo)}</span><span class="calc-num" id="r-lead">—</span></p>
        <div class="calc-sub">
          <div><span class="calc-sub-lbl">${esc(C.buyerLabel)}</span><span class="calc-sub-num" id="r-buyer">—</span></div>
          <div><span class="calc-sub-lbl">${esc(C.testLabel)}</span><span class="calc-sub-num" id="r-test">—</span></div>
        </div>
        <p class="calc-explain" id="r-explain">${esc(C.empty)}</p>
        <p class="calc-note">${esc(C.note)}</p>
      </div>
    </section>
    <section class="tile calc-send" id="send">
      <h2 class="form-title">${esc(C.formTitle)}</h2>
      <p class="calc-form-text">${esc(C.formText)}</p>
      <form id="lead-form">
        <div class="form-row">
          <label class="field"><span class="field-lbl">${esc(F.nameLabel)}</span><input class="input" id="c-name" name="name" autocomplete="name" placeholder="${esc(F.namePh)}" required /></label>
          <label class="field"><span class="field-lbl">${esc(F.contactLabel)}</span><input class="input" id="c-contact" name="contact" autocomplete="tel" placeholder="${esc(F.contactPh)}" required /></label>
        </div>
        <label class="field">
          <span class="field-lbl">${esc(F.nicheLabel)}</span>
          <select class="input" id="c-niche" name="niche" required>
            <option value="" disabled selected>${esc(F.nicheChoose)}</option>
            ${Object.entries(CONTENT[lang].NICHE_DATA).map(([k, n]) => `<option value="${k}">${esc(n.label)}</option>`).join("")}
            <option value="other">${esc(F.other)}</option>
          </select>
        </label>
        <button type="submit" class="btn btn-y btn-block btn-lg" id="c-submit">${esc(C.submit)}${svg(ARROW_RIGHT)}</button>
        <a class="btn btn-ghost btn-block calc-wa js-wa" id="calc-wa" href="${esc(waEmpty)}" target="_blank" rel="noopener noreferrer"><span class="soc-ic" style="--ic:url(/img/icons/social/whatsapp.webp)" aria-hidden="true"></span>${esc(C.wa)}</a>
        <p class="form-consent">${esc(F.consent)} <a href="${PRIVACY_PATH(lang)}">${esc(F.consentLink)}</a>.</p>
        <div class="form-err" id="c-err" role="alert" hidden>${esc(C.error)} <a id="c-err-link" href="${esc(waEmpty)}" target="_blank" rel="noopener noreferrer">${esc(C.errorLink)}</a>.</div>
      </form>
      <div class="form-ok" id="c-ok" role="status" hidden>${svg("M4 12.5l5 5L20 6.5", 2.8, "")}${esc(C.ok)}</div>
    </section>
    <section class="calc-sec calc-after" aria-labelledby="calc-after-h">
      <h2 class="calc-h2" id="calc-after-h">${esc(C.afterTitle)}</h2>
      <ol class="calc-steps-list">
        ${C.after.map((x, i) => `<li><span class="calc-step-n">0${i + 1}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></div></li>`).join("\n        ")}
      </ol>
    </section>
    <section class="calc-sec" aria-labelledby="calc-case-h">
      <h2 class="calc-h2" id="calc-case-h">${esc(C.caseTitle)}</h2>
      <article class="tile calc-case">
        <div class="lbl lbl-sm">${esc(K.group)} · ${esc(K.period)}</div>
        <h3 class="calc-case-niche">${esc(K.niche)}</h3>
        <div class="num-row"><span class="big-y">${esc(K.big)}</span><span class="num-unit">${esc(K.unit)}</span></div>
        <p class="num-sub">${esc(K.sub)}</p>
        <img class="calc-shot" src="${esc(shot.src)}" width="${shot.w}" height="${shot.h}" alt="${esc(shot.alt)}" loading="lazy" decoding="async" />
        <ol class="calc-case-steps">
          ${K.steps.map((st, i) => `<li><b>${esc(U.results.stepKeys[i])}.</b> ${esc(st)}</li>`).join("\n          ")}
        </ol>
        <a class="more-link" href="${home}#results">${esc(C.caseMore)}${svg(ARROW_RIGHT, 2.4, "more-ic")}</a>
      </article>
    </section>
    <section class="calc-sec" aria-labelledby="calc-faq-h">
      <h2 class="calc-h2" id="calc-faq-h">${esc(C.faqTitle)}</h2>
      <div class="calc-faq">
        ${C.faqs.map((f) => `<details class="calc-q"><summary>${esc(f.q)}${svg("M12 4v16M4 12h16", 2.4, "calc-q-ic")}</summary><p>${esc(f.a)}${faqLink(f)}</p></details>`).join("\n        ")}
      </div>
    </section>
    <section class="tile calc-who">
      <div class="lbl lbl-sm">${esc(C.whoTitle)}</div>
      <p>${esc(C.who)}</p>
      <div class="calc-stats">
        <div><b>240+</b><span>${esc(U.hero.statA)}</span></div>
        <div><b>${esc(U.hero.statBNum)}</b><span>${esc(U.hero.statB)}</span></div>
      </div>
      <div class="calc-who-btns">
        <a class="btn btn-y js-wa" href="${esc(waEmpty)}" target="_blank" rel="noopener noreferrer"><span class="soc-ic" style="--ic:url(/img/icons/social/whatsapp.webp)" aria-hidden="true"></span>${esc(C.waBtn)}</a>
        <a class="more-link" href="${home}#results">${esc(C.casesLink)}${svg(ARROW_RIGHT, 2.4, "more-ic")}</a>
      </div>
    </section>
  </main>
  <footer class="wrap calc-foot">${esc(U.footer.copyright)} · <a href="${home}">${esc(CONTENT[lang].PRIVACY.back)}</a> · <a href="${PRIVACY_PATH(lang)}">${esc(U.footer.privacy)}</a></footer>
</div>
<script id="calc-data" type="application/json">${json}</script>
<script>${CALC_JS}</script>
</body>
</html>
`;
}
for (const lang of LANGS) {
  const dir = OUT + CALC_PATH[lang];
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}index.html`, calcPage(lang));
}

rmSync(TMP, { recursive: true, force: true });
console.log(`public/ готова для ${SITE}: ${LANGS.map((l) => LANG_PATHS[l]).join(", ")}, ${JS}, ${CSS}`);
