
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/second/LoginPage';

test.describe('The Internet - Login Tests', () => {

  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.navigate();
  });

  test('TC_SECOND_001 - Successful login', async ({ page }) => {
    await login.login('tomsmith', 'SuperSecretPassword!');
    await login.verifySuccessfulLogin();

    await expect(page).toHaveURL(/secure/);
  });

  test('TC_SECOND_002 - Invalid username', async () => {
    await login.login('invalidUser', 'SuperSecretPassword!');
    await login.verifyInvalidLogin();
  });

  test('TC_SECOND_003 - Invalid password', async () => {
    await login.login('tomsmith', 'wrongPassword');

    await expect(login.flashMessage)
      .toContainText('Your password is invalid!');
  });

});
