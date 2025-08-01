import { expect } from "@playwright/test";
import { LoginPage } from "./LoginPage.js";
import { config } from "../config/config.js";

export class LoginActions {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
  }

  async gotoLoginPage() {
    await this.page.goto(config.baseURL); // URL comes from config.js
  }

  async login(username, password) {
    await this.loginPage.usernameInput.fill(username);
    await this.loginPage.passwordInput.fill(password);
    await this.loginPage.loginButton.click();
  }

  async verifyLoginSuccess() {
    // await expect(this.page).toHaveURL(/.*dashboard/);
    await expect(this.page).toHaveURL(config.inventoryURL);
  }
}
