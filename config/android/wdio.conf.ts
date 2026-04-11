import 'dotenv/config';

export const config = {
    runner: 'local',
    tsConfigPath: '../../tsconfig.json',
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
  
    specs: ['../../test/specs/**/*.spec.ts'],
    maxInstances: 5,
    framework: 'mocha',
    reporters: ['spec'],
  
    services: [
      ['browserstack', {
        browserstackLocal: true, // ativa túnel quando necessário
        app: process.env.BROWSERSTACK_APP_ID, // ou 'bs://<id>'
        percy: false
      }]
    ],
  
    capabilities: [
      {
        platformName: 'Android',
        'appium:deviceName': 'Samsung Galaxy S25 Ultra',
        'appium:platformVersion': '15.0',
        'appium:automationName': 'UiAutomator2',
        'appium:app': process.env.BROWSERSTACK_APP_ID,
        'bstack:options': {
          projectName: 'Employee Automation',
          buildName: 'build-android',
          sessionName: 'android-test',
        }
      },
    ],
  
    mochaOpts: {
      ui: 'bdd',
      timeout: 600000
    },
  };
  