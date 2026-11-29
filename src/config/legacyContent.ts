/**
 * Legacy configuration for Grand Turan.
 * Archive metrics banner is hidden so customer reviews reflect present-day service.
 */
export const LEGACY_ARCHIVE_METRICS = {
  showArchiveSnapshot: false,
  archivedYear: '2024',
  legacyCustomerCountText: '13m+',
  legacyRatingText: '4.88',
} as const;

export const LEGACY_API_CONFIG = {
  endpoint: 'https://muslimtraveldata.vercel.app/post',
  enabled: false,
  timeoutMs: 4500,
} as const;
