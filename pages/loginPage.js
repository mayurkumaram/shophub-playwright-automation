const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    this.emailInput = '#email';
    this.passwordInput = '#password';
    this.loginBtn = 'button[type="submit"]';
    this.errorMsg = '.notification.error';
    this.userName = '#userName';
  }

  async navigate() {
    await this.page.goto('https://bugbash.syook.com/');
  }

  async login(email, password) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginBtn);
  }

  async verifyLoginSuccess() {
    await expect(this.page.locator(this.userName)).toBeVisible();
  }

  async verifyLoginError() {
    await expect(this.page.locator(this.errorMsg)).toBeVisible();
  }
}

module.exports = LoginPage;