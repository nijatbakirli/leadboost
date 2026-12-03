/* ============================================================
   МНОГОЯЗЫЧНОСТЬ
   UI: весь текст интерфейса (не контент, тот в data.jsx),
   сгруппирован по секциям сайта.

   Язык определяется адресом страницы: / русский, /en/ английский
   (см. src/seo.js). У каждой версии свой готовый HTML, поэтому
   поисковики индексируют обе. Казахскую версию убрали 23.11.2026. Переключатель
   меняет язык без перезагрузки и адрес в строке браузера.

   Заголовок секции: строка(и) `pre` цветом текста и, только на первом
   экране, в скринах, тарифах и контакте, последняя строка `mark` на
   жёлтом мазке маркера (ноябрь 2026: мазков было 13, выделение
   перестало выделять). Подписей капсом над заголовками нет.
   Русский: обращение на «ты», без длинных тире (—).
   ============================================================ */
import { useState, useEffect, startTransition } from "react";
import { LANG_PATHS, SEO, langFromPath } from "./seo.js";
import { IS_PREVIEW } from "./assets.js";

/* label: короткое название на переключателе (рядом круглый флаг, см. FLAGS
   в App.jsx), name: полное название для экранных читалок */
export const LANGS = [
  { code: "ru", label: "RU", name: "Русский" },
  { code: "en", label: "EN", name: "English" },
];

