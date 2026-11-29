import { ADMIN_CONTACTS, TELEGRAM_OFFER_LINKS } from '../config/socialLinks';
import { EGYPT_SERVICES } from '../data/egyptServices';
import { TOUR_PACKAGE_COUNTRIES } from '../data/tourPackages';
import { VISA_DESTINATIONS } from '../data/visas';
import { LanguageCode } from '../types/travel';

export interface AssistantAction {
  label: string;
  href?: string;
  actionType?:
    | 'openVisaMenu'
    | 'openTourPackages'
    | 'openEgyptMenu'
    | 'scrollToContact'
    | 'prefillForm';
  prefillForm?: {
    destinationIndex: 0 | 1 | 2 | 3 | 4 | 5;
    note?: string;
  };
}

export interface AssistantReply {
  text: string;
  actions: AssistantAction[];
}

export const ASSISTANT_UI_COPY: Record<
  LanguageCode,
  {
    launcherLabel: string;
    title: string;
    subtitle: string;
    welcomeText: string;
    inputPlaceholder: string;
    sendLabel: string;
    closeLabel: string;
    resetLabel: string;
    quickPrompts: string[];
  }
> = {
  uz: {
    launcherLabel: 'Yordamchi chat',
    title: 'Grand Turan Yordamchisi',
    subtitle: 'Turlar, Misr chaqiruv qog‘ozi va 21 davlat viza maslahati',
    welcomeText:
      "Assalomu alaykum! Grand Turan bo'ylab sayohat, Misrga chaqiruv qog'ozi, Turkiya/Dubay yoki 21 ta davlat vizasi haqida bemalol so'rang — tegishli admin va menyuga yo'naltiraman.",
    inputPlaceholder: 'Davlat yoki savol yozing (Bali, Vetnam, narx, viza)...',
    sendLabel: 'Yuborish',
    closeLabel: 'Chatni yopish',
    resetLabel: 'Suhbatni yangilash',
    quickPrompts: [
      '21 davlat vizalari',
      'Tur paketlar (12 davlat)',
      'Misr va Qohira chaqiruv',
      'Turkiya va Dubay',
      'Narxlar va uchish',
    ],
  },
  ru: {
    launcherLabel: 'Помощник',
    title: 'Помощник Grand Turan',
    subtitle: 'Туры, приглашение в Каир и визы в 21 страну',
    welcomeText:
      'Здравствуйте! Подскажу по 12 странам турпакетов, Турции, Дубаю, Египту и приглашению в Каир или визам в 21 страну — сразу свяжу с нужным админом.',
    inputPlaceholder: 'Напишите страну или вопрос (Бали, Вьетнам, цена, виза)...',
    sendLabel: 'Отправить',
    closeLabel: 'Закрыть чат',
    resetLabel: 'Обновить диалог',
    quickPrompts: [
      'Визы (21 страна)',
      'Турпакеты (12 стран)',
      'Египет и приглашение в Каир',
      'Турция и Дубай',
      'Цены и вылеты',
    ],
  },
  en: {
    launcherLabel: 'Assistant',
    title: 'Grand Turan Assistant',
    subtitle: 'Tour packages, Cairo invitations & 21-country visa guide',
    welcomeText:
      'Hello! Ask about our 12-country tour packages, Turkey, Dubai, Egypt & Cairo invitations, departures, or 21-country visas — I will connect you straight to the right specialist.',
    inputPlaceholder: 'Ask a question or country (Bali, Vietnam, price, visa)...',
    sendLabel: 'Send',
    closeLabel: 'Close chat',
    resetLabel: 'Reset chat',
    quickPrompts: [
      '21 Visa Countries',
      '12 Tour Packages',
      'Egypt & Cairo Letter',
      'Turkey & Dubai',
      'Pricing & Flights',
    ],
  },
  ar: {
    launcherLabel: 'المساعد',
    title: 'مساعد غراند توران',
    subtitle: 'الباقات السياحية، دعوة القاهرة والتأشيرات لـ 21 دولة',
    welcomeText:
      'السلام عليكم! اسأل عن الباقات السياحية لـ 12 دولة، تركيا ودبي، مصر ودعوة القاهرة، أو تأشيرات 21 دولة وسأوجهك للمسؤول المختص مباشرة.',
    inputPlaceholder: 'اكتب سؤالك أو اسم الدولة (بالي، فيتنام، السعر)...',
    sendLabel: 'إرسال',
    closeLabel: 'إغلاق المحادثة',
    resetLabel: 'بدء محادثة جديدة',
    quickPrompts: [
      'التأشيرات (21 دولة)',
      'الباقات السياحية (12 دولة)',
      'مصر ودعوة القاهرة',
      'تركيا ودبي',
      'الأسعار والرحلات',
    ],
  },
};

