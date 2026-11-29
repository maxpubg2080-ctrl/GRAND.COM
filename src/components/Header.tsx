import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { ASSET_INVENTORY } from '../config/assets';
import { TranslationDictionary } from '../i18n/translations';
import { LanguageCode, ThemeMode } from '../types/travel';
import { AppearanceMenu } from './AppearanceMenu';
import { CelestialMenuBackdrop } from './CelestialMenuBackdrop';

interface HeaderProps {
  t: TranslationDictionary;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  theme: ThemeMode;
  customBgColor: string | null;
  onSelectTheme: (theme: ThemeMode) => void;
  onChangeCustomBgColor: (hex: string | null) => void;
  activeSection: string;
  onBookClick: () => void;
  onOpenVisaMenu: () => void;
}

const LANGUAGE_OPTIONS: Array<{ code: LanguageCode; short: string; label: string }> = [
  { code: 'uz', short: 'UZ', label: "O'zbekcha" },
  { code: 'ru', short: 'RU', label: 'Русский' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ar', short: 'AR', label: 'العربية' },
];

export const Header: React.FC<HeaderProps> = ({
  t,
  lang,
  onChangeLang,
  theme,
  customBgColor,
  onSelectTheme,
  onChangeCustomBgColor,
  activeSection,
  onBookClick,
  onOpenVisaMenu,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'home', href: '#home', label: t.nav.home, isVisaTrigger: false },
    { id: 'tours', href: '#tours', label: t.nav.tours, isVisaTrigger: false },
    { id: 'offers', href: '#offers', label: t.nav.offers, isVisaTrigger: false },
    { id: 'visa', href: '#visa', label: t.nav.visa, isVisaTrigger: true },
    { id: 'about', href: '#about', label: t.nav.about, isVisaTrigger: false },
    { id: 'reviews', href: '#reviews', label: t.nav.reviews, isVisaTrigger: false },
    { id: 'contact', href: '#contact', label: t.nav.contact, isVisaTrigger: false },
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (href: string, isVisaTrigger: boolean) => {
    setMobileOpen(false);
    if (isVisaTrigger) {
      onOpenVisaMenu();
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 md:h-[74px] border-b border-white/15 bg-[#050D1C] text-white shadow-sm">
        {/* Evening / Celestial night-sky backdrop clipped strictly inside header */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <CelestialMenuBackdrop />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home', false);
            }}
            className="shrink-0 flex items-center gap-2.5 pe-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C27A] transition-opacity hover:opacity-95"
            aria-label="Grand Turan — Travel & Tour"
          >
            <img
              src={ASSET_INVENTORY.brandBlueLogo}
              alt="Grand Turan Travel Agency"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg object-cover border border-[#E3C27A]/40 shadow-sm shrink-0"
            />
            <span className="hidden xs:flex sm:flex flex-col leading-none">
              <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-white whitespace-nowrap">
                Grand Turan
              </span>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.18em] text-[#E3C27A] uppercase whitespace-nowrap mt-0.5">
                Travel agency
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              if (item.isVisaTrigger) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.href, true)}
                    className={`relative py-1 inline-flex items-center text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C27A] rounded cursor-pointer ${
                      isActive
                        ? 'text-[#E3C27A]'
                        : 'text-[#E3C27A]/90 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              }
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded ${
                    isActive ? 'text-[#38BDF8]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#D4AF61] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Controls: Language, Theme, Contact Admin CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Language Switcher */}
            <div className="relative flex items-center">
              <Globe
                className="w-3.5 h-3.5 text-sky-300 pointer-events-none absolute start-2 sm:start-2.5"
                aria-hidden="true"
              />
              <select
                aria-label={t.nav.languageAria}
                value={lang}
                onChange={(e) => onChangeLang(e.target.value as LanguageCode)}
                className="h-8 sm:h-9 ps-6 sm:ps-7 pe-1.5 sm:pe-2.5 max-w-[114px] sm:max-w-none text-[11px] sm:text-xs font-semibold rounded-lg border border-white/20 bg-white/10 text-white hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <option
                    key={option.code}
                    value={option.code}
                    className="bg-[#081526] text-white"
                  >
                    {option.short} · {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Appearance Menu: Light / Dark / Space + Edit Background Color */}
            <AppearanceMenu
              t={t}
              theme={theme}
              customBgColor={customBgColor}
              onSelectTheme={onSelectTheme}
              onChangeCustomBgColor={onChangeCustomBgColor}
            />

            {/* Primary Contact Admin Button */}
            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-lg bg-[#0393D2] text-white text-xs font-semibold tracking-wide hover:bg-[#0284C7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C27A]"
            >
              {t.nav.contactAdmin}
            </button>

            {/* Mobile / Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="xl:hidden h-8 w-8 sm:h-9 sm:w-9 inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {mobileOpen ? (
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer with Celestial Evening Backdrop */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden fixed inset-x-0 top-16 md:top-[74px] bottom-0 z-50 bg-[#050D1C] text-white border-t border-white/15 overflow-y-auto px-4 py-6"
        >
          <CelestialMenuBackdrop className="opacity-85" />
          <nav
            aria-label="Mobile navigation"
            className="relative z-10 max-w-md mx-auto flex flex-col gap-1.5"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              if (item.isVisaTrigger) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.href, true)}
                    className="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold text-[#E3C27A] bg-[#E3C27A]/10 border border-[#E3C27A]/25 hover:bg-[#E3C27A]/20 transition-colors text-start"
                  >
                    <span>{item.label}</span>
                  </button>
                );
              }
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0393D2]/25 text-[#38BDF8]'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}

            <div className="pt-4 mt-3 border-t border-white/15">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="w-full h-11 rounded-lg bg-[#0393D2] text-white text-sm font-semibold hover:bg-[#0284C7] transition-colors"
              >
                {t.nav.contactAdmin}
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
