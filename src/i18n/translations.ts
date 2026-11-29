import { LanguageCode, TourPackageRegionFilter } from '../types/travel';

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
    languageName: string;
  };
  nav: {
    home: string;
    tours: string;
    offers: string;
    visa: string;
    about: string;
    reviews: string;
    contact: string;
    contactAdmin: string;
    openMenu: string;
    closeMenu: string;
    themeLight: string;
    themeDark: string;
    themeSpace: string;
    themeEditTitle: string;
    customBgLabel: string;
    resetBgButton: string;
    switchThemeAria: string;
    languageAria: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    departuresLabel: string;
    departuresValue: string;
    channelsLabel: string;
    channelsValue: string;
    assistanceLabel: string;
    assistanceValue: string;
  };
  tours: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    searchLabel: string;
    countryLabel: string;
    categoryLabel: string;
    allCountries: string;
    allCategories: string;
    countryOptions: {
      multi: string;
      turkey: string;
      uae: string;
      egypt: string;
    };
    categoryOptions: {
      packages: string;
      turkey: string;
      dubai: string;
      egypt: string;
    };
    departuresPrefix: string;
    priceUnavailable: string;
    viewDetails: string;
    openMenuCta: string;
    contactAdmin: string;
    resetFilters: string;
    emptyTitle: string;
    emptyBody: string;
    modalTitleSuffix: string;
    modalClose: string;
    modalVerifiedNote: string;
    modalPriceTitle: string;
    modalDeparturesTitle: string;
  };
  tourPackagesModal: {
    badge: string;
    title: string;
    subtitle: string;
    adminTitle: string;
    contactAdminButton: string;
    formButton: string;
    closeButton: string;
    regionTabs: Array<{ id: TourPackageRegionFilter; label: string }>;
  };
  egyptModal: {
    badge: string;
    title: string;
    subtitle: string;
    adminTitle: string;
    contactAdminButton: string;
    formButton: string;
    closeButton: string;
  };
  offers: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    internationalLabel: string;
    internationalTitle: string;
    internationalBody: string;
    internationalCta: string;
    uzbekistanLabel: string;
    uzbekistanTitle: string;
    uzbekistanBody: string;
    uzbekistanCta: string;
  };
  experience: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cta: string;
  };
  visa: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    openSeparateMenuButton: string;
    menuTitle: string;
    menuSubtitle: string;
    adminTitle: string;
    telegramChannelLabel: string;
    contactAdminButton: string;
    formButton: string;
    closeMenuButton: string;
    verifiedNote: string;
  };
  about: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    maps: {
      sectionTitle: string;
      googleTitle: string;
      googleSubtitle: string;
      googleAndijonLabel: string;
      googleToshkentNote: string;
      yandexTitle: string;
      yandexAndijonLabel: string;
      yandexToshkentLabel: string;
      openMapAction: string;
    };
    items: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  reviews: {
    sectionLabel: string;
    heading: string;
    subheading: string;
  };
  booking: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    directCallTitle: string;
    tourPackagesAdminLabel: string;
    turkeyDubaiAdminLabel: string;
    egyptAdminLabel: string;
    visaAdminLabel: string;
    developerLabel: string;
    routedAdminPrefix: string;
    formTitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    destinationOptions: string[];
    travelersLabel: string;
    dateLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    validation: {
      fullNameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      destinationRequired: string;
      travelersInvalid: string;
    };
    previewTitle: string;
    previewNotice: string;
    openTelegramButton: string;
    copyMessageButton: string;
    copiedFeedback: string;
    editInquiryButton: string;
  };
  newsletter: {
    heading: string;
    subheading: string;
    emailPlaceholder: string;
    emailLabel: string;
    submitButton: string;
    invalidEmail: string;
    readyNotice: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    destinationsTitle: string;
    contactTitle: string;
    channelsTitle: string;
    copyrightSuffix: string;
    privacy: string;
    terms: string;
    legalNotice: string;
    legalModalClose: string;
    privacyBody: string;
    termsBody: string;
    legalBody: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  uz: {
    meta: {
      pageTitle: 'Grand Turan Travel & Tour — Tur paketlar, Turkiya, Dubay, Misr va Viza xizmatlari',
      languageName: "O'zbekcha",
    },
    nav: {
      home: 'Bosh sahifa',
      tours: 'Turlar',
      offers: 'Maxsus takliflar',
      visa: 'Viza',
      about: 'Biz haqimizda',
      reviews: 'Sharhlar',
      contact: "Bog'lanish",
      contactAdmin: "Admin bilan bog'lanish",
      openMenu: 'Menyuni ochish',
      closeMenu: 'Menyuni yopish',
      themeLight: "Yorug'",
      themeDark: "Qorong'u",
      themeSpace: 'Fazo',
      themeEditTitle: 'Edit · Ko‘rinish',
      customBgLabel: 'Sayt orqa fon rangi',
      resetBgButton: 'Asl holat',
      switchThemeAria: "Ko'rinish va rangni sozlash",
      languageAria: 'Tilni tanlash',
    },
    hero: {
      eyebrow: 'GRAND TURAN · TRAVEL & TOUR',
      headline: 'Grand Turan bilan dunyoni kashf eting',
      subheadline:
        "Tur paketlar, Turkiya, Dubay va Misr yo'nalishlari, Qohiraga chaqiruv qog'ozi hamda 21 davlat uchun viza xizmatlari bir joyda.",
      primaryCta: "Turlarni ko'rish",
      secondaryCta: "Admin bilan bog'lanish",
      departuresLabel: "Jo'nash shaharlari",
      departuresValue: 'Toshkent · Andijon',
      channelsLabel: 'Tezkor aloqa',
      channelsValue: 'Telefon · Telegram',
      assistanceLabel: "Asosiy yo'nalishlar",
      assistanceValue: 'Tur paketlar · Turkiya · Dubay · Misr · 21 Viza',
    },
    tours: {
      sectionLabel: 'Sayohat katalogi',
      heading: "Tavsiya etilgan yo'nalishlar",
      subheading:
        "12 ta davlat bo'ylab tur paketlar, Turkiya, Dubay hamda Misr (viza va Qohira chaqiruv qog'ozi) yo'nalishlari bilan tanishing.",
      searchPlaceholder: 'Manzil yoki shaharni qidiring...',
      searchLabel: 'Manzil qidirish',
      countryLabel: 'Davlat',
      categoryLabel: 'Tur toifasi',
      allCountries: 'Barcha davlatlar',
      allCategories: 'Barcha toifalar',
      countryOptions: {
        multi: '12+ Davlat (Tur paketlar)',
        turkey: 'Turkiya',
        uae: 'BAA (Dubay)',
        egypt: 'Misr',
      },
      categoryOptions: {
        packages: 'Tur paketlar (12+ davlat)',
        turkey: 'Turkiya turlari',
        dubai: 'Dubay turlari',
        egypt: 'Misr va Qohira',
      },
      departuresPrefix: "Jo'nash",
      priceUnavailable: "Narx uchun biz bilan bog'laning",
      viewDetails: 'Batafsil',
      openMenuCta: 'Menyuni ochish',
      contactAdmin: "Admin bilan bog'lanish",
      resetFilters: 'Filtrlarni tozalash',
      emptyTitle: "Mos yo'nalish topilmadi",
      emptyBody: "Qidiruv so'zingiz yoki filtrlaringizni o'zgartirib qayta urinib ko'ring.",
      modalTitleSuffix: 'Tafsilotlar',
      modalClose: 'Yopish',
      modalVerifiedNote:
        "Ushbu sahifada faqat tasdiqlangan ma'lumotlar keltirilgan. Parvozlar, sanalar va shartlar bo'yicha mas'ul administratorimiz to'g'ridan-to'g'ri ma'lumot beradi.",
      modalPriceTitle: 'Narx va shartlar',
      modalDeparturesTitle: "Jo'nash shaharlari",
    },
    tourPackagesModal: {
      badge: '12 TA XALQARO DAVLAT',
      title: 'Xalqaro tur paketlar menyusi',
      subtitle:
        "Mintaqani tanlang, yo'nalishlar bilan tanishing va safar bo'yicha Tour paketlar admini bilan to'g'ridan-to'g'ri bog'laning.",
      adminTitle: 'Tour paketlar uchun Admin · Abdurahmon',
      contactAdminButton: 'Telegram orqali yozish',
      formButton: 'Ariza formasi',
      closeButton: 'Yopish',
      regionTabs: [
        { id: 'all', label: 'Barchasi (12)' },
        { id: 'southeast-asia', label: 'Janubi-Sharqiy Osiyo' },
        { id: 'islands', label: 'Tropik orollar' },
        { id: 'caucasus', label: 'Kavkaz' },
        { id: 'europe', label: 'Yevropa' },
        { id: 'east-asia', label: 'Sharqiy Osiyo' },
        { id: 'middle-east', label: 'Yaqin Sharq' },
      ],
    },
    egyptModal: {
      badge: 'MISR VA QOHIRA XIZMATLARI',
      title: "Misr sayohatlari, viza va Qohiraga chaqiruv qog'ozi",
      subtitle:
        "Misr yo'nalishidagi barcha xizmatlar — dam olish turlari, stiker va e-Visa hamda Qohiraga rasmiy chaqiruv qog'ozi.",
      adminTitle: 'Misr bo‘yicha Admin · Shamsiddin',
      contactAdminButton: "Admin bilan bog'lanish",
      formButton: 'Ariza formasi',
      closeButton: 'Yopish',
    },
    offers: {
      sectionLabel: 'Maxsus takliflar',
      heading: 'Maxsus takliflar',
      subheading: "Rasmiy Telegram kanallarimiz — turlar, aviaqatnovlar va yangiliklar",
      internationalLabel: 'Xalqaro turlar kanali',
      internationalTitle: 'Xalqaro sayohatlar',
      internationalBody:
        "Xorijiy davlatlarga tur paketlar, yangi marshrutlar va mavsumiy takliflar uchun rasmiy kanalimiz.",
      internationalCta: "Telegramda ko'rish",
      uzbekistanLabel: "Avia va O'zbekiston turlari",
      uzbekistanTitle: "O'zbekiston bo'ylab turlar va Aviakassa",
      uzbekistanBody:
        "Aviachiptalar, qulay parvoz sanalari va O'zbekiston bo'ylab turlar uchun rasmiy Aviakassa kanalimiz.",
      uzbekistanCta: "Telegramda ko'rish",
    },
    experience: {
      eyebrow: 'GRAND TURAN TAJRIBASI',
      heading: 'Grand Turan bilan sifatli va ishonchli xizmatlar',
      subheading:
        "Har bir yo'nalish bo'yicha alohida mutaxassis admin, shaffof muloqot va puxta safar rejalashtirish ko'magi.",
      cta: "Admin bilan bog'lanish",
    },
    visa: {
      sectionLabel: "Viza bo'limi · 21 ta davlat",
      heading: 'Xalqaro viza xizmatlari',
      subheading:
        "Shri Lanka, Gruziya, Tailand va yana 18 ta davlat uchun viza tayyorlash. To'liq ro'yxatni ko'rish uchun viza menyusini oching.",
      openSeparateMenuButton: 'Barcha 21 ta vizani ochish',
      menuTitle: 'Viza xizmatlari menyusi (21 davlat)',
      menuSubtitle:
        "Barcha 21 ta davlat bo'yicha viza turlari bilan tanishing va menyu oxiridagi Viza adminimiz bilan bevosita bog'laning.",
      adminTitle: 'Viza bo‘yicha Admin · Umar',
      telegramChannelLabel: 'Viza Telegram kanali',
      contactAdminButton: "Admin bilan bog'lanish",
      formButton: 'Ariza formasi',
      closeMenuButton: 'Yopish',
      verifiedNote:
        "Viza talablari, hujjatlar ro'yxati va muddatlar bo'yicha yakuniy ma'lumot Viza adminimiz Umar tomonidan tasdiqlanadi.",
    },
    about: {
      sectionLabel: 'Biz haqimizda',
      heading: 'Nima uchun Grand Turan?',
      subheading:
        "Sayohat rejalashtirish jarayonining har bir bosqichida sizga qulay va tushunarli xizmat ko'rsatamiz.",
      maps: {
        sectionTitle: 'Ofis manzillarimiz',
        googleTitle: 'Google Karta',
        googleSubtitle: "Andijon ofis joylashuvini ko'rish uchun bosing",
        googleAndijonLabel: 'Andijon ofis joylashuvi',
        googleToshkentNote: "Toshkent ofisi Google Kartada mavjud emas — Yandex Map'dan foydalaning.",
        yandexTitle: 'Yandex Map',
        yandexAndijonLabel: 'Andijon ofis lokatsiyasi',
        yandexToshkentLabel: 'Toshkent ofis lokatsiyasi',
        openMapAction: 'Xaritada ochish',
      },
      items: [
        {
          number: '01',
          title: 'Shaxsiy sayohat yordami',
          description:
            "Har bir mijozning istaklari, jo'nash shahri va jadvaliga mos yo'nalish tanlashda individual maslahat beramiz.",
        },
        {
          number: '02',
          title: '12+ davlatga tur paketlar',
          description:
            "Turkiya, Dubay, Misr, Malayziya, Tailand, Bali, Maldiv va Yevropa bo'ylab turlarni muvofiqlashtiramiz.",
        },
        {
          number: '03',
          title: '21 davlat uchun viza maslahati',
          description:
            "Shri Lanka, Gruziya, Tailand, Misr, Saudia, Indoneziya va boshqa davlatlar vizalarida ko'maklashamiz.",
        },
        {
          number: '04',
          title: "Safarni rejalashtirish ko'magi",
          description:
            "Toshkent va Andijondan jo'nash bo'yicha qulay vaqtlarni muvofiqlashtirishda yordam beramiz.",
        },
        {
          number: '05',
          title: 'Misr va Qohira yo‘nalishi',
          description:
            "Misr vizasi hamda Qohiraga rasmiy chaqiruv qog'ozi bo'yicha alohida mutaxassis yordam beradi.",
        },
        {
          number: '06',
          title: "Yo'nalish bo'yicha alohida adminlar",
          description:
            "Tanlangan yo'nalishingizga qarab murojaatingiz to'g'ridan-to'g'ri mas'ul adminning Telegramiga boradi.",
        },
      ],
    },
    reviews: {
      sectionLabel: 'Mijozlar fikri',
      heading: 'Mijozlarimiz qoldirgan sharhlar',
      subheading: 'Mijozlarimizning Grand Turan xizmatlari haqidagi samimiy fikrlari.',
    },
    booking: {
      sectionLabel: 'Aloqa va Telegram murojaati',
      heading: "Telegram orqali murojaat va Adminlar",
      subheading:
        "Yo'nalishni tanlang — tizim sizni avtomatik ravishda shu bo'limga mas'ul administratorning Telegramiga yo'naltiradi.",
      directCallTitle: "To'g'ridan-to'g'ri telefonlar va yo'nalish adminlari",
      tourPackagesAdminLabel: 'Tour paketlar uchun Admin',
      turkeyDubaiAdminLabel: 'Turkiya va Dubay Admin',
      egyptAdminLabel: 'Misr Admin (Viza & Qohira)',
      visaAdminLabel: "Viza bo'yicha Admin",
      developerLabel: 'Dasturchi',
      routedAdminPrefix: "Tanlangan yo'nalish uchun mas'ul admin",
      formTitle: 'Telegram orqali murojaat shakli',
      fullNameLabel: 'Ism-sharifingiz',
      fullNamePlaceholder: 'Masalan: Azizbek Karimov',
      phoneLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 77 329-10-00',
      destinationLabel: "Sayohat yo'nalishi yoki xizmat",
      destinationPlaceholder: "Yo'nalishni tanlang",
      destinationOptions: [
        'Tur paketlar (12+ davlat)',
        "Turkiya bo'ylab sayohat",
        'Dubayga sayohatlar',
        "Misr (Sayohat, Viza, Qohiraga chaqiruv qog'ozi)",
        'Viza xizmatlari (21 davlat)',
        "Aviabilet va boshqa yo'nalishlar",
      ],
      travelersLabel: 'Sayohatchilar soni',
      dateLabel: 'Taxminiy sayohat sanasi',
      messageLabel: "Qo'shimcha xabar",
      messagePlaceholder: "Jo'nash shahri (Toshkent, Andijon) yoki savollaringizni yozing...",
      submitButton: 'Telegram xabarini tayyorlash',
      validation: {
        fullNameRequired: 'Kamida 2 ta harfdan iborat ism-sharif kiriting.',
        phoneRequired: 'Telefon raqamingizni kiriting.',
        phoneInvalid: "To'g'ri telefon raqamini kiriting (kamida 7 ta raqam).",
        destinationRequired: "Iltimos, yo'nalish yoki xizmat turini tanlang.",
        travelersInvalid: 'Sayohatchilar soni 1 dan 50 gacha butun son bo‘lishi kerak.',
      },
      previewTitle: 'Telegram uchun tayyorlangan xabar',
      previewNotice:
        "Quyidagi xabar tanlangan yo'nalish bo'yicha mas'ul adminning Telegramiga yuborish uchun tayyorlandi:",
      openTelegramButton: 'Admin Telegramiga yuborish',
      copyMessageButton: 'Matnni nusxalash',
      copiedFeedback: 'Nusxalandi',
      editInquiryButton: "Ma'lumotlarni tahrirlash",
    },
    newsletter: {
      heading: 'Sizning sayohatingiz shu yerdan boshlanadi',
      subheading:
        "Grand Turan bilan aloqada bo'ling va sayohat imkoniyatlaridan xabardor bo'ling.",
      emailPlaceholder: 'Email manzilingizni kiriting',
      emailLabel: 'Email manzil',
      submitButton: 'Tekshirish',
      invalidEmail: "Iltimos, to'g'ri email manzilini kiriting.",
      readyNotice: "Yangiliklarni hoziroq olish uchun rasmiy Telegram kanallarimizga qo'shiling:",
    },
    footer: {
      description:
        "Grand Turan Travel & Tour — 12+ davlatga tur paketlar, Turkiya, Dubay, Misr (viza va Qohiraga chaqiruv qog'ozi) hamda 21 davlat uchun viza xizmatlari.",
      navigationTitle: 'Sahifalar',
      destinationsTitle: "Yo'nalishlar",
      contactTitle: "Bog'lanish",
      channelsTitle: 'Rasmiy kanallar',
      copyrightSuffix: 'Grand Turan. Barcha huquqlar himoyalangan.',
      privacy: 'Maxfiylik siyosati',
      terms: 'Foydalanish shartlari',
      legalNotice: 'Huquqiy eslatma',
      legalModalClose: 'Yopish',
      privacyBody:
        "Grand Turan veb-sayti murojaatingizni tayyorlash uchun kiritilgan ma'lumotlarni faqat brauzeringizda shakllantiradi va tegishli administrator Telegramiga yuborishingiz uchun tayyorlaydi.",
      termsBody:
        "Ushbu veb-saytdagi barcha yo'nalish va viza tavsiflari umumiy ma'lumot sifatida taqdim etiladi. Yakuniy narxlar va shartlar administratorlar bilan to'g'ridan-to'g'ri muloqot orqali aniqlanadi.",
      legalBody:
        "Grand Turan Travel & Tour (grandturan.com). Rasmiy yo'nalish telefonlari: +998 77 329-10-00, +998 91 073-10-00, +998 77 393-57-57, +998 77 349-10-00.",
      backToTop: 'Yuqoriga qaytish',
    },
  },
  ru: {
    meta: {
      pageTitle: 'Grand Turan Travel & Tour — Турпакеты, Турция, Дубай, Египет и Визы (21 страна)',
      languageName: 'Русский',
    },
    nav: {
      home: 'Главная',
      tours: 'Туры',
      offers: 'Предложения',
      visa: 'Виза',
      about: 'О нас',
      reviews: 'Отзывы',
      contact: 'Контакты',
      contactAdmin: 'Связаться с админом',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      themeLight: 'Светлая',
      themeDark: 'Тёмная',
      themeSpace: 'Космос',
      themeEditTitle: 'Edit · Оформление',
      customBgLabel: 'Свой цвет фона сайта',
      resetBgButton: 'Сбросить',
      switchThemeAria: 'Настроить тему и цвет фона',
      languageAria: 'Выбрать язык',
    },
    hero: {
      eyebrow: 'GRAND TURAN · TRAVEL & TOUR',
      headline: 'Откройте мир вместе с Grand Turan',
      subheadline:
        'Международные турпакеты, Турция, Дубай, Египет (виза и приглашение в Каир) и визовая поддержка в 21 страну мира.',
      primaryCta: 'Смотреть туры',
      secondaryCta: 'Связаться с админом',
      departuresLabel: 'Города вылета',
      departuresValue: 'Ташкент · Андижан',
      channelsLabel: 'Быстрая связь',
      channelsValue: 'Телефон · Telegram',
      assistanceLabel: 'Основные направления',
      assistanceValue: 'Турпакеты · Турция · Дубай · Египет · 21 Виза',
    },
    tours: {
      sectionLabel: 'Каталог туров',
      heading: 'Основные направления',
      subheading:
        'Турпакеты в 12+ стран, Турция, Дубай и Египет (туры, виза и приглашение в Каир) с прямыми администраторами.',
      searchPlaceholder: 'Поиск по стране или городу вылета...',
      searchLabel: 'Поиск направления',
      countryLabel: 'Страна',
      categoryLabel: 'Категория',
      allCountries: 'Все страны',
      allCategories: 'Все категории',
      countryOptions: {
        multi: '12+ стран (Турпакеты)',
        turkey: 'Турция',
        uae: 'ОАЭ (Дубай)',
        egypt: 'Египет',
      },
      categoryOptions: {
        packages: 'Турпакеты (12+ стран)',
        turkey: 'Туры в Турцию',
        dubai: 'Туры в Дубай',
        egypt: 'Египет и Каир',
      },
      departuresPrefix: 'Вылет',
      priceUnavailable: 'Свяжитесь с нами для уточнения цены',
      viewDetails: 'Подробнее',
      openMenuCta: 'Открыть меню',
      contactAdmin: 'Связаться с админом',
      resetFilters: 'Сбросить фильтры',
      emptyTitle: 'Подходящих направлений не найдено',
      emptyBody: 'Попробуйте изменить поисковый запрос или сбросить фильтры.',
      modalTitleSuffix: 'Обзор направления',
      modalClose: 'Закрыть',
      modalVerifiedNote:
        'Здесь приведена проверенная информация. Актуальные тарифы, даты вылета и условия уточняются напрямую у профильного администратора.',
      modalPriceTitle: 'Стоимость и условия',
      modalDeparturesTitle: 'Города вылета',
    },
    tourPackagesModal: {
      badge: '12 МЕЖДУНАРОДНЫХ НАПРАВЛЕНИЙ',
      title: 'Меню международных турпакетов',
      subtitle:
        'Выберите регион, изучите 12 направлений и свяжитесь напрямую с администратором по турпакетам внизу меню.',
      adminTitle: 'Админ по турпакетам · Абдурахмон',
      contactAdminButton: 'Написать в Telegram',
      formButton: 'Форма заявки',
      closeButton: 'Закрыть',
      regionTabs: [
        { id: 'all', label: 'Все (12)' },
        { id: 'southeast-asia', label: 'Юго-Вост. Азия' },
        { id: 'islands', label: 'Острова' },
        { id: 'caucasus', label: 'Кавказ' },
        { id: 'europe', label: 'Европа' },
        { id: 'east-asia', label: 'Восточная Азия' },
        { id: 'middle-east', label: 'Ближний Восток' },
      ],
    },
    egyptModal: {
      badge: 'ЕГИПЕТ И КАИР',
      title: 'Туры в Египет, виза и приглашение в Каир',
      subtitle:
        'Полный спектр услуг по Египту: пляжный отдых и экскурсии, стикерная и e-Visa, а также оформление приглашения в Каир.',
      adminTitle: 'Админ по Египту · Шамсиддин',
      contactAdminButton: 'Связаться с админом',
      formButton: 'Форма заявки',
      closeButton: 'Закрыть',
    },
    offers: {
      sectionLabel: 'Специальные предложения',
      heading: 'Специальные предложения',
      subheading: 'Официальные Telegram-каналы для туров, авиабилетов и актуальных новостей',
      internationalLabel: 'Международные турпакеты',
      internationalTitle: 'Международные путешествия',
      internationalBody:
        'Официальный канал с подборками туров, сезонными маршрутами и горячими предложениями.',
      internationalCta: 'Открыть в Telegram',
      uzbekistanLabel: 'Авиакасса и туры по Узбекистану',
      uzbekistanTitle: 'Туры по Узбекистану и Авиакасса',
      uzbekistanBody:
        'Авиабилеты, расписание рейсов и туры по историческим городам Узбекистана.',
      uzbekistanCta: 'Открыть в Telegram',
    },
    experience: {
      eyebrow: 'СТАНДАРТ GRAND TURAN',
      heading: 'Качественный и надёжный сервис с Grand Turan',
      subheading:
        'Персональный специалист по каждому направлению, прозрачные условия и внимательное сопровождение.',
      cta: 'Связаться с админом',
    },
    visa: {
      sectionLabel: 'Визовый отдел · 21 страна',
      heading: 'Международные визовые услуги',
      subheading:
        'Шри-Ланка, Грузия, Таиланд и ещё 18 стран. Откройте визовое меню для просмотра полного списка.',
      openSeparateMenuButton: 'Открыть визовое меню (21 страна)',
      menuTitle: 'Меню визовых услуг (21 страна)',
      menuSubtitle:
        'Ознакомьтесь со всеми 21 странами и свяжитесь напрямую с нашим визовым администратором в нижней части меню.',
      adminTitle: 'Визовый админ · Умар',
      telegramChannelLabel: 'Telegram-канал по визам',
      contactAdminButton: 'Связаться с админом',
      formButton: 'Форма заявки',
      closeMenuButton: 'Закрыть',
      verifiedNote:
        'Актуальный перечень документов и сроки оформления подтверждает визовый администратор Умар.',
    },
    about: {
      sectionLabel: 'О компании',
      heading: 'Почему выбирают Grand Turan',
      subheading: 'Понятное и комфортное сопровождение на каждом этапе подготовки вашей поездки.',
      maps: {
        sectionTitle: 'Адреса наших офисов',
        googleTitle: 'Google Карты',
        googleSubtitle: 'Нажмите, чтобы открыть локацию офиса в Андижане',
        googleAndijonLabel: 'Локация офиса в Андижане',
        googleToshkentNote: 'Офис в Ташкенте доступен в Яндекс Картах ниже.',
        yandexTitle: 'Яндекс Карты',
        yandexAndijonLabel: 'Локация офиса в Андижане',
        yandexToshkentLabel: 'Локация офиса в Ташкенте',
        openMapAction: 'Открыть на карте',
      },
      items: [
        {
          number: '01',
          title: 'Персональный подбор',
          description: 'Индивидуальные рекомендации по датам, бюджету и городу вылета.',
        },
        {
          number: '02',
          title: 'Турпакеты в 12+ стран',
          description: 'Координация туров в Турцию, Дубай, Египет, Азию, Европу и на острова.',
        },
        {
          number: '03',
          title: 'Визы в 21 страну',
          description: 'Шри-Ланка, Грузия, Таиланд, Египет, Саудовская Аравия, Индонезия и другие.',
        },
        {
          number: '04',
          title: 'Вылеты из Ташкента и Андижана',
          description: 'Удобная стыковка и подбор оптимальных авиарейсов.',
        },
        {
          number: '05',
          title: 'Египет и приглашение в Каир',
          description: 'Отдельный специалист по визам в Египет и приглашениям в Каир.',
        },
        {
          number: '06',
          title: 'Прямые админы направлений',
          description: 'Форма автоматически направляет заявку нужному администратору в Telegram.',
        },
      ],
    },
    reviews: {
      sectionLabel: 'Отзывы клиентов',
      heading: 'Что говорят наши клиенты',
      subheading: 'Отзывы путешественников о сотрудничестве и отдыхе с Grand Turan.',
    },
    booking: {
      sectionLabel: 'Контакты и Telegram',
      heading: 'Обращение в Telegram и Администраторы',
      subheading:
        'Выберите направление — система автоматически направит ваше сообщение профильному администратору в Telegram.',
      directCallTitle: 'Прямые телефоны и администраторы направлений',
      tourPackagesAdminLabel: 'Админ по турпакетам',
      turkeyDubaiAdminLabel: 'Админ по Турции и Дубаю',
      egyptAdminLabel: 'Админ по Египту (Виза и Каир)',
      visaAdminLabel: 'Визовый админ',
      developerLabel: 'Разработчик',
      routedAdminPrefix: 'Ответственный администратор для выбранного направления',
      formTitle: 'Форма обращения в Telegram',
      fullNameLabel: 'Имя и фамилия',
      fullNamePlaceholder: 'Например: Азизбек Каримов',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 77 329-10-00',
      destinationLabel: 'Направление или услуга',
      destinationPlaceholder: 'Выберите направление',
      destinationOptions: [
        'Турпакеты (12+ стран)',
        'Путешествие по Турции',
        'Туры в Дубай',
        'Египет (Туры, Виза, Приглашение в Каир)',
        'Визовые услуги (21 страна)',
        'Авиабилеты и другие направления',
      ],
      travelersLabel: 'Количество путешественников',
      dateLabel: 'Предпочитаемая дата поездки',
      messageLabel: 'Дополнительное сообщение',
      messagePlaceholder: 'Укажите город вылета (Ташкент, Андижан) или ваши вопросы...',
      submitButton: 'Подготовить сообщение в Telegram',
      validation: {
        fullNameRequired: 'Введите имя и фамилию (минимум 2 символа).',
        phoneRequired: 'Укажите номер телефона.',
        phoneInvalid: 'Введите корректный номер телефона (минимум 7 цифр).',
        destinationRequired: 'Пожалуйста, выберите направление.',
        travelersInvalid: 'Количество путешественников должно быть от 1 до 50.',
      },
      previewTitle: 'Подготовленное сообщение для Telegram',
      previewNotice:
        'Сообщение готово к отправке в личный Telegram профильного администратора:',
      openTelegramButton: 'Отправить админу в Telegram',
      copyMessageButton: 'Скопировать текст',
      copiedFeedback: 'Скопировано',
      editInquiryButton: 'Изменить данные',
    },
    newsletter: {
      heading: 'Ваше путешествие начинается здесь',
      subheading: 'Оставайтесь на связи с Grand Turan и открывайте новые возможности для поездок.',
      emailPlaceholder: 'Введите ваш email',
      emailLabel: 'Адрес электронной почты',
      submitButton: 'Проверить',
      invalidEmail: 'Пожалуйста, введите корректный адрес электронной почты.',
      readyNotice: 'Подпишитесь на наши официальные Telegram-каналы:',
    },
    footer: {
      description:
        'Grand Turan Travel & Tour — турпакеты в 12+ стран, Турция, Дубай, Египет (виза и приглашение в Каир), а также визы в 21 страну.',
      navigationTitle: 'Навигация',
      destinationsTitle: 'Направления',
      contactTitle: 'Контакты',
      channelsTitle: 'Официальные каналы',
      copyrightSuffix: 'Grand Turan. Все права защищены.',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
      legalNotice: 'Правовая информация',
      legalModalClose: 'Закрыть',
      privacyBody:
        'Сайт формирует текст обращения локально в вашем браузере для отправки профильному администратору через Telegram.',
      termsBody:
        'Описания направлений носят информационный характер. Актуальная стоимость уточняется напрямую у администраторов Grand Turan.',
      legalBody:
        'Grand Turan Travel & Tour (grandturan.com). Телефоны отделов: +998 77 329-10-00, +998 91 073-10-00, +998 77 393-57-57, +998 77 349-10-00.',
      backToTop: 'Наверх',
    },
  },
  en: {
    meta: {
      pageTitle: 'Grand Turan Travel & Tour — Tour Packages, Turkey, Dubai, Egypt & 21 Visas',
      languageName: 'English',
    },
    nav: {
      home: 'Home',
      tours: 'Tours',
      offers: 'Special Offers',
      visa: 'Visa',
      about: 'About Us',
      reviews: 'Reviews',
      contact: 'Contact',
      contactAdmin: 'Contact Admin',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSpace: 'Space',
      themeEditTitle: 'Edit · Appearance',
      customBgLabel: 'Custom site background',
      resetBgButton: 'Reset',
      switchThemeAria: 'Customize theme and background',
      languageAria: 'Select language',
    },
    hero: {
      eyebrow: 'GRAND TURAN · TRAVEL & TOUR',
      headline: 'Discover the World with Grand Turan',
      subheadline:
        'International tour packages, Turkey, Dubai, and Egypt tours, Cairo invitation letters, and visa assistance across 21 countries.',
      primaryCta: 'Explore Tours',
      secondaryCta: 'Contact Admin',
      departuresLabel: 'Departure hubs',
      departuresValue: 'Tashkent · Andijan',
      channelsLabel: 'Direct channels',
      channelsValue: 'Phone · Telegram',
      assistanceLabel: 'Core services',
      assistanceValue: 'Tour Packages · Turkey · Dubai · Egypt · 21 Visas',
    },
    tours: {
      sectionLabel: 'Tour Catalogue',
      heading: 'Curated Travel Directions',
      subheading:
        '12-country international tour packages, Turkey, Dubai, and Egypt (tours, visa, and Cairo invitation letters) with dedicated specialists.',
      searchPlaceholder: 'Search by destination or departure city...',
      searchLabel: 'Search destinations',
      countryLabel: 'Destination',
      categoryLabel: 'Category',
      allCountries: 'All Destinations',
      allCategories: 'All Categories',
      countryOptions: {
        multi: '12+ Countries (Tour Packages)',
        turkey: 'Turkey',
        uae: 'UAE (Dubai)',
        egypt: 'Egypt',
      },
      categoryOptions: {
        packages: 'Tour Packages (12+ countries)',
        turkey: 'Turkey Tours',
        dubai: 'Dubai Tours',
        egypt: 'Egypt & Cairo',
      },
      departuresPrefix: 'Departures',
      priceUnavailable: 'Contact us for price',
      viewDetails: 'View Details',
      openMenuCta: 'Open Menu',
      contactAdmin: 'Contact Admin',
      resetFilters: 'Reset filters',
      emptyTitle: 'No matching tours found',
      emptyBody: 'Try adjusting your search keywords or clearing active filters.',
      modalTitleSuffix: 'Overview',
      modalClose: 'Close',
      modalVerifiedNote:
        'Only verified destination details are shown here. Pricing, flight schedules, and requirements are confirmed directly by our department administrator.',
      modalPriceTitle: 'Pricing',
      modalDeparturesTitle: 'Departure Cities',
    },
    tourPackagesModal: {
      badge: '12 INTERNATIONAL DESTINATIONS',
      title: 'International Tour Packages Menu',
      subtitle:
        'Filter by region across 12 curated destinations and connect directly with our Tour Packages administrator.',
      adminTitle: 'Tour Packages Admin · Abdurahmon',
      contactAdminButton: 'Message on Telegram',
      formButton: 'Inquiry Form',
      closeButton: 'Close',
      regionTabs: [
        { id: 'all', label: 'All (12)' },
        { id: 'southeast-asia', label: 'Southeast Asia' },
        { id: 'islands', label: 'Tropical Islands' },
        { id: 'caucasus', label: 'Caucasus' },
        { id: 'europe', label: 'Europe' },
        { id: 'east-asia', label: 'East Asia' },
        { id: 'middle-east', label: 'Middle East' },
      ],
    },
    egyptModal: {
      badge: 'EGYPT & CAIRO DESK',
      title: 'Egypt Tours, Visa & Cairo Invitation Letter',
      subtitle:
        'Complete services for Egypt travel: leisure packages, sticker and e-Visa support, and official Cairo invitation coordination.',
      adminTitle: 'Egypt Admin · Shamsiddin',
      contactAdminButton: 'Contact Admin',
      formButton: 'Inquiry Form',
      closeButton: 'Close',
    },
    offers: {
      sectionLabel: 'Special Offers',
      heading: 'Special Offers',
      subheading: 'Official Telegram channels for tour packages, aviation tickets, and updates',
      internationalLabel: 'International Tours Channel',
      internationalTitle: 'International Travel',
      internationalBody:
        'Follow our international travel channel for seasonal tour updates and announcements.',
      internationalCta: 'Open on Telegram',
      uzbekistanLabel: 'Avia & Uzbekistan Tours',
      uzbekistanTitle: 'Uzbekistan Tours & Avia Desk',
      uzbekistanBody:
        'Flight schedules, tickets, and cultural tours across Samarkand, Bukhara, and Uzbekistan.',
      uzbekistanCta: 'Open on Telegram',
    },
    experience: {
      eyebrow: 'THE GRAND TURAN STANDARD',
      heading: 'Quality and Trusted Services with Grand Turan',
      subheading:
        'Dedicated department admins, clear communication, and attentive coordination from inquiry to departure.',
      cta: 'Contact Admin',
    },
    visa: {
      sectionLabel: 'Visa Department · 21 Countries',
      heading: 'International Visa Services',
      subheading:
        'Sri Lanka, Georgia, Thailand, and 18 more destinations. Open the full Visa Menu to browse all 21 countries.',
      openSeparateMenuButton: 'Open All 21 Visas',
      menuTitle: 'Visa Services Menu (21 Countries)',
      menuSubtitle:
        'Browse all 21 supported visa countries and contact our dedicated Visa Admin at the bottom of the menu.',
      adminTitle: 'Visa Admin · Umar',
      telegramChannelLabel: 'Visa Telegram Channel',
      contactAdminButton: 'Contact Admin',
      formButton: 'Inquiry Form',
      closeMenuButton: 'Close',
      verifiedNote:
        'Current document requirements and processing steps are confirmed directly by Visa Admin Umar.',
    },
    about: {
      sectionLabel: 'About Us',
      heading: 'Why Choose Grand Turan',
      subheading: 'Thoughtful travel coordination designed around clarity and convenience.',
      maps: {
        sectionTitle: 'Our Office Locations',
        googleTitle: 'Google Maps',
        googleSubtitle: 'Click to open our Andijan office location',
        googleAndijonLabel: 'Andijan Office Location',
        googleToshkentNote: 'Tashkent office is listed on Yandex Maps below.',
        yandexTitle: 'Yandex Maps',
        yandexAndijonLabel: 'Andijan Office Location',
        yandexToshkentLabel: 'Tashkent Office Location',
        openMapAction: 'Open Map',
      },
      items: [
        {
          number: '01',
          title: 'Personalized Travel Assistance',
          description: 'Tailored guidance aligned with your preferred departure city and travel schedule.',
        },
        {
          number: '02',
          title: '12+ Tour Package Countries',
          description: 'Coordinated packages to Turkey, Dubai, Egypt, Asia, Europe, and island resorts.',
        },
        {
          number: '03',
          title: '21-Country Visa Support',
          description: 'Dedicated support covering Sri Lanka, Georgia, Thailand, Egypt, Saudia, Indonesia, and more.',
        },
        {
          number: '04',
          title: 'Tashkent & Andijan Departures',
          description: 'Convenient travel planning departing from Tashkent and Andijan.',
        },
        {
          number: '05',
          title: 'Egypt Visa & Cairo Invitation',
          description: 'Dedicated specialist support for Egypt sticker/e-Visas and Cairo entry invitations.',
        },
        {
          number: '06',
          title: 'Direct Department Routing',
          description: 'Every form inquiry automatically routes to the assigned specialist admin on Telegram.',
        },
      ],
    },
    reviews: {
      sectionLabel: 'Customer Reviews',
      heading: 'Trusted Words from Our Travelers',
      subheading: 'Client feedback on traveling and planning with Grand Turan.',
    },
    booking: {
      sectionLabel: 'Contact & Telegram Routing',
      heading: 'Telegram Inquiry & Department Admins',
      subheading:
        'Select your travel or visa service — your inquiry automatically routes to the responsible administrator on Telegram.',
      directCallTitle: 'Direct phone lines & department admins',
      tourPackagesAdminLabel: 'Admin for Tour Packages',
      turkeyDubaiAdminLabel: 'Turkey & Dubai Admin',
      egyptAdminLabel: 'Egypt Admin (Visa & Cairo)',
      visaAdminLabel: 'Visa Admin',
      developerLabel: 'Developer',
      routedAdminPrefix: 'Assigned admin for your selection',
      formTitle: 'Telegram Inquiry Form',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Azizbek Karimov',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+998 77 329-10-00',
      destinationLabel: 'Destination or Service',
      destinationPlaceholder: 'Select a direction',
      destinationOptions: [
        'Tour Packages (12+ countries)',
        'Turkey Tours',
        'Dubai Tours',
        'Egypt (Tours, Visa & Cairo Invitation)',
        'Visa Services (21 countries)',
        'Flight Tickets & Other Destinations',
      ],
      travelersLabel: 'Number of Travelers',
      dateLabel: 'Preferred Travel Date',
      messageLabel: 'Additional Message',
      messagePlaceholder: 'Share your departure city (Tashkent, Andijan) or questions...',
      submitButton: 'Prepare Telegram Message',
      validation: {
        fullNameRequired: 'Please enter your full name (at least 2 characters).',
        phoneRequired: 'Please enter your phone number.',
        phoneInvalid: 'Please enter a valid phone number (at least 7 digits).',
        destinationRequired: 'Please select a destination or service.',
        travelersInvalid: 'Number of travelers must be a whole number between 1 and 50.',
      },
      previewTitle: 'Prepared Telegram Message',
      previewNotice:
        'Your message is ready to open directly in the assigned administrator’s Telegram chat:',
      openTelegramButton: 'Open & Send to Admin on Telegram',
      copyMessageButton: 'Copy message',
      copiedFeedback: 'Copied',
      editInquiryButton: 'Edit details',
    },
    newsletter: {
      heading: 'Your Journey Starts Here',
      subheading: 'Stay connected with Grand Turan and discover travel opportunities.',
      emailPlaceholder: 'Enter your email address',
      emailLabel: 'Email address',
      submitButton: 'Continue',
      invalidEmail: 'Please enter a valid email address.',
      readyNotice: 'Join our official Telegram channels for immediate updates:',
    },
    footer: {
      description:
        'Grand Turan Travel & Tour — 12+ country tour packages, Turkey, Dubai, Egypt (visa & Cairo invitation), and 21-country visa support.',
      navigationTitle: 'Navigation',
      destinationsTitle: 'Directions',
      contactTitle: 'Contacts',
      channelsTitle: 'Official Channels',
      copyrightSuffix: 'Grand Turan. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      legalNotice: 'Legal Notice',
      legalModalClose: 'Close',
      privacyBody:
        'This website formats your inquiry locally in your browser so you can send it directly to the responsible administrator on Telegram.',
      termsBody:
        'Destination and visa summaries are provided for guidance. Final pricing and schedules are confirmed directly with Grand Turan administrators.',
      legalBody:
        'Grand Turan Travel & Tour (grandturan.com). Department lines: +998 77 329-10-00, +998 91 073-10-00, +998 77 393-57-57, +998 77 349-10-00.',
      backToTop: 'Back to top',
    },
  },
  ar: {
    meta: {
      pageTitle: 'غراند توران للسياحة والسفر — باقات سياحية، تركيا، دبي، مصر والتأشيرات (21 دولة)',
      languageName: 'العربية',
    },
    nav: {
      home: 'الرئيسية',
      tours: 'الرحلات',
      offers: 'عروض خاصة',
      visa: 'التأشيرات',
      about: 'من نحن',
      reviews: 'الآراء',
      contact: 'تواصل معنا',
      contactAdmin: 'تواصل مع الإدارة',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      themeLight: 'نهاري',
      themeDark: 'ليلي',
      themeSpace: 'فضاء',
      themeEditTitle: 'Edit · المظهر',
      customBgLabel: 'لون خلفية الموقع',
      resetBgButton: 'إعادة ضبط',
      switchThemeAria: 'تخصيص المظهر ولون الخلفية',
      languageAria: 'اختيار اللغة',
    },
    hero: {
      eyebrow: 'GRAND TURAN · TRAVEL & TOUR',
      headline: 'اكتشف العالم مع غراند توران',
      subheadline:
        'باقات سياحية لـ 12 دولة، رحلات تركيا ودبي ومصر، تأشيرة مصر وخطاب الدعوة إلى القاهرة، وخدمات التأشيرات لـ 21 دولة.',
      primaryCta: 'استكشف الرحلات',
      secondaryCta: 'تواصل مع الإدارة',
      departuresLabel: 'مدن المغادرة',
      departuresValue: 'طشقند · أنديجان',
      channelsLabel: 'قنوات التواصل',
      channelsValue: 'هاتف · تيليغرام',
      assistanceLabel: 'أبرز الخدمات',
      assistanceValue: 'باقات سياحية · تركيا · دبي · مصر · 21 تأشيرة',
    },
    tours: {
      sectionLabel: 'دليل الرحلات',
      heading: 'الوجهات والباقات المختارة',
      subheading:
        'تعرّف على باقات 12 دولة، وتركيا، ودبي، وخدمات مصر المتكاملة (رحلات، تأشيرة ودعوة القاهرة).',
      searchPlaceholder: 'ابحث عن الوجهة أو مدينة المغادرة...',
      searchLabel: 'البحث عن وجهة',
      countryLabel: 'الدولة',
      categoryLabel: 'الفئة',
      allCountries: 'جميع الوجهات',
      allCategories: 'جميع الفئات',
      countryOptions: {
        multi: '+12 دولة (باقات سياحية)',
        turkey: 'تركيا',
        uae: 'الإمارات (دبي)',
        egypt: 'مصر',
      },
      categoryOptions: {
        packages: 'باقات سياحية (+12 دولة)',
        turkey: 'جولات تركيا',
        dubai: 'جولات دبي',
        egypt: 'مصر والقاهرة',
      },
      departuresPrefix: 'المغادرة',
      priceUnavailable: 'تواصل معنا لمعرفة السعر',
      viewDetails: 'التفاصيل',
      openMenuCta: 'فتح القائمة',
      contactAdmin: 'تواصل مع الإدارة',
      resetFilters: 'إعادة تعيين الفلاتر',
      emptyTitle: 'لم يتم العثور على رحلات مطابقة',
      emptyBody: 'جرّب تعديل كلمات البحث أو مسح الفلاتر الحالية.',
      modalTitleSuffix: 'نظرة عامة',
      modalClose: 'إغلاق',
      modalVerifiedNote:
        'يتم توضيح الأسعار والمواعيد مباشرة عبر المسؤول المختص بالقسم.',
      modalPriceTitle: 'التسعير',
      modalDeparturesTitle: 'مدن الانطلاق',
    },
    tourPackagesModal: {
      badge: '12 وجهة عالمية',
      title: 'قائمة الباقات السياحية الدولية',
      subtitle: 'تصفح 12 وجهة دولية وتواصل مباشرة مع مسؤول الباقات السياحية في أسفل القائمة.',
      adminTitle: 'مسؤول الباقات السياحية · عبد الرحمن',
      contactAdminButton: 'المراسلة عبر تيليغرام',
      formButton: 'نموذج الطلب',
      closeButton: 'إغلاق',
      regionTabs: [
        { id: 'all', label: 'الجميع (12)' },
        { id: 'southeast-asia', label: 'جنوب شرق آسيا' },
        { id: 'islands', label: 'الجزر' },
        { id: 'caucasus', label: 'القوقاز' },
        { id: 'europe', label: 'أوروبا' },
        { id: 'east-asia', label: 'شرق آسيا' },
        { id: 'middle-east', label: 'الشرق الأوسط' },
      ],
    },
    egyptModal: {
      badge: 'مصر والقاهرة',
      title: 'رحلات مصر، التأشيرة وخطاب الدعوة إلى القاهرة',
      subtitle: 'خدمات متكاملة تشمل السياحة في مصر، تأشيرة مصر الملصقة والإلكترونية، وخطاب الدعوة إلى القاهرة.',
      adminTitle: 'مسؤول مصر · شمس الدين',
      contactAdminButton: 'تواصل مع الإدارة',
      formButton: 'نموذج الطلب',
      closeButton: 'إغلاق',
    },
    offers: {
      sectionLabel: 'عروض خاصة',
      heading: 'عروض خاصة',
      subheading: 'قنوات تيليغرام الرسمية للباقات السياحية وحجوزات الطيران',
      internationalLabel: 'قناة الباقات الدولية',
      internationalTitle: 'السفر الدولي',
      internationalBody: 'تابع قناتنا الرسمية لأحدث الباقات السياحية الدولية والموسمية.',
      internationalCta: 'الانتقال إلى تيليغرام',
      uzbekistanLabel: 'تذاكر الطيران وجولات أوزبكستان',
      uzbekistanTitle: 'جولات أوزبكستان ومكتب الطيران',
      uzbekistanBody: 'عروض التذاكر والرحلات الجوية والجولات السياحية داخل أوزبكستان.',
      uzbekistanCta: 'الانتقال إلى تيليغرام',
    },
    experience: {
      eyebrow: 'معايير غراند توران',
      heading: 'خدمات موثوقة وعالية الجودة مع غراند توران',
      subheading: 'مسؤول متخصص لكل وجهة وتنسيق مباشر وسريع عبر تيليغرام والهاتف.',
      cta: 'تواصل مع الإدارة',
    },
    visa: {
      sectionLabel: 'قسم التأشيرات · 21 دولة',
      heading: 'خدمات التأشيرات الدولية',
      subheading: 'سريلانكا وجورجيا وتايلاند و18 دولة أخرى. افتح قائمة التأشيرات لعرض جميع الدول.',
      openSeparateMenuButton: 'عرض جميع التأشيرات (21 دولة)',
      menuTitle: 'قائمة خدمات التأشيرات (21 دولة)',
      menuSubtitle: 'استعرض جميع الدول الـ 21 وتواصل مع مسؤول التأشيرات في أسفل القائمة.',
      adminTitle: 'مسؤول التأشيرات · عمر',
      telegramChannelLabel: 'قناة التأشيرات على تيليغرام',
      contactAdminButton: 'تواصل مع الإدارة',
      formButton: 'نموذج الطلب',
      closeMenuButton: 'إغلاق',
      verifiedNote: 'يتم تأكيد المتطلبات والمواعيد الحالية مباشرة عبر مسؤول التأشيرات عمر.',
    },
    about: {
      sectionLabel: 'من نحن',
      heading: 'لماذا تختار غراند توران؟',
      subheading: 'تنسيق سفر مريح ومخصص لوضوح الإجراءات وسهولة التخطيط.',
      maps: {
        sectionTitle: 'مواقع مكاتبنا',
        googleTitle: 'خرائط جوجل (Google Maps)',
        googleSubtitle: 'اضغط لفتح موقع مكتب أنديجان',
        googleAndijonLabel: 'موقع مكتب أنديجان',
        googleToshkentNote: 'مكتب طشقند متوفر على خرائط ياندكس أدناه.',
        yandexTitle: 'خرائط ياندكس (Yandex Maps)',
        yandexAndijonLabel: 'موقع مكتب أنديجان',
        yandexToshkentLabel: 'موقع مكتب طشقند',
        openMapAction: 'فتح الخريطة',
      },
      items: [
        {
          number: '01',
          title: 'مساعدة سفر شخصية',
          description: 'استشارات مخصصة تتناسب مع مدينة مغادرتك وجدولك الزمني.',
        },
        {
          number: '02',
          title: 'باقات لـ 12+ دولة',
          description: 'تنسيق متكامل لتركيا ودبي ومصر وآسيا وأوروبا والجزر السياحية.',
        },
        {
          number: '03',
          title: 'تأشيرات لـ 21 دولة',
          description: 'دعم تأشيرات سريلانكا وجورجيا وتايلاند ومصر والسعودية وإندونيسيا وغيرها.',
        },
        {
          number: '04',
          title: 'المغادرة من طشقند وأنديجان',
          description: 'تنسيق رحلات مريح ومنظم من طشقند وأنديجان.',
        },
        {
          number: '05',
          title: 'تأشيرة مصر ودعوة القاهرة',
          description: 'مسؤول مخصص لتأشيرات مصر وخطابات الدعوة إلى القاهرة.',
        },
        {
          number: '06',
          title: 'توجيه تلقائي للمسؤول المختص',
          description: 'يتم تحويل استفسارك مباشرة إلى المسؤول المختص على تيليغرام حسب الوجهة.',
        },
      ],
    },
    reviews: {
      sectionLabel: 'آراء العملاء',
      heading: 'تجارب مسافرينا',
      subheading: 'آراء عملائنا حول تجربتهم مع خدمات غراند توران.',
    },
    booking: {
      sectionLabel: 'التواصل وتيليغرام',
      heading: 'نموذج تيليغرام وإدارة الأقسام',
      subheading: 'اختر الوجهة وسيتم توجيه رسالتك تلقائياً إلى المسؤول المختص عبر تيليغرام.',
      directCallTitle: 'أرقام الاتصال المباشر وإدارة الأقسام',
      tourPackagesAdminLabel: 'مسؤول الباقات السياحية',
      turkeyDubaiAdminLabel: 'مسؤول تركيا ودبي',
      egyptAdminLabel: 'مسؤول مصر (التأشيرة والقاهرة)',
      visaAdminLabel: 'مسؤول التأشيرات',
      developerLabel: 'المطور',
      routedAdminPrefix: 'المسؤول المختص للوجهة المختارة',
      formTitle: 'نموذج التواصل عبر تيليغرام',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: عزيزبك كريموف',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '+998 77 329-10-00',
      destinationLabel: 'الوجهة أو الخدمة',
      destinationPlaceholder: 'اختر الوجهة',
      destinationOptions: [
        'الباقات السياحية (+12 دولة)',
        'جولات سياحية في تركيا',
        'رحلات إلى دبي',
        'مصر (سياحة، تأشيرة، دعوة القاهرة)',
        'خدمات التأشيرات (21 دولة)',
        'تذاكر الطيران ووجهات أخرى',
      ],
      travelersLabel: 'عدد المسافرين',
      dateLabel: 'تاريخ السفر المفضل',
      messageLabel: 'رسالة إضافية',
      messagePlaceholder: 'اذكر مدينة المغادرة (طشقند، أنديجان) أو أي أسئلة...',
      submitButton: 'تجهيز رسالة تيليغرام',
      validation: {
        fullNameRequired: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
        phoneRequired: 'يرجى إدخال رقم الهاتف.',
        phoneInvalid: 'يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل).',
        destinationRequired: 'يرجى اختيار الوجهة أو الخدمة.',
        travelersInvalid: 'يجب أن يكون عدد المسافرين رقماً صحيحاً بين 1 و 50.',
      },
      previewTitle: 'رسالة الاستفسار الجاهزة لتيليغرام',
      previewNotice: 'تم تجهيز الرسالة لإرسالها مباشرة إلى المسؤول المختص عبر تيليغرام:',
      openTelegramButton: 'إرسال إلى المسؤول في تيليغرام',
      copyMessageButton: 'نسخ الرسالة',
      copiedFeedback: 'تم النسخ',
      editInquiryButton: 'تعديل البيانات',
    },
    newsletter: {
      heading: 'رحلتك تبدأ من هنا',
      subheading: 'ابقَ على تواصل مع غراند توران واكتشف فرص السفر المتاحة.',
      emailPlaceholder: 'أدخل بريدك الإلكتروني',
      emailLabel: 'البريد الإلكتروني',
      submitButton: 'متابعة',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      readyNotice: 'انضم إلى قنواتنا الرسمية على تيليغرام:',
    },
    footer: {
      description:
        'غراند توران — باقات سياحية لـ 12 دولة، تركيا ودبي ومصر (تأشيرة ودعوة القاهرة) وخدمات التأشيرات لـ 21 دولة.',
      navigationTitle: 'التنقل',
      destinationsTitle: 'الوجهات',
      contactTitle: 'أرقام التواصل',
      channelsTitle: 'القنوات الرسمية',
      copyrightSuffix: 'غراند توران. جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
      legalNotice: 'إشعار قانوني',
      legalModalClose: 'إغلاق',
      privacyBody:
        'يقوم هذا الموقع بتنسيق استفسارك محلياً داخل المتصفح لإرساله مباشرة إلى المسؤول المختص عبر تيليغرام.',
      termsBody:
        'تعرض ملخصات الرحلات والتأشيرات لأغراض إرشادية، ويتم تأكيد الأسعار النهائية مباشرة مع إدارة غراند توران.',
      legalBody:
        'غراند توران للسياحة والسفر (grandturan.com). أرقام الأقسام: ‎+998 77 329-10-00، ‎+998 91 073-10-00، ‎+998 77 393-57-57، ‎+998 77 349-10-00.',
      backToTop: 'العودة للأعلى',
    },
  },
};
