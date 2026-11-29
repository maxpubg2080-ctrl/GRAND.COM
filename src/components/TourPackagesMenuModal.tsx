import React, { useEffect, useState } from 'react';
import { Globe2, Phone, Send, X } from 'lucide-react';
import { ADMIN_CONTACTS } from '../config/socialLinks';
import { TOUR_PACKAGE_COUNTRIES } from '../data/tourPackages';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode, TourPackageRegionFilter } from '../types/travel';
import { CelestialMenuBackdrop } from './CelestialMenuBackdrop';
import { ResilientImage } from './DestinationArtwork';

interface TourPackagesMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  lang: LanguageCode;
  onOpenInquiryForm: (destinationLabel: string, notePrefix?: string) => void;
}

export const TourPackagesMenuModal: React.FC<TourPackagesMenuModalProps> = ({
  isOpen,
  onClose,
  t,
  lang,
  onOpenInquiryForm,
}) => {
  const [regionFilter, setRegionFilter] = useState<TourPackageRegionFilter>('all');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const visiblePackages =
    regionFilter === 'all'
      ? TOUR_PACKAGE_COUNTRIES
      : TOUR_PACKAGE_COUNTRIES.filter((item) => item.region === regionFilter);

  const packageAdmin = ADMIN_CONTACTS.tourPackages;
  const telegramText = selectedCountry
    ? `${packageAdmin.telegramUrl}?text=${encodeURIComponent(
        `Assalomu alaykum! ${selectedCountry} bo'yicha tur paket haqida ma'lumot olmoqchi edim.`
      )}`
    : packageAdmin.telegramUrl;

  return (
    <div
      id="tour-packages-menu-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-packages-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-[#081326] border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl">
        {/* Celestial Header + 7 Region Filter Tabs */}
        <div className="relative px-6 py-5 sm:px-8 sm:py-6 text-white bg-[#050D1C] border-b border-white/15 shrink-0">
          <CelestialMenuBackdrop variant="modal" />
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#E3C27A] mb-1">
                <Globe2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.tourPackagesModal.badge}</span>
              </div>
              <h2
                id="tour-packages-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-white mb-1"
              >
                {t.tourPackagesModal.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                {t.tourPackagesModal.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.tourPackagesModal.closeButton}
              className="h-9 w-9 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 7 Interactive Region Tabs above the 4-column Grid */}
          <div className="relative z-10 flex flex-wrap gap-2 mt-4">
            {t.tourPackagesModal.regionTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRegionFilter(tab.id)}
                className={`h-8 px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  regionFilter === tab.id
                    ? 'bg-[#0393D2] text-white'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 12 Countries in Clean 4-Column Grid */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div
            data-testid="tour-packages-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            {visiblePackages.map((item) => {
              const isSelected = selectedCountry === item.countryName[lang];
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedCountry(item.countryName[lang])}
                  className={`cursor-pointer group flex flex-col rounded-xl border overflow-hidden transition-all duration-200 ${
                    isSelected
                      ? 'border-[#0393D2] ring-2 ring-[#0393D2]/30 bg-sky-50/40 dark:bg-[#10243F]'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1B2E] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="h-36 overflow-hidden bg-slate-100 dark:bg-[#07111F]">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.countryName[lang]}
                      variant={item.artworkVariant}
                      fallbackLabel={item.countryName[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 p-4 flex flex-col">
                    <p className="text-[11px] font-medium text-[#0393D2] dark:text-[#38BDF8] mb-1">
                      {item.highlightsLabel[lang]}
                    </p>
                    <h3 className="text-base font-semibold text-[#0B1B32] dark:text-white mb-1.5">
                      {item.countryName[lang]}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.shortDescription[lang]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Dedicated Tour Packages Admin Footer */}
        <div className="px-5 py-4 sm:px-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060E1B] shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0393D2] dark:text-[#38BDF8]">
                {t.tourPackagesModal.adminTitle}
              </p>
              <a
                href={packageAdmin.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] dark:text-white hover:text-[#0393D2] tabular-nums mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#C59B48]" aria-hidden="true" />
                <span>{packageAdmin.displayPhone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={telegramText}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-lg bg-[#0393D2] hover:bg-[#0284C7] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{packageAdmin.telegramHandle}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInquiryForm(
                    t.booking.destinationOptions[0],
                    selectedCountry ? `${selectedCountry} tur paketi` : undefined
                  );
                }}
                className="h-10 px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1B32] dark:text-white hover:bg-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                {t.tourPackagesModal.formButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
