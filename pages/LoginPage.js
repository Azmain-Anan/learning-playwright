export class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators (private for encapsulation)
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }
}
