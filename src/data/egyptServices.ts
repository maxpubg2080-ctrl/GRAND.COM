import { ASSET_INVENTORY } from '../config/assets';
import { EgyptServiceItem } from '../types/travel';

export const EGYPT_SERVICES: EgyptServiceItem[] = [
  {
    id: 'egypt-tour',
    title: {
      uz: "Misr bo'ylab sayohatlar",
      ru: 'Туры по Египту',
      en: 'Egypt Tour Packages',
      ar: 'جولات سياحية في مصر',
    },
    badge: {
      uz: 'Qohira · Sharm el-Sheikh · Hurgada',
      ru: 'Каир · Шарм-эль-Шейх · Хургада',
      en: 'Cairo · Sharm El Sheikh · Hurghada',
      ar: 'القاهرة · شرم الشيخ · الغردقة',
    },
    description: {
      uz: "Giza piramidalari, Nil bo'yi tarixiy obidalari va Qizil dengiz sohillaridagi shinam mehmonxonalar bo'ylab to'liq sayohat rejalari.",
      ru: 'Полная организация отдыха у Красного моря, экскурсий к пирамидам Гизы и поездок по историческому Каиру.',
      en: 'Tailored holiday packages covering Giza pyramids, historic Cairo landmarks, and Red Sea resorts.',
      ar: 'برامج سياحية شاملة لزيارة أهرامات الجيزة ومعالم القاهرة التاريخية ومنتجعات البحر الأحمر.',
    },
    imageUrl: ASSET_INVENTORY.egyptTour,
    artworkVariant: 'egypt',
  },
  {
    id: 'egypt-visa',
    title: {
      uz: 'Misr vizasi (Stiker va e-Visa)',
      ru: 'Виза в Египет (Стикер и e-Visa)',
      en: 'Egypt Visa (Sticker & e-Visa)',
      ar: 'تأشيرة مصر (ملصق و e-Visa)',
    },
    badge: {
      uz: 'Rasmiy hujjatlar tayyorgarligi',
      ru: 'Подготовка и сопровождение визы',
      en: 'Sticker & Electronic Visa Support',
      ar: 'إعداد وتجهيز ملف التأشيرة',
    },
    description: {
      uz: "Misrga kirish uchun stiker viza hamda elektron e-Visa anketalari, zarur hujjatlar ro'yxati va topshirish bo'yicha maslahat.",
      ru: 'Консультация и помощь в подготовке документов на стикерную и электронную визу (e-Visa) в Египет.',
      en: 'Full advisory on Egypt sticker visas and electronic e-Visa applications with document verification.',
      ar: 'إرشادات متكاملة وتجهيز المستندات لتأشيرة مصر الملصقة والإلكترونية (e-Visa).',
    },
    imageUrl: ASSET_INVENTORY.egyptCairoCitadel,
    artworkVariant: 'egypt',
  },
  {
    id: 'cairo-invitation',
    title: {
      uz: "Qohiraga chaqiruv qog'ozi",
      ru: 'Приглашение в Каир',
      en: 'Cairo Invitation Letter',
      ar: 'خطاب دعوة إلى القاهرة',
    },
    badge: {
      uz: "Qohira yo'nalishi · Taklifnoma",
      ru: 'Официальное приглашение в Каир',
      en: 'Official Cairo Entry Coordination',
      ar: 'تنسيق خطاب الدعوة إلى القاهرة',
    },
    description: {
      uz: "Qohiraga safar qiluvchilar uchun rasmiy chaqiruv qog'ozini tayyorlash, pasport ma'lumotlarini tekshirish va kutib olish masalalari bo'yicha yordam.",
      ru: 'Содействие в оформлении официального приглашения (guarantee/invitation) в Каир и проверке данных перед вылетом.',
      en: 'Dedicated coordination for Cairo invitation letters, pre-flight passport verification, and arrival guidance.',
      ar: 'خدمات تنسيق خطابات الدعوة الرسمية إلى القاهرة ومراجعة بيانات السفر وإجراءات الوصول.',
    },
    imageUrl: ASSET_INVENTORY.egyptCairoNile,
    artworkVariant: 'cairo-invitation',
  },
];
