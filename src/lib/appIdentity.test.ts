import { describe, expect, it } from 'vitest';

import { getDsearchAppIdentity, getDsearchClientTag } from './appIdentity';

describe('Dsearch runtime identity', () => {
  it('keeps the website attributed to Dsearch Web', () => {
    expect(getDsearchAppIdentity('web')).toMatchObject({
      platform: 'web',
      clientName: 'Dsearch',
      indexerSource: 'dsearch-web/1',
    });
    expect(getDsearchClientTag('web')).toEqual(['client', 'Dsearch']);
  });

  it('identifies the native Android build as Dsearch APK', () => {
    expect(getDsearchAppIdentity('android')).toMatchObject({
      platform: 'android',
      clientName: 'Dsearch APK',
      indexerSource: 'dsearch-apk/1',
    });
    expect(getDsearchClientTag('android')).toEqual(['client', 'Dsearch APK']);
  });

  it('keeps a future iOS client distinct from both web and Android', () => {
    expect(getDsearchAppIdentity('ios')).toMatchObject({
      platform: 'ios',
      clientName: 'Dsearch iOS',
      indexerSource: 'dsearch-ios/1',
    });
  });
});
