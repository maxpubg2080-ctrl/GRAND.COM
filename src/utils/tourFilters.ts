import { CountryCode, LanguageCode, TourCategory, TourItem } from '../types/travel';

export interface TourFilterState {
  searchQuery: string;
  country: CountryCode | 'all';
  category: TourCategory | 'all';
}

export function filterTours(
  tours: TourItem[],
  filters: TourFilterState,
  lang: LanguageCode
): TourItem[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  return tours.filter((tour) => {
    if (filters.country !== 'all' && tour.country !== filters.country) {
      return false;
    }

    if (filters.category !== 'all' && tour.category !== filters.category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableFields = [
      tour.title[lang],
      tour.title.uz,
      tour.title.ru,
      tour.title.en,
      tour.title.ar,
      tour.shortDescription[lang],
      tour.countryLabel[lang],
      tour.countryLabel.en,
      tour.countryLabel.uz,
      ...tour.departureCities,
    ];

    return searchableFields.some((field) =>
      field.toLowerCase().includes(normalizedQuery)
    );
  });
}
