import React from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { ASSET_INVENTORY } from '../config/assets';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode } from '../types/travel';

interface HeroSectionProps {
  t: TranslationDictionary;
  lang: LanguageCode;
  onExploreTours: () => void;
  onContactTeam: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  lang,
  onExploreTours,
  onContactTeam,
}) => {
  const isRtl = lang === 'ar';

  return (
    <section id="home" className="relative overflow-hidden bg-[#081526]">
      {/* Hero Backdrop Image */}
      <div className="relative min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex items-center">
        <img
          src={ASSET_INVENTORY.heroBanner}
          alt="Grand Turan international travel landmarks and aviation horizon"
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Sophisticated measured gradient scrim for crisp WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#07111F]/80 via-[#0B1B32]/70 to-[#07111F]/95"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] text-[#E3C27A] mb-4">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.12] tracking-tight text-balance mb-6">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-9">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreTours}
                className="inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-lg bg-[#0393D2] hover:bg-[#0284C7] text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform ${isRtl ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onContactTeam}
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-lg border border-white/35 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C27A]"
              >
                <PhoneCall className="w-4 h-4 text-[#E3C27A]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Architectural Summary Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#09182C]/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#D4AF61]">{t.hero.departuresLabel}</span>
            <span className="text-sm font-medium text-white">{t.hero.departuresValue}</span>
          </div>
          <div className="flex flex-col gap-1 sm:border-s sm:border-white/10 sm:ps-8">
            <span className="text-xs font-medium text-[#D4AF61]">{t.hero.assistanceLabel}</span>
            <span className="text-sm font-medium text-white">{t.hero.assistanceValue}</span>
          </div>
          <div className="flex flex-col gap-1 sm:border-s sm:border-white/10 sm:ps-8">
            <span className="text-xs font-medium text-[#D4AF61]">{t.hero.channelsLabel}</span>
            <span className="text-sm font-medium text-white">{t.hero.channelsValue}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
