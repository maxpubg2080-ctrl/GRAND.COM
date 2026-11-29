import { ADMIN_CONTACTS, AdminContactItem } from '../config/socialLinks';
import { BookingFormValues, BookingValidationErrors, LanguageCode } from '../types/travel';

export interface BookingValidationMessages {
  fullNameRequired: string;
  phoneRequired: string;
  phoneInvalid: string;
  destinationRequired: string;
  travelersInvalid: string;
}

export function validateBookingForm(
  values: BookingFormValues,
  messages: BookingValidationMessages
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = messages.fullNameRequired;
  }

  const trimmedPhone = values.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = messages.phoneRequired;
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = messages.phoneInvalid;
  }

  if (!values.destination.trim()) {
    errors.destination = messages.destinationRequired;
  }

  const travelersNum = Number(values.travelers);
  if (!Number.isInteger(travelersNum) || travelersNum < 1 || travelersNum > 50) {
    errors.travelers = messages.travelersInvalid;
  }

  return errors;
}

/**
 * Automatically maps the chosen tour or visa direction to the dedicated department Admin.
 */
export function resolveAdminForDestination(destination: string): AdminContactItem {
  const normalized = destination.toLowerCase();

  if (
    normalized.includes('viza') ||
    normalized.includes('visa') ||
    normalized.includes('виза') ||
    normalized.includes('تأشير')
  ) {
    // Egypt Visa / Cairo Invitation explicitly stays with Egypt Admin if Misr/Qohira/Cairo is named
    if (
      normalized.includes('misr') ||
      normalized.includes('qohira') ||
      normalized.includes('egypt') ||
      normalized.includes('егип') ||
      normalized.includes('каир') ||
      normalized.includes('مصر') ||
      normalized.includes('القاهرة')
    ) {
      return ADMIN_CONTACTS.egypt;
    }
    return ADMIN_CONTACTS.visa;
  }

  if (
    normalized.includes('misr') ||
    normalized.includes('qohira') ||
    normalized.includes('egypt') ||
    normalized.includes('егип') ||
    normalized.includes('каир') ||
    normalized.includes('مصر') ||
    normalized.includes('القاهرة')
  ) {
    return ADMIN_CONTACTS.egypt;
  }

  if (
    normalized.includes('turkiya') ||
    normalized.includes('turkey') ||
    normalized.includes('турц') ||
    normalized.includes('تركيا') ||
    normalized.includes('dubay') ||
    normalized.includes('dubai') ||
    normalized.includes('дуба') ||
    normalized.includes('دبي')
  ) {
    return ADMIN_CONTACTS.turkeyDubai;
  }

  if (
    normalized.includes('avia') ||
    normalized.includes('авиа') ||
    normalized.includes('طيران')
  ) {
    return ADMIN_CONTACTS.avia;
  }

  return ADMIN_CONTACTS.tourPackages;
}

const MESSAGE_LABELS: Record<
  LanguageCode,
  {
    header: string;
    name: string;
    phone: string;
    destination: string;
    travelers: string;
    date: string;
    notSpecified: string;
    notes: string;
  }
> = {
  uz: {
    header: 'Assalomu alaykum! Grand Turan orqali murojaat:',
    name: 'Ism-sharif',
    phone: 'Telefon',
    destination: 'Yo‘nalish / Xizmat',
    travelers: 'Sayohatchilar soni',
    date: 'Taxminiy sana',
    notSpecified: 'Kelishilgan holda',
    notes: 'Qo‘shimcha izoh',
  },
  ru: {
    header: 'Здравствуйте! Заявка через Grand Turan:',
    name: 'Имя и фамилия',
    phone: 'Телефон',
    destination: 'Направление / Услуга',
    travelers: 'Количество путешественников',
    date: 'Предпочитаемая дата',
    notSpecified: 'По согласованию',
    notes: 'Комментарий',
  },
  en: {
    header: 'Hello Grand Turan team, I would like to inquire about:',
    name: 'Full name',
    phone: 'Phone number',
    destination: 'Destination / Service',
    travelers: 'Number of travelers',
    date: 'Preferred travel date',
    notSpecified: 'Flexible',
    notes: 'Additional message',
  },
  ar: {
    header: 'السلام عليكم، أود الاستفسار عبر غراند توران:',
    name: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    destination: 'الوجهة / الخدمة',
    travelers: 'عدد المسافرين',
    date: 'تاريخ السفر المفضل',
    notSpecified: 'مرن حسب التنسيق',
    notes: 'ملاحظات إضافية',
  },
};

export function buildTelegramInquiryMessage(
  values: BookingFormValues,
  lang: LanguageCode
): string {
  const labels = MESSAGE_LABELS[lang];
  const lines = [
    labels.header,
    '',
    `• ${labels.name}: ${values.fullName.trim()}`,
    `• ${labels.phone}: ${values.phone.trim()}`,
    `• ${labels.destination}: ${values.destination.trim()}`,
    `• ${labels.travelers}: ${values.travelers.trim()}`,
    `• ${labels.date}: ${values.preferredDate.trim() || labels.notSpecified}`,
  ];

  if (values.message.trim()) {
    lines.push(`• ${labels.notes}: ${values.message.trim()}`);
  }

  return lines.join('\n');
}

export function buildTelegramInquiryUrl(
  values: BookingFormValues,
  lang: LanguageCode,
  baseUrlOverride?: string
): string {
  const targetAdmin = resolveAdminForDestination(values.destination);
  const baseUrl = baseUrlOverride ?? targetAdmin.telegramUrl;
  const text = buildTelegramInquiryMessage(values, lang);
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}
