# Test Automation Template

This project is a **Test Automation Template** designed for the course at **Tallinn Learning School**. It is intended for learning and practicing:

- The **Page Object Pattern**.
- Writing **End-to-End (E2E) Tests**.
- Using **Mocks** with **Playwright**.

## Requirements

- Node.js and npm.

## Installation and configuration

1. Install the project dependencies from the lock file:

   ```powershell
   npm ci
   ```

2. Create the local environment file from the example:

   ```powershell
   Copy-Item env\prod.env.example env\prod.env
   ```

3. Set the required values in `env/prod.env`:

   - `TEST_USERNAME` — the username for the service.
   - `TEST_PASSWORD` — the password for the service.
   - `URL` — the service base URL (the example uses `https://fe-delivery.tallinn-learning.ee`).

   The local `env/prod.env` file is ignored by Git; do not commit credentials.

4. Install Playwright browsers if they are not installed yet:

   ```powershell
   npx playwright install
   ```

## Running tests

Run the complete test suite across the configured projects (`chromium`, `firefox`, and `webkit`):

```powershell
npm test
```

Run just the mocked delivered-order test in Chromium:

```powershell
npm test -- --project=chromium tests/ui/uiOnMocks.spec.ts -g "TL-22-4"
```

## Viewing the Playwright report

The Playwright HTML reporter writes its report to `playwright-report` after a test run. Open the most recent report with:

```powershell
npx playwright show-report
```
