"use client";

export interface LiveGlobalReachSnapshot {
  totalVisitors: number;
  visitorsByCountry: Record<string, number>;
}

const NAMESPACE = "g-sadi-portfolio-live";
const ABACUS_BASE = `https://abacus.jasoncameron.dev`;
const GEO_ENDPOINT = "https://get.geojs.io/v1/ip/country.json";

const OWNER_STORAGE_KEY = "portfolio_owner_ignore";
const SESSION_RECORDED_KEY = "portfolio_visit_counted_v1";
const CACHE_STORAGE_KEY = "portfolio_reach_cache_v1";
const CACHE_TTL_MS = 60_000;

const DWELL_THRESHOLD_MS = 5_000;
const SCROLL_THRESHOLD_PX = 120;

/** Maps ISO-3166 alpha-2 codes to Natural Earth country names used in WORLD_COUNTRY_PATHS. */
const ISO_TO_MAP_NAME: Record<string, string> = {
  BD: "Bangladesh",
  US: "United States of America",
  IN: "India",
  GB: "United Kingdom",
  CA: "Canada",
  DE: "Germany",
  FR: "France",
  NL: "Netherlands",
  SE: "Sweden",
  SG: "Singapore",
  JP: "Japan",
  AU: "Australia",
  CN: "China",
  BR: "Brazil",
  PK: "Pakistan",
  MY: "Malaysia",
  AE: "United Arab Emirates",
  SA: "Saudi Arabia",
  KR: "South Korea",
  ID: "Indonesia",
  TR: "Turkey",
  NG: "Nigeria",
};

const TRACKED_COUNTRY_CODES = Object.keys(ISO_TO_MAP_NAME);

export function resolveMapCountryName(isoCode: string, geoName?: string): string {
  const upper = isoCode.toUpperCase();
  if (ISO_TO_MAP_NAME[upper]) return ISO_TO_MAP_NAME[upper];
  return geoName?.trim() || upper;
}

/**
 * Checks whether the current browser belongs to the portfolio owner or local dev,
 * and handles ?owner=1 / ?owner=0 URL flags.
 */
export function checkOwnerMode(): { isOwner: boolean; reason: "localhost" | "owner-flag" | null } {
  if (typeof window === "undefined") return { isOwner: false, reason: null };

  try {
    const url = new URL(window.location.href);
    const ownerParam = url.searchParams.get("owner");
    if (ownerParam === "1" || ownerParam === "true") {
      window.localStorage.setItem(OWNER_STORAGE_KEY, "1");
      url.searchParams.delete("owner");
      window.history.replaceState({}, "", url.toString());
    } else if (ownerParam === "0" || ownerParam === "false") {
      window.localStorage.removeItem(OWNER_STORAGE_KEY);
      url.searchParams.delete("owner");
      window.history.replaceState({}, "", url.toString());
    }

    if (window.localStorage.getItem(OWNER_STORAGE_KEY) === "1") {
      return { isOwner: true, reason: "owner-flag" };
    }
  } catch {
    // Ignore storage/URL errors in restricted contexts
  }

  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0") {
    return { isOwner: true, reason: "localhost" };
  }

  return { isOwner: false, reason: null };
}

async function readCounter(key: string): Promise<number> {
  try {
    const res = await fetch(`${ABACUS_BASE}/get/${NAMESPACE}/${key}`, {
      cache: "no-store",
    });
    if (!res.ok) return 0;
    const data = (await res.json()) as { value?: number };
    return typeof data.value === "number" ? data.value : 0;
  } catch {
    return 0;
  }
}

async function hitCounter(key: string): Promise<number> {
  try {
    const res = await fetch(`${ABACUS_BASE}/hit/${NAMESPACE}/${key}`, {
      cache: "no-store",
    });
    if (!res.ok) return 0;
    const data = (await res.json()) as { value?: number };
    return typeof data.value === "number" ? data.value : 0;
  } catch {
    return 0;
  }
}

