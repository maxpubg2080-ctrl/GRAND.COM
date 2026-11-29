import React, { useMemo, useState } from 'react';
import { LayoutGrid, MapPin, RotateCcw, Search, Send, X } from 'lucide-react';
import { ADMIN_CONTACTS } from '../config/socialLinks';
import { TranslationDictionary } from '../i18n/translations';
import { CountryCode, LanguageCode, TourCategory, TourItem } from '../types/travel';
import { filterTours } from '../utils/tourFilters';
import { ResilientImage } from './DestinationArtwork';

interface ToursSectionProps {
  t: TranslationDictionary;
  lang: LanguageCode;
  tours: TourItem[];
  isLoadingApi?: boolean;
  onInquireTour: (destinationName: string) => void;
  onOpenTourPackagesMenu: () => void;
  onOpenEgyptMenu: () => void;
}

export const ToursSection: React.FC<ToursSectionProps> = ({
  t,
  lang,
  tours,
  isLoadingApi = false,
  onInquireTour,
  onOpenTourPackagesMenu,
  onOpenEgyptMenu,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [country, setCountry] = useState<CountryCode | 'all'>('all');
  const [category, setCategory] = useState<TourCategory | 'all'>('all');
  const [selectedTour, setSelectedTour] = useState<TourItem | null>(null);

  const filteredTours = useMemo(
    () => filterTours(tours, { searchQuery, country, category }, lang),
    [tours, searchQuery, country, category, lang]
  );

  const hasActiveFilters = searchQuery.trim() !== '' || country !== 'all' || category !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setCountry('all');
    setCategory('all');
  };

  const resolveBookingDestination = (tour: TourItem): string => {
    switch (tour.department) {
      case 'tourPackages':
        return t.booking.destinationOptions[0];
      case 'turkeyDubai':
        return tour.country === 'uae'
          ? t.booking.destinationOptions[2]
          : t.booking.destinationOptions[1];
      case 'egypt':
        return t.booking.destinationOptions[3];
      default:
        return tour.title[lang];
    }
  };

  return (
    <section id="tours" className="py-20 sm:py-24 bg-white dark:bg-[#07111F]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#0393D2] dark:text-[#38BDF8] mb-2">
            {t.tours.sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1B32] dark:text-white tracking-tight text-balance mb-3">
            {t.tours.heading}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.tours.subheading}
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1B2E] mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Search Input */}
            <div className="md:col-span-5">
              <label
                htmlFor="tour-search-input"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {t.tours.searchLabel}
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5"
                  aria-hidden="true"
                />
                <input
                  id="tour-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.tours.searchPlaceholder}
                  className="w-full h-11 ps-10 pe-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
                />
              </div>
            </div>

            {/* Country Filter */}
            <div className="md:col-span-3">
              <label
                htmlFor="tour-country-filter"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {t.tours.countryLabel}
              </label>
              <select
                id="tour-country-filter"
                value={country}
                onChange={(e) => setCountry(e.target.value as CountryCode | 'all')}
                className="w-full h-11 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
              >
                <option value="all">{t.tours.allCountries}</option>
                <option value="multi">{t.tours.countryOptions.multi}</option>
                <option value="turkey">{t.tours.countryOptions.turkey}</option>
                <option value="uae">{t.tours.countryOptions.uae}</option>
                <option value="egypt">{t.tours.countryOptions.egypt}</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="md:col-span-3">
              <label
                htmlFor="tour-category-filter"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {t.tours.categoryLabel}
              </label>
              <select
                id="tour-category-filter"
                value={category}
                onChange={(e) => setCategory(e.target.value as TourCategory | 'all')}
                className="w-full h-11 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
              >
                <option value="all">{t.tours.allCategories}</option>
                <option value="packages">{t.tours.categoryOptions.packages}</option>
                <option value="turkey">{t.tours.categoryOptions.turkey}</option>
                <option value="dubai">{t.tours.categoryOptions.dubai}</option>
                <option value="egypt">{t.tours.categoryOptions.egypt}</option>
              </select>
            </div>

            {/* Reset Action */}
            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                title={t.tours.resetFilters}
                aria-label={t.tours.resetFilters}
                className="h-11 w-full md:w-11 inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#07111F] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span className="md:hidden text-xs font-medium">{t.tours.resetFilters}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Loading Skeletons (if optional legacy API enabled) */}
        {isLoadingApi && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6" aria-busy="true">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#0D1B2E] animate-pulse"
              >
                <div className="h-48 bg-slate-200 dark:bg-slate-800" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
                  <div className="h-5 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
                  <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tour Cards 4-Column Grid or Empty State */}
        {filteredTours.length === 0 ? (
          <div className="text-center py-16 px-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-[#0D1B2E]/50">
            <h3 className="text-lg font-semibold text-[#0B1B32] dark:text-white mb-2">
              {t.tours.emptyTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 max-w-md mx-auto">
              {t.tours.emptyBody}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="h-10 px-5 rounded-lg bg-[#0B1B32] dark:bg-[#0393D2] text-white text-sm font-medium hover:bg-[#0393D2] dark:hover:bg-[#0284C7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
            >
              {t.tours.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="tours-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredTours.map((tour) => {
              const opensSubMenu = Boolean(tour.opensModal);
              const handleOpenSubMenu = () => {
                if (tour.opensModal === 'tourPackages') {
                  onOpenTourPackagesMenu();
                } else if (tour.opensModal === 'egypt') {
                  onOpenEgyptMenu();
                }
              };

              return (
                <article
                  key={tour.id}
                  className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B2E] overflow-hidden transition-transform duration-200 hover:-translate-y-1"
                >
                  <div
                    className={`relative h-48 overflow-hidden bg-slate-100 dark:bg-[#0A1628] ${
                      opensSubMenu ? 'cursor-pointer' : ''
                    }`}
                    onClick={opensSubMenu ? handleOpenSubMenu : undefined}
                  >
                    <ResilientImage
                      src={tour.imageUrl}
                      alt={`${tour.title[lang]} — ${tour.countryLabel[lang]}`}
                      variant={tour.placeholderVariant}
                      fallbackLabel={tour.countryLabel[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 p-5 flex flex-col">
                    {/* Clean unboxed category indicator */}
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#0393D2] dark:text-[#38BDF8] mb-2">
                      <span>{tour.countryLabel[lang]}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#0B1B32] dark:text-white leading-snug mb-2">
                      {tour.title[lang]}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1">
                      {tour.shortDescription[lang]}
                    </p>

                    {/* Departures & Honest Price Row */}
                    <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 space-y-1.5 mb-5">
                      <div className="flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C59B48]" aria-hidden="true" />
                        <span>
                          {t.tours.departuresPrefix}: {tour.departureCities.join(', ')}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {tour.priceLabel ? (
                          <>
                            {tour.oldPriceLabel && (
                              <span className="line-through text-slate-400 me-2 tabular-nums">
                                {tour.oldPriceLabel}
                              </span>
                            )}
                            <span className="tabular-nums">{tour.priceLabel}</span>
                          </>
                        ) : (
                          t.tours.priceUnavailable
                        )}
                      </p>
                    </div>

                    {/* Card Actions */}
                    <div className="flex flex-col gap-2">
                      {opensSubMenu ? (
                        <button
                          type="button"
                          onClick={handleOpenSubMenu}
                          data-testid={`open-menu-${tour.id}`}
                          className="w-full h-10 px-4 rounded-lg bg-[#0B1B32] dark:bg-[#0393D2] text-white text-xs font-semibold hover:bg-[#0393D2] dark:hover:bg-[#0284C7] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B48]"
                        >
                          <LayoutGrid className="w-3.5 h-3.5 text-[#E3C27A] dark:text-white" aria-hidden="true" />
                          <span>{t.tours.openMenuCta}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onInquireTour(resolveBookingDestination(tour))}
                          className="w-full h-10 px-4 rounded-lg bg-[#0B1B32] dark:bg-[#0393D2] text-white text-xs font-semibold hover:bg-[#0393D2] dark:hover:bg-[#0284C7] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B48]"
                        >
                          <Send className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.tours.contactAdmin}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedTour(tour)}
                        className="w-full h-9 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
                      >
                        {t.tours.viewDetails}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Tour Details Modal */}
      {selectedTour && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedTour(null);
            }
          }}
        >
          <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl">
            <div className="relative h-56 sm:h-64 bg-slate-100 dark:bg-[#07111F]">
              <ResilientImage
                src={selectedTour.imageUrl}
                alt={selectedTour.title[lang]}
                variant={selectedTour.placeholderVariant}
                fallbackLabel={selectedTour.countryLabel[lang]}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <button
                type="button"
                onClick={() => setSelectedTour(null)}
                aria-label={t.tours.modalClose}
                className="absolute top-4 end-4 h-9 w-9 rounded-full bg-black/65 text-white hover:bg-black/85 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#0393D2] dark:text-[#38BDF8] mb-1.5">
                {selectedTour.countryLabel[lang]} · {t.tours.modalTitleSuffix}
              </p>
              <h3
                id="tour-modal-title"
                className="font-display text-2xl font-semibold text-[#0B1B32] dark:text-white mb-3"
              >
                {selectedTour.title[lang]}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                {selectedTour.fullDescription[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200 dark:border-slate-800 mb-5">
                <div>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
                    {t.tours.modalDeparturesTitle}
                  </span>
                  <span className="text-sm font-medium text-[#0B1B32] dark:text-white">
                    {selectedTour.departureCities.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
                    {t.tours.modalPriceTitle}
                  </span>
                  <span className="text-sm font-semibold text-[#0393D2] dark:text-[#38BDF8]">
                    {selectedTour.priceLabel ?? t.tours.priceUnavailable}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {t.tours.modalVerifiedNote}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <a
                  href={ADMIN_CONTACTS[selectedTour.department].telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded-lg border border-[#0393D2]/40 text-xs font-semibold text-[#0393D2] dark:text-[#38BDF8] hover:bg-[#0393D2]/10 inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ADMIN_CONTACTS[selectedTour.department].telegramHandle}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const dest = resolveBookingDestination(selectedTour);
                    setSelectedTour(null);
                    onInquireTour(dest);
                  }}
                  className="h-10 px-5 rounded-lg bg-[#0B1B32] dark:bg-[#0393D2] text-white text-sm font-semibold hover:bg-[#0393D2] dark:hover:bg-[#0284C7] transition-colors"
                >
                  {t.tours.contactAdmin}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
