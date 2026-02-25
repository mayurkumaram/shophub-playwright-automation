const { test } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const loginData = require('../test-data/loginData.json');

test.describe('ShopHub Login Automation', () => {

  loginData.forEach(data => {

    test(`${data.testName}`, async ({ page }) => {

      const loginPage = new LoginPage(page);

      await loginPage.navigate();
      await loginPage.login(data.email, data.password);

      if (data.expected === "success") {
        await loginPage.verifyLoginSuccess();
      } 
      else if (data.expected === "error") {
        await loginPage.verifyLoginError();
      } 
      else {
        // validation case stays on login page
        await page.waitForTimeout(500);
      }

    });

  });

});