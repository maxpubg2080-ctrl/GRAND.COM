import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSET_INVENTORY } from '../config/assets';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode } from '../types/travel';

interface ExperienceBannerProps {
  t: TranslationDictionary;
  lang: LanguageCode;
  onContactClick: () => void;
}

export const ExperienceBanner: React.FC<ExperienceBannerProps> = ({
  t,
  lang,
  onContactClick,
}) => {
  const isRtl = lang === 'ar';

  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-[#07111F]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[340px] sm:min-h-[380px] flex items-center">
          <img
            src={ASSET_INVENTORY.experienceBg}
            alt="Natural desert canyon landscape backdrop for Grand Turan travel services"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#07111F]/90 via-[#0B1B32]/75 to-[#07111F]/70"
          />

          <div className="relative z-10 px-6 sm:px-12 py-12 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E3C27A] mb-3">
              {t.experience.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white leading-tight text-balance mb-4">
              {t.experience.heading}
            </h2>
            <p className="text-base text-slate-200 leading-relaxed max-w-xl mb-7">
              {t.experience.subheading}
            </p>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2.5 h-11 px-6 rounded-lg bg-[#C59B48] hover:bg-[#B48834] text-[#07111F] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{t.experience.cta}</span>
              <ArrowRight
                className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
