import React, { useEffect } from 'react';
import { Phone, ScrollText, Send, X } from 'lucide-react';
import { ADMIN_CONTACTS } from '../config/socialLinks';
import { EGYPT_SERVICES } from '../data/egyptServices';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode } from '../types/travel';
import { CelestialMenuBackdrop } from './CelestialMenuBackdrop';
import { ResilientImage } from './DestinationArtwork';

interface EgyptMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  lang: LanguageCode;
  onOpenInquiryForm: (destinationLabel: string, notePrefix?: string) => void;
}

export const EgyptMenuModal: React.FC<EgyptMenuModalProps> = ({
  isOpen,
  onClose,
  t,
  lang,
  onOpenInquiryForm,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const egyptAdmin = ADMIN_CONTACTS.egypt;

  return (
    <div
      id="egypt-menu-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="egypt-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#081326] border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl">
        {/* Celestial Header */}
        <div className="relative px-6 py-5 sm:px-8 sm:py-6 text-white bg-[#050D1C] border-b border-white/15 shrink-0">
          <CelestialMenuBackdrop variant="modal" />
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#E3C27A] mb-1">
                <ScrollText className="w-4 h-4" aria-hidden="true" />
                <span>{t.egyptModal.badge}</span>
              </div>
              <h2
                id="egypt-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-white mb-1"
              >
                {t.egyptModal.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                {t.egyptModal.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.egyptModal.closeButton}
              className="h-9 w-9 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3 Visual Services: Egypt Tours, Egypt Visa, Cairo Invitation Letter */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div
            data-testid="egypt-services-grid"
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {EGYPT_SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1B2E] overflow-hidden"
              >
                <div className="h-44 overflow-hidden bg-slate-100 dark:bg-[#07111F]">
                  <ResilientImage
                    src={service.imageUrl}
                    alt={service.title[lang]}
                    variant={service.artworkVariant}
                    fallbackLabel={service.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-5 flex flex-col">
                  <p className="text-xs font-medium text-[#0393D2] dark:text-[#38BDF8] mb-1">
                    {service.badge[lang]}
                  </p>
                  <h3 className="text-lg font-semibold text-[#0B1B32] dark:text-white mb-2">
                    {service.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1">
                    {service.description[lang]}
                  </p>
                  <a
                    href={`${egyptAdmin.telegramUrl}?text=${encodeURIComponent(
                      `Assalomu alaykum! "${service.title[lang]}" bo'yicha ma'lumot olmoqchi edim.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-10 px-4 rounded-lg bg-[#0B1B32] dark:bg-[#0393D2] text-white text-xs font-semibold hover:bg-[#0393D2] dark:hover:bg-[#0284C7] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.egyptModal.contactAdminButton}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dedicated Egypt Admin Footer */}
        <div className="px-5 py-4 sm:px-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060E1B] shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0393D2] dark:text-[#38BDF8]">
                {t.egyptModal.adminTitle}
              </p>
              <a
                href={egyptAdmin.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] dark:text-white hover:text-[#0393D2] tabular-nums mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#C59B48]" aria-hidden="true" />
                <span>{egyptAdmin.displayPhone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={egyptAdmin.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-lg bg-[#0393D2] hover:bg-[#0284C7] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{egyptAdmin.telegramHandle}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInquiryForm(t.booking.destinationOptions[3]);
                }}
                className="h-10 px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1B32] dark:text-white hover:bg-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                {t.egyptModal.formButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
