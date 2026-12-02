/* ============================================================
   Логотипы и аватары TARGET PRO для соцсетей (02.12.2026, просьба
   владельца: «все логотипы для всех соцсетей»).

   Запуск: NODE_PATH=$(npm root -g) node scripts/social-kit.mjs <папка>
   (Playwright с Chromium и Python с Pillow, как для brand-images).

   Исходники логотипа: brand/logos/*.svg (те же файлы, что в брендбуке,
   буквы в кривых, Kumbh Sans 800). Логотип только надпись, нового знака
   нет: инициалы TP, T на жёлтой плашке и мишень запрещены (документ
   проекта claude/target-pro-logo.md).

   Что получается в папке:
   - avatars/: аватар для каждой соцсети, вертикальный логотип на светлом
     фоне #FAFAF7 (тёмный #0F1216 запасной). Все соцсети режут аватар в
     круг, поэтому логотип занимает 80% ширины: углы плашки на 87% радиуса,
     с запасом внутри круга, и надпись крупнее, чем в прежнем аватаре (70%).
     Размеры: 1080 для Instagram, Threads, Facebook, TikTok, Telegram;
     640 для WhatsApp Business (больше WhatsApp не хранит).
   - avatars/preview.png: как аватар выглядит в круге от 320 до 40 px на
     светлом и тёмном фоне приложений (для проверки, не для загрузки).
   - logos/svg и logos/png: 8 версий логотипа (горизонтальный и
     вертикальный; светлый фон, тёмный фон, чёрный, белый), PNG с
     прозрачным фоном 2400 px по ширине и квадраты 1080.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = require("playwright");
const OUT = path.resolve(process.argv[2] || path.join(ROOT, ".build-social"));
const LOGOS = path.join(ROOT, "brand/logos");
for (const d of ["avatars", "logos/svg", "logos/png"]) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const svg = (name) => fs.readFileSync(path.join(LOGOS, `TARGET_PRO_${name}.svg`), "utf8");
const dataUrl = (name) => "data:image/svg+xml;base64," + Buffer.from(svg(name)).toString("base64");

const LIGHT = "#FAFAF7", DARK = "#0F1216";
/* аватар: вертикальный логотип по центру, 80% ширины */
const avatarHtml = (size, dark) => `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0}html,body{width:${size}px;height:${size}px;background:${dark ? DARK : LIGHT};overflow:hidden}
img{position:absolute;left:50%;top:50%;width:${Math.round(size * 0.8)}px;transform:translate(-50%,-50%)}
</style></head><body><img src="${dataUrl(dark ? "vertical_dark-bg" : "vertical_light-bg")}"></body></html>`;

const AVATARS = [
  { file: "TARGET_PRO_avatar_instagram_1080.png", size: 1080, note: "Instagram" },
  { file: "TARGET_PRO_avatar_threads_1080.png", size: 1080, note: "Threads" },
  { file: "TARGET_PRO_avatar_facebook_1080.png", size: 1080, note: "Facebook" },
  { file: "TARGET_PRO_avatar_tiktok_1080.png", size: 1080, note: "TikTok" },
  { file: "TARGET_PRO_avatar_telegram_1080.png", size: 1080, note: "Telegram" },
  { file: "TARGET_PRO_avatar_whatsapp_640.png", size: 640, note: "WhatsApp Business" },
  { file: "TARGET_PRO_avatar_light_1080.png", size: 1080, note: "основной" },
  { file: "TARGET_PRO_avatar_dark_1080.png", size: 1080, dark: true, note: "запасной тёмный" },
];

/* версии логотипа: [имя файла, ширина PNG, квадрат с фоном или нет] */
const LOGO_VERSIONS = [
  "horizontal_light-bg", "horizontal_dark-bg", "horizontal_black", "horizontal_white",
  "vertical_light-bg", "vertical_dark-bg", "vertical_black", "vertical_white",
];

