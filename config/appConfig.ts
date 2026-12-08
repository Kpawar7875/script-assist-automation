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

export const appConfig =
  applications[
    (process.env.APP_NAME as ApplicationName) || 'sauce'
  ];