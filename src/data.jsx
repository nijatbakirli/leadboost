/* ============================================================
   КОНТЕНТ САЙТА
   Все тексты, списки и данные в одном месте, по языку.
   Правки текстов делаются здесь, не в разметке.
   Структура каждого языкового блока (ru/en) одинаковая:
   при добавлении элемента добавляйте его в оба. Казахскую версию
   владелец убрал 23.11.2026 (последняя в истории git, коммит a0949e6).

   Правило контента: только реальные цифры. Клиника ×4.1 и цитаты
   клиентов убраны (не были реальными). Скрины в PROOF, CASES и MORE настоящие,
   из Meta Ads Manager: цифры не правились, креативы клиентов размыты.
   ============================================================ */
/* крупные иконки услуг лежат файлами в img/icons/premium/*.svg
   (раньше были SVG внутри JS и утяжеляли и скрипт, и HTML) */
import { asset } from "./assets.js";

/* Скрины из кабинета (общие для всех языков: сами картинки на русском).
   Файлы лежат в img/results/, путь через asset() (см. src/assets.js).
   С четырёх скринов переписок срезана строка выбора периода (от неё
   оставалось обрезанное «…е 30 дней»), период указан в подписи. */
const SHOTS = {
  s4617: { src: asset("img/results/meta-4617-conversations.webp"), w: 764, h: 308 },
  s165: { src: asset("img/results/meta-165-conversations.webp"), w: 764, h: 308 },
  s52: { src: asset("img/results/meta-52-conversations.webp"), w: 764, h: 308 },
  s75: { src: asset("img/results/meta-75-conversations.webp"), w: 764, h: 336 },
  engagement: { src: asset("img/results/meta-campaign-engagement.webp"), w: 764, h: 235 },
  /* ноябрь 2026: карточка кампании «15 07» (превью креатива размыто) и лиды с сайта */
  s55: { src: asset("img/results/meta-campaign-55.webp"), w: 764, h: 235 },
  s22: { src: asset("img/results/meta-22-site-leads.webp"), w: 764, h: 348 },
};

