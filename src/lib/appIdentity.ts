import { Capacitor } from '@capacitor/core';

export interface DsearchAppIdentity {
  platform: 'web' | 'android' | 'ios';
  /** NIP-89 client tag name. */
  clientName: string;
  /** SIP-01 §6 source tag on kind 39697 observations. */
  indexerSource: string;
}

const WEB_IDENTITY: DsearchAppIdentity = {
  platform: 'web',
  clientName: 'Dsearch',
  indexerSource: 'dsearch-web/1',
};

const ANDROID_IDENTITY: DsearchAppIdentity = {
  platform: 'android',
  clientName: 'Dsearch APK',
  indexerSource: 'dsearch-apk/1',
};

const IOS_IDENTITY: DsearchAppIdentity = {
  platform: 'ios',
  clientName: 'Dsearch iOS',
  indexerSource: 'dsearch-ios/1',
};

/**
 * Return the product identity for the actual runtime.
 * Capacitor's Android WebView uses an HTTPS localhost origin, so hostname
 * detection is not a valid way to distinguish the APK from the website.
 */
export function getDsearchAppIdentity(platform: string = Capacitor.getPlatform()): DsearchAppIdentity {
  if (platform === 'android') return ANDROID_IDENTITY;
  if (platform === 'ios') return IOS_IDENTITY;
  return WEB_IDENTITY;
}

/** NIP-89's optional client tag, without inventing a handler address or relay hint. */
export function getDsearchClientTag(platform: string = Capacitor.getPlatform()): ['client', string] {
  return ['client', getDsearchAppIdentity(platform).clientName];
}
