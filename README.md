# Cypress Mobile Automation

Mobile web test automation with [Cypress](https://www.cypress.io) and TypeScript: device profiles, touch interactions, responsive layout checks and accessibility scans, run across a phone and tablet matrix.

> **Scope:** Cypress tests *mobile web* (responsive sites and PWAs). It does not drive native iOS or Android apps; for those use Appium, Detox or Maestro.

## What's covered

| Area | What the tests check | Spec |
| --- | --- | --- |
| Device profile | Mobile user agent, viewport size, viewport meta tag, rotation to landscape, dark / light mode, geolocation (granted / denied), offline mode | `device-emulation.cy.ts` |
| Navigation | Hamburger menu opens and closes by tap, link navigation, inline nav on tablets | `navigation.cy.ts` |
| Touch | Tap, long-press quick view, carousel scrolling | `touch-gestures.cy.ts` |
| Responsive layout | No horizontal scroll, grid columns per breakpoint, 44px tap targets, 16px form text, full-page screenshot | `responsive-layout.cy.ts` |
| Breakpoint sweep | One browser resized across 7 widths (320px to 1440px) | `responsive-breakpoints.cy.ts` |
| Forms | Keyboard-friendly input types, validation, focus management, success flow | `forms.cy.ts` |
| Accessibility | axe-core WCAG 2.1 A/AA scan in light, dark and menu-open states | `accessibility.cy.ts` |

## Device matrix

Cypress has no built-in device list, so each device is a profile (screen size and user agent) in `cypress/support/devices.ts`. Choose one with `--expose device=<key>`.

| Key | Device | Size |
| --- | --- | --- |
| `pixel7` | Pixel 7 (default) | 412 x 839 |
| `galaxys9` | Galaxy S9+ | 320 x 658 |
| `iphone15` | iPhone 15 | 393 x 659 |
| `iphonese` | iPhone SE | 320 x 568 |
| `ipadpro11` | iPad Pro 11 | 834 x 1194 |
| `desktop` | Desktop, for the breakpoint sweep only | 1280 x 800 |

### What Cypress emulation does not do

Be clear about these limits when you describe the project:

- **iPhone and iPad profiles use the size and user agent of the device, but not Safari's engine.** Cypress runs Chromium-based browsers (Electron, Chrome, Edge) and Firefox. WebKit support is experimental.
- **Device pixel ratio is not emulated.** Layout in CSS pixels is correct; image sharpness is not tested.
- **There are no real finger gestures.** `cy.tap()` and `cy.longPress()` send the touch and pointer events a phone sends, in the same order. A swipe is tested as a scroll, which is the movement a swipe causes.
- **Dark mode and the reset after it use the Chrome DevTools Protocol,** so those tests run in Chromium-based browsers only and are skipped elsewhere.

## Project structure

```
.
├── demo-app/                    Small responsive storefront under test (zero-dependency)
├── cypress/
│   ├── e2e/                     Specs, grouped by concern (*.cy.ts)
│   └── support/
│       ├── commands.ts          cy.tap(), cy.longPress(), cy.setColorScheme()
│       ├── devices.ts           Device profiles
│       ├── current-device.ts    Reads the selected device inside a spec
│       ├── stubs.ts             Fake location and offline mode
│       ├── breakpoints.ts       Breakpoint contract and viewport matrix
│       ├── pages/HomePage.ts    Page object: locators and user-level actions
│       └── e2e.ts               Loaded before every spec
├── cypress.config.ts            Base URL, retries, device selection
└── .github/workflows/           CI: one job per device
```

## Getting started

Requires Node.js 22.22.2+, 24.15+ or 26+.

```bash
npm install
npm run browsers:install   # downloads the Cypress app (runs once; npm install usually does this already)
npm test                   # starts the demo app and runs every device
```

### Useful commands

| Command | Purpose |
| --- | --- |
| `npm test` | All devices, then the breakpoint sweep |
| `npm run test:smoke` | Only tests tagged `@smoke`, on Pixel 7 |
| `npm run test:android` / `test:ios` / `test:tablet` | One device family |
| `npm run test:pixel7` (also `galaxys9`, `iphone15`, `iphonese`, `ipadpro11`) | One device |
| `npm run test:ui` | Opens the Cypress app: watch tests run, time-travel through each step |
| `npm run typecheck` | TypeScript check |
| `npx cypress run --expose device=iphone15 --spec cypress/e2e/forms.cy.ts` | One spec on one device (start `npm run demo:serve` first) |

The `cy:*` scripts (for example `npm run cy:pixel7`) run Cypress without starting the demo app. Use them when the app is already running, or with `BASE_URL`.

### Testing your own site

```bash
# .env
BASE_URL=https://staging.example.com
```

Then run `npm run cy:pixel7`. Update the locators in `cypress/support/pages/HomePage.ts` for your app.

## Reports and artefacts

- Every run prints a summary table in the terminal.
- Failed tests save a screenshot to `cypress/screenshots/`. The layout spec also saves a full-page screenshot per device.
- Set `VIDEO=on` in `.env` to record videos to `cypress/videos/`.
- `npm run test:ui` shows every command, with before and after snapshots of the page.
- For an HTML report, add [cypress-mochawesome-reporter](https://www.npmjs.com/package/cypress-mochawesome-reporter).

## Design decisions

- **Self-contained target app.** Tests run against a bundled demo app, so they are deterministic and work offline.
- **Page object plus custom commands.** Specs describe behaviour; locators live in `HomePage`; touch actions live in `commands.ts`.
- **Accessible queries first.** `findByRole`, `findByLabelText` (Testing Library) and `data-testid`, with no long CSS chains.
- **One device per run.** Each device run is a separate `cypress run`, so a failure on one device never hides the others (`run-s -c` continues after a failure).
- **Honest gating.** Tests that need Chromium features, or a layout that only exists at some widths, are skipped with `it.skip` rather than passing silently.
- **CI-aware.** Retries run in `cypress run` (2) but not in `cypress open` (0), and CI uploads screenshots as artefacts.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Cypress failed to start` or the binary is missing | Run `npx cypress install`, then `npx cypress verify` |
| `Unknown device "..."` | Use one of the keys in the device table |
| Port 4173 is in use | Close the other program; the demo app and scripts use port 4173 |
| Dark mode tests are skipped | Run in Electron, Chrome or Edge; they need the Chrome DevTools Protocol |
| TypeScript errors in the editor | Run `npm run typecheck` and fix the file it names |

## Ideas for extension

- HTML reports with `cypress-mochawesome-reporter`
- Visual regression with a snapshot plugin
- Experimental WebKit run: `experimentalWebKitSupport` and `playwright-webkit`
- Real-device cloud runs (BrowserStack, LambdaTest) for engines emulation cannot reproduce
