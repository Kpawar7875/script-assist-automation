
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/sauce/LoginPage';
import { env } from '../../config/env';


test.describe('Sauce Demo - Login Tests', () => {

  test('TC_LOGIN_001 @smoke - Successful login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      env.sauceUsername,
      env.saucePassword
    );

    await loginPage.verifyLoginSuccess();

  });

  test('TC_LOGIN_002 @regression - Invalid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'invalid_user',
      'wrong_password'
    );

    await loginPage.verifyLoginError(
      'Username and password do not match'
    );

  });

  test('TC_LOGIN_003 @regression - Locked out user', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'locked_out_user',
      env.saucePassword
    );

    await loginPage.verifyLoginError(
      'Sorry, this user has been locked out'
    );

  });

});
