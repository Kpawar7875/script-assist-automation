# Playwright Automation Framework

A Playwright automation framework built using **TypeScript** to cover UI and API testing. The main objective of this project is to keep automation tests organised, reusable, and easy to maintain as the application grows.

This project was developed as part of the Senior QA Automation Engineer assignment.

## What does this project cover?

The framework currently covers the following areas:

- **UI Automation – Sauce Demo:** Automated scenarios for login and application workflows.
- **Second Application – The Internet:** Added a second application to demonstrate how the framework can be extended.
- **API Automation – Restful Booker:** Automated API testing, including booking creation.
- **Page Object Model (POM):** Kept page locators and actions separate from test scripts.
- **Configuration:** Used separate configuration files to manage application settings.
- **CI Pipeline:** Added a GitHub Actions workflow to execute automation checks.
- **Test Investigation:** Analysed a flaky test and documented the findings and improvements.
- **PR Review:** Documented code review observations and suggestions.
- **AI Usage:** Documented how AI assistance was used during development.

## Tech Stack

| Tool / Technology | Purpose |
|---|---|
| TypeScript | Programming language |
| Playwright | UI and API automation |
| Node.js | Runtime environment |
| Page Object Model | Framework design |
| Git & GitHub | Version control |
| GitHub Actions | CI execution |
| HTML Reporter | Test execution reports |

## Project Structure

```text
script-assist-automation/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── api-tests/
│   └── booking.spec.ts
│
├── config/
│   ├── appConfig.ts
│   └── env.ts
│
├── docs/
│   ├── ai-tools-usage.md
│   ├── flaky-test-investigation.md
│   └── junior-pr-review.md
│
├── fixtures/
│
├── pages/
│   ├── sauce/
│   └── second/
│       └── LoginPage.ts
│
├── tests/
│   ├── second/
│   ├── triage/
│   └── ui/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js 18 or later
- npm
- Visual Studio Code (recommended)

### 1. Install dependencies

Clone the repository and open the project folder in your terminal.

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Run the automation tests

Run all tests:

```bash
npm test
```

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Run UI tests in headed mode:

```bash
npm run test:headed
```

Run TypeScript validation:

```bash
npm run typecheck
```

## Test Reporting

Playwright HTML reporting is configured in the framework.

After execution, open the report using:

```bash
npm run test:report
```

The report helps review passed and failed tests along with execution details and available debugging information.

## CI Pipeline

A GitHub Actions workflow is configured under:

`.github/workflows/ci.yml`

The workflow is designed to:

1. Check out the repository.
2. Set up Node.js.
3. Install project dependencies.
4. Install Playwright browsers.
5. Run TypeScript validation.
6. Execute UI automation tests.
7. Execute API automation tests.

This helps validate the framework automatically during repository updates and pull requests.

## Test Investigation and Code Review

As part of this assignment, I also investigated a flaky UI test.

The investigation focused on understanding why the test was unstable, reviewing the navigation and test flow, and improving the assertions and execution approach.

The findings and recommendations are documented in:

- `docs/flaky-test-investigation.md`
- `docs/junior-pr-review.md`

## AI Tools Usage

ChatGPT was used as a supporting tool during development for framework design discussions, troubleshooting, code review suggestions, and documentation.

The implementation and test execution were reviewed and validated as part of the development process.

Further details are available in `docs/ai-tools-usage.md`.

## Current Test Execution

During local validation, the complete test suite executed successfully:

- **23 tests passed**
- UI and API test execution completed successfully.

This reflects the local test run during development.

## Final Note

I have focused on building a framework that is simple to understand, reusable, and practical to maintain. Rather than only automating individual scenarios, the intention was to create a structure that can be extended to support additional applications and test scenarios with minimal changes.