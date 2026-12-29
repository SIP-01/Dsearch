import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';

/** Synchronize native Android status-bar icons with Dsearch's theme before React paints. */
export function bootstrapNative(): void {
  if (!Capacitor.isNativePlatform()) return;

  const syncStatusBar = () => {
    const html = document.documentElement;
    const isDark = html.classList.contains('dark')
      || (!html.classList.contains('light') && matchMedia('(prefers-color-scheme: dark)').matches);
    SystemBars.setStyle({
      style: isDark ? SystemBarsStyle.Dark : SystemBarsStyle.Light,
    }).catch(() => undefined);
  };

  syncStatusBar();
  const observer = new MutationObserver(syncStatusBar);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
}