/* ============================== RU ============================== */
const ru = {
  /* ниши в форме заявки, те же 10, что в «С кем работаю» (в форме ещё «Другое») */
  NICHE_DATA: {
    furniture: { label: "Мебель и кухни на заказ" },
    beauty: { label: "Косметология и эпиляция" },
    education: { label: "Онлайн-школа или эксперт" },
    clothing: { label: "Одежда и обувь" },
    home: { label: "Товары для дома" },
    food: { label: "Доставка еды" },
    dental: { label: "Стоматология" },
    renovation: { label: "Ремонт квартир" },
    realestate: { label: "Недвижимость" },
    b2b: { label: "B2B-услуги" },
  },
  /* блок «С кем работаю»: 10 ниш, которые выбрала команда 28.11.2026 (документ
     проекта claude/target-pro-niches.md). Сначала шесть ниш с кейсом или результатом,
     link ведёт на карточку кейса (id в CASES/MORE), потом четыре без кейса.
     desc: что приводит реклама, без цифр и обещаний */
  NICHES: [
    { label: "Мебель и кухни на заказ", desc: "заявки с телефоном через расчёт цены", link: "case-furniture" },
    { label: "Косметология и эпиляция", desc: "запись на первый визит", link: "case-beauty" },
    { label: "Онлайн-школы и эксперты", desc: "заявки на курсы, консультации и вебинары", link: "result-school", linkKind: "result" },
    { label: "Одежда и обувь", desc: "заказы через WhatsApp и Instagram", link: "case-clothing" },
    { label: "Товары для дома", desc: "заказы с доставкой по стране", link: "case-home" },
    { label: "Доставка еды", desc: "заказы из района доставки", link: "case-food" },
    { label: "Стоматологии", desc: "запись на консультацию" },
    { label: "Ремонт квартир", desc: "заявки на замер и расчёт сметы" },
    { label: "Недвижимость", desc: "заявки на просмотр и подборку" },
    { label: "B2B-услуги", desc: "заявки для отдела продаж" },
  ],
  SERVICES: [
    {
      title: "Таргетированная реклама", badge: "Основное", badgeCls: "main", icon: "ads",
      meta: "Instagram · Facebook · Threads · TikTok · Google",
      chips: ["До запуска считаю, сколько можно платить за заявку", "Настраиваю на то, что нужно бизнесу: переписки, заявки или продажи", "Слабые объявления отключаю, сильным добавляю бюджет", "Ретаргетинг: реклама на тех, кто был на сайте или уже писал"],
    },
    {
      title: "Создание сайтов", badge: "Дополнительно", badgeCls: "side", icon: "webdev",
      meta: "Лендинг · Сайт-квиз",
      chips: ["Лендинг под рекламу, от $450", "Сайт-квиз с расчётом цены, от $600", "Проектирую сайт сразу под рекламу", "Клиентам на тарифе скидка 20%"],
    },
    {
      title: "Креативы", badge: null, badgeCls: "", icon: "design",
      meta: "Картинки · Видео · Тексты объявлений",
      chips: ["Рекламные картинки и короткие видео", "Тексты объявлений", "Первые 3 секунды видео обновляю каждые 10-14 дней, чтобы реклама не выгорала"],
    },
    {
      title: "Аналитика и отчёты", badge: null, badgeCls: "", icon: "analytics",
      meta: "Цифры по каждой кампании",
      chips: ["Сколько людей написали и оставили заявку", "Во сколько обошлась одна заявка или переписка", "Что меняю дальше и почему"],
    },
  ],
  PRINCIPLES: [
    { title: "Запуск на первой неделе", front: "Первые объявления выходят в течение 7 дней после доступа к кабинету. Не успел, верну оплату за месяц.", back: "Созвон в понедельник, часто уже к пятнице первые объявления работают." },
    { title: "Отчёт с цифрами", front: "Раз в неделю или раз в 2 недели (по тарифу) присылаю понятный отчёт: сколько людей написали и во сколько обошёлся каждый.", back: "Короткий отчёт в мессенджер. Условный пример: расход $129, заявок 34, цена заявки $3,80, дальше тестируем новое видео." },
    { title: "Честно, даже если невыгодно", front: "Скажу прямо, если твоему бизнесу реклама сейчас не поможет.", back: "Если вижу, что реклама сейчас не окупится, говорю это на первом созвоне и объясняю, что поправить сначала." },
    { title: "Без договоров-ловушек", front: "Можно уйти в любой момент, без штрафов.", back: "Оплата за месяц вперёд. Если в первые 14 дней поймёшь, что не подходит, верну деньги за оставшиеся дни. Дальше просто не продлеваешь. Кабинет и все настройки остаются у тебя." },
  ],
  FIT_YES: [
    "Продукт уже покупают, есть первые продажи",
    "Есть от $600 в месяц на саму рекламу: их ты платишь напрямую Meta, TikTok или Google",
    "Есть человек, который быстро отвечает на заявки",
    "Готов дать рекламе 3-4 недели, чтобы цена заявки стала стабильной",
  ],
  FIT_NO: [
    "Товара или услуги пока нет, или у них нет ни одного покупателя",
    "Нет денег на саму рекламу, только на мою работу",
    "Некому отвечать людям, которые напишут",
    "Клиенты нужны уже завтра, без времени на проверку",
  ],
  /* тарифы: слова в духе прайса clickforge.group/pricing (владелец, 22.11.2026):
     ситуация клиента одной строкой (sub), конкретные пункты, «Не входит» (excl).
     Оформление карточки прежнее. Только факты, которые уже есть на сайте; «до 4
     объявлений в месяц» не обещать, пока владелец не подтвердит. С 29.11.2026
     (владелец подтвердил вариант 1): как часто проверяю кабинет и даю новые
     объявления, в Премиуме скрипт для менеджера и разбор переписок */
  PLANS: [
    {
      name: "Базовый", price: "$350", popular: false,
      sub: "Нужны заявки из Instagram и Facebook, а вести рекламу некому",
      features: ["Разбор текущей рекламы или запуск с нуля за 7 дней", "До запуска считаю, сколько тебе можно платить за заявку", "Проверяю кабинет 3 раза в неделю и отключаю слабые объявления", "Новые объявления и отчёт с цифрами раз в 2 недели", "Рекламный кабинет остаётся на твоё имя"],
      excl: "бюджет на рекламу",
    },
    {
      name: "Оптимальный", price: "$550", popular: true,
      sub: "Реклама уже даёт заявки, и ты хочешь их больше",
      features: ["Всё из тарифа «Базовый»", "Вторая площадка: Google или TikTok", "Проверяю кабинет каждый будний день, новые объявления каждую неделю", "Реклама на тех, кто уже был на сайте или писал тебе", "Отчёт с цифрами и созвон раз в неделю: что сработало и что меняем"],
      excl: "бюджет на рекламу",
    },
    {
      name: "Премиум", price: "$850", popular: false,
      sub: "Хочешь видеть, какие заявки стали продажами",
      features: ["Всё из тарифа «Оптимальный», до трёх площадок", "Продажи из CRM передаю в Meta (CAPI), чтобы реклама училась на покупателях", "В отчёте продажи и цена одной продажи", "Скрипт ответов для твоего менеджера и разбор его переписок раз в месяц", "Связь 7 дней в неделю, отвечаю в приоритете"],
      excl: "бюджет на рекламу",
    },
  ],
  /* первый экран: цифра из кабинета (подробный разбор этого кейса первым в CASES) */
  PROOF: { big: "4 617", unit: "переписок", sub: "Интернет-магазин текстиля: по $0,57 за каждую, $2 626 за 45 дней", shot: { ...SHOTS.s4617, alt: "Скрин Meta Ads Manager за весь период: 4 617 начатых переписок, $0,57 за переписку, потрачено $2 626,17, охват 325 552, показы 1 098 477" } },
  /* кейсы со скринами: ниша, срок (города убраны 23.11.2026), задача, что сделал. Тексты из
     отчётов владельца по каждому скрину (ноябрь 2026), бренды скрыты по NDA. Поле before
     с 28.11.2026 это «Задача» без цифр: исходных данных нет, страницу и кабинет создавали с
     нуля (ответ владельца). Кейсы за первые 2-3 дня стоят последними.
     С 28.11.2026: id (на него ведёт плитка ниши), group (ниша из NICHES, видна в лейбле
     карточки), три шага всегда по порядку: объявления, настройка, после клика
     (подписи шагов в i18n results.stepKeys) */
  CASES: [
    {
      id: "case-home", group: "Товары для дома",
      niche: "Интернет-магазин домашнего текстиля с доставкой по всей стране", period: "45 дней",
      big: "$0,57", unit: "за переписку", sub: "4 617 переписок, потрачено $2 626",
      before: "Запуск с нуля: новая страница и новый рекламный кабинет. Нужны были переписки со всей страны и рост бюджета без скачков цены.",
      steps: [
        "Шесть видео: распаковка комплектов, ткань крупным планом, отзывы. Первые 3 секунды обновлял каждые 10-14 дней.",
        "Одна кампания с общим бюджетом на всю страну, без искусственного сужения аудитории.",
        "В чате настроил вопросы про комплект и город доставки, чтобы магазин успевал отвечать на 100+ переписок в день.",
      ],
      shots: [{ ...SHOTS.s4617, alt: "Скрин Meta Ads Manager за весь период: 4 617 начатых переписок, $0,57 за переписку, потрачено $2 626,17, охват 325 552, показы 1 098 477" }],
    },
    {
      id: "case-clothing", group: "Одежда и обувь",
      niche: "Магазин женской одежды и обуви", period: "5 дней",
      big: "$0,21", unit: "за переписку", sub: "165 переписок за $35",
      before: "Нужно было, чтобы люди писали в чат, уточняли размер и приходили на примерку в шоурум.",
      steps: [
        "Живые видео примерок в шоуруме вместо студийных фото.",
        "Широкая аудитория: женщины 20-45 лет, без узких интересов. Лучшее объявление поднял до $7 в день, цена переписки упала с $0,25 до $0,21.",
        "В чате человек уточняет размер и цену.",
      ],
      shots: [{ ...SHOTS.s165, alt: "Скрин Meta Ads Manager: 165 начатых переписок, $0,21 за переписку, потрачено $35,06, охват 7 599, показы 10 852" }],
    },
    {
      id: "case-stall", group: "Одежда и обувь",
      niche: "Павильон сезонной одежды, опт и розница", period: "5 дней",
      big: "$0,69", unit: "за переписку", sub: "55 переписок за $37,74",
      before: "Покупатели приходили только с рынка и из старой базы в мессенджерах. Нужны были новые клиенты из рекламы.",
      steps: [
        "Видео: проход по ряду до павильона и новая партия товара вживую.",
        "Кампания на переписки, широкая аудитория без узких интересов.",
        "Автоответ со схемой, как найти точку, и каталогом.",
      ],
      shots: [{ ...SHOTS.s55, alt: "Скрин кампании «Вовлеченность» в Meta Ads Manager: 55 начатых переписок, $0,69 за переписку, затраты $37,74" }],
    },
    {
      id: "case-beauty", group: "Косметология и эпиляция",
      niche: "Студия аппаратной косметологии и эпиляции", period: "5 дней",
      big: "$0,67", unit: "за переписку", sub: "75 переписок за $50, по $10 в день",
      before: "Нужны были записи на первый визит и переписки, которые доходят до записи.",
      steps: [
        "Предложение на первый визит: три зоны по фиксированной цене. Картинки со списком выгод и живые видео кабинета.",
        "Ровный бюджет $10 в день без резких изменений: при скачках бюджета реклама начинает учиться заново.",
        "Скрипт для администратора: запись за 3 сообщения.",
      ],
      shots: [{ ...SHOTS.s75, alt: "Скрин Meta Ads Manager: 75 начатых переписок, $0,67 за переписку, потрачено $50,12, дневной бюджет $10, охват 20 572, показы 29 456" }],
    },
    {
      id: "case-food", group: "Доставка еды",
      niche: "Доставка готовой еды: суши и пицца", period: "первые 2 дня после запуска",
      big: "$0,25", unit: "за переписку", sub: "52 переписки за $12,79",
      before: "Нужны были заказы только из района, куда кухня довозит быстро.",
      steps: [
        "Предложение: вечерний сет со скидкой 20% на первый заказ, вертикальные видео.",
        "Показ только в радиусе 3 км от кухни.",
        "В чате три кнопки: меню сетов, условия доставки, купон на скидку.",
      ],
      shots: [{ ...SHOTS.s52, alt: "Скрин Meta Ads Manager: 52 начатые переписки, $0,25 за переписку, потрачено $12,79, охват 2 789, показы 3 694" }],
    },
    {
      id: "case-furniture", group: "Мебель и кухни на заказ",
      niche: "Корпусная мебель и кухни на заказ", period: "первые 3 дня после запуска",
      big: "$0,65", unit: "за заявку с сайта", sub: "22 заявки с телефоном за $14,35",
      before: "Нужны были заявки с номером телефона: человек сам считает цену кухни или шкафа и оставляет контакт.",
      steps: [
        "Готовые кухни в интерьерах и цены в трёх комплектациях.",
        "Заявка засчитывается только после отправки формы с телефоном, так реклама учится на людях, которые оставили телефон.",
        "Реклама ведёт на сайт-квиз: расчёт цены кухни или шкафа за минуту, потом 3D-проект.",
      ],
      shots: [{ ...SHOTS.s22, alt: "Скрин Meta Ads Manager: 22 лида с сайта, $0,65 за лид, потрачено $14,35, охват 1 320, показы 2 280" }],
    },
  ],
  /* ещё результаты: два кейса без скринов (подтверждены владельцем) и кампания на
     переписки со скрином. Плитку «Трафик в Instagram» ($0,05 за визит в профиль) убрали
     по аудиту 26.11.2026: визиты в профиль не деньги и спорят с настройкой на заявки */
  MORE: [
    { id: "result-school", label: "Онлайн-школа", big: "−61%", unit: "цена заявки", sub: "Цена заявки упала на 61% за месяц" },
    { label: "Интернет-магазин", big: "$1 500", unit: "выручки за 5 дней", sub: "Две кампании, первые 5 дней после запуска" },
    {
      label: "Кампания на переписки", big: "$1,74", unit: "за переписку", sub: "189 переписок за $329",
      shots: [{ ...SHOTS.engagement, alt: "Скрин кампании «Вовлеченность» в Meta Ads Manager: 189 начатых переписок, $1,74 за переписку, затраты $329,11" }],
    },
  ],
  /* что будет после заявки: 4 шага (пункт 29 разбора, ноябрь 2026; по методике
     таргетолога и фактам сайта: ответ в течение дня, запуск за 7 дней, отчёт по тарифу) */
  AFTER_STEPS: [
    { title: "Отвечаю в течение дня", text: "Пишешь в WhatsApp, Telegram или оставляешь заявку. Отвечаю сам и договариваемся о созвоне в удобное время." },
    { title: "Созвон 20-30 минут", text: "Разбираем, что ты продаёшь, кто покупает и кто отвечает людям после заявки. Считаем, сколько можно платить за заявку, чтобы реклама окупалась. Если сейчас не окупится, скажу сразу. Чтобы созвон прошёл быстрее, подготовь скриншот рекламного кабинета (если реклама уже идёт), средний чек и сколько заявок обычно становятся покупками." },
    { title: "План и доступ", text: "Присылаю план первого месяца. Ты выбираешь тариф, оплачиваешь первый месяц и добавляешь меня в свой рекламный кабинет: он остаётся твоим, бюджет на рекламу списывается с твоей карты." },
    { title: "Запуск и отчёты", text: "Первые объявления выходят в течение 7 дней. Первые 3 дня ничего не трогаю, реклама учится. Дальше отключаю слабые объявления, сильным добавляю бюджет и присылаю отчёт каждую неделю или раз в 2 недели, по тарифу." },
  ],
  FAQS: [
    { q: "Как происходит оплата?", a: "За месяц вперёд, по счёту: банковский перевод или оплата картой онлайн." },
    { q: "Сколько нужно на саму рекламу, помимо оплаты работы?", a: "Обычно от $600 в месяц. Эти деньги ты платишь напрямую площадкам (Meta, TikTok, Google) за показы. Точную цифру скажу на созвоне." },
    { q: "На каких площадках ведёшь рекламу?", a: "Instagram, Facebook и Threads (это один рекламный кабинет Meta), TikTok и Google. С какой площадки начать, решаем по нише и бюджету." },
    { q: "Можно заказать только сайт, без рекламы?", a: "Да. Если берёшь и тариф на рекламу, на сайт скидка 20%." },
    { q: "Можно сначала только аудит, без тарифа?", a: "Да. Разовый аудит рекламного кабинета стоит $100: разбираю кабинет и присылаю план на месяц. Если потом берёшь тариф, эти $100 засчитываю в первый месяц." },
    { q: "Сколько стоит сайт?", a: "Лендинг под рекламу от $450, сайт-квиз с расчётом цены от $600. Точную цену и срок скажу после короткого созвона." },
    { q: "Гарантируешь количество заявок?", a: "Нет. Сколько будет заявок, заранее не знает никто: это зависит от ниши, цены и того, как быстро отвечают людям. Что обещаю: запуск за 7 дней, расчёт допустимой цены заявки до старта, отчёт с цифрами по тарифу и прямой ответ, если реклама не окупается. Срок гарантирую деньгами: если ты дал доступ к рекламному кабинету, а я не запустил рекламу за 7 дней, верну оплату за месяц полностью." },
    { q: "За что не берёшься?", a: "За товары и услуги, которые запрещают правила рекламы Meta, за курсы «как заработать», крипту и ставки. И за обещания вроде «100 заявок за неделю»." },
    { q: "У меня уже был таргетолог, не сработало. Есть смысл пробовать снова?", a: "Пришли скриншот рекламного кабинета, посмотрю, что было. Часто дело в цели кампании или в том, как отвечали на заявки. Скажу прямо, есть ли смысл пробовать снова." },
    { q: "Что если заявки есть, а продаж нет?", a: "Смотрю, что происходит после того, как человек написал: как быстро ему ответили и что предложили. Часто продажи теряются в переписке, и тогда я так и скажу. В Премиуме пишу скрипт ответов для твоего менеджера и раз в месяц разбираю его переписки." },
    { q: "А если через неделю не понравится?", a: "Скажи, и я закончу работу. Если это первые 14 дней первого месяца, верну деньги за оставшиеся дни. Позже работа идёт до конца оплаченного месяца. Кабинет и все настройки остаются у тебя, штрафов нет." },
  ],
  /* политика конфиденциальности: отдельная страница /privacy/ (собирает
     scripts/build-site.mjs). Что собирает форма и куда уходит заявка, см.
     api/telegram.js; меняя форму или добавляя пиксель/счётчик, обновить */
  /* лид-магнит для рекламы: калькулятор цены заявки (страницы /raschet/ и
     /en/calculator/, с 02.12.2026, решение владельца: общая версия для всех ниш).
     Формулы из методики таргетолога: на покупателя = чек × доля чека на рекламу,
     заявка = на покупателя × доля заявок, которые покупают, неделя теста = бюджет
     на 3 такие заявки в день × 7 дней. Только цифры посетителя, без средних по
     нишам (калькулятор с примерными цифрами по нишам убрали 15.11.2026).
     {…} подставляет скрипт src/calc-page.js, страницу собирает scripts/build-site.mjs */
  CALC: {
    metaTitle: "Калькулятор цены заявки: сколько можно платить за заявку | TARGET PRO",
    metaDescription: "Посчитай за минуту, сколько можно платить за одну заявку из рекламы, чтобы она окупалась. Три цифры твоего бизнеса, без регистрации.",
    ogTitle: "Сколько тебе можно платить за заявку?",
    h1: ["Сколько тебе", "можно платить"], h1Mark: "за заявку?",
    lead: "Впиши три цифры своего бизнеса и сразу увидишь, сколько можно отдать за одну заявку из рекламы, чтобы она окупалась. Так я считаю с каждым клиентом до запуска рекламы.",
    checkLabel: "Средний чек, $", checkPh: "Например, 300",
    checkHint: "Сколько в среднем платит один покупатель. Если клиенты возвращаются, впиши, сколько один клиент приносит за год.",
    shareLabel: "Какую часть чека готов отдать на рекламу", shareHint: "Если не знаешь, оставь 20%.",
    convLabel: "Сколько заявок становятся покупками", convHint: "Если не знаешь, оставь 1 из 10: лучше посчитать осторожно.",
    convs: ["1 из 20", "1 из 10", "2 из 10", "3 из 10", "5 из 10"],
    resLabel: "Можно платить за заявку", upTo: "до", from: "от", empty: "Впиши средний чек, и расчёт появится здесь.",
    buyerLabel: "За одного покупателя", testLabel: "Бюджет на неделю теста",
    explain: "{check} × {share} = {buyer} на одного покупателя. Покупает {conv}, значит одна заявка может стоить до {lead}. Для теста нужен бюджет хотя бы на 3 такие заявки в день в течение недели: от {test}.",
    note: "Это верхняя граница. Сколько заявка будет стоить на деле, покажет первая неделя рекламы.",
    formTitle: "Реально ли получить заявки по такой цене?",
    formText: "Оставь нишу и контакт. Посмотрю на твой расчёт и прямо напишу, реально ли это в твоей нише и с чего начать. Бесплатно, отвечаю сам в течение дня.",
    submit: "Отправить расчёт", sending: "Отправляю…",
    wa: "Или напиши в WhatsApp",
    waMsg: "Здравствуйте! Посчитал на сайте: средний чек {check}, можно платить за заявку до {lead}. Реально ли получить заявки по такой цене?",
    waMsgEmpty: "Здравствуйте! Хочу посчитать, сколько мне можно платить за заявку.",
    ok: "Расчёт у меня. Отвечу в течение дня в WhatsApp или Telegram.",
    error: "Заявка не отправилась. Напиши мне напрямую",
    errorLink: "в WhatsApp",
    whoTitle: "Кто считает",
    who: "Веду рекламу в Instagram и Facebook сам, без менеджеров. На главной странице кейсы со скриншотами из рекламного кабинета.",
    casesLink: "Смотреть кейсы",
    noscript: "Калькулятор работает с включённым JavaScript. Или напиши мне в WhatsApp, посчитаем вместе.",
    /* блоки ниже формы (02.12.2026): что будет после заявки, кейс мебели из CASES
       (тот же текст и скриншот, что на главной), три вопроса, кнопка WhatsApp */
    afterTitle: "Что будет после заявки",
    after: [
      { t: "Отвечаю в течение дня", d: "Пишу сам в WhatsApp или Telegram." },
      { t: "Прямо говорю, реально ли это", d: "Смотрю на твою цифру и нишу. Если заявки по такой цене получить сложно, объясню почему и что можно поменять." },
      { t: "Следующий шаг, если реально", d: "Бесплатный разбор рекламного кабинета или созвон на 20-30 минут. Решаешь сам, обязательств нет." },
    ],
    caseId: "case-furniture", caseTitle: "Пример: заявки по $0,65", caseMore: "Все кейсы на главной",
    faqTitle: "Вопросы",
    faqs: [
      { q: "Это бесплатно?", a: "Да. Калькулятор и ответ по твоему расчёту бесплатные. Платные только тарифы и разовый аудит кабинета." },
      { q: "Что ты сделаешь с моими цифрами?", a: "Посмотрю на них, чтобы ответить по делу. Рассылок не делаю, данные не продаю и не передаю для рекламы.", link: "privacy", linkText: "Политика конфиденциальности" },
      { q: "Сколько стоит реклама с тобой?", a: "Тарифы от $350 в месяц. Бюджет на рекламу отдельно, обычно от $600 в месяц, его платишь напрямую площадкам. Можно начать с разового аудита кабинета за $100: он засчитывается в первый месяц тарифа.", link: "#pricing", linkText: "Тарифы на главной" },
    ],
    waBtn: "Написать в WhatsApp",
    /* строка расчёта в Telegram (всегда на русском, её читает владелец) */
    tg: "чек {check}, на рекламу {share}, покупают {conv}: заявка до {lead}, покупатель до {buyer}",
  },
  PRIVACY: {
    title: "Политика конфиденциальности",
    updated: "Обновлено 2 декабря 2026",
    intro: "Коротко о том, какие данные собирает сайт TARGET PRO, зачем и что с ними происходит.",
    sections: [
      { h: "Что собираю", p: "Только то, что ты сам пишешь в форме заявки: имя, телефон или Telegram, тариф, что интересует, нишу и бюджет на рекламу, если указал. Из калькулятора цены заявки вместе с заявкой приходит твой расчёт: средний чек, доля чека на рекламу и сколько заявок покупают. Если пишешь в WhatsApp, Telegram или Instagram, переписка остаётся в этом мессенджере." },
      { h: "Зачем", p: "Чтобы ответить на заявку и договориться о работе. Рассылок не делаю, данные не продаю и не передаю для рекламы." },
      { h: "Куда уходит заявка", p: "Сайт работает на хостинге Vercel. Заявка проходит через его сервер и приходит мне в Telegram. Отдельной базы заявок у сайта нет." },
      { h: "Cookie и счётчики", p: "Сайт не ставит рекламных cookie и не подключает счётчики посещений. В браузере сохраняется только выбранная тема оформления, светлая или тёмная." },
      { h: "Сколько храню", p: "Переписку по заявке храню, пока мы общаемся или работаем вместе. Если попросишь удалить данные, удалю их в течение 30 дней." },
      { h: "Как связаться", p: "По любому вопросу о данных напиши в WhatsApp или Telegram, ссылки внизу страницы." },
    ],
    back: "На главную",
  },
  /* ленты под первым экраном: жёлтая с фактами о работе (аудит 26.11.2026:
     прежняя «Таргет × Сайты × Креативы × Аналитика» повторяла меню;
     «запуск за 7 дней» уже в заголовке, поэтому на ленте его нет), белая с площадками */
  TAPE_WHAT: ["Расчёт цены заявки", "Кабинет на твоё имя", "Отчёт с цифрами", "Помесячно"],
  TAPE_WHERE: ["Instagram", "Facebook", "TikTok", "Threads", "Google"],
};

