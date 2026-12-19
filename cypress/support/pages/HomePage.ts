/**
 * Page object for the ShopLite home page.
 *
 * Getters return a fresh Cypress chain each time they are used, so they can be
 * written once here and reused in every test. Queries re-run automatically
 * until they match, which is how Cypress waits for the page.
 */
export class HomePage {
  /* ---- page ---- */
  visit(options: Partial<Cypress.VisitOptions> = {}): this {
    cy.visit('/', options);
    cy.findByRole('heading', { level: 1 }).should('be.visible');
    return this;
  }

  /* ---- navigation ---- */
  get menuToggle() {
    return cy.findByRole('button', { name: /(open|close) menu/i });
  }
  get mainNav() {
    return cy.get('#main-nav');
  }
  openMenu(): this {
    this.menuToggle.tap();
    this.menuToggle.should('have.attr', 'aria-expanded', 'true');
    return this;
  }

  /* ---- products ---- */
  get productGrid() {
    return cy.get('[data-testid="product-grid"]');
  }
  get productCards() {
    return cy.get('[data-testid="product-card"]');
  }
  get cartCount() {
    return cy.get('[data-testid="cart-count"]');
  }
  addToCart(index = 0): this {
    this.productCards.eq(index).findByRole('button', { name: 'Add to cart' }).tap();
    return this;
  }
  /** Number of columns the grid is laid out in right now. */
  gridColumnCount(): Cypress.Chainable<number> {
    return this.productGrid.then(($grid) => {
      const win = $grid[0].ownerDocument.defaultView!;
      return win.getComputedStyle($grid[0]).gridTemplateColumns.split(' ').filter(Boolean).length;
    });
  }

  /* ---- carousel ---- */
  get carousel() {
    return cy.get('#carousel');
  }
  get carouselStatus() {
    return cy.get('[data-testid="carousel-status"]');
  }
  /**
   * Move the carousel one slide. Cypress cannot perform a real finger swipe, so this
   * scrolls the carousel, which is the movement a swipe causes.
   */
  scrollCarousel(direction: 'next' | 'previous'): this {
    const step = direction === 'next' ? 1 : -1;
    this.carousel.then(($carousel) => {
      const el = $carousel[0];
      const slideWidth = el.querySelector('.slide')!.getBoundingClientRect().width;
      const target = Math.round(el.scrollLeft / slideWidth + step) * slideWidth;
      cy.wrap($carousel, { log: false }).scrollTo(target, 0, { duration: 300 });
    });
    return this;
  }

  /* ---- quick view ---- */
  get quickView() {
    return cy.get('#quick-view');
  }
  longPressProduct(index = 0): this {
    this.productCards.eq(index).find('h3').longPress();
    return this;
  }

  /* ---- device and status ---- */
  get deviceInfo() {
    return cy.get('[data-testid="device-info"]');
  }
  get offlineBanner() {
    return cy.get('#offline-banner');
  }
  get locateButton() {
    return cy.findByRole('button', { name: 'Find stores near me' });
  }
  get locationResult() {
    return cy.get('[data-testid="location-result"]');
  }

  /* ---- contact form ---- */
  get nameInput() {
    return cy.findByLabelText('Full name');
  }
  get emailInput() {
    return cy.findByLabelText('Email');
  }
  get phoneInput() {
    return cy.findByLabelText('Phone');
  }
  get messageInput() {
    return cy.findByLabelText('Message');
  }
  get submitButton() {
    return cy.findByRole('button', { name: 'Send message' });
  }
  get formSuccess() {
    return cy.get('[data-testid="form-success"]');
  }
  fieldError(field: 'name' | 'email' | 'message') {
    return cy.get(`#${field}-error`);
  }
  fillContactForm(data: { name?: string; email?: string; phone?: string; message?: string }): this {
    if (data.name) this.nameInput.type(data.name);
    if (data.email) this.emailInput.type(data.email);
    if (data.phone) this.phoneInput.type(data.phone);
    if (data.message) this.messageInput.type(data.message);
    return this;
  }
}
