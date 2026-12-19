import { HomePage } from '../support/pages/HomePage';
import { getDevice } from '../support/current-device';
import { isPhoneLayout } from '../support/breakpoints';

const home = new HomePage();
const isChromium = Cypress.isBrowser({ family: 'chromium' });

const WCAG_RULES = { runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } };

function scan(): void {
  cy.injectAxe();
  cy.checkA11y(undefined, WCAG_RULES);
}

describe('Accessibility (axe-core, WCAG 2.1 AA)', () => {
  it('light theme has no violations', { tags: '@smoke' }, () => {
    home.visit();
    scan();
  });

  (isPhoneLayout(getDevice().width) ? it : it.skip)('menu open state has no violations', () => {
    home.visit();
    home.openMenu();
    scan();
  });

  describe('dark theme (Chromium-based browsers only)', () => {
    afterEach(() => {
      if (isChromium) cy.setColorScheme('light');
    });

    (isChromium ? it : it.skip)('has no violations', () => {
      cy.setColorScheme('dark');
      home.visit();
      scan();
    });
  });
});