const TOUR_ALIASES: Record<string, string[]> = {
  malaysia: ['malayziya', 'malaysia', 'kuala lumpur', 'малайз', 'ماليزيا'],
  thailand: ['tailand', 'thailand', 'phuket', 'bangkok', 'таиланд', 'тайланд', 'تايلاند'],
  'indonesia-bali': ['bali', 'indoneziya', 'indonesia', 'бали', 'индонез', 'بالي', 'إندونيسيا', 'اندونيسيا'],
  vietnam: ['vetnam', 'vietnam', 'phu quoc', 'fukuok', 'вьетнам', 'فيتنام'],
  maldives: ['maldiv', 'maldives', 'мальдив', 'المالديف'],
  georgia: ['gruziya', 'georgia', 'tbilisi', 'batumi', 'груз', 'جورجيا'],
  azerbaijan: ['ozarbayjon', 'ozarbayjan', 'boku', 'baku', 'azerbaijan', 'азербайдж', 'баку', 'أذربيجان', 'اذربيجان'],
  italy: ['italiya', 'italy', 'rim', 'rome', 'venetsiya', 'venice', 'итал', 'إيطاليا', 'ايطاليا'],
  france: ['fransiya', 'france', 'parij', 'paris', 'франц', 'париж', 'فرنسا', 'باريس'],
  switzerland: ['shveytsariya', 'shvetsariya', 'switzerland', 'zurich', 'швейцар', 'سويسرا'],
  china: ['xitoy', 'china', 'pekin', 'beijing', 'shanxay', 'shanghai', 'кита', 'пекин', 'الصين'],
  qatar: ['qatar', 'doha', 'катар', 'доха', 'قطر', 'الدوحة'],
};

const VISA_ALIASES: Record<string, string[]> = {
  'sri-lanka': ['shri lanka', 'shrilanka', 'sri lanka', 'srilanka', 'шри-ланк', 'шри ланк', 'سريلانكا'],
  georgia: ['gruziya', 'georgia', 'tbilisi', 'груз', 'جورجيا'],
  tajikistan: ['tojikiston', 'tajikistan', 'dushanbe', 'таджик', 'طاجيكستان'],
  azerbaijan: ['ozarbayjon', 'boku', 'baku', 'azerbaijan', 'азербайдж', 'أذربيجان', 'اذربيجان'],
  russia: ['rossiya', 'russia', 'moskva', 'moscow', 'росс', 'москв', 'روسيا'],
  thailand: ['tailand', 'thailand', 'таиланд', 'тайланд', 'تايلاند'],
  'egypt-visa': ['misr', 'misir', 'qohira', 'chaqiruv', 'egypt', 'cairo', 'егип', 'каир', 'مصر', 'القاهرة'],
  cambodia: ['kambodja', 'cambodia', 'камбодж', 'كمبوديا'],
  laos: ['laos', 'лаос', 'لاوس'],
  vietnam: ['vetnam', 'vietnam', 'вьетнам', 'فيتنام'],
  saudia: ['saudia', 'saudiya', 'saudi arabia', 'riyad', 'riyadh', 'саудов', 'السعودية'],
  ethiopia: ['efiopiya', 'ethiopia', 'эфиоп', 'إثيوبيا', 'اثيوبيا'],
  morocco: ['marokash', 'morocco', 'марокк', 'المغرب'],
  montserrat: ['montserrat', 'монсеррат', 'مونتسيرات'],
  myanmar: ['myanma', 'myanmar', 'мьянм', 'ميانمار'],
  india: ['hindiston', 'india', 'delhi', 'дехли', 'инди', 'الهند'],
  uzbekistan: ['uzbekiston', "o'zbekiston", 'ozbekiston', 'uzbekistan', 'samarqand', 'buxoro', 'узбекистан', 'أوزبكستان', 'اوزبكستان'],
  pakistan: ['pokiston', 'pakistan', 'пакистан', 'باكستان'],
  bahrain: ['bahrayn', 'bahrain', 'бахрейн', 'البحرين'],
  indonesia: ['indoneziya', 'indonesia', 'bali', 'индонез', 'إندونيسيا', 'اندونيسيا'],
  madagascar: ['madagaskar', 'madagascar', 'мадагаскар', 'مدغشقر'],
};

function matchesAny(text: string, tokens: string[]): boolean {
  return tokens.some((token) => text.includes(token));
}

