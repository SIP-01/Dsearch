import { Capacitor } from '@capacitor/core';
import { dehydrate, hydrate, type QueryClient } from '@tanstack/react-query';

const STORAGE_KEY = 'dsearch:search-return';
const TTL_MS = 5 * 60_000;
const MAX_BYTES = 250_000;

let nativeAndroidDocument = false;
let restoredUrl: string | null = null;

interface SearchLocation {
  query: string;
}

interface SearchSnapshot {
  savedAt: number;
  url: string;
  query: string;
  state: ReturnType<typeof dehydrate>;
}

function currentSearch(): SearchLocation | null {
  try {
    const url = new URL(location.href);
    const query = (url.searchParams.get('q') ?? '').trim();
    if (!query) return null;

    // Never snapshot authentication callbacks or token-bearing URLs.
    const tokenNames = ['code', 'access_token', 'refresh_token', 'id_token', 'token_hash'];
    const fragment = new URLSearchParams(url.hash.replace(/^#/, ''));
    if (tokenNames.some((name) => url.searchParams.has(name) || fragment.has(name))) return null;

    return { query };
  } catch {
    return null;
  }
}

function isPrivacyMode(): boolean | null {
  try {
    const raw = localStorage.getItem('dsearch:app-config');
    if (!raw) return false;
    const config = JSON.parse(raw) as { privacyMode?: unknown };
    return config.privacyMode === true;
  } catch {
    // Fail closed when the privacy setting cannot be read.
    return null;
  }
}

/**
 * Save only the completed public-provider result for the current query.
 * Native Android only, Standard Mode only, session-scoped, one-use, and
 * short-lived. AI answers, account state, credentials and mutations are
 * deliberately never dehydrated.
 */
export function saveSearchReturn(client: QueryClient): void {
  if (!nativeAndroidDocument || isPrivacyMode() !== false) return;

  try {
    const current = currentSearch();
    if (!current) {
      sessionStorage.removeItem(STORAGE_KEY);
      return;
    }

    const candidate = client.getQueryCache()
      .findAll({ queryKey: ['provider-search'] })
      .filter((query) =>
        query.queryKey[1] === current.query
        && query.queryKey[3] === false
        && query.state.status === 'success'
        && query.state.data !== undefined,
      )
      .sort((a, b) => b.state.dataUpdatedAt - a.state.dataUpdatedAt)[0];

    if (!candidate) return;

    const state = dehydrate(client, {
      shouldDehydrateMutation: () => false,
      shouldDehydrateQuery: (query) => query.queryHash === candidate.queryHash,
    });
    if (state.queries.length !== 1) return;

    const snapshot: SearchSnapshot = {
      savedAt: Date.now(),
      url: location.href,
      query: current.query,
      state,
    };
    const serialized = JSON.stringify(snapshot);
    if (serialized.length > MAX_BYTES) {
      sessionStorage.removeItem(STORAGE_KEY);
      return;
    }
    sessionStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // A cache miss is harmless; never block navigation or search.
  }
}

/** Restore only for a browser Back/Forward navigation to the exact same URL. */
export function restoreSearchReturn(client: QueryClient, navigationType?: string): boolean {
  restoredUrl = null;
  if (!nativeAndroidDocument || isPrivacyMode() !== false) return false;

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY); // one-use; reloads search afresh
    const navigation = navigationType
      ?? (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;

    if (!raw || raw.length > MAX_BYTES || navigation !== 'back_forward') return false;

    const snapshot = JSON.parse(raw) as SearchSnapshot;
    const current = currentSearch();
    const age = Date.now() - snapshot.savedAt;
    if (
      !current
      || snapshot.url !== location.href
      || snapshot.query !== current.query
      || !Number.isFinite(snapshot.savedAt)
      || age < 0
      || age > TTL_MS
      || !Array.isArray(snapshot.state?.queries)
      || snapshot.state.queries.length !== 1
    ) return false;

    const [query] = snapshot.state.queries;
    if (
      query.queryKey[0] !== 'provider-search'
      || query.queryKey[1] !== current.query
      || query.queryKey[3] !== false
      || query.state.status !== 'success'
    ) return false;

    hydrate(client, {
      mutations: [],
      queries: [{
        ...query,
        state: {
          ...query.state,
          dataUpdatedAt: Date.now(),
          fetchStatus: 'idle',
        },
      }],
    });
    restoredUrl = location.href;
    return true;
  } catch {
    return false;
  }
}

export function wasSearchReturnRestored(): boolean {
  return restoredUrl === location.href;
}

/** Install the bounded native-only return cache once for the app document. */
export function installSearchReturnCache(client: QueryClient): () => void {
  nativeAndroidDocument = Capacitor.getPlatform() === 'android';
  if (!nativeAndroidDocument) return () => undefined;

  restoreSearchReturn(client);
  const save = () => saveSearchReturn(client);
  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') save();
  };

  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    window.removeEventListener('pagehide', save);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    nativeAndroidDocument = false;
  };
}
