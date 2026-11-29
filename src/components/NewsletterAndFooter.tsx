import React, { useState } from 'react';
import { ArrowUp, Mail, Send, X } from 'lucide-react';
import { ASSET_INVENTORY } from '../config/assets';
import {
  ORDERED_CONTACT_LIST,
  SOCIAL_LINKS,
  TELEGRAM_OFFER_LINKS,
} from '../config/socialLinks';
import { TranslationDictionary } from '../i18n/translations';

interface NewsletterAndFooterProps {
  t: TranslationDictionary;
}

type LegalTopic = 'privacy' | 'terms' | 'legal' | null;

export const NewsletterAndFooter: React.FC<NewsletterAndFooterProps> = ({ t }) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalTopic>(null);

  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setEmailError(t.newsletter.invalidEmail);
      setSubmittedNotice(false);
      return;
    }
    setEmailError(null);
    setSubmittedNotice(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Newsletter / Stay Connected Band */}
      <section className="py-16 bg-[#0B1B32] dark:bg-[#060E1A] text-white border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex items-start gap-4">
              {ASSET_INVENTORY.subscribeIcon ? (
                <img
                  src={ASSET_INVENTORY.subscribeIcon}
                  alt=""
                  className="w-12 h-12 object-contain shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-[#0393D2]/20 border border-[#0393D2]/40 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
                </div>
              )}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-1.5">
                  {t.newsletter.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {t.newsletter.subheading}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    {t.newsletter.emailLabel}
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder={t.newsletter.emailPlaceholder}
                    className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  />
                  <button
                    type="submit"
                    className="h-12 px-6 rounded-xl bg-[#0393D2] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {t.newsletter.submitButton}
                  </button>
                </div>

                {emailError && (
                  <p role="alert" className="text-xs text-rose-300">
                    {emailError}
                  </p>
                )}

                {submittedNotice && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm text-slate-200 space-y-2.5"
                  >
                    <p>{t.newsletter.readyNotice}</p>
                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={TELEGRAM_OFFER_LINKS.internationalTravel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0393D2] text-white text-xs font-semibold hover:bg-[#0284C7]"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>@grandturan_tour</span>
                      </a>
                      <a
                        href={TELEGRAM_OFFER_LINKS.aviaAndUzbekistan}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 text-white text-xs font-semibold hover:bg-white/25"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>@Aviakassa_GrandTuran</span>
                      </a>
                      <a
                        href={TELEGRAM_OFFER_LINKS.visaChannel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 text-white text-xs font-semibold hover:bg-white/25"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>@GrandTuran_visa</span>
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-white dark:bg-[#07111F] border-t border-slate-200 dark:border-slate-800 pt-16 pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800">
            {/* Brand & Description */}
            <div className="lg:col-span-3 space-y-4">
              <div className="inline-flex items-center gap-3">
                <img
                  src={ASSET_INVENTORY.brandBlueLogo}
                  alt="Grand Turan Travel Agency"
                  className="h-11 w-11 rounded-xl object-cover border border-slate-200 dark:border-white/20 shadow-xs shrink-0"
                />
                <div className="leading-none">
                  <span className="block font-display text-lg font-semibold text-[#0B1B32] dark:text-white">
                    Grand Turan
                  </span>
                  <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0393D2] dark:text-[#E3C27A] mt-1">
                    Travel &amp; Tour
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xs">
                {t.footer.description}
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-[#0B1B32] dark:text-white mb-4">
                {t.footer.navigationTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <li>
                  <a href="#home" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#tours" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.nav.tours}
                  </a>
                </li>
                <li>
                  <a href="#offers" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.nav.offers}
                  </a>
                </li>
                <li>
                  <a href="#visa" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.nav.visa}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.nav.reviews}
                  </a>
                </li>
              </ul>
            </div>

            {/* Destinations */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-[#0B1B32] dark:text-white mb-4">
                {t.footer.destinationsTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <li>
                  <a href="#tours" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.tours.categoryOptions.packages}
                  </a>
                </li>
                <li>
                  <a href="#tours" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.tours.categoryOptions.turkey}
                  </a>
                </li>
                <li>
                  <a href="#tours" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.tours.categoryOptions.dubai}
                  </a>
                </li>
                <li>
                  <a href="#tours" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.tours.categoryOptions.egypt}
                  </a>
                </li>
                <li>
                  <a href="#visa" className="hover:text-[#0393D2] dark:hover:text-[#38BDF8]">
                    {t.visa.heading}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Social Channels (Compact) */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-[#0B1B32] dark:text-white mb-2.5">
                  {t.footer.contactTitle}
                </h3>
                <div className="space-y-1.5 text-xs">
                  {ORDERED_CONTACT_LIST.map((admin) => {
                    const shortLabel =
                      admin.id === 'tourPackages'
                        ? t.tours.categoryOptions.packages
                        : admin.id === 'turkeyDubai'
                        ? 'Turkiya & Dubay'
                        : admin.id === 'egypt'
                        ? t.tours.categoryOptions.egypt
                        : admin.id === 'visa'
                        ? t.nav.visa
                        : t.booking.developerLabel;
                    return (
                      <div
                        key={admin.id}
                        className="flex flex-wrap items-center justify-between gap-2 py-1 border-b border-slate-100 dark:border-slate-800/70 last:border-b-0"
                      >
                        <span className="text-slate-500 dark:text-slate-400 font-medium">
                          {shortLabel}
                        </span>
                        <div className="flex items-center gap-2">
                          <a
                            href={admin.phoneHref}
                            dir="ltr"
                            className="font-semibold text-[#0B1B32] dark:text-white hover:text-[#0393D2] dark:hover:text-[#38BDF8] tabular-nums"
                          >
                            {admin.displayPhone}
                          </a>
                          <a
                            href={admin.telegramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#0393D2] dark:text-[#38BDF8] hover:underline"
                          >
                            {admin.telegramHandle}
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#0B1B32] dark:text-white mb-2">
                  {t.footer.channelsTitle}
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-slate-600 dark:text-slate-300 hover:text-[#0393D2] dark:hover:text-[#38BDF8] underline-offset-4 hover:underline"
                    >
                      {item.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <p className="tabular-nums">
              © {currentYear} {t.footer.copyrightSuffix}
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#0B1B32] dark:hover:text-white"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#0B1B32] dark:hover:text-white"
              >
                {t.footer.terms}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('legal')}
                className="hover:text-[#0B1B32] dark:hover:text-white"
              >
                {t.footer.legalNotice}
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label={t.footer.backToTop}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0B1B32] dark:text-slate-200 hover:text-[#0393D2] dark:hover:text-[#38BDF8]"
              >
                <span>{t.footer.backToTop}</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal / Privacy / Terms Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLegalModal(null);
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-700 p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3
                id="legal-modal-title"
                className="text-lg font-semibold text-[#0B1B32] dark:text-white"
              >
                {legalModal === 'privacy'
                  ? t.footer.privacy
                  : legalModal === 'terms'
                  ? t.footer.terms
                  : t.footer.legalNotice}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={t.footer.legalModalClose}
                className="h-8 w-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center text-slate-600 dark:text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {legalModal === 'privacy'
                ? t.footer.privacyBody
                : legalModal === 'terms'
                ? t.footer.termsBody
                : t.footer.legalBody}
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="h-9 px-4 rounded-lg bg-[#0B1B32] dark:bg-[#0393D2] text-white text-xs font-semibold"
              >
                {t.footer.legalModalClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
