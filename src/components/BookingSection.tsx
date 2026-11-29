import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Phone, Send, UserCheck } from 'lucide-react';
import { ADMIN_CONTACTS, ORDERED_CONTACT_LIST } from '../config/socialLinks';
import { TranslationDictionary } from '../i18n/translations';
import {
  AdminDepartmentId,
  BookingFormValues,
  BookingValidationErrors,
  LanguageCode,
} from '../types/travel';
import {
  buildTelegramInquiryMessage,
  buildTelegramInquiryUrl,
  resolveAdminForDestination,
  validateBookingForm,
} from '../utils/booking';
import { CelestialMenuBackdrop } from './CelestialMenuBackdrop';

interface BookingSectionProps {
  t: TranslationDictionary;
  lang: LanguageCode;
  preselectedDestination?: string;
  preselectedNote?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  t,
  lang,
  preselectedDestination,
  preselectedNote,
}) => {
  const [formValues, setFormValues] = useState<BookingFormValues>({
    fullName: '',
    phone: '',
    destination: '',
    travelers: '2',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [preparedInquiry, setPreparedInquiry] = useState<{
    message: string;
    url: string;
    adminHandle: string;
    adminPhone: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedDestination || preselectedNote) {
      setFormValues((prev) => ({
        ...prev,
        destination: preselectedDestination ?? prev.destination,
        message: preselectedNote ? preselectedNote : prev.message,
      }));
      setPreparedInquiry(null);
      setErrors((prev) => ({ ...prev, destination: undefined }));
    }
  }, [preselectedDestination, preselectedNote]);

  const handleChange = (field: keyof BookingFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const getAdminLabel = (id: AdminDepartmentId): string => {
    switch (id) {
      case 'tourPackages':
        return t.booking.tourPackagesAdminLabel;
      case 'turkeyDubai':
        return t.booking.turkeyDubaiAdminLabel;
      case 'egypt':
        return t.booking.egyptAdminLabel;
      case 'visa':
        return t.booking.visaAdminLabel;
      case 'developer':
        return t.booking.developerLabel;
      default:
        return t.booking.tourPackagesAdminLabel;
    }
  };

  const activeRoutedAdmin = resolveAdminForDestination(
    formValues.destination || t.booking.destinationOptions[0]
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(formValues, t.booking.validation);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const routedAdmin = resolveAdminForDestination(formValues.destination);
    const message = buildTelegramInquiryMessage(formValues, lang);
    const url = buildTelegramInquiryUrl(formValues, lang, routedAdmin.telegramUrl);
    setPreparedInquiry({
      message,
      url,
      adminHandle: routedAdmin.telegramHandle,
      adminPhone: routedAdmin.displayPhone,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedInquiry) return;
    try {
      await navigator.clipboard.writeText(preparedInquiry.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const destinationChoices = Array.from(
    new Set([
      ...t.booking.destinationOptions,
      ...(preselectedDestination ? [preselectedDestination] : []),
    ])
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden scroll-mt-20 py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/80"
    >
      {/* Dual-theme Cosmic Starlight Space Backdrop */}
      <CelestialMenuBackdrop variant="contact" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#0393D2] dark:text-[#38BDF8] mb-2">
            {t.booking.sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1B32] dark:text-white tracking-tight text-balance mb-3">
            {t.booking.heading}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.booking.subheading}
          </p>
        </div>

        {/* 1. TOP (TEPAGA): Telegram Inquiry Form */}
        <div
          data-testid="booking-form-wrapper"
          className="max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl border border-slate-200/90 dark:border-slate-700/70 bg-white/95 dark:bg-[#0B1B32]/90 backdrop-blur-md shadow-xl"
        >
          {!preparedInquiry ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-xl font-semibold text-[#0B1B32] dark:text-white">
                  {t.booking.formTitle}
                </h3>

                {/* Live Assigned Admin Indicator */}
                <div
                  data-testid="routed-admin-indicator"
                  className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
                >
                  <UserCheck className="w-4 h-4 text-[#0393D2] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span>{t.booking.routedAdminPrefix}:</span>
                  <strong className="font-semibold text-[#0B1B32] dark:text-white">
                    {activeRoutedAdmin.telegramHandle}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-full-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.booking.fullNameLabel} *
                  </label>
                  <input
                    id="booking-full-name"
                    type="text"
                    required
                    value={formValues.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder={t.booking.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full h-11 px-3.5 rounded-lg border bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2] ${
                      errors.fullName
                        ? 'border-rose-500 dark:border-rose-400'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.booking.phoneLabel} *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={formValues.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder={t.booking.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full h-11 px-3.5 rounded-lg border bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2] ${
                      errors.phone
                        ? 'border-rose-500 dark:border-rose-400'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Destination */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="booking-destination"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.booking.destinationLabel} *
                  </label>
                  <select
                    id="booking-destination"
                    required
                    value={formValues.destination}
                    onChange={(e) => handleChange('destination', e.target.value)}
                    aria-invalid={Boolean(errors.destination)}
                    className={`w-full h-11 px-3 rounded-lg border bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2] ${
                      errors.destination
                        ? 'border-rose-500 dark:border-rose-400'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <option value="">{t.booking.destinationPlaceholder}</option>
                    {destinationChoices.map((dest) => (
                      <option key={dest} value={dest}>
                        {dest}
                      </option>
                    ))}
                  </select>
                  {errors.destination && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.destination}
                    </p>
                  )}
                </div>

                {/* Travelers */}
                <div>
                  <label
                    htmlFor="booking-travelers"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.booking.travelersLabel} *
                  </label>
                  <input
                    id="booking-travelers"
                    type="number"
                    min={1}
                    max={50}
                    required
                    value={formValues.travelers}
                    onChange={(e) => handleChange('travelers', e.target.value)}
                    aria-invalid={Boolean(errors.travelers)}
                    className={`w-full h-11 px-3.5 rounded-lg border bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2] ${
                      errors.travelers
                        ? 'border-rose-500 dark:border-rose-400'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  {errors.travelers && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.travelers}
                    </p>
                  )}
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.booking.dateLabel}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={formValues.preferredDate}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
                  />
                </div>
              </div>

              {/* Additional Message */}
              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {t.booking.messageLabel}
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  value={formValues.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={t.booking.messagePlaceholder}
                  className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#07111F] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0B1B32] dark:bg-[#0393D2] text-white text-sm font-semibold hover:bg-[#0393D2] dark:hover:bg-[#0284C7] transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B48]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t.booking.submitButton}</span>
              </button>
            </form>
          ) : (
            <div data-testid="telegram-inquiry-preview" className="space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-[#0B1B32] dark:text-white mb-2">
                  {t.booking.previewTitle}
                </h3>
                <p className="text-sm text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 rounded-lg p-3.5 leading-relaxed">
                  {t.booking.previewNotice}{' '}
                  <strong className="font-semibold">
                    {preparedInquiry.adminHandle} ({preparedInquiry.adminPhone})
                  </strong>
                </p>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-slate-800 rounded-xl p-4 leading-relaxed">
                {preparedInquiry.message}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={preparedInquiry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="routed-telegram-send-link"
                  className="flex-1 min-w-[220px] h-11 px-5 rounded-xl bg-[#0393D2] hover:bg-[#0284C7] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {t.booking.openTelegramButton} ({preparedInquiry.adminHandle})
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-2 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      <span>{t.booking.copiedFeedback}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{t.booking.copyMessageButton}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPreparedInquiry(null)}
                  className="h-11 px-4 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0B1B32] dark:hover:text-white"
                >
                  {t.booking.editInquiryButton}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 2. BOTTOM (PASTGA): 5 Direct Department Admins & Developer Contact Cards */}
        <div data-testid="contact-admins-grid" className="mt-12">
          <p className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 text-center mb-5">
            {t.booking.directCallTitle}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {ORDERED_CONTACT_LIST.map((admin) => (
              <div
                key={admin.id}
                className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] flex flex-col justify-between p-4 rounded-xl border border-slate-200/90 dark:border-slate-700/70 bg-white/90 dark:bg-[#0B1B32]/85 backdrop-blur-md"
              >
                <div>
                  <span className="block text-xs font-medium text-[#0393D2] dark:text-[#38BDF8] mb-1">
                    {getAdminLabel(admin.id)}
                  </span>
                  <a
                    href={admin.phoneHref}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] dark:text-white hover:text-[#0393D2] dark:hover:text-[#38BDF8] tabular-nums mb-3"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C59B48] shrink-0" aria-hidden="true" />
                    <span>{admin.displayPhone}</span>
                  </a>
                </div>

                <a
                  href={admin.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg bg-[#0393D2]/10 text-[#0393D2] dark:text-[#38BDF8] hover:bg-[#0393D2] hover:text-white text-xs font-semibold transition-colors"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{admin.telegramHandle}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
