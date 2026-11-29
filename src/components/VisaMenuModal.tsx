import React, { useEffect, useMemo, useState } from 'react';
import { Phone, Search, Send, X } from 'lucide-react';
import { ADMIN_CONTACTS, TELEGRAM_OFFER_LINKS } from '../config/socialLinks';
import { VISA_DESTINATIONS } from '../data/visas';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode } from '../types/travel';
import { CelestialMenuBackdrop } from './CelestialMenuBackdrop';
import { ResilientImage } from './DestinationArtwork';

interface VisaMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  lang: LanguageCode;
  onContactVisaAdmin: (destinationLabel: string, notePrefix?: string) => void;
}

export const VisaMenuModal: React.FC<VisaMenuModalProps> = ({
  isOpen,
  onClose,
  t,
  lang,
  onContactVisaAdmin,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const visibleVisas = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return VISA_DESTINATIONS;
    return VISA_DESTINATIONS.filter(
      (item) =>
        item.countryName[lang].toLowerCase().includes(q) ||
        item.countryName.en.toLowerCase().includes(q) ||
        item.regionLabel[lang].toLowerCase().includes(q)
    );
  }, [searchTerm, lang]);

  if (!isOpen) return null;

  const visaAdmin = ADMIN_CONTACTS.visa;
  const telegramUrlWithCountry = selectedCountry
    ? `${visaAdmin.telegramUrl}?text=${encodeURIComponent(
        `Assalomu alaykum! ${selectedCountry} vizasi bo'yicha ma'lumot olmoqchi edim.`
      )}`
    : visaAdmin.telegramUrl;

  return (
    <div
      id="visa-menu-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="visa-menu-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-[#081326] border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl">
        {/* Celestial Night-Sky Header inside the Dedicated 21-Country Visa Menu */}
        <div className="relative px-6 py-5 sm:px-8 sm:py-6 text-white bg-[#050D1C] border-b border-white/15 shrink-0">
          <CelestialMenuBackdrop variant="modal" />
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#E3C27A] mb-1">
                {t.visa.sectionLabel}
              </p>
              <h2
                id="visa-menu-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-white mb-1"
              >
                {t.visa.menuTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                {t.visa.menuSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.visa.closeMenuButton}
              className="h-9 w-9 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search bar for 21 visa countries */}
          <div className="relative z-10 mt-4 max-w-md">
            <Search
              className="w-4 h-4 text-slate-300 pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.tours.searchPlaceholder}
              aria-label={t.tours.searchLabel}
              className="w-full h-10 ps-10 pe-3.5 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            />
          </div>
        </div>

        {/* All 21 Visa Destinations Grid — No individual per-card Admin buttons */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div
            data-testid="visa-menu-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {visibleVisas.map((visa) => {
              const isSelected = selectedCountry === visa.countryName[lang];
              return (
                <article
                  key={visa.id}
                  onClick={() => setSelectedCountry(visa.countryName[lang])}
                  className={`cursor-pointer group flex flex-col rounded-xl border overflow-hidden transition-all duration-200 ${
                    isSelected
                      ? 'border-[#0393D2] ring-2 ring-[#0393D2]/30 bg-sky-50/40 dark:bg-[#10243F]'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1B2E] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="h-36 overflow-hidden bg-slate-100 dark:bg-[#07111F]">
                    <ResilientImage
                      src={visa.imageUrl}
                      alt={visa.countryName[lang]}
                      variant={visa.artworkVariant}
                      fallbackLabel={visa.countryName[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 p-4 flex flex-col">
                    <span className="text-[11px] font-medium text-[#0393D2] dark:text-[#38BDF8] mb-1">
                      {visa.regionLabel[lang]}
                    </span>
                    <h3 className="text-base font-semibold text-[#0B1B32] dark:text-white mb-1.5">
                      {visa.countryName[lang]}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {visa.shortDescription[lang]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-slate-500 dark:text-slate-400 text-center">
            {t.visa.verifiedNote}
          </p>
        </div>

        {/* Single Dedicated Visa Admin Footer at the Bottom of the Visa Menu */}
        <div
          data-testid="visa-menu-admin-footer"
          className="px-5 py-4 sm:px-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060E1B] shrink-0"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0393D2] dark:text-[#38BDF8]">
                {t.visa.adminTitle}
              </p>
              <a
                href={visaAdmin.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] dark:text-white hover:text-[#0393D2] tabular-nums mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#C59B48]" aria-hidden="true" />
                <span>{visaAdmin.displayPhone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={telegramUrlWithCountry}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-lg bg-[#0393D2] hover:bg-[#0284C7] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{visaAdmin.telegramHandle}</span>
              </a>

              <a
                href={TELEGRAM_OFFER_LINKS.visaChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-lg border border-[#0393D2]/40 bg-[#0393D2]/10 text-[#0393D2] dark:text-[#38BDF8] hover:bg-[#0393D2]/20 text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>@GrandTuran_visa</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactVisaAdmin(
                    t.booking.destinationOptions[4],
                    selectedCountry ? `${selectedCountry} vizasi` : undefined
                  );
                }}
                className="h-10 px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1B32] dark:text-white hover:bg-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                {t.visa.formButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
