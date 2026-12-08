
type ApplicationName = 'sauce' | 'second';

const applications = {
  sauce: {
    name: 'Sauce Demo',
    baseURL: 'https://www.saucedemo.com',
  },

  second: {
    name: 'The Internet',
    baseURL: 'https://the-internet.herokuapp.com',
  },
};

const appName = process.env.APP_NAME || 'sauce';

if (!(appName in applications)) {
  throw new Error(`Invalid application name: ${appName}`);
}

export const appConfig =
  applications[appName as ApplicationName];
