import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AssistantChatWidget } from './components/AssistantChatWidget';
import { BookingSection } from './components/BookingSection';
import { EgyptMenuModal } from './components/EgyptMenuModal';
import { ExperienceBanner } from './components/ExperienceBanner';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsletterAndFooter } from './components/NewsletterAndFooter';
import { ReviewsSection } from './components/ReviewsSection';
import { SpaceThemeBackdrop } from './components/SpaceThemeBackdrop';
import { SpecialOffersSection } from './components/SpecialOffersSection';
import { TourPackagesMenuModal } from './components/TourPackagesMenuModal';
import { ToursSection } from './components/ToursSection';
import { VisaMenuModal } from './components/VisaMenuModal';
import { VisaSection } from './components/VisaSection';
import { STATIC_TOURS } from './data/tours';
import { TRANSLATIONS } from './i18n/translations';
import { LanguageCode, ThemeMode, TourItem } from './types/travel';
import { fetchLegacyToursSafe } from './utils/legacyTourApi';
import { isHexColorDark, isValidHexColor } from './utils/themeAppearance';

const STORAGE_LANG_KEY = 'grandturan_lang';
const STORAGE_THEME_KEY = 'grandturan_theme';
const STORAGE_BG_COLOR_KEY = 'grandturan_bg_color';

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'uz' || saved === 'ru' || saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'uz';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light' || saved === 'space') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function getInitialCustomBgColor(): string | null {
  try {
    const saved = localStorage.getItem(STORAGE_BG_COLOR_KEY);
    if (isValidHexColor(saved)) {
      return saved;
    }
  } catch {
    // Ignore
  }
  return null;
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(getInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [customBgColor, setCustomBgColor] = useState<string | null>(getInitialCustomBgColor);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preselectedDestination, setPreselectedDestination] = useState<string | undefined>(undefined);
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>(undefined);
  const [tours, setTours] = useState<TourItem[]>(STATIC_TOURS);
  const [isLoadingApi, setIsLoadingApi] = useState<boolean>(false);
  const [isVisaMenuOpen, setIsVisaMenuOpen] = useState<boolean>(false);
  const [isTourPackagesMenuOpen, setIsTourPackagesMenuOpen] = useState<boolean>(false);
  const [isEgyptMenuOpen, setIsEgyptMenuOpen] = useState<boolean>(false);

  const t = TRANSLATIONS[lang];

  // Sync HTML lang, dir (RTL for Arabic), and page title
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.meta.pageTitle;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang, t.meta.pageTitle]);

  // Sync Light / Dark / Space classes + custom website background color
  useEffect(() => {
    const root = document.documentElement;

    if (isValidHexColor(customBgColor)) {
      root.classList.add('has-custom-bg');
      root.classList.remove('space');
      root.style.setProperty('--site-custom-bg', customBgColor);
      if (isHexColorDark(customBgColor)) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      try {
        localStorage.setItem(STORAGE_BG_COLOR_KEY, customBgColor);
      } catch {
        // Ignore
      }
    } else {
      root.classList.remove('has-custom-bg');
      root.style.removeProperty('--site-custom-bg');
      if (theme === 'space') {
        root.classList.add('dark', 'space');
      } else if (theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('space');
      } else {
        root.classList.remove('dark', 'space');
      }
      try {
        localStorage.removeItem(STORAGE_BG_COLOR_KEY);
      } catch {
        // Ignore
      }
    }

    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme, customBgColor]);

  // Optional legacy API fetch (only executes when LEGACY_API_CONFIG.enabled is true)
  useEffect(() => {
    let mounted = true;
    const loadOptionalFeed = async () => {
      const result = await fetchLegacyToursSafe();
      if (!mounted) return;
      if (result.status === 'ok' && result.tours.length > 0) {
        setTours([...STATIC_TOURS, ...result.tours]);
      }
      setIsLoadingApi(false);
    };
    loadOptionalFeed();
    return () => {
      mounted = false;
    };
  }, []);

  // Track active section in viewport
  useEffect(() => {
    const sectionIds = ['home', 'tours', 'offers', 'visa', 'about', 'reviews', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenInquiryForm = (destinationLabel: string, notePrefix?: string) => {
    setPreselectedDestination(destinationLabel);
    setPreselectedNote(notePrefix);
    scrollToSection('contact');
  };

  return (
    <div
      id="gt-app-shell"
      className="relative min-h-screen flex flex-col bg-white dark:bg-[#07111F] text-slate-900 dark:text-slate-100"
    >
      {theme === 'space' && !customBgColor && <SpaceThemeBackdrop />}

      <Header
        t={t}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        customBgColor={customBgColor}
        onSelectTheme={setTheme}
        onChangeCustomBgColor={setCustomBgColor}
        activeSection={activeSection}
        onBookClick={() => scrollToSection('contact')}
        onOpenVisaMenu={() => setIsVisaMenuOpen(true)}
      />

      <main className="relative z-10 flex-1">
        <HeroSection
          t={t}
          lang={lang}
          onExploreTours={() => scrollToSection('tours')}
          onContactTeam={() => scrollToSection('contact')}
        />

        <ToursSection
          t={t}
          lang={lang}
          tours={tours}
          isLoadingApi={isLoadingApi}
          onInquireTour={(dest) => handleOpenInquiryForm(dest)}
          onOpenTourPackagesMenu={() => setIsTourPackagesMenuOpen(true)}
          onOpenEgyptMenu={() => setIsEgyptMenuOpen(true)}
        />

        <SpecialOffersSection t={t} />

        <ExperienceBanner
          t={t}
          lang={lang}
          onContactClick={() => scrollToSection('contact')}
        />

        <VisaSection
          t={t}
          lang={lang}
          onContactVisaAdmin={(dest) => handleOpenInquiryForm(dest)}
          onOpenSeparateMenu={() => setIsVisaMenuOpen(true)}
        />

        <AboutSection t={t} />

        <ReviewsSection t={t} lang={lang} />

        <BookingSection
          t={t}
          lang={lang}
          preselectedDestination={preselectedDestination}
          preselectedNote={preselectedNote}
        />
      </main>

      <div className="relative z-10">
        <NewsletterAndFooter t={t} />
      </div>

      <TourPackagesMenuModal
        isOpen={isTourPackagesMenuOpen}
        onClose={() => setIsTourPackagesMenuOpen(false)}
        t={t}
        lang={lang}
        onOpenInquiryForm={handleOpenInquiryForm}
      />

      <EgyptMenuModal
        isOpen={isEgyptMenuOpen}
        onClose={() => setIsEgyptMenuOpen(false)}
        t={t}
        lang={lang}
        onOpenInquiryForm={handleOpenInquiryForm}
      />

      <VisaMenuModal
        isOpen={isVisaMenuOpen}
        onClose={() => setIsVisaMenuOpen(false)}
        t={t}
        lang={lang}
        onContactVisaAdmin={handleOpenInquiryForm}
      />

      <AssistantChatWidget
        lang={lang}
        onOpenVisaMenu={() => setIsVisaMenuOpen(true)}
        onOpenTourPackagesMenu={() => setIsTourPackagesMenuOpen(true)}
        onOpenEgyptMenu={() => setIsEgyptMenuOpen(true)}
        onScrollToContact={() => scrollToSection('contact')}
        onPrefillInquiry={(destinationIndex, note) =>
          handleOpenInquiryForm(
            t.booking.destinationOptions[destinationIndex] ?? t.booking.destinationOptions[0],
            note
          )
        }
      />
    </div>
  );
}
