import React from 'react';
import { ArrowUpRight, Phone, Send } from 'lucide-react';
import { ADMIN_CONTACTS, TELEGRAM_OFFER_LINKS } from '../config/socialLinks';
import { VISA_DESTINATIONS } from '../data/visas';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode } from '../types/travel';
import { ResilientImage } from './DestinationArtwork';

interface VisaSectionProps {
  t: TranslationDictionary;
  lang: LanguageCode;
  onContactVisaAdmin: (destinationLabel: string) => void;
  onOpenSeparateMenu: () => void;
}

export const VisaSection: React.FC<VisaSectionProps> = ({
  t,
  lang,
  onContactVisaAdmin,
  onOpenSeparateMenu,
}) => {
  const featuredVisas = VISA_DESTINATIONS.filter((item) => item.featuredOnMain);
  const visaAdmin = ADMIN_CONTACTS.visa;

  return (
    <section
      id="visa"
      className="py-20 sm:py-24 bg-slate-50/70 dark:bg-[#0A1628] border-y border-slate-200/70 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0393D2] dark:text-[#38BDF8] mb-2">
              {t.visa.sectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1B32] dark:text-white tracking-tight text-balance mb-3">
              {t.visa.heading}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.visa.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSeparateMenu}
            data-testid="open-visa-menu-button"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#0B1B32] dark:bg-[#0393D2] text-white text-sm font-semibold hover:bg-[#0393D2] dark:hover:bg-[#0284C7] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B48]"
          >
            <span>{t.visa.openSeparateMenuButton}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3 Featured Visa Countries Grid (Full 21 Countries inside Visa Menu) */}
        <div
          data-testid="visa-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {featuredVisas.map((visa) => (
            <article
              key={visa.id}
              onClick={onOpenSeparateMenu}
              className="cursor-pointer group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B2E] overflow-hidden transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden bg-slate-100 dark:bg-[#07111F]">
                <ResilientImage
                  src={visa.imageUrl}
                  alt={visa.countryName[lang]}
                  variant={visa.artworkVariant}
                  fallbackLabel={visa.countryName[lang]}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 p-5 flex flex-col">
                <p className="text-xs font-medium text-[#0393D2] dark:text-[#38BDF8] mb-1.5">
                  {visa.regionLabel[lang]}
                </p>
                <h3 className="text-lg font-semibold text-[#0B1B32] dark:text-white mb-2">
                  {visa.countryName[lang]}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  {visa.shortDescription[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Visa Admin Footer Bar below the 3 Cards */}
        <div
          data-testid="visa-section-admin-bar"
          className="mt-8 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B2E] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold text-[#0393D2] dark:text-[#38BDF8] mb-1">
              {t.visa.adminTitle}
            </p>
            <a
              href={visaAdmin.phoneHref}
              dir="ltr"
              className="inline-flex items-center gap-2 text-lg font-semibold text-[#0B1B32] dark:text-white hover:text-[#0393D2] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C59B48]" aria-hidden="true" />
              <span>{visaAdmin.displayPhone}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={visaAdmin.telegramUrl}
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
              className="h-10 px-4 rounded-lg border border-[#0393D2]/35 bg-[#0393D2]/10 text-[#0393D2] dark:text-[#38BDF8] hover:bg-[#0393D2]/20 text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@GrandTuran_visa</span>
            </a>

            <button
              type="button"
              onClick={() => onContactVisaAdmin(t.booking.destinationOptions[4])}
              className="h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0B1B32] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              {t.visa.formButton}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