/* ============================== EN ============================== */
const en = {
  NICHE_DATA: {
    furniture: { label: "Custom furniture and kitchens" },
    beauty: { label: "Skin care and hair removal" },
    education: { label: "Online school or expert" },
    clothing: { label: "Clothing and shoes" },
    home: { label: "Home goods" },
    food: { label: "Food delivery" },
    dental: { label: "Dental clinic" },
    renovation: { label: "Home renovation" },
    realestate: { label: "Real estate" },
    b2b: { label: "B2B services" },
  },
  NICHES: [
    { label: "Custom furniture and kitchens", desc: "leads with a phone number via a price quiz", link: "case-furniture" },
    { label: "Skin care and hair removal", desc: "first-visit bookings", link: "case-beauty" },
    { label: "Online schools and experts", desc: "sign-ups for courses, consultations and webinars", link: "result-school", linkKind: "result" },
    { label: "Clothing and shoes", desc: "orders via WhatsApp and Instagram", link: "case-clothing" },
    { label: "Home goods", desc: "orders with nationwide delivery", link: "case-home" },
    { label: "Food delivery", desc: "orders from your delivery area", link: "case-food" },
    { label: "Dental clinics", desc: "consultation bookings" },
    { label: "Home renovation", desc: "requests for a measurement and an estimate" },
    { label: "Real estate", desc: "viewing requests and property shortlists" },
    { label: "B2B services", desc: "leads for your sales team" },
  ],
  SERVICES: [
    {
      title: "Targeted advertising", badge: "Core", badgeCls: "main", icon: "ads",
      meta: "Instagram · Facebook · Threads · TikTok · Google",
      chips: ["Before launch I work out how much you can pay per lead", "Set up for what your business needs: conversations, leads or sales", "Weak ads switched off, budget moved to strong ones", "Retargeting: ads to people who visited your site or already messaged you"],
    },
    {
      title: "Website development", badge: "Add-on", badgeCls: "side", icon: "webdev",
      meta: "Landing page · Quiz website",
      chips: ["Landing page for ads, from $450", "Quiz website with a price calculator, from $600", "I design the website for your ads from day one", "20% off for clients on an ad plan"],
    },
    {
      title: "Creatives", badge: null, badgeCls: "", icon: "design",
      meta: "Images · Video · Ad copy",
      chips: ["Ad images and short-form video", "Ad copy", "I refresh the first 3 seconds of each video every 10-14 days so the ads don't wear out"],
    },
    {
      title: "Analytics and reporting", badge: null, badgeCls: "", icon: "analytics",
      meta: "Numbers for every campaign",
      chips: ["How many people messaged you or left a lead", "What each lead or conversation cost", "What I change next and why"],
    },
  ],
  PRINCIPLES: [
    { title: "Live in the first week", front: "The first ads go live within 7 days of getting access to your ad account. If I miss that, I refund the month.", back: "A call on Monday, and often the first ads are running by Friday." },
    { title: "Reports with numbers", front: "Every week or every 2 weeks (depending on the plan) I send a clear report: how many people messaged and what each one cost.", back: "A short report in a chat. Illustrative example: spend $129, leads 34, cost per lead $3.80, next we test a new video." },
    { title: "Honest, even when it costs me", front: "I'll tell you straight if advertising won't help your business right now.", back: "If I see that ads won't pay off right now, I say so on the first call and explain what to fix first." },
    { title: "No lock-in contracts", front: "You can leave any time, with no penalties.", back: "Monthly, paid in advance. If you realize in the first 14 days that it's not a fit, I'll refund the remaining days. After that, just don't renew. The ad account and every setting stay yours." },
  ],
  FIT_YES: [
    "People already buy your product, you have your first sales",
    "You have at least $600 a month for the ads themselves, paid directly to Meta, TikTok or Google",
    "There's someone who replies to leads quickly",
    "You're ready to give the ads 3-4 weeks for the cost per lead to settle",
  ],
  FIT_NO: [
    "You don't have a product or service yet, or nobody has bought it yet",
    "There's no budget for the ads themselves, only for my work",
    "There's nobody to respond to people who message you",
    "You need customers by tomorrow, with no time to test",
  ],
  PLANS: [
    {
      name: "Basic", price: "$350", popular: false,
      sub: "You need leads from Instagram and Facebook but have no one to run the ads",
      features: ["An audit of your current ads or a launch from scratch within 7 days", "Before launch I work out what you can afford to pay per lead", "Ad account checked 3 times a week, weak ads switched off", "New ads and a report with numbers every 2 weeks", "The ad account stays in your name"],
      excl: "ad budget",
    },
    {
      name: "Optimal", price: "$550", popular: true,
      sub: "Your ads already bring leads and you want more of them",
      features: ["Everything in Basic", "A second platform: Google or TikTok", "Ad account checked every weekday, new ads every week", "Ads to people who already visited your site or messaged you", "A report with numbers and a weekly call: what worked and what changes next"],
      excl: "ad budget",
    },
    {
      name: "Premium", price: "$850", popular: false,
      sub: "You want to see which leads turned into sales",
      features: ["Everything in Optimal, up to three platforms", "Sales from your CRM sent to Meta (CAPI), so the ads learn from buyers", "Sales and cost per sale in your report", "A reply script for your sales manager and a monthly review of their chats", "Contact 7 days a week, priority replies"],
      excl: "ad budget",
    },
  ],
  /* первый экран: цифра из кабинета (подробный разбор этого кейса первым в CASES) */
  PROOF: { big: "4,617", unit: "conversations", sub: "Home textiles online store: $0.57 each, $2,626 over 45 days", shot: { ...SHOTS.s4617, alt: "Meta Ads Manager screenshot, all time: 4,617 conversations started, $0.57 per conversation, $2,626.17 spent, reach 325,552, impressions 1,098,477" } },
  /* кейсы со скринами: ниша, срок (города убраны 23.11.2026), задача, что сделал. Тексты из
     отчётов владельца по каждому скрину (ноябрь 2026), бренды скрыты по NDA. Поле before
     с 28.11.2026 это «Задача» без цифр: исходных данных нет, страницу и кабинет создавали с
     нуля (ответ владельца). Кейсы за первые 2-3 дня стоят последними */
  CASES: [
    {
      id: "case-home", group: "Home goods",
      niche: "Online store for home textiles, shipping nationwide", period: "45 days",
      big: "$0.57", unit: "per conversation", sub: "4,617 conversations, $2,626 spent",
      before: "Starting from scratch: a new page and a new ad account. The goal was conversations from the whole country and a growing budget without price jumps.",
      steps: [
        "Six videos: unboxing the sets, close-ups of the fabric, reviews. I refreshed the first 3 seconds every 10-14 days.",
        "One campaign with a shared budget for the whole country, without artificially narrowing the audience.",
        "Set up questions in the chat about the set and the delivery city, so the store could keep up with 100+ conversations a day.",
      ],
      shots: [{ ...SHOTS.s4617, alt: "Meta Ads Manager screenshot, all time: 4,617 conversations started, $0.57 per conversation, $2,626.17 spent, reach 325,552, impressions 1,098,477" }],
    },
    {
      id: "case-clothing", group: "Clothing and shoes",
      niche: "Women's clothing and shoe store", period: "5 days",
      big: "$0.21", unit: "per conversation", sub: "165 conversations for $35",
      before: "People needed to message the store, check their size and come to the showroom to try things on.",
      steps: [
        "Live try-on videos in the showroom instead of studio photos.",
        "Broad audience: women aged 20-45, no narrow interests. I scaled the best ad to $7 a day, and the cost per conversation dropped from $0.25 to $0.21.",
        "In the chat, people check their size and the price.",
      ],
      shots: [{ ...SHOTS.s165, alt: "Meta Ads Manager screenshot: 165 conversations started, $0.21 per conversation, $35.06 spent, reach 7,599, impressions 10,852" }],
    },
    {
      id: "case-stall", group: "Clothing and shoes",
      niche: "Seasonal clothing stall, wholesale and retail", period: "5 days",
      big: "$0.69", unit: "per conversation", sub: "55 conversations for $37.74",
      before: "Buyers came only from foot traffic at the market and an old contact list in messengers. New customers from ads were needed.",
      steps: [
        "Video: a walk down the row to the stall and the new stock shown live.",
        "A campaign optimized for conversations, broad audience without narrow interests.",
        "An auto-reply with a map of how to find the stall and a catalog.",
      ],
      shots: [{ ...SHOTS.s55, alt: "Screenshot of an Engagement campaign in Meta Ads Manager: 55 conversations started, $0.69 per conversation, $37.74 spent" }],
    },
    {
      id: "case-beauty", group: "Skin care and hair removal",
      niche: "Skin care and hair removal studio", period: "5 days",
      big: "$0.67", unit: "per conversation", sub: "75 conversations for $50, at $10 a day",
      before: "First-visit bookings were needed, and conversations that actually turn into bookings.",
      steps: [
        "A first-visit offer: three areas at a fixed price. Images listing the benefits and live videos of the treatment room.",
        "A steady $10 a day with no sudden changes: when the budget jumps, the ads start learning all over again.",
        "A script for the admin: a booking in 3 messages.",
      ],
      shots: [{ ...SHOTS.s75, alt: "Meta Ads Manager screenshot: 75 conversations started, $0.67 per conversation, $50.12 spent, daily budget $10, reach 20,572, impressions 29,456" }],
    },
    {
      id: "case-food", group: "Food delivery",
      niche: "Food delivery: sushi and pizza", period: "first 2 days after launch",
      big: "$0.25", unit: "per conversation", sub: "52 conversations for $12.79",
      before: "Orders were needed only from the area the kitchen can deliver to quickly.",
      steps: [
        "Offer: an evening set with 20% off the first order, vertical videos.",
        "Ads shown only within 3 km of the kitchen.",
        "Three buttons in the chat: set menu, delivery terms, discount coupon.",
      ],
      shots: [{ ...SHOTS.s52, alt: "Meta Ads Manager screenshot: 52 conversations started, $0.25 per conversation, $12.79 spent, reach 2,789, impressions 3,694" }],
    },
    {
      id: "case-furniture", group: "Custom furniture and kitchens",
      niche: "Custom cabinet furniture and kitchens", period: "first 3 days after launch",
      big: "$0.65", unit: "per website lead", sub: "22 leads with a phone number for $14.35",
      before: "Leads with a phone number were needed: people work out the price of a kitchen or wardrobe themselves and leave their contact.",
      steps: [
        "Finished kitchens in real interiors and prices in three packages.",
        "A lead only counts once the form with a phone number is sent, so the ads learn from people who left their number.",
        "The ads lead to a quiz landing page: a kitchen or wardrobe price estimate in a minute, then a 3D design.",
      ],
      shots: [{ ...SHOTS.s22, alt: "Meta Ads Manager screenshot: 22 website leads, $0.65 per lead, $14.35 spent, reach 1,320, impressions 2,280" }],
    },
  ],
  /* ещё результаты: два кейса без скринов (подтверждены владельцем) и кампания на
     переписки со скрином. Плитку «Трафик в Instagram» ($0,05 за визит в профиль) убрали
     по аудиту 26.11.2026: визиты в профиль не деньги и спорят с настройкой на заявки */
  MORE: [
    { id: "result-school", label: "Online school", big: "−61%", unit: "cost per lead", sub: "Cost per lead dropped 61% in a month" },
    { label: "Online store", big: "$1,500", unit: "revenue in 5 days", sub: "Two campaigns, the first 5 days after launch" },
    {
      label: "Conversations campaign", big: "$1.74", unit: "per conversation", sub: "189 conversations for $329",
      shots: [{ ...SHOTS.engagement, alt: "Meta Ads Manager screenshot of an Engagement campaign: 189 conversations started, $1.74 per conversation, $329.11 spent" }],
    },
  ],
  /* что будет после заявки: 4 шага (пункт 29 разбора, ноябрь 2026; по методике
     таргетолога и фактам сайта: ответ в течение дня, запуск за 7 дней, отчёт по тарифу) */
  AFTER_STEPS: [
    { title: "I reply within a day", text: "Message me on WhatsApp or Telegram, or send a request. I reply myself and we set up a call at a time that suits you." },
    { title: "A 20-30 minute call", text: "We go over what you sell, who buys it and who answers people after they get in touch. We work out how much you can pay per lead for the ads to pay off. If they won't pay off right now, I'll tell you straight away. To make the call quicker, have a screenshot of your ad account ready (if you already run ads), your average order value and how many leads usually turn into sales." },
    { title: "Plan and access", text: "I send a plan for the first month. You choose a plan, pay for the first month and add me to your ad account: it stays yours, and the ad budget is charged to your card." },
    { title: "Launch and reports", text: "The first ads go live within 7 days. For the first 3 days I change nothing while the ads learn. Then I switch off weak ads, move budget to the strong ones, and send a report every week or every 2 weeks, depending on the plan." },
  ],
  FAQS: [
    { q: "How does payment work?", a: "Monthly in advance, by invoice: bank transfer or card payment online." },
    { q: "How much do the ads themselves cost, on top of your fee?", a: "Usually from $600 a month. You pay that directly to the platforms (Meta, TikTok, Google) for impressions. I'll give you an exact figure on a call." },
    { q: "Which platforms do you run ads on?", a: "Instagram, Facebook and Threads (all in one Meta ad account), TikTok and Google. We pick where to start based on the niche and the budget." },
    { q: "Can I order just a website, without advertising?", a: "Yes. If you also take an ad plan, the website is 20% off." },
    { q: "Can I get just an audit first, without an ad plan?", a: "Yes. A one-time ad account audit costs $100: I go through your account and send you an action plan for the month. If you then take an ad plan, the $100 counts toward your first month." },
    { q: "How much does a website cost?", a: "A landing page for ads starts at $450, a quiz website with a price calculator at $600. Exact price and timeline after a short call." },
    { q: "Do you guarantee a number of leads?", a: "No. Nobody knows the number of leads in advance: it depends on the niche, the price and how quickly people get a reply. What I do promise: launch within 7 days, a target cost per lead worked out before the start, reports with numbers according to your plan, and a straight answer if the ads don't pay off. I back the timing with money: if you've given me access to your ad account and I haven't launched your ads within 7 days, I'll refund the month in full." },
    { q: "What won't you take on?", a: "Products and services that Meta's advertising policies prohibit, “make money fast” courses, crypto and gambling. And promises like “100 leads in a week”." },
    { q: "I already had someone run my ads and it didn't work. Is it worth trying again?", a: "Send me a screenshot of your ad account and I'll look at what happened. Often it comes down to the campaign objective or how the leads were handled. I'll tell you straight whether it's worth trying again." },
    { q: "What if I get leads but no sales?", a: "I look at what happens after someone messages you: how fast they got a reply and what they were offered. Sales are often lost in the chat, and if so, I'll say so. On Premium I write a reply script for your manager and review their chats once a month." },
    { q: "What if I don't like it after a week?", a: "Tell me and I'll wrap up. If it's within the first 14 days of the first month, I'll refund the remaining days. After that, work continues to the end of the paid month. The ad account and every setting stay yours, no penalties." },
  ],
  CALC: {
    metaTitle: "Cost per lead calculator: how much you can pay per lead | TARGET PRO",
    metaDescription: "Work out in a minute how much you can pay for one lead from ads and still make it pay off. Three numbers from your business, no sign-up.",
    ogTitle: "How much can you pay per lead?",
    h1: ["How much", "can you pay"], h1Mark: "per lead?",
    lead: "Enter three numbers from your business and see right away how much you can pay for one lead from ads and still make it pay off. I run this calculation with every client before launch.",
    checkLabel: "Average order value, $", checkPh: "e.g. 300",
    checkHint: "How much one customer pays on average. If customers come back, enter how much one customer brings in over a year.",
    shareLabel: "Share of the order you're willing to spend on ads", shareHint: "If you're not sure, keep 20%.",
    convLabel: "How many leads turn into sales", convHint: "If you're not sure, keep 1 in 10: better to be cautious.",
    convs: ["1 in 20", "1 in 10", "2 in 10", "3 in 10", "5 in 10"],
    resLabel: "You can pay per lead", upTo: "up to", from: "from", empty: "Enter your average order value and the result shows up here.",
    buyerLabel: "Per customer", testLabel: "Budget for a test week",
    explain: "{check} × {share} = {buyer} per customer. {conv} leads buy, so one lead can cost up to {lead}. A test needs a budget for at least 3 such leads a day for a week: from {test}.",
    note: "This is the upper limit. The real cost per lead shows up in the first week of ads.",
    formTitle: "Can you get leads at this price?",
    formText: "Leave your niche and contact details. I'll look at your numbers and tell you straight whether it's realistic in your niche and where to start. Free, and I reply myself within a day.",
    submit: "Send my numbers", sending: "Sending…",
    wa: "Or message me on WhatsApp",
    waMsg: "Hi! I used the calculator on your site: average order value {check}, I can pay up to {lead} per lead. Can I get leads at this price?",
    waMsgEmpty: "Hi! I'd like to work out how much I can pay per lead.",
    ok: "Got your numbers. I'll reply within a day on WhatsApp or Telegram.",
    error: "The request didn't go through. Message me directly",
    errorLink: "on WhatsApp",
    whoTitle: "Who runs the numbers",
    who: "I run Instagram and Facebook ads myself, with no managers. Case studies with screenshots from the ad account are on the main page.",
    casesLink: "See the case studies",
    noscript: "The calculator needs JavaScript. Or message me on WhatsApp and we'll work it out together.",
    afterTitle: "What happens after you send it",
    after: [
      { t: "I reply within a day", d: "I message you myself on WhatsApp or Telegram." },
      { t: "A straight answer", d: "I look at your number and your niche. If leads at that price are hard to get, I'll explain why and what you can change." },
      { t: "The next step, if it's realistic", d: "A free review of your ad account or a 20-30 minute call. Your choice, no obligation." },
    ],
    caseId: "case-furniture", caseTitle: "Example: leads at $0.65", caseMore: "All case studies on the main page",
    faqTitle: "Questions",
    faqs: [
      { q: "Is it free?", a: "Yes. The calculator and my answer about your numbers are free. Only the monthly plans and the one-time account audit are paid." },
      { q: "What will you do with my numbers?", a: "I'll look at them so I can give you a useful answer. No mailing lists, and I don't sell your data or pass it on for advertising.", link: "privacy", linkText: "Privacy policy" },
      { q: "How much does it cost to work with you?", a: "Plans start at $350 a month. The ad budget is separate, usually from $600 a month, and you pay it directly to the platforms. You can start with a one-time account audit for $100, which counts toward your first month.", link: "#pricing", linkText: "Plans on the main page" },
    ],
    waBtn: "Message me on WhatsApp",
  },
  PRIVACY: {
    title: "Privacy policy",
    updated: "Updated December 2, 2026",
    intro: "A short note on what data the TARGET PRO website collects, why, and what happens to it.",
    sections: [
      { h: "What I collect", p: "Only what you enter in the request form: your name, phone or Telegram, plan, what you're interested in, your niche and ad budget if you gave it. From the cost per lead calculator, your numbers come with the request: average order value, share spent on ads and how many leads buy. If you message me on WhatsApp, Telegram or Instagram, the conversation stays in that app." },
      { h: "Why", p: "To reply to your request and agree on the work. I don't send newsletters, sell your data or share it for advertising." },
      { h: "Where your request goes", p: "The site is hosted on Vercel. Your request passes through its server and arrives in my Telegram. The site keeps no separate database of requests." },
      { h: "Cookies and analytics", p: "The site sets no advertising cookies and runs no visitor analytics. Your browser only remembers the color theme you picked, light or dark." },
      { h: "How long I keep it", p: "I keep the conversation about your request while we're in touch or working together. If you ask me to delete your data, I'll delete it within 30 days." },
      { h: "How to reach me", p: "For any question about your data, message me on WhatsApp or Telegram, the links are at the bottom of the page." },
    ],
    back: "Back to the home page",
  },
  TAPE_WHAT: ["Target cost per lead", "Ad account in your name", "Reports with numbers", "Month to month"],
  TAPE_WHERE: ["Instagram", "Facebook", "TikTok", "Threads", "Google"],
};

export const CONTENT = { ru, en };
