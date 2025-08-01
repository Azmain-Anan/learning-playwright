import { test } from "@playwright/test";
import { LoginActions } from "../pages/LoginActions.js";
import { readExcel } from "../utils/excelUtils.js";
//import { log } from "../utils/logger.js";
import { logAction, logAssert } from "../utils/logger.js";
import path from "path";

test.describe("Login Tests with Excel Data", () => {
  const excelPath = path.join(__dirname, "../testData/loginData.xlsx");
  const users = readExcel(excelPath);

  for (const user of users) {
    test(`Login test for ${user.username}`, async ({ page }) => {
      const login = new LoginActions(page);

      await login.gotoLoginPage();
      await login.login(user.username, user.password);
      //log(`Logged as ${user.username}`)
      await logAction(`Logged as ${user.username}`);
      await login.verifyLoginSuccess();
      await logAssert("Dashboard page loaded successfully");
    });
  }
});
