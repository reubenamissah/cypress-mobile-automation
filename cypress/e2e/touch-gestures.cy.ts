import { HomePage } from '../support/pages/HomePage';

const home = new HomePage();

describe('Touch interactions', () => {
  beforeEach(() => {
    home.visit();
  });

  it('tap adds products to the cart', { tags: '@smoke' }, () => {
    home.cartCount.should('have.text', '0');

    home.addToCart(0).addToCart(1).addToCart(1);

    home.cartCount.should('have.text', '3');
  });

  it('scrolling the carousel moves between slides', () => {
    home.carouselStatus.should('have.text', 'Slide 1 of 4');

    home.scrollCarousel('next');
    home.carouselStatus.should('have.text', 'Slide 2 of 4');

    home.scrollCarousel('next');
    home.carouselStatus.should('have.text', 'Slide 3 of 4');

    home.scrollCarousel('previous');
    home.carouselStatus.should('have.text', 'Slide 2 of 4');
  });

  it('long-press on a product opens the quick-view dialog', () => {
    home.longPressProduct(0);

    home.quickView.should('be.visible').and('contain.text', 'Wireless Earbuds');

    home.quickView.contains('button', 'Close').tap();
    home.quickView.should('not.be.visible');
  });

  it('a short tap on a product does not open quick view', () => {
    home.productCards.first().find('h3').tap();

    cy.wait(700); // longer than the 500 ms long-press delay, so a bug would have shown by now
    home.quickView.should('not.be.visible');
  });
});
