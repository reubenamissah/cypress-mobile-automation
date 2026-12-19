import { HomePage } from '../support/pages/HomePage';
import { getDevice } from '../support/current-device';
import { setOnline, withLocation, withLocationDenied } from '../support/stubs';

const home = new HomePage();
const device = getDevice();
const isChromium = Cypress.isBrowser({ family: 'chromium' });
const itChromium = isChromium ? it : it.skip;

describe('Device emulation', () => {
  beforeEach(() => {
    home.visit();
  });

  it('reports a mobile device profile', { tags: '@smoke' }, () => {
    cy.window().its('navigator.userAgent').should('match', /Mobile|iPhone|iPad|Android/);
    cy.window().its('navigator.userAgent').should('equal', device.userAgent);
  });

  it('viewport matches the device profile', () => {
    cy.window().its('innerWidth').should('equal', device.width);
    cy.window().its('innerHeight').should('equal', device.height);
    home.deviceInfo.should('contain.text', `${device.width}x${device.height}`);
  });

  it('declares a responsive viewport meta tag', () => {
    cy.get('meta[name="viewport"]')
      .should('have.attr', 'content')
      .and('include', 'width=device-width')
      .and('include', 'initial-scale=1');
  });

  it('adapts when the device is rotated to landscape', () => {
    home.deviceInfo.should('contain.text', 'portrait');

    cy.viewport(device.height, device.width);

    home.deviceInfo.should('contain.text', 'landscape').and('contain.text', `${device.height}x${device.width}`);
    cy.window().then((win) => {
      expect(win.document.documentElement.scrollWidth - win.innerWidth, 'horizontal overflow').to.be.lte(0);
    });
  });
});

describe('Colour scheme (Chromium-based browsers only)', () => {
  // The emulated setting stays on until it is changed, so always put it back.
  afterEach(() => {
    if (isChromium) cy.setColorScheme('light');
  });

  itChromium('applies the dark colour scheme', () => {
    cy.setColorScheme('dark');
    home.visit();
    cy.get('body').should('have.css', 'background-color', 'rgb(17, 20, 26)');
  });

  itChromium('applies the light colour scheme', () => {
    cy.setColorScheme('light');
    home.visit();
    cy.get('body').should('have.css', 'background-color', 'rgb(255, 255, 255)');
  });
});

describe('Geolocation', () => {
  it('uses the emulated position (Lagos)', () => {
    home.visit(withLocation(6.5244, 3.3792));
    home.locateButton.tap();
    home.locationResult.should('have.text', 'Nearest store found near 6.52, 3.38');
  });

  it('shows a graceful message when permission is denied', () => {
    home.visit(withLocationDenied());
    home.locateButton.tap();
    home.locationResult.should('have.text', 'Location permission denied.');
  });
});

describe('Network conditions', () => {
  it('shows an offline banner and recovers', () => {
    home.visit();
    home.offlineBanner.should('not.be.visible');

    setOnline(false);
    home.offlineBanner.should('be.visible');

    setOnline(true);
    home.offlineBanner.should('not.be.visible');
  });
});
