import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Capacitor } from '@capacitor/core';
import { QueryClient } from '@tanstack/react-query';

import {
  installSearchReturnCache,
  restoreSearchReturn,
  saveSearchReturn,
  wasSearchReturnRestored,
} from './searchReturnCache';

const queryKey = ['provider-search', 'nostr privacy', 'web', false, ['en']] as const;

function makeClient() {
  const client = new QueryClient();
  client.setQueryData(queryKey, {
    results: [{ id: 'one', title: 'Public result', url: 'https://example.com/' }],
    suggestions: [],
  });
  client.setQueryData(['ai-answer', 'private'], { answer: { text: 'not cached' } });
  client.setQueryData(['account-private'], { token: 'never cache' });
  return client;
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  history.replaceState({}, '', '/?q=nostr+privacy&source=web');
  localStorage.setItem('dsearch:app-config', JSON.stringify({ privacyMode: false }));
  vi.spyOn(Capacitor, 'getPlatform').mockReturnValue('android');
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  sessionStorage.clear();
  history.replaceState({}, '', '/');
});

describe('native search return cache', () => {
  it('restores only the completed public search result for Back navigation', () => {
    const source = makeClient();
    const stop = installSearchReturnCache(source);
    try {
      saveSearchReturn(source);
      const raw = sessionStorage.getItem('dsearch:search-return');
      expect(raw).not.toBeNull();
      expect(raw).not.toContain('not cached');
      expect(raw).not.toContain('never cache');

      const target = new QueryClient();
      expect(restoreSearchReturn(target, 'back_forward')).toBe(true);
      expect(target.getQueryData(queryKey)).toMatchObject({
        results: [{ title: 'Public result' }],
      });
      expect(target.getQueryData(['account-private'])).toBeUndefined();
      expect(wasSearchReturnRestored()).toBe(true);
      expect(sessionStorage.getItem('dsearch:search-return')).toBeNull();
    } finally {
      stop();
    }
  });

  it.each(['navigate', 'reload'])('does not restore on %s navigation', (type) => {
    const source = makeClient();
    const stop = installSearchReturnCache(source);
    try {
      saveSearchReturn(source);
      expect(restoreSearchReturn(new QueryClient(), type)).toBe(false);
    } finally {
      stop();
    }
  });

  it('does not save searches in Privacy Mode', () => {
    localStorage.setItem('dsearch:app-config', JSON.stringify({ privacyMode: true }));
    const stop = installSearchReturnCache(makeClient());
    try {
      saveSearchReturn(makeClient());
      expect(sessionStorage.getItem('dsearch:search-return')).toBeNull();
    } finally {
      stop();
    }
  });

  it('does not save on the website/PWA', () => {
    vi.spyOn(Capacitor, 'getPlatform').mockReturnValue('web');
    const stop = installSearchReturnCache(makeClient());
    try {
      saveSearchReturn(makeClient());
      expect(sessionStorage.getItem('dsearch:search-return')).toBeNull();
    } finally {
      stop();
    }
  });

  it('rejects expired snapshots and mismatched URLs', () => {
    const source = makeClient();
    const stop = installSearchReturnCache(source);
    try {
      saveSearchReturn(source);
      history.replaceState({}, '', '/?q=different&source=web');
      expect(restoreSearchReturn(new QueryClient(), 'back_forward')).toBe(false);
    } finally {
      stop();
    }
  });
});
