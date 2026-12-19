import { resolveDevice, type Device } from './devices';

/** The device selected for this run with `--expose device=<key>` (default: pixel7). */
export function getDevice(): Device {
  return resolveDevice(Cypress.expose('device'));
}
