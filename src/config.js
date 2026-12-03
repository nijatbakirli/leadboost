/* ============================================================
   КОНФИГУРАЦИЯ САЙТА
   Единственный файл, который нужно править владельцу сайта.
   ============================================================ */

/* --- Приём заявок в Telegram ---
   Токен и chat_id НЕ хранятся здесь (и вообще нигде в клиентском
   коде): их видел бы любой посетитель сайта через devtools. Форма
   отправляется на серверную функцию /api/telegram (см. api/telegram.js),
   а сами значения задаются как переменные окружения TELEGRAM_BOT_TOKEN
   и TELEGRAM_CHAT_ID в настройках проекта на Vercel (Settings → Environment
   Variables), см. README.md, раздел «Публикация».                       */

/* Прямые контакты: кнопки WhatsApp / Telegram / Instagram на сайте и
   запасной вариант, если форма не отправилась. TikTok и Threads только
   ссылками в подвале.                                                   */
/* ссылка WhatsApp с готовым первым сообщением */
export const waText = (text) => `https://wa.me/${CONTACTS.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const CONTACTS = {
  whatsapp: "https://wa.me/message/7AFNG7HRORNYD1",
  /* номер WhatsApp Business без «+» и пробелов: для ссылок с готовым текстом
     (кнопка «Бесплатный разбор рекламы» на первом экране, номер дал владелец 28.11.2026) */
  whatsappNumber: "994505291583",
  instagram: "https://www.instagram.com/targetprostudio/",
  instagramHandle: "@targetprostudio",
  telegram: "https://t.me/leadboost_agency",
  telegramHandle: "@leadboost_agency",
  tiktok: "https://www.tiktok.com/@leadboost_agency",
  threads: "https://www.threads.com/@targetprostudio",
  /* страница Facebook (владелец 02.12.2026: имя Target PRO, адрес targetprostudioads,
     targetprostudio в Facebook занят). На кнопках и в подвале её нет, только в разметке sameAs */
  facebook: "https://www.facebook.com/targetprostudioads",
};

/* Честный счётчик: сколько мест РЕАЛЬНО свободно в этом месяце.
   Обновляйте вручную: на честности держится доверие.            */
export const SPOTS_LEFT = 2;
export const SPOTS_TOTAL = 3;

/* Рабочие часы для статуса «на связи». Считаются по часовому поясу
   владельца (WORK_TZ), а не посетителя: иначе гость из другого часового
   пояса видел бы «на связи» глубокой ночью.
   Часы те же, что в профиле WhatsApp Business (владелец 02.12.2026):
   понедельник-суббота 9:00-22:00, воскресенье 11:00-22:00. Ключ: день
   недели, 0 = воскресенье; день без записи считается выходным.        */
export const WORK_HOURS = {
  0: { from: 11, to: 22 },
  1: { from: 9, to: 22 },
  2: { from: 9, to: 22 },
  3: { from: 9, to: 22 },
  4: { from: 9, to: 22 },
  5: { from: 9, to: 22 },
  6: { from: 9, to: 22 },
};
export const WORK_TZ = "Asia/Baku";
