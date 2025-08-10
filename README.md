# Mobile Automation with WebDriverIO

A comprehensive mobile automation testing framework built with WebDriverIO v9, designed for testing the PDF Editor Android application using the Page Object Model pattern.

## 📱 Project Overview

This project provides automated testing capabilities for a PDF Editor mobile application, featuring both functional and visual testing approaches. The framework is built with modern testing practices and includes comprehensive reporting capabilities.

**Application Under Test:** PDF Editor (ai.pdfeditor.pdfreader)  
**Testing Framework:** WebDriverIO v9 with Appium  
**Architecture Pattern:** Page Object Model  
**Supported Platforms:** Android (iOS configuration available)

## 🏗️ Project Structure

```
app-wdio/
├── 📁 config/                          # Configuration files
│   ├── android.config.js               # Android device & app configuration
│   └── ios.config.js                   # iOS device & app configuration
├── 📁 src/                             # Source code
│   ├── 📁 fixtures/                    # Test data and locators
│   │   ├── 📁 locators/                # Centralized locator management
│   │   │   ├── app-locators.js         # Simple string-based locators
│   │   │   ├── locator-helper.js       # Utility functions for locators
│   │   │   └── index.js                # Central export point
│   │   ├── 📁 examples/                # Usage examples
│   │   │   └── locator-usage-examples.js
│   │   └── README.md                   # Fixtures documentation
│   ├── 📁 functional-tests/            # Functional test suites
│   │   └── 📁 tests/
│   │       └── set-permissions.test.js # Permission handling tests
│   ├── 📁 pages/                       # Page Object Model classes
│   │   ├── BasePage.js                 # Base page with common methods
│   │   └── set-permissions.js          # Permission-specific page object
│   └── 📁 visual-tests/                # Visual regression tests
│       └── on-boarding.test.js         # Visual validation tests
├── 📁 visuals/                         # Visual testing assets
│   ├── 📁 visual-baseline/             # Baseline screenshots
│   ├── 📁 visual-actual/               # Current test screenshots
│   └── 📁 visual-diff/                 # Difference images
├── 📁 allure-results/                  # Test execution results
├── 📁 allure-report/                   # Generated HTML reports
├── 📁 logs/                            # Test execution logs
├── 📁 node_modules/                    # Dependencies
├── 📄 Pdf_Editor_vc_7_vn_1.0.10-debug.apk # Application binary
├── 📄 wdio.conf.js                     # Main WebDriverIO configuration
├── 📄 package.json                     # Project dependencies & scripts
├── 📄 export-report.js                 # Report export utility
├── 📄 serve-report.js                  # Report serving utility
└── 📄 basic-commands.txt               # Quick reference commands
```

## 🎯 Key Features

### 🔧 Testing Capabilities
- **Functional Testing**: End-to-end user journey validation
- **Visual Testing**: Screenshot-based regression testing
- **Permission Handling**: Automated Android permission management
- **Cross-Platform Support**: Android and iOS configurations
- **OCR Integration**: Text-based element interaction

### 📊 Reporting & Analytics
- **Allure Reports**: Comprehensive test execution reports
- **Visual Comparisons**: Automated screenshot diff analysis
- **Detailed Logging**: Structured test execution logs
- **Export Functionality**: Shareable report generation

### 🏛️ Architecture Benefits
- **Page Object Model**: Maintainable and reusable test code
- **Centralized Locators**: Organized element identification
- **Modular Configuration**: Environment-specific settings
- **Service Integration**: OCR, Visual, and Appium services

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Android SDK and ADB
- Appium Server
- Android Emulator or Physical Device

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/amir-hamza9d/automation-with-wdio.git
cd app-wdio
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup Android environment**
- Ensure Android SDK is installed
- Start Android emulator or connect physical device
- Verify ADB connection: `adb devices`

### Configuration

1. **Device Configuration** (`config/android.config.js`)
   - Update `platformVersion` to match your device
   - Modify `deviceName` for your emulator/device
   - Adjust app package and activity if needed

2. **App Installation**
   - Place your APK file in the root directory
   - Update the `app` path in android.config.js

## 🧪 Running Tests

### Functional Tests
```bash
# Run all functional tests
npm run test:functional

# Run specific test file
npx wdio run wdio.conf.js --spec ./src/functional-tests/tests/set-permissions.test.js
```

### Visual Tests
```bash
# Run visual regression tests
npm run test:visual
```

### Generate Reports
```bash
# Generate Allure report
npm run allure:generate

# Serve report locally
npm run allure:serve

# Generate and serve report
npm run allure:report

# Export report for sharing
npm run allure:export
```

## 📋 Test Scenarios

### Permission Management Tests
- **App Permission Flow**: Validates permission granting workflow
- **File Management Access**: Tests "Manage All Files" permission
- **Permission Persistence**: Ensures permissions remain across app restarts

### Document Interaction Tests
- **Document Opening**: Verifies PDF file opening functionality
- **Edit Mode Access**: Tests edit button and annotation features
- **UI Navigation**: Validates app navigation and user interactions

### Visual Validation Tests
- **Onboarding Screens**: Screenshot comparison of initial app screens
- **UI Consistency**: Visual regression detection across app updates

## 🛠️ Framework Components

### Page Object Model
- **BasePage.js**: Common methods for element interaction
- **set-permissions.js**: Permission-specific page actions
- Reusable methods for waiting, clicking, and validation

### Locator Management
- **Centralized Locators**: Organized in fixtures/locators/
- **Dynamic Locator Generation**: Template-based locator creation
- **Platform-Aware Selectors**: Android/iOS specific locators

### Service Integration
- **Appium Service**: Mobile automation capabilities
- **OCR Service**: Text recognition for element interaction
- **Visual Service**: Screenshot comparison and diff generation

## 📈 Reporting Features

### Allure Integration
- Test execution timeline
- Step-by-step test breakdown
- Screenshot attachments
- Error details and stack traces
- Historical trend analysis

### Visual Testing Reports
- Baseline vs. actual image comparison
- Difference highlighting
- Threshold-based pass/fail criteria
- Visual regression tracking

## 🔧 Customization

### Adding New Tests
1. Create test file in appropriate directory
2. Import required page objects
3. Follow existing test patterns
4. Update locators in fixtures if needed

### Extending Page Objects
1. Add new methods to existing page classes
2. Create new page objects for new app sections
3. Utilize BasePage methods for common actions

### Configuration Updates
1. Modify device capabilities in config files
2. Adjust timeouts and retry settings
3. Update app-specific configurations

---

**Built with ❤️ using WebDriverIO, Appium, and modern testing practices**
