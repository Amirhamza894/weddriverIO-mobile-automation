/**
 * Locators Index
 * Central export point for all locator-related modules
 */

const AppLocators = require('./app-locators');
const LocatorHelper = require('./locator-helper');

module.exports = {
    // Simple string-based locators
    AppLocators,

    // Utility helper for creating locators
    LocatorHelper,

    // Convenience exports for common usage patterns
    locators: AppLocators,
    helper: LocatorHelper
};
