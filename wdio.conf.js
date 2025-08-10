const androidConfig = require('./config/android.config');
const iosConfig = require('./config/ios.config');
const path = require('path');


exports.config = {
    specFileRetries: 1,
    runner: 'local',
    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 120000
    },
    specs: [
        './src/functional-tests/tests/**/*.js',
        './src/visual-tests/*.js'
    ],
    maxInstances: 1,
    capabilities: [androidConfig],
    services: [
        ['appium', {
            command: 'appium',
            args: {
                // Suppress Appium logs - no log file created
                'log-level': 'error'
            }
        }],
        ['ocr', {
            contrast: 0.25,
            imagesFolder: ".tmp/",
            language: "eng",
        }],
        ['visual', {
            baselineFolder: path.join(process.cwd(), 'visuals/visual-baseline'),
            actualFolder: path.join(process.cwd(), 'visuals/visual-actual'),
            diffFolder: path.join(process.cwd(), 'visuals/visual-diff'),
            formatImageName: '{tag}-{logName}-{width}x{height}',
            autoSaveBaseline: true,
            savePerInstance: true,
        }]
    ],

    port: 4723,
    path: '/',
    baseUrl: '',
    logLevel: 'info',
    outputDir: './logs',
    // Suppress Appium logs in WebDriverIO output
    logLevels: {
        webdriver: 'info',
        '@wdio/appium-service': 'error'
    },
    waitforTimeout: 20000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 3,
    reporters: [
        'dot',
        'concise',
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
            useCucumberStepReporter: false,
            disableMochaHooks: false,
            addConsoleLogs: false
        }]
    ],
    autoCompileOpts: {
        autoCompile: true,
        tsNodeOpts: {
            project: './tsconfig.json'
        }
    },

    // Global variables to track permission state
    permissionsGranted: false,
    isFirstTest: true,
    
    // Hooks to manage app lifecycle - kill after each test, relaunch for next test
    beforeSession: async function () {
        console.log('Starting test session - persistent permissions with app restart strategy');
        this.permissionsGranted = false;
        this.isFirstTest = true;

    },

    beforeTest: async function (test) {
        console.log(`Starting test: ${test.title}`);

        // Always explicitly launch the app for consistency (since we pre-installed it in onPrepare)
        try {
            await driver.execute('mobile: activateApp', { appId: 'ai.pdfeditor.pdfreader' });
            console.log('App launched/activated successfully');
            await driver.pause(2000); // Wait for app to fully load

            if (this.isFirstTest) {
                console.log('First test - app launched and will handle permissions');
                this.isFirstTest = false;
            } else {
                console.log('Subsequent test - app relaunched (permissions should persist)');
            }
        } catch (error) {
            console.log('Error launching app:', error.message);
            throw error;
        }
    },

    afterTest: async function (test, _context, { error, result, duration, passed, retries }) {
        console.log(`Test completed: ${test.title}, Passed: ${passed}`);

        // Kill/close the app after each test (but permissions persist due to noReset: true)
        try {
            await driver.terminateApp('ai.pdfeditor.pdfreader');
            console.log('App terminated/killed after test completion');
            await driver.pause(1000); // Small pause to ensure clean termination
        } catch (error) {
            console.log('Error terminating app after test:', error.message);
        }

        // Mark permissions as granted after first successful test
        if (!this.permissionsGranted && passed) {
            this.permissionsGranted = true;
            console.log('Permissions granted in first test - will persist for subsequent tests');
        }

        // Take screenshot if test failed (for HTML Nice Reporter)
        if (!passed) {
            await browser.takeScreenshot();
        }
    },

    afterSession: async function () {
        console.log('Test session completed - all tests finished');
    }
}