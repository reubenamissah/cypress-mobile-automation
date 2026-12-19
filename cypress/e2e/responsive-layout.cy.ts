import { HomePage } from '../support/pages/HomePage';
import { getDevice } from '../support/current-device';
import { expectedColumns } from '../support/breakpoints';

const home = new HomePage();
const device = getDevice();
const MIN_TAP_TARGET_PX = 44; // Apple HIG: 44pt. (Material: 48dp; WCAG 2.5.8 minimum: 24px.)

describe(`Responsive layout (${device.name})`, () => {
  beforeEach(() => {
    home.visit();
  });

  it('has no horizontal scrolling', { tags: '@smoke' }, () => {
    cy.window().then((win) => {
      expect(win.document.documentElement.scrollWidth - win.innerWidth, 'horizontal overflow').to.be.lte(0);
    });
  });

  it('product grid uses the expected number of columns', () => {
    home.productCards.should('have.length', 6);
    home.gridColumnCount().should('equal', expectedColumns(device.width));
  });

  it('every product card fits inside the viewport width', () => {
    home.productCards.each(($card) => {
      const { left, right } = $card[0].getBoundingClientRect();
      expect(left, 'left edge').to.be.gte(0);
      expect(right, 'right edge').to.be.lte(device.width);
    });
  });

  it(`interactive elements meet the ${MIN_TAP_TARGET_PX}px tap-target guideline`, () => {
    cy.get('button:visible, a[href]:visible, input:visible, textarea:visible').then(($targets) => {
      expect($targets.length).to.be.greaterThan(5);

      const tooSmall = [...$targets]
        .map((el) => ({ el, box: el.getBoundingClientRect() }))
        .filter(({ box }) => box.width < MIN_TAP_TARGET_PX || box.height < MIN_TAP_TARGET_PX)
        .map(({ el, box }) => {
          const label = el.textContent?.trim() || el.getAttribute('aria-label') || 'unnamed';
          return `${label}: ${Math.round(box.width)}x${Math.round(box.height)}`;
        });

      expect(tooSmall, `targets below ${MIN_TAP_TARGET_PX}px`).to.deep.equal([]);
    });
  });

  it('form fields use 16px+ text so iOS Safari does not zoom on focus', () => {
    cy.window().then((win) => {
      cy.get('#name, #email, #phone, #message').each(($field) => {
        const size = parseFloat(win.getComputedStyle($field[0]).fontSize);
        expect(size).to.be.gte(16);
      });
    });
  });

  it('saves a full-page screenshot for visual review', () => {
    cy.screenshot(`${device.key}-full-page`, { capture: 'fullPage' });
  });
});
