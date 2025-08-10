module.exports = {
    platformName: 'Android',
    'appium:platformVersion': '11.0',
    'appium:deviceName': 'Pixel30',
    'appium:app': 'Pdf_Editor_vc_7_vn_1.0.10-debug.apk',
    'appium:automationName': 'UiAutomator2',

    // Permission handling capabilities
    'appium:autoGrantPermissions': true,        // Auto-grant standard permissions
    'appium:grantPermissions': true,           // Grant permissions when requested

    // App lifecycle management for persistent permissions
    'appium:noReset': true,                    // Preserves app data and permissions between launches
    'appium:fullReset': false,                 // Don't wipe app data completely
    'appium:newCommandTimeout': 300,           // Keep session alive longer (5 minutes)

    // App identification
    'appium:appPackage': 'ai.pdfeditor.pdfreader',
    'appium:appActivity': 'com.hazel.rsa.pdfeditor.ui.start.splash.StartActivity'
};