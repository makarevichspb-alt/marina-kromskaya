/**
 * ============================================================================
 * НАСТРОЙКИ ВЕБ-ВИЗИТКИ МАРИНЫ КРОМСКОЙ («НАШЕ АГЕНТСТВО»)
 * ============================================================================
 */

window.MARINA_CONFIG = {
  agentName: "Марина Кромская",
  roleTitle: "Эксперт по недвижимости • Все города России",

  agencyName: "НАШЕ АГЕНТСТВО",
  agencySlogan: "НЕДВИЖИМОСТЬ ДЛЯ ЖИЗНИ",
  branchInfo: "Филиал: Санкт-Петербург, ЛО и все города России",
  headOfficeInfo: "Головной офис: г. Ростов-на-Дону, ул. Мечникова, 114",

  phone: "+7 904 634 88 00",
  phoneDigits: "79046348800",
  email: "Pr.m.minko@gmail.com",

  // Замените на реальный @username в Telegram (без @) и ссылку на MAX при необходимости
  telegramUsername: "Marina_Krams",
  whatsappLink: "https://wa.me/qr/I7TEJQP6U4U2K1",
  maxLink: "https://max.ru/u/f9LHodD0cOIU6LUC005Vnyp9tiCvzGV9gjGuvDiHwqalAToUtyX7tgC09qM",

  // Фирменный портрет и логотип из папки assets/
  photoUrl: "./assets/marina-portrait.jpg?v=20261203",

  // ЗАЩИЩЁННЫЙ РЕЖИМ (Cloudflare Worker): токен бота и ntfy.sh скрыты в секретах Cloudflare.
  leadProxyUrl: "https://marina-lead-proxy.makarevichspb.workers.dev",

  // Коды регионов РФ (Наш.Дом.РФ / ЕИСЖС) для автообновляемой витрины раз в 2 дня:
  // 78 = СПб, 47 = ЛО, 61 = Ростовская обл., 77 = Москва, 50 = МО, 23 = Краснодарский край и т.д.
  showcaseRegions: "78,47",

  // Открытые поля очищены — вся отправка идёт через leadProxyUrl
  telegramBotToken: "",
  telegramChatId: "",
  crmSyncTopic: ""
};
