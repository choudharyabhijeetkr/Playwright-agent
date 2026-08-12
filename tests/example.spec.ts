import { test } from '@playwright/test';
import { ExamplePage } from '../pages/ExamplePage';
import { CommonUtils } from '../utils/CommonUtils';

test('POM test using ExamplePage and CommonUtils', async ({ page }) => {
  CommonUtils.log('Starting POM test execution');

  const examplePage = new ExamplePage(page);

  await examplePage.navigate();
  await examplePage.clickLearnMore();
  await examplePage.verifyOnIanaPage();

  CommonUtils.log('POM test completed successfully');
});
