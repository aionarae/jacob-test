# Copilot Instructions for jacob-test

## Project Overview
This is a Playwright-based test automation project for the Fraznet QA application (`qa.k8s.fraznet.com`). Tests are organized using the Page Object Model (POM) pattern with TypeScript.

## Architecture & Structure

```
pages/          # Page Object Models - one class per page/feature
tests/          # Test specs using Playwright Test framework
playwright.config.ts  # Multi-browser configuration (chromium, firefox, webkit)
```

### Key Testing Target
- **Primary Application**: Fraznet QA (`https://qa.k8s.fraznet.com`)
- **Authentication Required**: Most pages require 401 authentication
- **Example Page**: Agreement Bundle creation at `/app/agreement/bundle/new`

## Page Object Model Patterns

### Locator Priority (CRITICAL - Follow Strictly)
1. **First choice**: `getByRole()`, `getByText()`, `getByLabel()`, `getByPlaceholder()`, `getByTitle()`, `getByAltText()`
2. **Second choice**: `getByTestId()`
3. **Last resort only**: `locator()` with CSS/XPath selectors

**Never use** `first()`, `last()`, or `nth()` unless absolutely necessary.

### Page Object Structure
See `pages/agreement-bundle-new.page.ts` as the canonical example:

```typescript
export class PageName {
  readonly page: Page;
  readonly elementName: Locator;  // Declare all locators as readonly
  
  constructor(page: Page) {
    this.page = page;
    this.elementName = page.getByRole('button', { name: 'Submit' });
  }
  
  // Navigation method accepts URL parameter for flexibility
  async goto(url: string) {
    await this.page.goto(`${url}/path/to/page`);
  }
  
  // Action methods: prefix with verb (click, fill, select, get)
  async clickElement() { ... }
  async fillField(value: string) { ... }
  async selectOption(option: string) { ... }
  async getFieldValue(): Promise<string> { ... }
  
  // Verification methods: prefix with 'verify', use assertions
  async verifyPageElements() {
    await expect.soft(this.element1).toBeVisible();  // Use soft for multiple checks
    await expect.soft(this.element2).toBeVisible();
  }
}
```

### Method Naming Conventions
- **Actions**: `clickStartAgreement()`, `fillEmailField()`, `selectBusinessType()`
- **Getters**: `getSelectedBusinessType()`, `getCurrentUrl()`
- **Verifications**: `verifyPageElements()`, `verifyHeading()`, `verifyButtonEnabled()`

### Assertions
- **Only in `verify*()` methods**: Keep assertions out of action methods
- **Multiple assertions**: Use `expect.soft()` to run all checks even if one fails
- **Single assertions**: Use regular `expect()` for critical single checks

## Test Writing Patterns

### Test Structure
```typescript
import { test, expect } from '@playwright/test';
import { PageName } from '../pages/page-name.page';

test('descriptive test name', async ({ page }) => {
  const pageName = new PageName(page);
  await pageName.goto('https://qa.k8s.fraznet.com');
  await pageName.performAction();
  await pageName.verifyExpectedState();
});
```

### Wait Strategy
- Use `await page.waitForTimeout(milliseconds)` when explicit waits are needed (see `tests/example.spec.ts`)
- Playwright auto-waits for most actions, but manual waits may be needed for specific timing requirements

## Running Tests

```bash
# Run all tests (multi-browser: chromium, firefox, webkit)
npx playwright test

# Run specific test file
npx playwright test tests/e-contact.spec.ts

# Run specific test by name
npx playwright test -g "test name pattern"

# View HTML report
npx playwright show-report

# Debug mode (headed browser)
npx playwright test --debug
```

## Development Workflow

1. **Create Page Objects first**: Navigate to target page, inspect elements, create POM in `pages/`
2. **Follow locator priorities**: Try `getByRole()` first, avoid CSS selectors
3. **Keep Page Objects focused**: One class per page/feature (Single Responsibility Principle)
4. **Test in isolation**: Each test should be independent and runnable in any order
5. **Use existing patterns**: Reference `agreement-bundle-new.page.ts` for structure

## CI/CD Considerations
- `fullyParallel: true` in config - tests run concurrently in local dev
- CI mode (`process.env.CI`): 2 retries, single worker, fails on `.only`
- Traces collected on first retry for debugging failures

## Common Gotchas
- **Base URL**: Not configured in `playwright.config.ts` - pass full URLs to `page.goto()`
- **Authentication**: Most Fraznet pages require auth - tests may need auth setup
- **Dynamic URL construction**: Page Objects accept base URL as parameter (see `AgreementBundleNewPage.goto(url)`)
