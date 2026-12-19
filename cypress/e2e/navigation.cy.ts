import { HomePage } from '../support/pages/HomePage';
import { getDevice } from '../support/current-device';
import { isPhoneLayout } from '../support/breakpoints';

const home = new HomePage();
const phone = isPhoneLayout(getDevice().width);

// Decided when the file loads: the right tests run for each screen size.
const itPhone = phone ? it : it.skip;
const itTablet = phone ? it.skip : it;

describe('Navigation', () => {
  beforeEach(() => {
    home.visit();
  });

  itPhone('phone layout: hamburger menu opens and closes with taps', { tags: '@smoke' }, () => {
    home.menuToggle.should('be.visible').and('have.attr', 'aria-expanded', 'false');
    home.mainNav.should('not.be.visible');

    home.openMenu();
    home.mainNav.should('be.visible');
    home.menuToggle.should('have.attr', 'aria-label', 'Close menu');

    home.menuToggle.tap();
    home.mainNav.should('not.be.visible');
    home.menuToggle.should('have.attr', 'aria-label', 'Open menu');
  });

  itPhone('phone layout: tapping a link navigates and closes the menu', () => {
    home.openMenu();
    home.mainNav.contains('a', 'Products').tap();

    home.mainNav.should('not.be.visible');
    cy.location('hash').should('equal', '#products');
    cy.get('#products-title').should(($heading) => {
      const { top, bottom } = $heading[0].getBoundingClientRect();
      expect(top, 'heading top').to.be.gte(0);
      expect(bottom, 'heading bottom').to.be.lte(getDevice().height);
    });
  });

  itTablet('tablet layout: navigation is inline and the hamburger is hidden', () => {
    cy.get('#menu-toggle').should('not.be.visible');
    home.mainNav.should('be.visible');
    home.mainNav.contains('a', 'Contact').should('be.visible');
  });
});
