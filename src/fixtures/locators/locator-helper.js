/**
 * Locator Helper
 * Provides utility functions for working with locators
 * Supports dynamic locator generation and platform-specific selectors
 */

class LocatorHelper {
    /**
     * Get locator by platform (Android/iOS)
     * @param {Object} locatorConfig - Configuration object with android and ios properties
     * @returns {string} Platform-specific locator
     */
    static getByPlatform(locatorConfig) {
        const platform = browser.capabilities.platformName.toLowerCase();
        
        if (platform === 'android' && locatorConfig.android) {
            return locatorConfig.android;
        } else if (platform === 'ios' && locatorConfig.ios) {
            return locatorConfig.ios;
        }
        
        // Fallback to common locator if available
        return locatorConfig.common || locatorConfig.android || locatorConfig.ios;
    }

    /**
     * Generate dynamic locator with text replacement
     * @param {string} locatorTemplate - Template with placeholders like {text}
     * @param {Object} replacements - Object with replacement values
     * @returns {string} Generated locator
     */
    static generateDynamic(locatorTemplate, replacements) {
        let locator = locatorTemplate;
        
        Object.keys(replacements).forEach(key => {
            const placeholder = `{${key}}`;
            locator = locator.replace(new RegExp(placeholder, 'g'), replacements[key]);
        });
        
        return locator;
    }

    /**
     * Create resource ID locator
     * @param {string} resourceId - Resource ID without package name
     * @param {string} packageName - App package name (optional)
     * @returns {string} Complete resource ID locator
     */
    static resourceId(resourceId, packageName = 'ai.pdfeditor.pdfreader') {
        return `android=new UiSelector().resourceId("${packageName}:id/${resourceId}")`;
    }

    /**
     * Create text-based locator
     * @param {string} text - Text to search for
     * @param {boolean} exact - Whether to use exact match (default: true)
     * @returns {string} Text-based locator
     */
    static text(text, exact = true) {
        if (exact) {
            return `android=new UiSelector().text("${text}")`;
        } else {
            return `android=new UiSelector().textContains("${text}")`;
        }
    }

    /**
     * Create class name locator
     * @param {string} className - Android class name
     * @returns {string} Class name locator
     */
    static className(className) {
        return `android=new UiSelector().className("${className}")`;
    }

    /**
     * Create XPath locator
     * @param {string} xpath - XPath expression
     * @returns {string} XPath locator
     */
    static xpath(xpath) {
        return xpath.startsWith('//') ? xpath : `//${xpath}`;
    }

    /**
     * Combine multiple selectors with AND logic
     * @param {Array} selectors - Array of selector methods
     * @returns {string} Combined locator
     */
    static combine(selectors) {
        const selectorString = selectors.join('.');
        return `android=new UiSelector().${selectorString}`;
    }
}

module.exports = LocatorHelper;
