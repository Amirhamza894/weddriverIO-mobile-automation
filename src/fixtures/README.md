# WebDriverIO Locator Fixtures

This directory contains a comprehensive locator management system for your WebDriverIO test automation project. The fixtures provide organized, reusable, and platform-aware locators for your PDF Editor app.

## 📁 Structure

```
src/fixtures/
├── locators/
│   ├── app-locators.js          # Simple string-based locators
│   ├── locator-helper.js        # Utility functions for creating locators
│   └── index.js                 # Central export point
├── examples/
│   └── locator-usage-examples.js # Usage examples and patterns
└── README.md                    # This file
```

## 🚀 Quick Start

### Basic Usage

```javascript
// Import the locators
const { AppLocators } = require('../fixtures/locators');

// Use simple locators (string-based)
const skipButton = AppLocators.onboarding.skipButton;
await $(skipButton).click();

// Use for different categories
const continueButton = AppLocators.onboarding.continueButton;
await $(continueButton).click();
```

### In Page Objects

```javascript
const { AppLocators } = require('../fixtures/locators');

class MyPage {
    async clickSkipButton() {
        const locator = AppLocators.onboarding.skipButton;
        await $(locator).click();
    }

    async verifyNavigationTabs() {
        const allFilesTab = AppLocators.navigation.allFilesTab;
        const favoritesTab = AppLocators.navigation.favoritesTab;
        const recentTab = AppLocators.navigation.recentTab;
        const settingsTab = AppLocators.navigation.settingsTab;

        await expect($(allFilesTab)).toBeDisplayed();
        await expect($(favoritesTab)).toBeDisplayed();
        await expect($(recentTab)).toBeDisplayed();
        await expect($(settingsTab)).toBeDisplayed();
    }
}
```

## 📚 Available Locator Categories

### 1. **loading** - App loading elements
- `aiPdfReaderText` - AI PDF Reader loading text

### 2. **onboarding** - Initial setup screens
- `skipButton` - Skip button
- `continueButton` - Continue button
- `closeAdButton` - Close advertisement button

### 3. **permissions** - Permission-related elements
- `allowManageAllFiles` - Allow file management permission
- `samplePdf` - Sample PDF file

### 4. **navigation** - Main navigation tabs
- `allFilesTab` - All Files tab
- `favoritesTab` - Favorites tab
- `recentTab` - Recent tab
- `settingsTab` - Settings tab

### 5. **fileManagement** - File management features
- `constraintLayoutMain` - Main layout
- `sortByIcon` - Sort by icon
- `fileItem` - File list items
- `fileByName` - Dynamic file locator (template)

### 6. **sortModal** - Sort modal elements
- `title` - Modal title
- `fileName`, `fileSize`, `dateCreated` - Sort options
- `ascending`, `descending` - Order options
- `cancelButton`, `applyButton` - Action buttons

### 7. **content** - Content area elements
- `noFavoriteFile` - No favorites message
- `noRecentFiles` - No recent files message
- `aiPdfEditor` - App title
- `generalOptions` - General options

### 8. **editing** - Edit/annotation features
- `editFloat` - Edit floating button
- `annotateEditText` - Annotation text
- `touchOutside` - Touch outside area
- `animationFeatureGuide` - Feature guide

## 🛠 Advanced Features

### Platform-Aware Locators

The system automatically detects your platform (Android/iOS) and returns the appropriate locator:

```javascript
// Returns Android or iOS locator based on current platform
const skipButton = LocatorService.get('onboarding', 'skipButton');
```

### Dynamic Locators

Create locators with dynamic content:

```javascript
// Generate locator for specific file
const fileLocator = LocatorService.getFileByName('my-document.pdf');

// Use template with custom replacements
const customLocator = LocatorHelper.generateDynamic(
    'android=new UiSelector().text("{buttonText}")',
    { buttonText: 'Save Document' }
);
```

### Bulk Operations

Get multiple related locators at once:

```javascript
// Get all navigation tabs
const navigationTabs = LocatorService.getAllNavigationTabs();

// Get all sort modal elements
const sortModalElements = LocatorService.getAllSortModalElements();
```

### Custom Locator Creation

Create locators on-the-fly:

```javascript
// Create different types of locators
const resourceIdLocator = LocatorHelper.resourceId('myButton');
const textLocator = LocatorHelper.text('Click Me');
const classNameLocator = LocatorHelper.className('android.widget.Button');

// Create through service
const customLocator = LocatorService.createCustom('text', 'My Button');
```

### Locator Validation

Validate and introspect your locator configuration:

```javascript
// Check if locator exists
const exists = LocatorService.exists('navigation', 'allFilesTab');

// Get available categories
const categories = LocatorService.getCategories();

// Get elements in a category
const elements = LocatorService.getElementsInCategory('navigation');
```

## 🔧 Configuration

### Adding New Locators

1. **Simple Locators** (app-locators.js):
```javascript
const AppLocators = {
    myNewCategory: {
        myElement: 'android=new UiSelector().resourceId("my.app:id/element")'
    }
};
```

2. **Advanced Locators** (advanced-locators.js):
```javascript
const AdvancedLocators = {
    myNewCategory: {
        myElement: {
            android: 'android=new UiSelector().resourceId("my.app:id/element")',
            ios: '//XCUIElementTypeButton[@name="Element"]',
            timeout: 10000
        }
    }
};
```

### Platform-Specific Configuration

```javascript
myElement: {
    android: LocatorHelper.resourceId('elementId'),
    ios: '//XCUIElementTypeButton[@name="Element"]'
}
```

### Template-Based Dynamic Locators

```javascript
myDynamicElement: {
    template: {
        android: 'android=new UiSelector().text("{dynamicText}")',
        ios: '//XCUIElementTypeStaticText[@name="{dynamicText}"]'
    }
}
```

## 📝 Best Practices

1. **Use LocatorService** for new development (platform-aware)
2. **Use AppLocators** for simple, single-platform projects
3. **Group related locators** in logical categories
4. **Use descriptive names** for locator elements
5. **Add timeouts** for elements that may take time to appear
6. **Validate locators exist** before using in critical paths
7. **Use dynamic locators** for elements with changing content
8. **Keep locators DRY** - avoid duplication across files

## 🔄 Migration from Existing Code

To migrate your existing set-permissions.js file:

1. **Replace hardcoded locators** with fixture references
2. **Use LocatorService.get()** instead of string literals
3. **Group related operations** using bulk methods
4. **Add error handling** with locator validation

Example migration:
```javascript
// Before
const skipButton = 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/btnSkip")';

// After
const skipButton = LocatorService.get('onboarding', 'skipButton');
```

## 🧪 Testing

Run the usage examples to see all features in action:

```bash
node src/fixtures/examples/locator-usage-examples.js
```

## 🤝 Contributing

When adding new locators:

1. Add to appropriate category in both simple and advanced locator files
2. Include iOS locators if supporting cross-platform
3. Add timeout information for slow-loading elements
4. Update this README with new categories/elements
5. Add usage examples for complex locators

## 📞 Support

For questions about using the locator fixtures, refer to:
- Usage examples in `examples/locator-usage-examples.js`
- Existing page object implementations
- WebDriverIO documentation for selector strategies