async function detectVisitorGeo(): Promise<{ iso: string; name: string } | null> {
  try {
    const res = await fetch(GEO_ENDPOINT, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { country?: string; name?: string };
    if (!data.country) return null;
    const iso = data.country.toUpperCase();
    return { iso, name: resolveMapCountryName(iso, data.name) };
  } catch {
    return null;
  }
}

function readCachedSnapshot(): LiveGlobalReachSnapshot | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: LiveGlobalReachSnapshot };
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedSnapshot(data: LiveGlobalReachSnapshot): void {
  try {
    window.sessionStorage.setItem(
      CACHE_STORAGE_KEY,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Fetches the live global visitor count and per-country breakdown.
 * Short-circuits with 1 request when totalVisitors === 0.
 */
export async function fetchGlobalReachSnapshot(
  extraIso?: string
): Promise<LiveGlobalReachSnapshot> {
  const cached = !extraIso ? readCachedSnapshot() : null;
  if (cached) return cached;

  const totalVisitors = await readCounter("total");
  if (totalVisitors === 0) {
    const empty = { totalVisitors: 0, visitorsByCountry: {} };
    writeCachedSnapshot(empty);
    return empty;
  }

  const codes = new Set<string>(TRACKED_COUNTRY_CODES);
  if (extraIso) codes.add(extraIso.toUpperCase());

  const entries = await Promise.all(
    Array.from(codes).map(async (code) => {
      const count = await readCounter(`country-${code}`);
      return [resolveMapCountryName(code), count] as const;
    })
  );

  const visitorsByCountry: Record<string, number> = {};
  for (const [countryName, count] of entries) {
    if (count > 0) {
      visitorsByCountry[countryName] = count;
    }
  }

  const snapshot = { totalVisitors, visitorsByCountry };
  writeCachedSnapshot(snapshot);
  return snapshot;
}

/**
 * Tracks a real, non-owner, engaged visitor once per session after both:
 * 1) >= 5 seconds of visible dwell time, AND
 * 2) meaningful exploration (scroll >= 120px or click/keydown interaction).
 */
export function startEngagedVisitorTracker(
  onRecorded: (snapshot: LiveGlobalReachSnapshot) => void
): () => void {
  if (typeof window === "undefined") return () => {};
  if (navigator.webdriver) return () => {};

  const { isOwner } = checkOwnerMode();
  if (isOwner) return () => {};

  try {
    if (window.sessionStorage.getItem(SESSION_RECORDED_KEY) === "1") {
      return () => {};
    }
  } catch {
    // Continue if sessionStorage is unavailable
  }

  let dwellSatisfied = false;
  let interactionSatisfied = false;
  let recorded = false;
  let cancelled = false;

  const tryRecord = async () => {
    if (cancelled || recorded || !dwellSatisfied || !interactionSatisfied) return;
    if (document.visibilityState !== "visible") return;
    recorded = true;

    try {
      window.sessionStorage.setItem(SESSION_RECORDED_KEY, "1");
    } catch {
      // Ignore
    }

    const geo = await detectVisitorGeo();
    const iso = geo?.iso || "BD";
    const mapName = geo?.name || "Bangladesh";

    const [newTotal, newCountryCount] = await Promise.all([
      hitCounter("total"),
      hitCounter(`country-${iso}`),
    ]);

    if (cancelled) return;

    const latest = await fetchGlobalReachSnapshot(iso);
    const merged: LiveGlobalReachSnapshot = {
      totalVisitors: Math.max(latest.totalVisitors, newTotal),
      visitorsByCountry: {
        ...latest.visitorsByCountry,
        ...(newCountryCount > 0 ? { [mapName]: newCountryCount } : {}),
      },
    };
    writeCachedSnapshot(merged);
    onRecorded(merged);
  };

  const dwellTimer = window.setTimeout(() => {
    dwellSatisfied = true;
    void tryRecord();
  }, DWELL_THRESHOLD_MS);

  const onScroll = () => {
    if (window.scrollY >= SCROLL_THRESHOLD_PX) {
      interactionSatisfied = true;
      void tryRecord();
    }
  };

  const onInteract = () => {
    interactionSatisfied = true;
    void tryRecord();
  };

  const onVisibility = () => {
    if (document.visibilityState === "visible") {
      void tryRecord();
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointerdown", onInteract, { passive: true });
  window.addEventListener("keydown", onInteract, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    cancelled = true;
    window.clearTimeout(dwellTimer);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointerdown", onInteract);
    window.removeEventListener("keydown", onInteract);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
