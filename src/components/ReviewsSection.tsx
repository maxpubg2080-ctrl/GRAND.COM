import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode } from '../types/travel';

interface ReviewsSectionProps {
  t: TranslationDictionary;
  lang: LanguageCode;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ t, lang }) => {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 bg-slate-50/70 dark:bg-[#0A1628] border-y border-slate-200/70 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#0393D2] dark:text-[#38BDF8] mb-2">
            {t.reviews.sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1B32] dark:text-white tracking-tight text-balance mb-3">
            {t.reviews.heading}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.reviews.subheading}
          </p>
        </div>

        {/* Preserved 3 Original Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => {
            const initial = review.name.charAt(0).toUpperCase();
            return (
              <article
                key={review.id}
                className="flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B2E]"
              >
                <div>
                  <Quote
                    className="w-5 h-5 text-[#C59B48] dark:text-[#D4AF61] mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-[#0B1B32] dark:text-white mb-2.5">
                    {review.headline[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    “{review.quote[lang]}”
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-5 mt-6 border-t border-slate-100 dark:border-slate-800">
                  {review.avatarUrl ? (
                    <img
                      src={review.avatarUrl}
                      alt={review.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-[#0B1B32] dark:bg-[#0393D2]/20 text-white dark:text-[#38BDF8] font-semibold text-sm flex items-center justify-center shrink-0"
                    >
                      {initial}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#0B1B32] dark:text-white">
                      {review.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {review.role[lang]}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
