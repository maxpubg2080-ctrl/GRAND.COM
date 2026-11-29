import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Moon, Palette, RotateCcw, Sparkles, Sun } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { ThemeMode } from '../types/travel';
import { CUSTOM_BG_PRESETS } from '../utils/themeAppearance';

interface AppearanceMenuProps {
  t: TranslationDictionary;
  theme: ThemeMode;
  customBgColor: string | null;
  onSelectTheme: (theme: ThemeMode) => void;
  onChangeCustomBgColor: (hex: string | null) => void;
}

export const AppearanceMenu: React.FC<AppearanceMenuProps> = ({
  t,
  theme,
  customBgColor,
  onSelectTheme,
  onChangeCustomBgColor,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const activeIcon =
    theme === 'space' ? (
      <Sparkles className="w-4 h-4 text-[#E3C27A]" aria-hidden="true" />
    ) : theme === 'dark' ? (
      <Moon className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
    ) : (
      <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
    );

  const modes: Array<{ id: ThemeMode; label: string; icon: React.ReactNode }> = [
    { id: 'light', label: t.nav.themeLight, icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'dark', label: t.nav.themeDark, icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'space', label: t.nav.themeSpace, icon: <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> },
  ];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={t.nav.switchThemeAria}
        title={t.nav.switchThemeAria}
        data-testid="appearance-menu-trigger"
        className="h-8 sm:h-9 px-2 sm:px-2.5 inline-flex items-center justify-center gap-1 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
      >
        {activeIcon}
        {customBgColor && (
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full border border-white/60 shrink-0"
            style={{ backgroundColor: customBgColor }}
          />
        )}
        <ChevronDown
          className={`w-3 h-3 text-slate-300 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          data-testid="appearance-menu-popover"
          aria-label={t.nav.themeEditTitle}
          className="absolute end-0 top-full mt-2 w-64 rounded-xl border border-white/15 bg-[#071326] text-white p-3.5 shadow-2xl z-50 space-y-3"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
            <span className="text-xs font-semibold tracking-wide text-[#E3C27A]">
              {t.nav.themeEditTitle}
            </span>
            {customBgColor && (
              <button
                type="button"
                onClick={() => onChangeCustomBgColor(null)}
                data-testid="custom-bg-reset"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-300 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{t.nav.resetBgButton}</span>
              </button>
            )}
          </div>

          {/* 3 Theme Modes: Yorug', Qorong'u, Fazo */}
          <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={t.nav.switchThemeAria}>
            {modes.map((mode) => {
              const isSelected = theme === mode.id && !customBgColor;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={theme === mode.id}
                  data-testid={`theme-option-${mode.id}`}
                  onClick={() => {
                    onSelectTheme(mode.id);
                    onChangeCustomBgColor(null);
                  }}
                  className={`flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0393D2] border-[#38BDF8] text-white shadow-sm'
                      : theme === mode.id
                      ? 'bg-[#0393D2]/30 border-[#38BDF8]/60 text-white'
                      : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/12'
                  }`}
                >
                  {mode.icon}
                  <span className="truncate max-w-full">{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Edit: Custom Website Background Color */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="custom-site-bg-picker"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-200"
              >
                <Palette className="w-3.5 h-3.5 text-[#E3C27A]" aria-hidden="true" />
                <span>{t.nav.customBgLabel}</span>
              </label>
              <span className="text-[10px] font-mono text-slate-400 uppercase tabular-nums">
                {customBgColor ?? (theme === 'light' ? '#FFFFFF' : theme === 'space' ? '#030816' : '#07111F')}
              </span>
            </div>

            <div className="flex items-center justify-between gap-1.5">
              {CUSTOM_BG_PRESETS.map((preset) => {
                const isActive = customBgColor?.toLowerCase() === preset.hex.toLowerCase();
                return (
                  <button
                    key={preset.id}
                    type="button"
                    title={preset.label}
                    aria-label={preset.label}
                    onClick={() => onChangeCustomBgColor(preset.hex)}
                    className={`w-7 h-7 rounded-lg border transition-transform hover:scale-105 cursor-pointer ${
                      isActive ? 'border-[#E3C27A] ring-2 ring-[#E3C27A]/40' : 'border-white/25'
                    }`}
                    style={{ backgroundColor: preset.hex }}
                  />
                );
              })}

              {/* Native Color Picker for Any Custom Color */}
              <label
                className="relative w-8 h-7 rounded-lg border border-white/35 bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer overflow-hidden shrink-0"
                title={t.nav.customBgLabel}
              >
                <input
                  id="custom-site-bg-picker"
                  data-testid="custom-bg-color-input"
                  type="color"
                  value={customBgColor ?? '#0B1B32'}
                  onChange={(e) => onChangeCustomBgColor(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <span
                  aria-hidden="true"
                  className="w-4 h-4 rounded-full border border-white/70"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #ef4444, #eab308, #22c55e, #06b6d4, #3b82f6, #a855f7, #ef4444)',
                  }}
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
