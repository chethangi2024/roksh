/**
 * Reusable UTM parameter capture, sessionStorage persistence, and URL builder.
 * Captures only the five standard UTM attribution parameters.
 */

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];

const STORAGE_KEY = 'roksh_utm_attribution';

function sanitizeUtmMap(raw) {
  if (!raw || typeof raw !== 'object') {
    return {};
  }
  const clean = {};
  for (const key of UTM_KEYS) {
    const val = raw[key];
    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (trimmed.length > 0) {
        clean[key] = trimmed;
      }
    }
  }
  return clean;
}

/**
 * Extracts non-empty UTM parameters from a URL query string.
 */
export function parseUtmParams(search = '') {
  if (!search) {
    return {};
  }
  const params = new URLSearchParams(search);
  const parsed = {};
  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (trimmed.length > 0) {
        parsed[key] = trimmed;
      }
    }
  }
  return parsed;
}

/**
 * Retrieves persisted UTM parameters from sessionStorage.
 */
export function getStoredUtmParams() {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    return sanitizeUtmMap(JSON.parse(raw));
  } catch {
    return {};
  }
}

/**
 * Captures incoming UTM parameters from the URL search string and merges them
 * with any existing sessionStorage values (updating only supplied non-empty keys).
 */
export function captureUtmParams(search = typeof window !== 'undefined' ? window.location.search : '') {
  const incoming = parseUtmParams(search);
  const stored = getStoredUtmParams();

  if (Object.keys(incoming).length === 0) {
    return stored;
  }

  const merged = { ...stored, ...incoming };
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage restrictions (e.g., private browsing)
    }
  }
  return merged;
}

/**
 * Builds a registration URL by appending stored (and any current-URL) UTM
 * parameters without overwriting existing query params, fragments, or
 * duplicating UTM keys.
 */
export function buildTrackedRegistrationUrl(baseUrl) {
  if (!baseUrl) {
    return '';
  }

  const stored = getStoredUtmParams();
  const current = typeof window !== 'undefined' ? parseUtmParams(window.location.search) : {};
  const utms = { ...stored, ...current };

  if (Object.keys(utms).length === 0) {
    return baseUrl;
  }

  try {
    const url = new URL(baseUrl);
    for (const key of UTM_KEYS) {
      if (utms[key]) {
        url.searchParams.set(key, utms[key]);
      }
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}
