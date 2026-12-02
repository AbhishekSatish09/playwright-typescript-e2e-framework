# 🎭 Playwright + TypeScript E2E Automation Framework

![Playwright Tests](https://github.com)

End-to-end test automation suite built with **Playwright** and **TypeScript**, demonstrating modern QA engineering architecture, custom fixtures, authenticated state reuse, and network interception.

## 🏗️ Architecture & Key Features

- **Page Object Model (POM):** Clean separation between UI locators/actions (`src/pages/`) and test assertions (`tests/`).
- **Custom Fixtures (`src/fixtures/base.fixture.ts`):** Dependency injection of Page Objects directly into tests.
- **Authentication Reuse (`storageState`):** Logs in once via `auth.setup.ts` and shares session state across E2E suites via project dependencies.
- **Network Interception (`page.route`):** Tests negative scenarios and blocks heavy image assets for faster execution.
- **CI/CD Ready:** Automated execution via GitHub Actions with downloadable HTML reports and failure traces.

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   npx playwright install chromium
   ```
2. **Run tests in headless mode:**
   ```bash
   npx playwright test --project=chromium
   ```
3. **Run tests in interactive UI Mode:**
   ```bash
   npx playwright test --ui
   ```
4. **View HTML Test Report:**
   ```bash
   npx playwright show-report
   ```
