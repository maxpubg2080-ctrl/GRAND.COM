import React from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { ASSET_INVENTORY } from '../config/assets';
import { TELEGRAM_OFFER_LINKS } from '../config/socialLinks';
import { TranslationDictionary } from '../i18n/translations';
import { ResilientImage } from './DestinationArtwork';

interface SpecialOffersSectionProps {
  t: TranslationDictionary;
}

export const SpecialOffersSection: React.FC<SpecialOffersSectionProps> = ({ t }) => {
  const offers = [
    {
      id: 'international-travel',
      label: t.offers.internationalLabel,
      title: t.offers.internationalTitle,
      body: t.offers.internationalBody,
      cta: t.offers.internationalCta,
      href: TELEGRAM_OFFER_LINKS.internationalTravel,
      image: ASSET_INVENTORY.offerInternational,
      variant: 'international' as const,
    },
    {
      id: 'uzbekistan-avia-tours',
      label: t.offers.uzbekistanLabel,
      title: t.offers.uzbekistanTitle,
      body: t.offers.uzbekistanBody,
      cta: t.offers.uzbekistanCta,
      href: TELEGRAM_OFFER_LINKS.aviaAndUzbekistan,
      image: ASSET_INVENTORY.offerUzbekistan,
      variant: 'travel' as const,
    },
  ];

  return (
    <section
      id="offers"
      className="py-20 sm:py-24 bg-slate-50/70 dark:bg-[#0A1628] border-y border-slate-200/70 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#0393D2] dark:text-[#38BDF8] mb-2">
            {t.offers.sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1B32] dark:text-white tracking-tight text-balance mb-3">
            {t.offers.heading}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.offers.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="group relative min-h-[340px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex items-end"
            >
              <div className="absolute inset-0">
                <ResilientImage
                  src={offer.image}
                  alt={offer.title}
                  variant={offer.variant}
                  fallbackLabel={offer.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07111F]/95 via-[#0B1B32]/65 to-[#0B1B32]/25"
                />
              </div>

              <div className="relative z-10 p-7 sm:p-9 w-full">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#E3C27A] mb-2">
                  {offer.label}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-3 text-balance">
                  {offer.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg mb-6">
                  {offer.body}
                </p>
                <a
                  href={offer.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-white text-[#0B1B32] hover:bg-[#0393D2] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{offer.cta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
