/** Helpers that fake browser features a real phone would provide. */

type VisitOptions = Partial<Cypress.VisitOptions>;

/** Visit options that make the page believe the phone is at this position. */
export function withLocation(latitude: number, longitude: number): VisitOptions {
  return {
    onBeforeLoad(win) {
      cy.stub(win.navigator.geolocation, 'getCurrentPosition').callsFake((success: PositionCallback) => {
        success({
          coords: { latitude, longitude, accuracy: 10, altitude: null, altitudeAccuracy: null, heading: null, speed: null },
          timestamp: Date.now(),
        } as unknown as GeolocationPosition);
      });
    },
  };
}

/** Visit options that make the page believe location permission was refused. */
export function withLocationDenied(): VisitOptions {
  return {
    onBeforeLoad(win) {
      cy.stub(win.navigator.geolocation, 'getCurrentPosition').callsFake(
        (_success: PositionCallback, failure?: PositionErrorCallback | null) => {
          failure?.({ code: 1, message: 'User denied Geolocation' } as GeolocationPositionError);
        },
      );
    },
  };
}

/** Switch the page between online and offline, and fire the matching browser event. */
export function setOnline(online: boolean): void {
  cy.window({ log: false }).then((win) => {
    Object.defineProperty(win.navigator, 'onLine', { configurable: true, get: () => online });
    win.dispatchEvent(new win.Event(online ? 'online' : 'offline'));
  });
}
