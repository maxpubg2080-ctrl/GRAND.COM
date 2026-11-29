export type LanguageCode = 'uz' | 'ru' | 'en' | 'ar';
export type ThemeMode = 'light' | 'dark' | 'space';

export type TourCategory = 'packages' | 'turkey' | 'dubai' | 'egypt' | 'api';
export type CountryCode = 'multi' | 'turkey' | 'uae' | 'egypt' | 'other';

export type AdminDepartmentId =
  | 'tourPackages'
  | 'turkeyDubai'
  | 'egypt'
  | 'visa'
  | 'avia'
  | 'developer';

export type VisaCountryId =
  | 'sri-lanka'
  | 'georgia'
  | 'tajikistan'
  | 'azerbaijan'
  | 'russia'
  | 'thailand'
  | 'egypt-visa'
  | 'cambodia'
  | 'laos'
  | 'vietnam'
  | 'saudia'
  | 'ethiopia'
  | 'morocco'
  | 'montserrat'
  | 'myanmar'
  | 'india'
  | 'uzbekistan'
  | 'pakistan'
  | 'bahrain'
  | 'indonesia'
  | 'madagascar';

export type TourPackageCountryId =
  | 'malaysia'
  | 'thailand'
  | 'indonesia-bali'
  | 'vietnam'
  | 'maldives'
  | 'georgia'
  | 'azerbaijan'
  | 'italy'
  | 'france'
  | 'switzerland'
  | 'china'
  | 'qatar';

export type TourPackageRegionFilter =
  | 'all'
  | 'southeast-asia'
  | 'islands'
  | 'caucasus'
  | 'europe'
  | 'east-asia'
  | 'middle-east';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
  ar: string;
}

export interface TourItem {
  id: string;
  category: TourCategory;
  country: CountryCode;
  department: AdminDepartmentId;
  opensModal?: 'tourPackages' | 'egypt';
  countryLabel: LocalizedText;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  departureCities: string[];
  imageUrl: string | null;
  placeholderVariant: ArtworkVariantKey;
  priceLabel?: string;
  oldPriceLabel?: string;
  isFromLegacyApi?: boolean;
}

export interface TourPackageDestinationItem {
  id: TourPackageCountryId;
  region: Exclude<TourPackageRegionFilter, 'all'>;
  countryName: LocalizedText;
  highlightsLabel: LocalizedText;
  shortDescription: LocalizedText;
  imageUrl: string | null;
  artworkVariant: ArtworkVariantKey;
}

export interface EgyptServiceItem {
  id: 'egypt-tour' | 'egypt-visa' | 'cairo-invitation';
  title: LocalizedText;
  badge: LocalizedText;
  description: LocalizedText;
  imageUrl: string | null;
  artworkVariant: ArtworkVariantKey;
}

export interface VisaDestinationItem {
  id: VisaCountryId;
  featuredOnMain?: boolean;
  countryName: LocalizedText;
  regionLabel: LocalizedText;
  shortDescription: LocalizedText;
  imageUrl: string | null;
  artworkVariant: ArtworkVariantKey;
}

export type ArtworkVariantKey =
  | VisaCountryId
  | TourPackageCountryId
  | 'turkey'
  | 'egypt'
  | 'dubai'
  | 'cairo-invitation'
  | 'international'
  | 'travel';

export interface TestimonialItem {
  id: string;
  name: string;
  role: LocalizedText;
  headline: LocalizedText;
  quote: LocalizedText;
  avatarUrl: string | null;
}

export interface BookingFormValues {
  fullName: string;
  phone: string;
  destination: string;
  travelers: string;
  preferredDate: string;
  message: string;
}

export type BookingFieldName = keyof BookingFormValues;
export type BookingValidationErrors = Partial<Record<BookingFieldName, string>>;

export interface LegacyApiTourRaw {
  img?: unknown;
  title?: unknown;
  desc?: unknown;
  oldprice?: unknown;
  price?: unknown;
}
