import { describe, expect, it } from 'vitest';
import {
  createDsearchSearchUrl,
  DSEARCH_SEARCH_ENGINE_TEMPLATE,
} from '@/lib/browserSearch';

describe('Dsearch browser search integration', () => {
  it('exposes a browser-compatible search template', () => {
    expect(DSEARCH_SEARCH_ENGINE_TEMPLATE).toBe('https://dsearch.com/?q=%s');
  });

  it('encodes a search phrase without changing its meaning', () => {
    const url = new URL(createDsearchSearchUrl('Nostr privacy & freedom'));
    expect(url.origin).toBe('https://dsearch.com');
    expect(url.pathname).toBe('/');
    expect(url.searchParams.get('q')).toBe('Nostr privacy & freedom');
  });

  it('supports non-Latin search terms', () => {
    const url = new URL(createDsearchSearchUrl('デジタル・プライバシー'));
    expect(url.searchParams.get('q')).toBe('デジタル・プライバシー');
  });
});
