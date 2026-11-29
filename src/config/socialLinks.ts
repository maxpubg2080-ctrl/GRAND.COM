import { AdminDepartmentId } from '../types/travel';

/**
 * Centralized department admins, phone numbers, Telegram channels, and Instagram
 * configuration for Grand Turan.
 */
export interface AdminContactItem {
  id: AdminDepartmentId;
  displayPhone: string;
  phoneHref: string;
  telegramHandle: string;
  telegramUrl: string;
  secondaryChannelHandle?: string;
  secondaryChannelUrl?: string;
}

export interface SocialLinkItem {
  id: 'telegramTour' | 'telegramAvia' | 'telegramVisa' | 'instagram';
  name: string;
  url: string;
  handle: string;
}

export const ADMIN_CONTACTS: Record<AdminDepartmentId, AdminContactItem> = {
  tourPackages: {
    id: 'tourPackages',
    displayPhone: '+998 77 329-10-00',
    phoneHref: 'tel:+998773291000',
    telegramHandle: '@GrandTuran_Abdurahmon',
    telegramUrl: 'https://t.me/GrandTuran_Abdurahmon',
  },
  turkeyDubai: {
    id: 'turkeyDubai',
    displayPhone: '+998 91 073-10-00',
    phoneHref: 'tel:+998910731000',
    telegramHandle: '@GrandTuran_Mutasim',
    telegramUrl: 'https://t.me/GrandTuran_Mutasim',
  },
  egypt: {
    id: 'egypt',
    displayPhone: '+998 77 393-57-57',
    phoneHref: 'tel:+998773935757',
    telegramHandle: '@Shamsiddin_GrandTuran',
    telegramUrl: 'https://t.me/Shamsiddin_GrandTuran',
  },
  visa: {
    id: 'visa',
    displayPhone: '+998 77 349-10-00',
    phoneHref: 'tel:+998773491000',
    telegramHandle: '@GrandTuran_Umar',
    telegramUrl: 'https://t.me/GrandTuran_Umar',
    secondaryChannelHandle: '@GrandTuran_visa',
    secondaryChannelUrl: 'https://t.me/GrandTuran_visa',
  },
  avia: {
    id: 'avia',
    displayPhone: '+998 77 329-10-00',
    phoneHref: 'tel:+998773291000',
    telegramHandle: '@Aviakassa_GrandTuran',
    telegramUrl: 'https://t.me/Aviakassa_GrandTuran',
  },
  developer: {
    id: 'developer',
    displayPhone: '+998 77 418-57-57',
    phoneHref: 'tel:+998774185757',
    telegramHandle: '@Mannapov17',
    telegramUrl: 'https://t.me/Mannapov17',
  },
};

/** Ordered contact list shown in the Contact section and Footer */
export const ORDERED_CONTACT_LIST: AdminContactItem[] = [
  ADMIN_CONTACTS.tourPackages,
  ADMIN_CONTACTS.turkeyDubai,
  ADMIN_CONTACTS.egypt,
  ADMIN_CONTACTS.visa,
  ADMIN_CONTACTS.developer,
];

export const TELEGRAM_OFFER_LINKS = {
  internationalTravel: 'https://t.me/grandturan_tour',
  aviaAndUzbekistan: 'https://t.me/Aviakassa_GrandTuran',
  visaChannel: 'https://t.me/GrandTuran_visa',
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'telegramTour',
    name: 'Telegram (@grandturan_tour)',
    url: 'https://t.me/grandturan_tour',
    handle: '@grandturan_tour',
  },
  {
    id: 'telegramAvia',
    name: 'Aviakassa (@Aviakassa_GrandTuran)',
    url: 'https://t.me/Aviakassa_GrandTuran',
    handle: '@Aviakassa_GrandTuran',
  },
  {
    id: 'telegramVisa',
    name: 'Viza kanali (@GrandTuran_visa)',
    url: 'https://t.me/GrandTuran_visa',
    handle: '@GrandTuran_visa',
  },
  {
    id: 'instagram',
    name: 'Instagram (@grandturan_travel)',
    url: 'https://www.instagram.com/grandturan_travel?jplx=aWdpaDNzOXQ2cjlk',
    handle: '@grandturan_travel',
  },
];

export const OFFICE_MAP_LINKS = {
  googleAndijon: 'https://maps.app.goo.gl/NvxacjcDy9HADey46?g_st=it',
  yandexAndijon: 'https://yandex.uz/maps/org/grand_turan_tour/218181818162/',
  yandexToshkent: 'https://yandex.uz/maps/org/grand_turan/83346870092?si=87c3j2w3p73dw6hu6uhk6jgyuw',
} as const;