function normalizeQuery(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[ʻ’'`´]/g, "'");
}

function buildEgyptReply(lang: LanguageCode): AssistantReply {
  const names = EGYPT_SERVICES.map((s) => s.title[lang]).join(', ');
  const byLang: Record<LanguageCode, AssistantReply> = {
    uz: {
      text: `Misr bo'limida 3 ta asosiy xizmat bor: ${names}. Toshkent va Andijondan jo'nash mavjud. Mas'ul admin — Shamsiddin (${ADMIN_CONTACTS.egypt.displayPhone}).`,
      actions: [
        { label: 'Misr menyusini ochish', actionType: 'openEgyptMenu' },
        {
          label: "Ariza to'ldirish",
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: 3,
            note: "Misr sayohati, viza yoki Qohiraga chaqiruv qog'ozi bo'yicha ma'lumot kerak.",
          },
        },
        {
          label: `Telegram (${ADMIN_CONTACTS.egypt.telegramHandle})`,
          href: ADMIN_CONTACTS.egypt.telegramUrl,
        },
      ],
    },
    ru: {
      text: `По Египту доступны 3 услуги: ${names}. Вылеты из Ташкента и Андижана. Профильный админ — Шамсиддин (${ADMIN_CONTACTS.egypt.displayPhone}).`,
      actions: [
        { label: 'Открыть меню Египта', actionType: 'openEgyptMenu' },
        {
          label: 'Заполнить заявку',
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: 3,
            note: 'Интересует тур, виза или приглашение в Каир.',
          },
        },
        {
          label: `Telegram (${ADMIN_CONTACTS.egypt.telegramHandle})`,
          href: ADMIN_CONTACTS.egypt.telegramUrl,
        },
      ],
    },
    en: {
      text: `Our Egypt section covers 3 dedicated services: ${names}, with departures from Tashkent & Andijan. Specialist Admin: Shamsiddin (${ADMIN_CONTACTS.egypt.displayPhone}).`,
      actions: [
        { label: 'Open Egypt Menu', actionType: 'openEgyptMenu' },
        {
          label: 'Prefill Inquiry',
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: 3,
            note: 'Interested in Egypt tour, visa, or Cairo invitation letter.',
          },
        },
        {
          label: `Telegram (${ADMIN_CONTACTS.egypt.telegramHandle})`,
          href: ADMIN_CONTACTS.egypt.telegramUrl,
        },
      ],
    },
    ar: {
      text: `يضم قسم مصر 3 خدمات رئيسية: ${names}، مع رحلات من طشقند وأنديجان. المسؤول المختص: شمس الدين (${ADMIN_CONTACTS.egypt.displayPhone}).`,
      actions: [
        { label: 'فتح قائمة مصر', actionType: 'openEgyptMenu' },
        {
          label: 'تعبئة الطلب',
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: 3,
            note: 'أرغب في الاستفسار عن رحلة مصر أو التأشيرة أو دعوة القاهرة.',
          },
        },
        {
          label: `تيليغرام (${ADMIN_CONTACTS.egypt.telegramHandle})`,
          href: ADMIN_CONTACTS.egypt.telegramUrl,
        },
      ],
    },
  };
  return byLang[lang];
}

function buildTurkeyDubaiReply(
  lang: LanguageCode,
  focus: 'turkey' | 'dubai' | 'both'
): AssistantReply {
  const destIndex: 1 | 2 = focus === 'dubai' ? 2 : 1;
  const byLang: Record<LanguageCode, AssistantReply> = {
    uz: {
      text:
        focus === 'turkey'
          ? `Turkiya bo'ylab sayohatlar (Istanbul, Antaliya) Toshkent va Andijondan jo'nash bilan tashkil etiladi. Mas'ul admin — Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`
          : focus === 'dubai'
          ? `Dubayga oilaviy va shaxsiy safarlar Toshkent va Andijondan uchish bilan taklif etiladi. Mas'ul admin — Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`
          : `Turkiya va Dubay yo'nalishlari Toshkent va Andijondan jo'nash bilan tashkil etiladi. Mas'ul admin — Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`,
      actions: [
        {
          label: focus === 'dubai' ? "Dubay so'rovi" : "Turkiya so'rovi",
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: destIndex,
            note:
              focus === 'dubai'
                ? 'Dubay safari narxi va sanalari haqida'
                : 'Turkiya (Istanbul / Antaliya) safari haqida',
          },
        },
        {
          label: `Telegram (${ADMIN_CONTACTS.turkeyDubai.telegramHandle})`,
          href: ADMIN_CONTACTS.turkeyDubai.telegramUrl,
        },
      ],
    },
    ru: {
      text:
        focus === 'turkey'
          ? `Туры по Турции (Стамбул, Анталья) с вылетом из Ташкента и Андижана ведёт админ Мутасим (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`
          : focus === 'dubai'
          ? `Туры в Дубай с вылетом из Ташкента и Андижана ведёт админ Мутасим (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`
          : `Туры в Турцию и Дубай с вылетом из Ташкента и Андижана ведёт админ Мутасим (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`,
      actions: [
        {
          label: 'Заполнить заявку',
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: destIndex,
          },
        },
        {
          label: `Telegram (${ADMIN_CONTACTS.turkeyDubai.telegramHandle})`,
          href: ADMIN_CONTACTS.turkeyDubai.telegramUrl,
        },
      ],
    },
    en: {
      text:
        focus === 'turkey'
          ? `Turkey tours (Istanbul & Antalya) depart from Tashkent and Andijan. Specialist Admin: Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`
          : focus === 'dubai'
          ? `Dubai family and private packages depart from Tashkent and Andijan. Specialist Admin: Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`
          : `Turkey and Dubai tours departing Tashkent & Andijan are handled by Admin Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`,
      actions: [
        {
          label: 'Prefill Inquiry',
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: destIndex,
          },
        },
        {
          label: `Telegram (${ADMIN_CONTACTS.turkeyDubai.telegramHandle})`,
          href: ADMIN_CONTACTS.turkeyDubai.telegramUrl,
        },
      ],
    },
    ar: {
      text: `رحلات تركيا ودبي من طشقند وأنديجان بإشراف المسؤول معتصم (${ADMIN_CONTACTS.turkeyDubai.displayPhone}).`,
      actions: [
        {
          label: 'تعبئة الطلب',
          actionType: 'prefillForm',
          prefillForm: {
            destinationIndex: destIndex,
          },
        },
        {
          label: `تيليغرام (${ADMIN_CONTACTS.turkeyDubai.telegramHandle})`,
          href: ADMIN_CONTACTS.turkeyDubai.telegramUrl,
        },
      ],
    },
  };
  return byLang[lang];
}

