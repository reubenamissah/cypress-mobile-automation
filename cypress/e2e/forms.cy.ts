import { HomePage } from '../support/pages/HomePage';

const home = new HomePage();

describe('Contact form on mobile', () => {
  beforeEach(() => {
    home.visit();
  });

  it('uses input types that trigger the right on-screen keyboard', () => {
    home.emailInput
      .should('have.attr', 'type', 'email')
      .and('have.attr', 'inputmode', 'email')
      .and('have.attr', 'autocomplete', 'email');
    home.phoneInput.should('have.attr', 'type', 'tel').and('have.attr', 'inputmode', 'tel');
    home.nameInput.should('have.attr', 'autocomplete', 'name');
  });

  it('empty submit shows errors and focuses the first invalid field', () => {
    home.submitButton.tap();

    home.fieldError('name').should('have.text', 'Please enter your name.');
    home.fieldError('email').should('have.text', 'Please enter a valid email address.');
    home.fieldError('message').should('have.text', 'Please enter a message.');
    home.nameInput.should('have.focus').and('have.attr', 'aria-invalid', 'true');
    home.formSuccess.should('not.be.visible');
  });

  it('rejects a malformed email', () => {
    home.fillContactForm({ name: 'Reuben', email: 'not-an-email', message: 'Hello' });
    home.submitButton.tap();

    home.fieldError('email').should('be.visible');
    home.emailInput.should('have.focus');
    home.fieldError('name').should('not.be.visible');
  });

  it('valid submission shows confirmation and resets the form', { tags: '@smoke' }, () => {
    home.fillContactForm({
      name: 'Reuben',
      email: 'reuben@example.com',
      phone: '+2348012345678',
      message: 'Is the smart watch in stock?',
    });
    home.submitButton.tap();

    home.formSuccess.should('be.visible');
    home.nameInput.should('have.value', '');
    home.messageInput.should('have.value', '');
  });
});