const browser = await chromium.launch();
const shoot = async (html, w, h, file, transparent = false) => {
  const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await p.setContent(html);
  await p.screenshot({ path: file, omitBackground: transparent });
  await p.close();
};
try {
  for (const a of AVATARS) {
    const file = path.join(OUT, "avatars", a.file);
    await shoot(avatarHtml(a.size, a.dark), a.size, a.size, file);
    /* проверка круглой обрезки: всё, что не фон, внутри 90% радиуса */
    const worst = execFileSync("python3", ["-c", `
import sys, math
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB"); w, h = im.size; bg = im.getpixel((2, 2)); px = im.load()
c = w / 2; worst = 0
for y in range(0, h, 2):
    for x in range(0, w, 2):
        if sum(abs(px[x, y][i] - bg[i]) for i in range(3)) > 30:
            worst = max(worst, math.hypot(x - c, y - c) / c)
print(round(worst, 3))
`, file]).toString().trim();
    if (+worst > 0.9) throw new Error(`${a.file}: логотип выходит за 90% круга (${worst})`);
    console.log(`avatars/${a.file} (${a.note}), край логотипа на ${Math.round(worst * 100)}% радиуса`);
  }

  /* превью: круг на светлом и тёмном фоне приложения, от 320 до 40 px */
  const av = "data:image/png;base64," + fs.readFileSync(path.join(OUT, "avatars/TARGET_PRO_avatar_light_1080.png")).toString("base64");
  const sizes = [320, 160, 110, 56, 40];
  const row = (bg, ink) => `<div style="background:${bg};padding:40px 48px;display:flex;align-items:center;gap:44px;color:${ink}">${sizes.map((s) => `<div style="text-align:center"><div style="width:${s}px;height:${s}px;border-radius:50%;background:url(${av}) center/cover"></div><div style="font:600 18px Inter,sans-serif;margin-top:12px">${s} px</div></div>`).join("")}</div>`;
  await shoot(`<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0}body{width:1200px}</style></head><body>${row("#FFFFFF", "#5C6570")}${row("#000000", "#AEB7C3")}</body></html>`, 1200, 2 * (320 + 80 + 30), path.join(OUT, "avatars/preview.png"));
  console.log("avatars/preview.png");

  for (const v of LOGO_VERSIONS) {
    const src = svg(v);
    fs.writeFileSync(path.join(OUT, "logos/svg", `TARGET_PRO_${v}.svg`), src);
    const [, vw, vh] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(src).map(Number);
    const w = 2400, h = Math.round(w * vh / vw);
    /* PNG с прозрачным фоном: у версий для тёмного фона и белой фон прозрачный тоже,
       их ставят на тёмное или на фото */
    await shoot(`<!doctype html><html><head><style>*{margin:0;padding:0}html,body{background:transparent}img{display:block;width:${w}px;height:${h}px}</style></head><body><img src="${dataUrl(v)}"></body></html>`, w, h, path.join(OUT, "logos/png", `TARGET_PRO_${v}_${w}.png`), true);
  }
  /* квадраты 1080 с фоном: для каталогов и сервисов, где нужен квадратный логотип */
  for (const [name, dark] of [["square_light", false], ["square_dark", true]]) {
    await shoot(avatarHtml(1080, dark).replace("0.8", "0.8"), 1080, 1080, path.join(OUT, "logos/png", `TARGET_PRO_${name}_1080.png`));
  }
  /* логотипы для рекламы в Google (02.12.2026, на случай рекламы TARGET PRO в Google):
     квадрат 1:1 1200 и горизонтальный 4:1 1200×300, светлый фон, логотип с полями */
  await shoot(avatarHtml(1200, false), 1200, 1200, path.join(OUT, "logos/png", "TARGET_PRO_google-ads_square_1200.png"));
  await shoot(`<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0}html,body{width:1200px;height:300px;background:${LIGHT};overflow:hidden}
img{position:absolute;left:50%;top:50%;height:96px;transform:translate(-50%,-50%)}</style></head><body><img src="${dataUrl("horizontal_light-bg")}"></body></html>`, 1200, 300, path.join(OUT, "logos/png", "TARGET_PRO_google-ads_landscape_1200x300.png"));
  console.log(`logos: ${LOGO_VERSIONS.length} SVG и ${LOGO_VERSIONS.length + 4} PNG`);
} finally {
  await browser.close();
}
execFileSync("python3", ["-c", `
import sys, glob
from PIL import Image
for f in glob.glob(sys.argv[1] + "/**/*.png", recursive=True):
    im = Image.open(f); im.save(f, optimize=True)
`, OUT]);