export function generateAssistantReply(query: string, lang: LanguageCode): AssistantReply {
  const q = normalizeQuery(query);

  const isGreeting =
    /^(salom|assalom|assalomu|hi|hello|hey|привет|здравствуй|مرحبا|السلام)/.test(q) &&
    q.length < 28;
  if (isGreeting) {
    const greetings: Record<LanguageCode, AssistantReply> = {
      uz: {
        text: "Va alaykum assalom! Sizga qaysi yo'nalish qiziq: 12 ta davlat tur paketlari, Turkiya/Dubay, Misr (viza va Qohira chaqiruv qog'ozi) yoki 21 ta davlat vizasi?",
        actions: [
          { label: 'Tur paketlar (12 davlat)', actionType: 'openTourPackages' },
          { label: '21 davlat viza menyusi', actionType: 'openVisaMenu' },
          { label: 'Misr va Qohira chaqiruv', actionType: 'openEgyptMenu' },
        ],
      },
      ru: {
        text: 'Здравствуйте! Чем помочь: турпакеты в 12 стран, Турция и Дубай, Египет (виза и приглашение в Каир) или оформление виз в 21 страну?',
        actions: [
          { label: 'Турпакеты (12 стран)', actionType: 'openTourPackages' },
          { label: 'Меню виз (21 страна)', actionType: 'openVisaMenu' },
          { label: 'Меню Египта', actionType: 'openEgyptMenu' },
        ],
      },
      en: {
        text: 'Hello! Which service can I help with today: 12-Country Tour Packages, Turkey & Dubai, Egypt & Cairo Invitations, or 21-Country Visas?',
        actions: [
          { label: '12 Tour Packages', actionType: 'openTourPackages' },
          { label: '21-Country Visas', actionType: 'openVisaMenu' },
          { label: 'Egypt & Cairo Menu', actionType: 'openEgyptMenu' },
        ],
      },
      ar: {
        text: 'وعليكم السلام! كيف نساعدك اليوم: باقات 12 دولة، تركيا ودبي، مصر ودعوة القاهرة، أم تأشيرات 21 دولة؟',
        actions: [
          { label: 'الباقات السياحية (12 دولة)', actionType: 'openTourPackages' },
          { label: 'التأشيرات (21 دولة)', actionType: 'openVisaMenu' },
          { label: 'قائمة مصر', actionType: 'openEgyptMenu' },
        ],
      },
    };
    return greetings[lang];
  }

  // 1. Egypt / Cairo Invitation
  if (matchesAny(q, VISA_ALIASES['egypt-visa'])) {
    return buildEgyptReply(lang);
  }

  // 2. Turkey / Dubai
  const hasTurkey = matchesAny(q, ['turkiya', 'turkey', 'istanbul', 'antaliya', 'antalya', 'турц', 'стамбул', 'антал', 'تركيا']);
  const hasDubai = matchesAny(q, ['dubay', 'dubai', 'baa', 'uae', 'дуба', 'оаэ', 'دبي']);
  if (hasTurkey || hasDubai) {
    return buildTurkeyDubaiReply(
      lang,
      hasTurkey && hasDubai ? 'both' : hasDubai ? 'dubai' : 'turkey'
    );
  }

  // 3. Match countries across Tour Packages (12) and Visas (21)
  const hasVisaKeyword = matchesAny(q, ['viza', 'visa', 'e-visa', 'evisa', 'stiker', 'виз', 'تأشير']);
  const hasPackageKeyword = matchesAny(q, ['paket', 'package', 'tur ', 'turlar', 'tour', 'турпакет', 'тур ', 'باقات']);

  const matchedPkg = TOUR_PACKAGE_COUNTRIES.find(
    (c) =>
      q.includes(c.countryName.uz.toLowerCase()) ||
      q.includes(c.countryName.ru.toLowerCase()) ||
      q.includes(c.countryName.en.toLowerCase()) ||
      matchesAny(q, TOUR_ALIASES[c.id] ?? [])
  );

  const matchedVisa = VISA_DESTINATIONS.find(
    (v) =>
      q.includes(v.countryName.uz.toLowerCase()) ||
      q.includes(v.countryName.ru.toLowerCase()) ||
      q.includes(v.countryName.en.toLowerCase()) ||
      q.includes(v.id.replace('-', ' ')) ||
      matchesAny(q, VISA_ALIASES[v.id] ?? [])
  );

  // Overlapping country (e.g. Georgia, Azerbaijan, Thailand, Vietnam, Indonesia/Bali) when user asks generally
  if (matchedPkg && matchedVisa && !hasVisaKeyword && !hasPackageKeyword) {
    const byLang: Record<LanguageCode, AssistantReply> = {
      uz: {
        text: `${matchedPkg.countryName.uz} bo'yicha bizda ham tayyor tur paket (Admin: Abdurahmon, ${ADMIN_CONTACTS.tourPackages.displayPhone}), ham viza xizmati (Admin: Umar, ${ADMIN_CONTACTS.visa.displayPhone}) mavjud. Qaysi biri kerak?`,
        actions: [
          { label: 'Tur menyusini ochish', actionType: 'openTourPackages' },
          { label: 'Viza menyusini ochish', actionType: 'openVisaMenu' },
          {
            label: "Ariza to'ldirish",
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 0,
              note: `${matchedPkg.countryName.uz} bo'yicha tur paket va viza narxlarini bilmoqchiman.`,
            },
          },
        ],
      },
      ru: {
        text: `По направлению «${matchedPkg.countryName.ru}» доступны и готовые турпакеты (Админ Абдурахмон, ${ADMIN_CONTACTS.tourPackages.displayPhone}), и оформление визы (Админ Умар, ${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'Открыть турпакеты', actionType: 'openTourPackages' },
          { label: 'Открыть визы (21)', actionType: 'openVisaMenu' },
          {
            label: 'Заполнить заявку',
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 0,
              note: `${matchedPkg.countryName.ru}: интересует турпакет и виза.`,
            },
          },
        ],
      },
      en: {
        text: `For ${matchedPkg.countryName.en}, we offer both Tour Packages (Admin Abdurahmon, ${ADMIN_CONTACTS.tourPackages.displayPhone}) and Visa processing (Admin Umar, ${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'Open Tour Packages', actionType: 'openTourPackages' },
          { label: 'Open Visa Menu', actionType: 'openVisaMenu' },
          {
            label: 'Prefill Inquiry',
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 0,
              note: `${matchedPkg.countryName.en}: tour package and visa inquiry.`,
            },
          },
        ],
      },
      ar: {
        text: `بالنسبة لوجهة ${matchedPkg.countryName.ar}، نوفر الباقات السياحية (المسؤول عبد الرحمن) وخدمات التأشيرة (المسؤول عمر).`,
        actions: [
          { label: 'قائمة الباقات', actionType: 'openTourPackages' },
          { label: 'قائمة التأشيرات', actionType: 'openVisaMenu' },
        ],
      },
    };
    return byLang[lang];
  }

  // Specific Tour Package country OR generic package request
  if ((matchedPkg && !hasVisaKeyword) || (hasPackageKeyword && !hasVisaKeyword)) {
    const byLang: Record<LanguageCode, AssistantReply> = {
      uz: {
        text: matchedPkg
          ? `${matchedPkg.countryName.uz} (${matchedPkg.highlightsLabel.uz}): ${matchedPkg.shortDescription.uz} Toshkent va Andijondan jo'nash mavjud. Tour paket admini — Abdurahmon (${ADMIN_CONTACTS.tourPackages.displayPhone}).`
          : `Xalqaro tur paketlar menyusida 12 ta davlat mavjud (Malayziya, Tailand, Bali, Vetnam, Maldiv, Yevropa, Xitoy, Qatar). Admin — Abdurahmon (${ADMIN_CONTACTS.tourPackages.displayPhone}).`,
        actions: [
          { label: '12 davlat tur menyusi', actionType: 'openTourPackages' },
          {
            label: "Ariza to'ldirish",
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 0,
              note: matchedPkg ? `${matchedPkg.countryName.uz} tur paketi bo'yicha.` : undefined,
            },
          },
          {
            label: `Admin (${ADMIN_CONTACTS.tourPackages.telegramHandle})`,
            href: ADMIN_CONTACTS.tourPackages.telegramUrl,
          },
        ],
      },
      ru: {
        text: matchedPkg
          ? `${matchedPkg.countryName.ru} (${matchedPkg.highlightsLabel.ru}): ${matchedPkg.shortDescription.ru} Админ по турпакетам — Абдурахмон (${ADMIN_CONTACTS.tourPackages.displayPhone}).`
          : `В меню турпакетов доступно 12 стран (Малайзия, Таиланд, Бали, Вьетнам, Мальдивы, Европа, Китай, Катар) с вылетом из Ташкента и Андижана. Админ — Абдурахмон (${ADMIN_CONTACTS.tourPackages.displayPhone}).`,
        actions: [
          { label: 'Меню турпакетов (12)', actionType: 'openTourPackages' },
          {
            label: 'Заполнить заявку',
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 0,
              note: matchedPkg ? `Турпакет: ${matchedPkg.countryName.ru}` : undefined,
            },
          },
          {
            label: `Telegram (${ADMIN_CONTACTS.tourPackages.telegramHandle})`,
            href: ADMIN_CONTACTS.tourPackages.telegramUrl,
          },
        ],
      },
      en: {
        text: matchedPkg
          ? `${matchedPkg.countryName.en} (${matchedPkg.highlightsLabel.en}): ${matchedPkg.shortDescription.en} Tour Packages Admin: Abdurahmon (${ADMIN_CONTACTS.tourPackages.displayPhone}).`
          : `Explore 12 tour package countries including Malaysia, Thailand, Bali, Vietnam, Maldives, Europe, China, and Qatar departing Tashkent & Andijan. Admin: Abdurahmon (${ADMIN_CONTACTS.tourPackages.displayPhone}).`,
        actions: [
          { label: 'Open 12-Country Menu', actionType: 'openTourPackages' },
          {
            label: 'Prefill Inquiry',
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 0,
              note: matchedPkg ? `Tour package: ${matchedPkg.countryName.en}` : undefined,
            },
          },
          {
            label: `Telegram (${ADMIN_CONTACTS.tourPackages.telegramHandle})`,
            href: ADMIN_CONTACTS.tourPackages.telegramUrl,
          },
        ],
      },
      ar: {
        text: matchedPkg
          ? `${matchedPkg.countryName.ar}: ${matchedPkg.shortDescription.ar} مسؤول الباقات: عبد الرحمن (${ADMIN_CONTACTS.tourPackages.displayPhone}).`
          : `تتوفر باقات سياحية إلى 12 دولة انطلاقاً من طشقند وأنديجان. المسؤول: عبد الرحمن (${ADMIN_CONTACTS.tourPackages.displayPhone}).`,
        actions: [
          { label: 'قائمة الباقات (12 دولة)', actionType: 'openTourPackages' },
          {
            label: `تيليغرام (${ADMIN_CONTACTS.tourPackages.telegramHandle})`,
            href: ADMIN_CONTACTS.tourPackages.telegramUrl,
          },
        ],
      },
    };
    return byLang[lang];
  }

  // 4. Specific Visa country OR generic visa question
  if (matchedVisa || hasVisaKeyword) {
    const byLang: Record<LanguageCode, AssistantReply> = {
      uz: {
        text: matchedVisa
          ? `${matchedVisa.countryName.uz}: ${matchedVisa.shortDescription.uz} Viza bo'yicha mas'ul admin — Umar (${ADMIN_CONTACTS.visa.displayPhone}).`
          : `Biz 21 ta davlat (Shri Lanka, Gruziya, Tojikiston, Ozarbayjon, Rossiya, Tailand, Misr, Saudia, Hindiston, Indoneziya, Madagaskar va boshqalar) uchun viza xizmati ko'rsatamiz. Admin — Umar (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: '21 davlat viza menyusi', actionType: 'openVisaMenu' },
          {
            label: "Viza so'rovi",
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 4,
              note: matchedVisa ? `${matchedVisa.countryName.uz} vizasi bo'yicha.` : undefined,
            },
          },
          {
            label: `Viza Admin (${ADMIN_CONTACTS.visa.telegramHandle})`,
            href: ADMIN_CONTACTS.visa.telegramUrl,
          },
          { label: '@GrandTuran_visa', href: TELEGRAM_OFFER_LINKS.visaChannel },
        ],
      },
      ru: {
        text: matchedVisa
          ? `${matchedVisa.countryName.ru}: ${matchedVisa.shortDescription.ru} Визовый админ — Умар (${ADMIN_CONTACTS.visa.displayPhone}).`
          : `Мы оформляем визы в 21 страну (Шри-Ланка, Грузия, Таджикистан, Азербайджан, Россия, Таиланд, Египет, Индонезия, Мадагаскар и др.). Админ — Умар (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'Меню виз (21 страна)', actionType: 'openVisaMenu' },
          {
            label: 'Заявка на визу',
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 4,
              note: matchedVisa ? `Виза: ${matchedVisa.countryName.ru}` : undefined,
            },
          },
          {
            label: `Визовый админ (${ADMIN_CONTACTS.visa.telegramHandle})`,
            href: ADMIN_CONTACTS.visa.telegramUrl,
          },
        ],
      },
      en: {
        text: matchedVisa
          ? `${matchedVisa.countryName.en}: ${matchedVisa.shortDescription.en} Visa Admin: Umar (${ADMIN_CONTACTS.visa.displayPhone}).`
          : `We provide visa support for 21 countries (Sri Lanka, Georgia, Tajikistan, Azerbaijan, Russia, Thailand, Egypt, Indonesia, Madagascar, and more). Visa Admin: Umar (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'Open 21-Visa Menu', actionType: 'openVisaMenu' },
          {
            label: 'Prefill Visa Inquiry',
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 4,
              note: matchedVisa ? `Visa inquiry: ${matchedVisa.countryName.en}` : undefined,
            },
          },
          {
            label: `Visa Admin (${ADMIN_CONTACTS.visa.telegramHandle})`,
            href: ADMIN_CONTACTS.visa.telegramUrl,
          },
        ],
      },
      ar: {
        text: matchedVisa
          ? `${matchedVisa.countryName.ar}: ${matchedVisa.shortDescription.ar} مسؤول التأشيرات: عمر (${ADMIN_CONTACTS.visa.displayPhone}).`
          : `نقدم خدمات التأشيرات لـ 21 دولة تشمل سريلانكا وجورجيا وتايلاند ومصر وإندونيسيا ومدغشقر. المسؤول: عمر (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'قائمة 21 تأشيرة', actionType: 'openVisaMenu' },
          {
            label: `مسؤول التأشيرات (${ADMIN_CONTACTS.visa.telegramHandle})`,
            href: ADMIN_CONTACTS.visa.telegramUrl,
          },
        ],
      },
    };
    return byLang[lang];
  }

  // 5. Pricing questions
  const isPricingQuery = matchesAny(q, [
    'narx',
    'qancha',
    'necha',
    'pul',
    'arzon',
    'cost',
    'price',
    'how much',
    'цена',
    'сколько',
    'стоим',
    'سعر',
    'كم',
  ]);
  if (isPricingQuery) {
    const byLang: Record<LanguageCode, AssistantReply> = {
      uz: {
        text: "Narxlar tanlangan sana, mehmonxona toifasi va jo'nash shahriga (Toshkent yoki Andijon) qarab hisoblanadi. Aniq narxni olish uchun quyida yo'nalish menyusini oching yoki murojaat formasini yuboring.",
        actions: [
          { label: 'Tur paketlar (12 davlat)', actionType: 'openTourPackages' },
          { label: '21 davlat viza menyusi', actionType: 'openVisaMenu' },
          {
            label: "Narx so'rash (Forma)",
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 0,
              note: "Sayohat sanalari bo'yicha aniq narxni bilmoqchiman.",
            },
          },
        ],
      },
      ru: {
        text: 'Стоимость зависит от дат вылета, категории отеля и города вылета (Ташкент или Андижан). Откройте нужный раздел или отправьте заявку профильному админу для точного расчёта.',
        actions: [
          { label: 'Турпакеты (12 стран)', actionType: 'openTourPackages' },
          { label: 'Меню виз (21)', actionType: 'openVisaMenu' },
          { label: 'Запросить расчёт', actionType: 'scrollToContact' },
        ],
      },
      en: {
        text: 'Final pricing depends on travel dates, hotel tier, and departure city (Tashkent or Andijan). Open the relevant menu or submit the inquiry form for an exact quote.',
        actions: [
          { label: '12 Tour Packages', actionType: 'openTourPackages' },
          { label: '21 Visa Countries', actionType: 'openVisaMenu' },
          { label: 'Request Quote', actionType: 'scrollToContact' },
        ],
      },
      ar: {
        text: 'تعتمد الأسعار على تواريخ السفر وفئة الفندق ومدينة المغادرة (طشقند أو أنديجان). أرسل استفسارك للحصول على عرض سعر دقيق.',
        actions: [
          { label: 'الباقات السياحية', actionType: 'openTourPackages' },
          { label: 'نموذج الطلب', actionType: 'scrollToContact' },
        ],
      },
    };
    return byLang[lang];
  }

  // 6. Departures / Flights / Aviakassa
  const isFlightQuery = matchesAny(q, [
    'toshkent',
    'andijon',
    'uchish',
    'qayerdan',
    'reys',
    'bilet',
    'avia',
    'flight',
    'ticket',
    'вылет',
    'билет',
    'авиа',
    'ташкент',
    'андижан',
    'طيران',
    'تذاكر',
  ]);
  if (isFlightQuery) {
    const byLang: Record<LanguageCode, AssistantReply> = {
      uz: {
        text: `Asosiy jo'nash shaharlari — Toshkent va Andijon. Xalqaro aviaqatnovlar va chiptalar yangiliklari rasmiy aviakassa kanalimizda (@Aviakassa_GrandTuran) e'lon qilinadi.`,
        actions: [
          { label: 'Aviakassa (@Aviakassa_GrandTuran)', href: TELEGRAM_OFFER_LINKS.aviaAndUzbekistan },
          {
            label: "Aviabilet so'rovi",
            actionType: 'prefillForm',
            prefillForm: {
              destinationIndex: 5,
              note: "Toshkent / Andijondan aviabilet narxlari kerak.",
            },
          },
          { label: '12 davlat tur menyusi', actionType: 'openTourPackages' },
        ],
      },
      ru: {
        text: 'Основные вылеты — из Ташкента и Андижана. Актуальные рейсы и авиабилеты публикуются в канале @Aviakassa_GrandTuran.',
        actions: [
          { label: '@Aviakassa_GrandTuran', href: TELEGRAM_OFFER_LINKS.aviaAndUzbekistan },
          {
            label: 'Запрос по билетам',
            actionType: 'prefillForm',
            prefillForm: { destinationIndex: 5 },
          },
        ],
      },
      en: {
        text: 'Primary departures operate from Tashkent and Andijan. Flight schedules and tickets are updated on @Aviakassa_GrandTuran.',
        actions: [
          { label: '@Aviakassa_GrandTuran', href: TELEGRAM_OFFER_LINKS.aviaAndUzbekistan },
          {
            label: 'Flight Inquiry',
            actionType: 'prefillForm',
            prefillForm: { destinationIndex: 5 },
          },
        ],
      },
      ar: {
        text: 'تنطلق الرحلات الرئيسية من طشقند وأنديجان، وتُنشر التذاكر والرحلات على قناة @Aviakassa_GrandTuran.',
        actions: [
          { label: '@Aviakassa_GrandTuran', href: TELEGRAM_OFFER_LINKS.aviaAndUzbekistan },
          { label: 'نموذج الطلب', actionType: 'scrollToContact' },
        ],
      },
    };
    return byLang[lang];
  }

  // 7. Contacts / Admins / Telegram Channels
  const isContactQuery = matchesAny(q, [
    'telefon',
    'raqam',
    'admin',
    'telegram',
    'instagram',
    'kanal',
    "bog'lan",
    'boglan',
    'контакт',
    'телефон',
    'номер',
    'админ',
    'contact',
    'phone',
    'dasturchi',
    'developer',
    'تواصل',
    'رقم',
  ]);
  if (isContactQuery) {
    const byLang: Record<LanguageCode, AssistantReply> = {
      uz: {
        text: `Adminlarimiz: Tur paketlar — Abdurahmon (${ADMIN_CONTACTS.tourPackages.displayPhone}), Turkiya & Dubay — Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}), Misr — Shamsiddin (${ADMIN_CONTACTS.egypt.displayPhone}), Viza — Umar (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: `Abdurahmon (${ADMIN_CONTACTS.tourPackages.telegramHandle})`, href: ADMIN_CONTACTS.tourPackages.telegramUrl },
          { label: `Mutasim (${ADMIN_CONTACTS.turkeyDubai.telegramHandle})`, href: ADMIN_CONTACTS.turkeyDubai.telegramUrl },
          { label: `Shamsiddin (${ADMIN_CONTACTS.egypt.telegramHandle})`, href: ADMIN_CONTACTS.egypt.telegramUrl },
          { label: `Umar (${ADMIN_CONTACTS.visa.telegramHandle})`, href: ADMIN_CONTACTS.visa.telegramUrl },
        ],
      },
      ru: {
        text: `Наши профильные админы: Турпакеты — Абдурахмон (${ADMIN_CONTACTS.tourPackages.displayPhone}), Турция/Дубай — Мутасим (${ADMIN_CONTACTS.turkeyDubai.displayPhone}), Египет — Шамсиддин (${ADMIN_CONTACTS.egypt.displayPhone}), Визы — Умар (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'Форма заявки', actionType: 'scrollToContact' },
          { label: '@grandturan_tour', href: TELEGRAM_OFFER_LINKS.internationalTravel },
          { label: '@GrandTuran_visa', href: TELEGRAM_OFFER_LINKS.visaChannel },
        ],
      },
      en: {
        text: `Specialist Admins: Tour Packages — Abdurahmon (${ADMIN_CONTACTS.tourPackages.displayPhone}), Turkey/Dubai — Mutasim (${ADMIN_CONTACTS.turkeyDubai.displayPhone}), Egypt — Shamsiddin (${ADMIN_CONTACTS.egypt.displayPhone}), Visas — Umar (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'Inquiry Form', actionType: 'scrollToContact' },
          { label: '@grandturan_tour', href: TELEGRAM_OFFER_LINKS.internationalTravel },
          { label: '@GrandTuran_visa', href: TELEGRAM_OFFER_LINKS.visaChannel },
        ],
      },
      ar: {
        text: `مسؤولو الأقسام: الباقات — عبد الرحمن (${ADMIN_CONTACTS.tourPackages.displayPhone})، تركيا ودبي — معتصم (${ADMIN_CONTACTS.turkeyDubai.displayPhone})، مصر — شمس الدين (${ADMIN_CONTACTS.egypt.displayPhone})، التأشيرات — عمر (${ADMIN_CONTACTS.visa.displayPhone}).`,
        actions: [
          { label: 'نموذج التواصل', actionType: 'scrollToContact' },
          { label: '@grandturan_tour', href: TELEGRAM_OFFER_LINKS.internationalTravel },
        ],
      },
    };
    return byLang[lang];
  }

  // Fallback friendly guidance
  const fallback: Record<LanguageCode, AssistantReply> = {
    uz: {
      text: "Savolingiz bo'yicha tegishli bo'limni tanlang: Tur paketlar (12 davlat), Turkiya/Dubay, Misr (Viza & Qohira chaqiruv) yoki 21 ta davlat viza menyusi.",
      actions: [
        { label: 'Tur paketlar (12 davlat)', actionType: 'openTourPackages' },
        { label: '21 davlat viza menyusi', actionType: 'openVisaMenu' },
        { label: 'Misr va Qohira menyusi', actionType: 'openEgyptMenu' },
        { label: 'Murojaat formasi', actionType: 'scrollToContact' },
      ],
    },
    ru: {
      text: 'Выберите интересующий раздел: Турпакеты (12 стран), Турция/Дубай, Египет (виза и приглашение) или меню виз (21 страна).',
      actions: [
        { label: 'Турпакеты (12 стран)', actionType: 'openTourPackages' },
        { label: 'Визовое меню (21)', actionType: 'openVisaMenu' },
        { label: 'Меню Египта', actionType: 'openEgyptMenu' },
        { label: 'Форма заявки', actionType: 'scrollToContact' },
      ],
    },
    en: {
      text: 'Select the service you need: 12 Tour Package Countries, Turkey/Dubai, Egypt & Cairo Invitations, or 21-Country Visas.',
      actions: [
        { label: '12 Tour Packages', actionType: 'openTourPackages' },
        { label: '21-Country Visa Menu', actionType: 'openVisaMenu' },
        { label: 'Egypt Menu', actionType: 'openEgyptMenu' },
        { label: 'Inquiry Form', actionType: 'scrollToContact' },
      ],
    },
    ar: {
      text: 'اختر القسم المطلوب: الباقات السياحية (12 دولة)، تركيا ودبي، مصر ودعوة القاهرة، أو التأشيرات (21 دولة).',
      actions: [
        { label: 'الباقات السياحية', actionType: 'openTourPackages' },
        { label: 'قائمة التأشيرات', actionType: 'openVisaMenu' },
        { label: 'نموذج التواصل', actionType: 'scrollToContact' },
      ],
    },
  };
  return fallback[lang];
}
