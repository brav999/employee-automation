export const config = {
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    hostname: 'hub.browserstack.com',
    port: 443,
    protocol: 'https',
    path: '/wd/hub',
  
    specs: ['./test/specs/**/*.spec.ts'],
    maxInstances: 2,
    framework: 'mocha',
    reporters: ['spec', ['allure', { outputDir: 'allure-results' }]],
  
    services: [
      ['browserstack', {
        browserstackLocal: true, // ativa túnel quando necessário
        app: process.env.BROWSERSTACK_APP_ID // ou 'bs://<id>'
      }]
    ],
  
    capabilities: [
      // Android
      {
        platformName: 'Android',
        'appium:deviceName': 'Google Pixel 5',
        'appium:platformVersion': '12.0',
        'appium:automationName': 'UiAutomator2',
        'appium:app': process.env.BROWSERSTACK_APP_ID,
        'bstack:options': {
          projectName: 'Employee Automation',
          buildName: 'build-android',
          sessionName: 'android-test'
        }
      },
    ],
  
    mochaOpts: {
      ui: 'bdd',
      timeout: 600000
    }
  };
  