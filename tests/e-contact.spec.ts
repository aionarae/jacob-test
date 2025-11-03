import { test, expect } from '@playwright/test';
import { AgreementBundleNewPage } from '../pages/agreement-bundle-new.page';  

test('E-Contact Page Load and Elements Verification', async ({ page }) => {
  // Navigate to the E-Contact page
  const agreementBundleNewPage = new AgreementBundleNewPage(page);

  await(agreementBundleNewPage.goto('https://qa.k8s.fraznet.com'));

  await(agreementBundleNewPage.selectBusinessType('bowling'));

  await(agreementBundleNewPage.clickStartAgreement());

});

