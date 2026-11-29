import React, { useState } from 'react';
import { ChevronDown, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { OFFICE_MAP_LINKS } from '../config/socialLinks';
import { TranslationDictionary } from '../i18n/translations';

interface AboutSectionProps {
  t: TranslationDictionary;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  const [googleMenuOpen, setGoogleMenuOpen] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-24 bg-white dark:bg-[#07111F]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Lead Column + Office Map Locations */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0393D2] dark:text-[#38BDF8] mb-2">
                {t.about.sectionLabel}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1B32] dark:text-white tracking-tight text-balance mb-4">
                {t.about.heading}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.about.subheading}
              </p>
            </div>

            {/* Interactive Map Cards matching user placement */}
            <div className="space-y-3.5 pt-1" aria-label={t.about.maps.sectionTitle}>
              {/* 1. Google Karta (opens Andijon office location menu) */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-[#0D1B2E] overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => setGoogleMenuOpen((prev) => !prev)}
                  aria-expanded={googleMenuOpen}
                  aria-controls="google-maps-office-menu"
                  data-testid="google-maps-toggle"
                  className="w-full p-4 flex items-center justify-between gap-3 text-start hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#0393D2]/12 dark:bg-[#0393D2]/20 border border-[#0393D2]/25 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#0393D2] dark:text-[#38BDF8]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-[#0B1B32] dark:text-white">
                        {t.about.maps.googleTitle}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">
                        {t.about.maps.googleSubtitle}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-200 ${
                      googleMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {googleMenuOpen && (
                  <div
                    id="google-maps-office-menu"
                    data-testid="google-maps-menu"
                    className="px-4 pb-4 pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5 bg-white/75 dark:bg-[#091526]"
                  >
                    <a
                      href={OFFICE_MAP_LINKS.googleAndijon}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#0393D2] hover:bg-[#0284C7] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{t.about.maps.googleAndijonLabel}</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-90" aria-hidden="true" />
                    </a>
                    <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {t.about.maps.googleToshkentNote}
                    </p>
                  </div>
                )}
              </div>

              {/* 2. Yandex Map (Andijon & Toshkent offices) */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-[#0D1B2E] p-4 space-y-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-[#C59B48]/14 dark:bg-[#C59B48]/20 border border-[#C59B48]/30 flex items-center justify-center shrink-0">
                    <Navigation className="w-5 h-5 text-[#B4882E] dark:text-[#E3C27A]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#0B1B32] dark:text-white">
                      {t.about.maps.yandexTitle}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Andijon · Toshkent
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <a
                    href={OFFICE_MAP_LINKS.yandexAndijon}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="yandex-andijon-link"
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091526] text-xs font-semibold text-[#0B1B32] dark:text-white hover:border-[#0393D2] dark:hover:border-[#38BDF8] hover:text-[#0393D2] dark:hover:text-[#38BDF8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-[#0393D2] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
                      <span className="truncate">{t.about.maps.yandexAndijonLabel}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                  </a>

                  <a
                    href={OFFICE_MAP_LINKS.yandexToshkent}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="yandex-toshkent-link"
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091526] text-xs font-semibold text-[#0B1B32] dark:text-white hover:border-[#0393D2] dark:hover:border-[#38BDF8] hover:text-[#0393D2] dark:hover:text-[#38BDF8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-[#C59B48] dark:text-[#E3C27A] shrink-0" aria-hidden="true" />
                      <span className="truncate">{t.about.maps.yandexToshkentLabel}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Numbered Service Pillars Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.about.items.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D1B2E] transition-colors hover:border-[#0393D2]/50 dark:hover:border-[#38BDF8]/40"
              >
                <span className="block font-display text-lg font-semibold text-[#C59B48] dark:text-[#D4AF61] tabular-nums mb-2">
                  {item.number}.
                </span>
                <h3 className="text-base font-semibold text-[#0B1B32] dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
