export const config = {
    runner: 'local',
    tsConfigPath: '../../tsconfig.json',
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    hostname: 'hub.browserstack.com',
    port: 443,
    protocol: 'https',
    path: '/wd/hub',
    
    specs: ['../../test/specs/**/*.spec.ts'],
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
      // iOS
      {
        platformName: 'iOS',
        'appium:deviceName': 'iPhone 14',
        'appium:platformVersion': '16',
        'appium:automationName': 'XCUITest',
        'appium:app': process.env.BROWSERSTACK_APP_ID,
        'bstack:options': {
          projectName: 'Employee Automation',
          buildName: 'build-ios',
          sessionName: 'ios-test'
        }
      }
    ],
  
    mochaOpts: {
      ui: 'bdd',
      timeout: 600000
    }
  };
  