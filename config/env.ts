
import dotenv from 'dotenv';

dotenv.config();

export const env = {
  sauceBaseUrl:
    process.env.SAUCE_BASE_URL || 'https://www.saucedemo.com',

  todoMvcBaseUrl:
    process.env.TODOMVC_BASE_URL ||
    'https://demo.playwright.dev/todomvc',

  bookerBaseUrl:
    process.env.BOOKER_BASE_URL ||
    'https://restful-booker.herokuapp.com',

  sauceUsername:
    process.env.SAUCE_USERNAME || 'standard_user',

  saucePassword:
    process.env.SAUCE_PASSWORD || 'secret_sauce',

  bookerUsername:
    process.env.BOOKER_USERNAME || 'admin',

  bookerPassword:
    process.env.BOOKER_PASSWORD || 'password123',
};
