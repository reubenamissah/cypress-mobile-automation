/**
 * Device profiles used by the test matrix.
 *
 * Cypress has no built-in "device" concept like Playwright's projects, so each
 * profile is applied by cypress.config.ts (viewport + user agent) based on the
 * `--expose device=<key>` flag. This file is plain data: it is imported by both
 * Node (the config) and the browser (the specs), so it must not use any
 * Cypress globals.
 */
export interface Device {
  key: string;
  name: string;
  width: number;
  height: number;
  userAgent: string;
  /** True for phones and tablets. */
  mobile: boolean;
}

export const DEVICES: Record<string, Device> = {
  pixel7: {
    key: 'pixel7',
    name: 'Pixel 7',
    width: 412,
    height: 839,
    mobile: true,
    userAgent:
      'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36',
  },
  galaxys9: {
    key: 'galaxys9',
    name: 'Galaxy S9+',
    width: 320,
    height: 658,
    mobile: true,
    userAgent:
      'Mozilla/5.0 (Linux; Android 8.0.0; SM-G965U Build/R16NW) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36',
  },
  iphone15: {
    key: 'iphone15',
    name: 'iPhone 15',
    width: 393,
    height: 659,
    mobile: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  },
  iphonese: {
    key: 'iphonese',
    name: 'iPhone SE',
    width: 320,
    height: 568,
    mobile: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1',
  },
  ipadpro11: {
    key: 'ipadpro11',
    name: 'iPad Pro 11',
    width: 834,
    height: 1194,
    mobile: true,
    userAgent:
      'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  },
  desktop: {
    key: 'desktop',
    name: 'Desktop',
    width: 1280,
    height: 800,
    mobile: false,
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  },
};

export const DEFAULT_DEVICE = 'pixel7';

export function resolveDevice(key: unknown): Device {
  const id = typeof key === 'string' && key ? key : DEFAULT_DEVICE;
  const device = DEVICES[id];
  if (!device) {
    throw new Error(
      `Unknown device "${id}". Choose one of: ${Object.keys(DEVICES).join(', ')} (use --expose device=<name>).`,
    );
  }
  return device;
}
