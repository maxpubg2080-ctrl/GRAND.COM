export const CUSTOM_BG_PRESETS = [
  { id: 'cosmic', hex: '#04091A', label: 'Fazo' },
  { id: 'ocean', hex: '#0D253F', label: 'Okean' },
  { id: 'emerald', hex: '#082420', label: 'Zumrad' },
  { id: 'plum', hex: '#1F1336', label: 'Tungi' },
  { id: 'sand', hex: '#F4EFE6', label: 'Qum' },
] as const;

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export function isValidHexColor(value: string | null | undefined): value is string {
  return Boolean(value && HEX_COLOR_RE.test(value.trim()));
}

/**
 * Computes WCAG relative luminance of a #RRGGBB hex color and returns true
 * when white text / dark-mode surfaces should be active for crisp contrast.
 */
export function isHexColorDark(hex: string): boolean {
  if (!isValidHexColor(hex)) return false;
  const clean = hex.trim().slice(1);
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance < 0.38;
}
