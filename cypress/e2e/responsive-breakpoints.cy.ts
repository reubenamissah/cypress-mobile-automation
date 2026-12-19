import { HomePage } from '../support/pages/HomePage';
import { getDevice } from '../support/current-device';
import { VIEWPORTS, expectedColumns, isPhoneLayout } from '../support/breakpoints';

const home = new HomePage();

/**
 * Resizes one browser across every breakpoint of the design. It runs only for the
 * "desktop" device (npm run cy:desktop) so the phone runs don't repeat it.
 */
const describeOnDesktop = getDevice().key === 'desktop' ? describe : describe.skip;

describeOnDesktop('Responsive breakpoints', () => {
  VIEWPORTS.forEach((viewport) => {
    it(`${viewport.name} (${viewport.width}px)`, () => {
      cy.viewport(viewport.width, viewport.height);
      home.visit();

      home.gridColumnCount().should('equal', expectedColumns(viewport.width));

      if (isPhoneLayout(viewport.width)) {
        home.menuToggle.should('be.visible');
        home.mainNav.should('not.be.visible');
      } else {
        cy.get('#menu-toggle').should('not.be.visible');
        home.mainNav.should('be.visible');
      }

      cy.window().then((win) => {
        expect(win.document.documentElement.scrollWidth - win.innerWidth, 'horizontal overflow').to.be.lte(0);
      });
    });
  });
});
