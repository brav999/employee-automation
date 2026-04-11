import 'dotenv/config';

export const config = {
  runner: 'local',
  tsConfigPath: '../../../tsconfig.json',
  user: process.env.LT_USERNAME || 'YOUR_USERNAME',
  key: process.env.LT_ACCESS_KEY || 'YOUR_ACCESS_KEY',

  updateJob: false,
  specs: ['../../../test/specs/**/*.spec.ts'],
  exclude: [],

  capabilities: [
    {
      'lt:options': {
        build: 'NodeJS WebDriverIO Android',
        devicelog: true,
        visual: true,
        deviceName: '.*',
        name: 'android_ltOptions',
        isRealMobile: true,
        app: process.env.LT_APP_ID || 'lt://APP10160251981775944351271999',
        platformName: 'Android',
      },
    },
  ],

  logLevel: 'info',
  coloredLogs: true,
  screenshotPath: './errorShots/',
  baseUrl: 'https://mobile-hub.lambdatest.com',
  waitforTimeout: 10000,
  connectionRetryTimeout: 90000,
  connectionRetryCount: 3,
  path: '/wd/hub',
  hostname: process.env.LT_GRID_URL || 'mobile-hub.lambdatest.com',
  port: 80,

  framework: 'mocha',
  reporters: ['spec'],

  mochaOpts: {
    ui: 'bdd',
    timeout: 20000,
  },
};
