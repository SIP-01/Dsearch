import { describe, expect, it } from 'vitest';

import { classifyQuery, providerAllowlistFor } from './queryClassify';

describe('query classification provider routing', () => {
  it.each([
    'https://example.com/article',
    'http://example.com/article?ref=search',
    'example.com/article',
  ])('keeps URL instant answers while allowing enabled providers for %s', (query) => {
    expect(classifyQuery(query)).toBe('url');
    expect(providerAllowlistFor('url')).toBeUndefined();
  });

  it('does not classify a bare domain as a pasted URL', () => {
    expect(classifyQuery('example.com')).toBe('text');
    expect(providerAllowlistFor('text')).toBeUndefined();
  });

  it('keeps Nostr identifiers restricted to the Nostr provider', () => {
    expect(providerAllowlistFor('nip19')).toEqual(new Set(['nostr']));
    expect(providerAllowlistFor('nip05')).toEqual(new Set(['nostr']));
  });

  it('keeps local math queries out of network providers', () => {
    expect(providerAllowlistFor('math')).toEqual(new Set());
  });
});
