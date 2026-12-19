/** Layout contract of the app under test. Mirrors the CSS media queries. */
export const NAV_BREAKPOINT = 768;

export function expectedColumns(viewportWidth: number): number {
  if (viewportWidth >= 1024) return 3;
  if (viewportWidth >= 600) return 2;
  return 1;
}

export const isPhoneLayout = (viewportWidth: number): boolean => viewportWidth < NAV_BREAKPOINT;

/** Representative widths on both sides of every breakpoint. */
export const VIEWPORTS = [
  { name: 'small phone', width: 320, height: 640 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'large phone / just below 2-col', width: 599, height: 900 },
  { name: 'phablet / 2-col start', width: 600, height: 900 },
  { name: 'tablet / inline nav', width: 768, height: 1024 },
  { name: 'laptop / 3-col start', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
] as const;
