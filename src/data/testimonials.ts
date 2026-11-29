import { ASSET_INVENTORY } from '../config/assets';
import { TestimonialItem } from '../types/travel';

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'mubina',
    name: 'Mubina',
    role: {
      uz: 'Grand Turan mijoz',
      ru: 'Клиент Grand Turan',
      en: 'Grand Turan Client',
      ar: 'عميلة غراند توران',
    },
    headline: {
      uz: 'Eng yaxshi mehmonxona',
      ru: 'Отличные отели и комфорт',
      en: 'Comfortable Hotel Selection',
      ar: 'أفضل الفنادق والراحة',
    },
    quote: {
      uz: 'Grand Turanda mehmonxonalar eng yaxshi va qulay. Barchaga tavsiya beraman!',
      ru: 'В Grand Turan действительно лучшие и очень удобные отели. Рекомендую всем!',
      en: 'Grand Turan offers great, comfortable hotel options. I warmly recommend them to everyone!',
      ar: 'توفر غراند توران أفضل الفنادق وأكثرها راحة. أنصح الجميع بالتعامل معهم!',
    },
    avatarUrl: ASSET_INVENTORY.reviewerAvatar,
  },
  {
    id: 'muhammadyaqub',
    name: 'Muhammadyaqub',
    role: {
      uz: 'Grand Turan mijoz',
      ru: 'Клиент Grand Turan',
      en: 'Grand Turan Client',
      ar: 'عميل غراند توران',
    },
    headline: {
      uz: 'Arzon narxlar',
      ru: 'Доступные цены',
      en: 'Competitive Value',
      ar: 'أسعار مناسبة ومنافسة',
    },
    quote: {
      uz: 'Boshqa firmalarga nisbatan arzonroq. Hammaga omad.',
      ru: 'Более выгодные цены по сравнению с другими компаниями. Желаю всем удачи.',
      en: 'More affordable compared to many other agencies. Wishing everyone great travels.',
      ar: 'أسعار مناسبة مقارنة بالشركات الأخرى. أتمنى التوفيق للجميع.',
    },
    avatarUrl: ASSET_INVENTORY.reviewerAvatar,
  },
  {
    id: 'fotima',
    name: 'Fotima',
    role: {
      uz: 'SMM Manager',
      ru: 'SMM-менеджер',
      en: 'SMM Manager',
      ar: 'مديرة تسويق رقمي',
    },
    headline: {
      uz: 'Qiziqarli sayohat',
      ru: 'Увлекательные путешествия',
      en: 'Memorable Journeys',
      ar: 'رحلات مميزة وممتعة',
    },
    quote: {
      uz: 'Qiziqarli sayohatlar va dam olish yo‘nalishlari shu yerda. Menga yoqdi!',
      ru: 'Увлекательные маршруты и направления для отдыха именно здесь. Мне очень понравилось!',
      en: 'Meaningful international tours and relaxing destinations are right here. I truly enjoyed it!',
      ar: 'أجمل الرحلات والوجهات السياحية تجدونها هنا. لقد أعجبتني التجربة كثيراً!',
    },
    avatarUrl: ASSET_INVENTORY.reviewerAvatar,
  },
];
