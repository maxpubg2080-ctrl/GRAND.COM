import { LEGACY_API_CONFIG } from '../config/legacyContent';
import { LegacyApiTourRaw, TourItem } from '../types/travel';

function isSafeHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeText(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  return trimmed.slice(0, maxLength);
}

function sanitizePrice(value: unknown): string | undefined {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return `$${value}`;
  }
  if (typeof value === 'string') {
    const cleaned = value.trim();
    if (/^\d+(\.\d{1,2})?$/.test(cleaned)) {
      return `$${cleaned}`;
    }
  }
  return undefined;
}

export function parseLegacyApiTours(payload: unknown): TourItem[] {
  if (!Array.isArray(payload)) {
    return [];
  }

  const parsed: TourItem[] = [];

  for (let i = 0; i < payload.length; i += 1) {
    const raw = payload[i] as LegacyApiTourRaw | null;
    if (!raw || typeof raw !== 'object') {
      continue;
    }

    const title = sanitizeText(raw.title, 120);
    const desc = sanitizeText(raw.desc, 260);
    if (!title || !desc) {
      continue;
    }

    const imgCandidate = typeof raw.img === 'string' ? raw.img.trim() : '';
    const imageUrl = isSafeHttpUrl(imgCandidate) ? imgCandidate : null;

    const priceLabel = sanitizePrice(raw.price);
    const oldPriceLabel = sanitizePrice(raw.oldprice);

    parsed.push({
      id: `legacy-api-${i + 1}`,
      category: 'api',
      country: 'other',
      department: 'tourPackages',
      countryLabel: {
        uz: 'Xalqaro taklif',
        ru: 'Международное предложение',
        en: 'International Offer',
        ar: 'عرض دولي',
      },
      title: {
        uz: title,
        ru: title,
        en: title,
        ar: title,
      },
      shortDescription: {
        uz: desc,
        ru: desc,
        en: desc,
        ar: desc,
      },
      fullDescription: {
        uz: desc,
        ru: desc,
        en: desc,
        ar: desc,
      },
      departureCities: ['Toshkent'],
      imageUrl,
      placeholderVariant: 'international',
      priceLabel,
      oldPriceLabel,
      isFromLegacyApi: true,
    });
  }

  return parsed;
}

export interface LegacyFetchResult {
  tours: TourItem[];
  status: 'disabled' | 'ok' | 'unavailable';
}

export async function fetchLegacyToursSafe(): Promise<LegacyFetchResult> {
  if (!LEGACY_API_CONFIG.enabled) {
    return { tours: [], status: 'disabled' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), LEGACY_API_CONFIG.timeoutMs);

  try {
    const response = await fetch(LEGACY_API_CONFIG.endpoint, {
      method: 'GET',
      signal: controller.signal,
    });

    if (!response.ok) {
      return { tours: [], status: 'unavailable' };
    }

    const json: unknown = await response.json();
    const tours = parseLegacyApiTours(json);

    return {
      tours,
      status: tours.length > 0 ? 'ok' : 'unavailable',
    };
  } catch {
    return { tours: [], status: 'unavailable' };
  } finally {
    clearTimeout(timer);
  }
}