export function useLang(initialLang = "ru") {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = SEO[lang].title;
  }, [lang]);

  /* Смена языка перерисовывает всю страницу. startTransition: если часть
     страницы ещё «оживает» (см. Part в App.jsx), React сначала доживит её,
     а не выбросит готовый HTML с ошибкой в консоли. */
  const switchTo = (code) => startTransition(() => setLangState(code));

  /* кнопка «назад» в браузере возвращает и язык */
  useEffect(() => {
    const onPop = () => switchTo(langFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setLang = (code) => {
    switchTo(code);
    /* в превью адреса /en/ нет: там язык меняется без смены адреса */
    if (IS_PREVIEW) return;
    try {
      const path = LANG_PATHS[code];
      if (/^https?:$/.test(window.location.protocol) && window.location.pathname !== path) {
        window.history.pushState({}, "", path + window.location.hash);
      }
    } catch { /* превью без нормального адреса: язык всё равно сменится */ }
  };

  return { lang, setLang };
}

/* «место / места / мест» для счётчика свободных мест (тарифы и «Контакты») */
const spotsWord = (n) => (n % 10 === 1 && n % 100 !== 11 ? "место" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "места" : "мест");

export const UI = {
  ru: {
    nav: { services: "Услуги", niches: "С кем работаю", results: "Кейсы", pricing: "Тарифы", faq: "Вопросы", contact: "Контакты", menu: "Меню", theme: "Тёмная тема" },
    common: { whatsapp: "Написать в WhatsApp", telegram: "Написать в Telegram", instagram: "Instagram", toTop: "Наверх", language: "Язык" },
    hero: {
      statusOnline: "На связи", statusOffline: "Отвечу утром",
      h1: ["Таргет в Instagram", "и Facebook:"], h1Mark: "запуск за 7 дней",
      lead: "До запуска считаю, сколько тебе можно платить за одну заявку, чтобы реклама окупалась. Потом запускаю и веду рекламу сам, без менеджеров: Instagram, Facebook, Threads, TikTok и Google.",
      ctaPrimary: "Бесплатный разбор рекламы", ctaSecondary: "Тарифы и цены",
      reviewMsg: "Здравствуйте! Хочу бесплатный разбор рекламы.",
      proofLabel: "Скриншот из Meta Ads Manager", proofLink: "Как это сделано",
      statA: "кампаний запущено", statBNum: "5 100+", statB: "переписок в кейсах",
    },
    services: { pre: "Что я делаю" },
    niches: {
      pre: "С кем работаю",
      sub: "У салона цель запись, у магазина заказ, у B2B звонок. Под эту цель и настраиваю рекламу.",
      ctaTitle: "Твоей ниши нет?", ctaText: "Напиши, скажу, возьмусь или нет.",
      caseLink: "Смотреть кейс", resultLink: "Смотреть результат",
    },
    results: {
      pre: "Кейсы со скриншотами", mark: "из Meta Ads",
      sub: "Шесть бизнесов из разных ниш. Цифры со скриншотов как есть, названия брендов скрыты по договорённости с клиентами.",
      before: "Задача", did: "Что сделал", stepKeys: ["Объявления", "Настройка", "После клика"], more: "Другие результаты", showShots: "Скриншот",
      note: "Цена переписки зависит от ниши, предложения и бюджета, поэтому одинаковых цифр не обещаю.",
      zoom: "Открыть скриншот крупно", close: "Закрыть", source: "Скриншот из Meta Ads Manager",
    },
    principles: {
      pre: "Как я работаю",
      notPromiseLabel: "Чего не обещаю",
      notPromiseText: "Точного числа продаж (оно зависит и от того, как ты отвечаешь клиентам) и клиентов «уже завтра».",
    },
    fit: {
      pre: "Кому подходит",
      sub: "Веду одновременно 3-4 проекта, смотря по нише. Поэтому до старта проверяю, готов ли бизнес к рекламе.",
      yes: "Подходит, если", no: "Пока рано, если",
    },
    pricing: {
      pre: "Тарифы", mark: (from) => `от ${from} в месяц`,
      sub: "Цена за месяц работы, бюджет на рекламу отдельно. Если на рекламу уходит больше $7 000 в месяц, беру 12% от этой суммы.",
      popularBadge: "Рекомендую", perMonth: "в месяц", select: "Обсудить тариф",
      spots: (left) => left > 0 ? `Сейчас свободно ${left} ${spotsWord(left)}.` : "Сейчас мест нет.",
      guaranteeLabel: "Гарантия запуска",
      guarantee: "Если ты дал доступ к рекламному кабинету, а я не запустил рекламу за 7 дней, верну оплату за месяц полностью.",
      excl: "Не входит:",
      auditTitle: "Разовый аудит рекламного кабинета, $100",
      auditText: "Разбираю кабинет целиком: цели кампаний, аудитории, объявления и цену заявки. Присылаю план на месяц: что отключить, что запустить и сколько можно платить за заявку. Если потом берёшь тариф, эти $100 засчитываю в первый месяц.",
      auditBtn: "Заказать аудит",
      auditMsg: "Здравствуйте! Хочу разовый аудит рекламного кабинета за $100.",
      webNoteTitle: "Сайт под рекламу, от $450",
      webNoteText: "Лендинг от $450 или сайт-квиз с расчётом цены от $600. Сайт оплачивается отдельно от тарифа, клиентам на тарифе скидка 20%. Срок назову после короткого созвона.",
      webNoteBtn: "Обсудить сайт",
    },
    after: { pre: "Что будет после заявки" },
    faq: { pre: "Частые вопросы", more: "Не нашёл свой вопрос? Напиши, отвечу сам.", moreBtn: "Спросить в WhatsApp" },
    contact: {
      pre: "Напиши, отвечу сам", mark: "в течение дня",
      intro: "Веду рекламу сам, без менеджеров. Расскажи, чем занимаешься и что сейчас с рекламой, отвечу по делу.",
      fastLabel: "Быстрее всего", fastText: "Пиши в WhatsApp, Telegram или в директ Instagram.",
      offer: "Уже есть реклама? Пришли скриншот рекламного кабинета, бесплатно скажу, что бы поправил.",
      note: (left) => left > 0
        ? `Сейчас свободно ${left} ${spotsWord(left)}. Если мест не будет, скажу, когда освободится следующее.`
        : "Сейчас мест нет. Напиши, скажу, когда освободится следующее.",
      formTitle: "Или оставь заявку",
      form: {
        nameLabel: "Имя", namePh: "Как тебя зовут",
        contactLabel: "Телефон или Telegram", contactPh: "Номер с кодом страны или @username",
        serviceLabel: "Что интересует", serviceChoose: "Выбери", serviceAds: "Реклама", serviceSite: "Сайт", serviceBoth: "И реклама, и сайт", serviceAudit: "Разовый аудит кабинета", other: "Другое",
        nicheLabel: "Чем занимаешься", nicheChoose: "Выбери нишу",
        budgetLabel: "Бюджет на рекламу в месяц (если есть)", budgetPh: "Например: $1 000",
        submit: "Отправить заявку", sending: "Отправляю…",
        errorText: "Заявка не отправилась. Напиши мне напрямую", errorLink: "в WhatsApp", errorOr: "или", errorLinkTg: "в Telegram",
        ok: "Заявка получена. Отвечу в течение дня.",
        planLabel: "Тариф (необязательно)", planChoose: "Пока не знаю, нужен совет",
        consent: "Отправляя заявку, ты соглашаешься с", consentLink: "политикой конфиденциальности",
      },
    },
    footer: {
      linksLabel: "Ссылки", contactsLabel: "Связь", statusLabel: "Статус",
      online: "на связи, отвечаю быстро", offline: "сейчас не на связи, отвечу утром",
      copyright: "© 2026 TARGET PRO", brandCta: "Написать", privacy: "Политика конфиденциальности",
    },
  },

  en: {
    nav: { services: "Services", niches: "Who I work with", results: "Cases", pricing: "Pricing", faq: "FAQ", contact: "Contact", menu: "Menu", theme: "Dark theme" },
    common: { whatsapp: "Message on WhatsApp", telegram: "Message on Telegram", instagram: "Instagram", toTop: "Back to top", language: "Language" },
    hero: {
      statusOnline: "Online", statusOffline: "Will reply in the morning",
      h1: ["Instagram and", "Facebook ads:"], h1Mark: "live in 7 days",
      lead: "Before launch I work out how much you can pay per lead for the ads to pay off. Then I launch and run the ads myself, with no managers: Instagram, Facebook, Threads, TikTok and Google.",
      ctaPrimary: "Free review of your ads", ctaSecondary: "Plans and pricing",
      reviewMsg: "Hi! I'd like a free review of my ads.",
      proofLabel: "Meta Ads Manager screenshot", proofLink: "How it was done",
      statA: "campaigns launched", statBNum: "5,100+", statB: "conversations in the cases",
    },
    services: { pre: "What I do" },
    niches: {
      pre: "Who I work with",
      sub: "For a salon the goal is a booking, for a store an order, for B2B a call. That's the goal I set the ads up for.",
      ctaTitle: "Not on the list?", ctaText: "Message me and I'll tell you if I can take it on.",
      caseLink: "See the case", resultLink: "See the result",
    },
    results: {
      pre: "Cases with screenshots", mark: "from Meta Ads",
      sub: "Six businesses from different niches. Numbers from the screenshots as they are; brand names hidden by agreement with clients.",
      before: "The task", did: "What I did", stepKeys: ["Ads", "Setup", "After the click"], more: "Other results", showShots: "Screenshot",
      note: "Cost per conversation depends on the niche, the offer and the budget, so I don't promise the same numbers.",
      zoom: "Open the screenshot", close: "Close", source: "Meta Ads Manager screenshot",
    },
    principles: {
      pre: "How I work",
      notPromiseLabel: "What I don't promise",
      notPromiseText: "An exact number of sales (that also depends on how you respond to leads) or customers “by tomorrow”.",
    },
    fit: {
      pre: "Who this fits",
      sub: "I run 3-4 projects at a time, depending on the niche. So before we start I check whether the business is ready for ads.",
      yes: "A good fit if", no: "Too early if",
    },
    pricing: {
      pre: "Plans", mark: (from) => `from ${from} a month`,
      sub: "Monthly fee for my work. Ad spend is separate. If you spend more than $7,000 a month on ads, I charge 12% of that spend.",
      popularBadge: "Recommended", perMonth: "per month", select: "Discuss this plan",
      spots: (left) => left > 0 ? `${left} slot${left === 1 ? "" : "s"} open right now.` : "No slots open right now.",
      guaranteeLabel: "Launch guarantee",
      guarantee: "If you've given me access to your ad account and I haven't launched your ads within 7 days, I'll refund the month in full.",
      excl: "Not included:",
      auditTitle: "One-time ad account audit, $100",
      auditText: "I go through your whole ad account: campaign objectives, audiences, ads and cost per lead. You get an action plan for the month: what to switch off, what to launch and how much you can afford to pay per lead. If you then take an ad plan, the $100 counts toward your first month.",
      auditBtn: "Order an audit",
      auditMsg: "Hi! I'd like a one-time audit of my ad account for $100.",
      webNoteTitle: "A website for your ads, from $450",
      webNoteText: "A landing page from $450 or a quiz website with a price calculator from $600. The website is paid separately from the ad plan, and clients on a plan get 20% off. I'll give you a timeline after a short call.",
      webNoteBtn: "Discuss a website",
    },
    after: { pre: "What happens after you get in touch" },
    faq: { pre: "Common questions", more: "Didn't find your question? Message me, I reply myself.", moreBtn: "Ask on WhatsApp" },
    contact: {
      pre: "Message me, I'll reply myself", mark: "within a day",
      intro: "I run the ads myself, with no managers. Tell me what you do and where your ads stand now, and I'll reply with specifics.",
      fastLabel: "Fastest", fastText: "Message me on WhatsApp, Telegram or Instagram DM.",
      offer: "Already running ads? Send a screenshot of your ad account and I'll tell you what I'd fix, free.",
      note: (left) => left > 0
        ? `${left} slot${left === 1 ? "" : "s"} open right now. If none are left, I'll tell you when the next one opens up.`
        : "No slots open right now. Message me and I'll tell you when the next one opens up.",
      formTitle: "Or send a request",
      form: {
        nameLabel: "Name", namePh: "What's your name",
        contactLabel: "Phone or Telegram", contactPh: "Number with country code or @username",
        serviceLabel: "What are you interested in", serviceChoose: "Choose", serviceAds: "Advertising", serviceSite: "Website", serviceBoth: "Advertising & website", serviceAudit: "One-time ad account audit", other: "Other",
        nicheLabel: "What do you do", nicheChoose: "Choose a niche",
        budgetLabel: "Monthly ad budget (if any)", budgetPh: "e.g. $1,000",
        submit: "Send request", sending: "Sending…",
        errorText: "The request didn't go through. Message me directly", errorLink: "on WhatsApp", errorOr: "or", errorLinkTg: "on Telegram",
        ok: "Request received. I'll reply within a day.",
        planLabel: "Plan (optional)", planChoose: "Not sure yet, I need advice",
        consent: "By sending this request you agree to the", consentLink: "privacy policy",
      },
    },
    footer: {
      linksLabel: "Links", contactsLabel: "Contact", statusLabel: "Status",
      online: "online, quick replies", offline: "offline now, will reply in the morning",
      copyright: "© 2026 TARGET PRO", brandCta: "Message me", privacy: "Privacy policy",
    },
  },
};
