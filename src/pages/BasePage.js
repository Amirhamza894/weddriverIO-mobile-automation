class BasePage {
    constructor() {
        this.timeout = 20000;
    }

    async waitForElement(selector) {
        await $(selector).waitForDisplayed({ timeout: this.timeout });
    }

    async tap(selector) {
        await this.waitForElement(selector);
        await $(selector).tap();
    }

    async setValue(selector, value) {
        await this.waitForElement(selector);
        await $(selector).setValue(value);
    }

    async safeClick(selector) {
        try {
            await this.waitForElement(selector);
            await $(selector).tap();
        } catch (error) {
            console.log(`Error clicking element with selector: ${selector}. Error: ${error.message}`);
            throw error;
        }
    }

    async safePause(time) {
        try {
            await driver.pause(time);
        } catch (error) {
            console.log(`Error pausing for ${time}ms. Error: ${error.message}`);
            throw error;
        }
    }
}

module.exports = BasePage;