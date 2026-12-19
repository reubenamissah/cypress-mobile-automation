/**
 * Custom commands for mobile-style interaction.
 *
 * Cypress drives the page with synthetic events. It has no real finger, so
 * these commands send the same events a touch screen would, in the same order.
 */

type PointerInit = Partial<PointerEventInit> & { eventConstructor: string };

const touchPointer: PointerInit = {
  eventConstructor: 'PointerEvent',
  pointerType: 'touch',
  pointerId: 1,
  isPrimary: true,
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable<Subject = any> {
      /** Tap: pointer + touch events, then the click a phone fires after a tap. */
      tap(): Chainable<Subject>;
      /** Press and hold for `holdMs` before lifting the finger. */
      longPress(holdMs?: number): Chainable<Subject>;
      /** Emulate the phone's light or dark setting. Chromium-based browsers only. */
      setColorScheme(scheme: 'light' | 'dark'): Chainable<void>;
    }
  }
}

Cypress.Commands.add('tap', { prevSubject: 'element' }, (subject) => {
  cy.wrap(subject, { log: false })
    .trigger('pointerdown', touchPointer)
    .trigger('touchstart')
    .trigger('pointerup', touchPointer)
    .trigger('touchend')
    .click();
});

Cypress.Commands.add('longPress', { prevSubject: 'element' }, (subject, holdMs = 700) => {
  cy.wrap(subject, { log: false }).trigger('pointerdown', touchPointer);
  cy.wait(holdMs); // the hold duration is the behaviour under test
  // force: once the dialog opens it covers the element, which would block a normal event
  cy.wrap(subject, { log: false }).trigger('pointerup', { ...touchPointer, force: true });
});

Cypress.Commands.add('setColorScheme', (scheme) => {
  cy.wrap(null, { log: false }).then(() =>
    Cypress.automation('remote:debugger:protocol', {
      command: 'Emulation.setEmulatedMedia',
      params: { features: [{ name: 'prefers-color-scheme', value: scheme }] },
    }),
  );
});

export {};
