import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Page Object Model for the Agreement Bundle New page
 * URL: https://qa.k8s.fraznet.com/app/agreement/bundle/new
 */
export class AgreementBundleNewPage {
  readonly page: Page;
  
  // Locators
  readonly frazilLogo: Locator;
  readonly businessTypeHeading: Locator;
  readonly businessTypeCombobox: Locator;
  readonly startAgreementButton: Locator;
  readonly frazilHomeLink: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize locators
    this.frazilLogo = page.getByAltText('Frazil Logo');
    this.businessTypeHeading = page.getByRole('heading', { name: 'Select business type:' });
    this.businessTypeCombobox = page.getByRole('combobox');
    this.startAgreementButton = page.getByRole('button', { name: 'Start Agreement' });
    this.frazilHomeLink = page.getByRole('link', { name: 'Frazil Home' });
  }

  /**
   * Navigate to the Agreement Bundle New page
   */
  async goto(url: string) {
    await this.page.goto(`${url}/app/agreement/bundle/new`);
  }

  /**
   * Select a business type from the dropdown
   * @param businessType - The business type to select (e.g., 'Restaurant', 'C-Store')
   */
  async selectBusinessType(businessType: string) {
    await this.businessTypeCombobox.selectOption(businessType);
  }

  /**
   * Click the Start Agreement button
   */
  async clickStartAgreement() {
    await this.startAgreementButton.click();
  }

  /**
   * Click the Frazil Home link
   */
  async clickFrazilHome() {
    await this.frazilHomeLink.click();
  }

  /**
   * Get the currently selected business type
   * @returns The text of the selected option
   */
  async getSelectedBusinessType(): Promise<string> {
    return await this.businessTypeCombobox.inputValue();
  }

  /**
   * Verify that all key page elements are visible
   */
  async verifyPageElements() {
    await expect.soft(this.frazilLogo).toBeVisible();
    await expect.soft(this.businessTypeHeading).toBeVisible();
    await expect.soft(this.businessTypeCombobox).toBeVisible();
    await expect.soft(this.startAgreementButton).toBeVisible();
  }

  /**
   * Verify the page heading is correct
   */
  async verifyHeading() {
    await expect(this.businessTypeHeading).toHaveText('Select business type:');
  }

  /**
   * Verify that the Start Agreement button is enabled
   */
  async verifyStartAgreementButtonEnabled() {
    await expect(this.startAgreementButton).toBeEnabled();
  }

  async verifyFrazilAgreement() {
    await expect(this.frazilHomeLink).toHaveText('Frazil Agreement');
  }


}
