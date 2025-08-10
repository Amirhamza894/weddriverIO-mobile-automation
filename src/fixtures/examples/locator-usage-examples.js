/**
 * Locator Usage Examples
 * Demonstrates different ways to use the locator fixtures
 */

const { AppLocators, LocatorHelper } = require('../locators');

class LocatorUsageExamples {
    
    /**
     * Example 1: Using simple AppLocators (string-based)
     */
    async exampleSimpleLocators() {
        console.log('=== Example 1: Simple Locators ===');
        
        // Direct access to locator strings
        const skipButton = AppLocators.onboarding.skipButton;
        const sortIcon = AppLocators.fileManagement.sortByIcon;
        const allFilesTab = AppLocators.navigation.allFilesTab;
        
        console.log('Skip Button:', skipButton);
        console.log('Sort Icon:', sortIcon);
        console.log('All Files Tab:', allFilesTab);

    }

}
