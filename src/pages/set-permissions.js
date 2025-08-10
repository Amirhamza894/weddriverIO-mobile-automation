const BasePage = require('./BasePage');
const { AppLocators } = require('../fixtures/locators');

class LoginPage extends BasePage {

    async waitForAppLoad() {
        try {
            const aiPdfReaderText = await $(AppLocators.loading.aiPdfReaderText);
            await aiPdfReaderText.waitForDisplayed({ timeout: 20000 });
            await aiPdfReaderText.waitForDisplayed({ timeout: 20000, reverse: true });
            console.log('"AI PDF Reader" text disappeared');
        } catch (error) {
            console.error('Error during app load:', error.message);
        }
    }

    async clickSkipButton() {
        try {
            const skipButtonSelector = AppLocators.onboarding.skipButton;
            await this.safeClick(skipButtonSelector);
            console.log('Skip button clicked');
        } catch (error) {
            console.log('Skip button not found:', error.message);
            throw error;
        }
    }

    async closeTestAd() {
        try {
            const closeAdSelector = AppLocators.onboarding.closeAdButton;
            await this.safeClick(closeAdSelector);
            console.log('Close ad button clicked');
        } catch (error) {
            console.log('No test ad found or error closing ad:', error.message);
        }
    }

    async clickContinueButton() {
        try {
            const continueButtonSelector = AppLocators.onboarding.continueButton;
            await this.safeClick(continueButtonSelector);
            console.log('Continue button clicked');
        } catch (error) {
            console.log('Continue button not found:', error.message);
            throw error;
        }
    }

    async allowManageAllFilesPermission() {
        await this.safePause(2000);
        const allowAccessSelectors = AppLocators.permissions.allowManageAllFiles;
        await $(allowAccessSelectors).waitForDisplayed({ timeout: 5000 });
        await this.safeClick(allowAccessSelectors);
        const pdfSample = AppLocators.permissions.samplePdf;
        await $(pdfSample).waitForDisplayed({ timeout: 5000 });
    }

    async clickConstraintLayoutMain() {
        try {
            // Wait for the app to fully load after returning from settings
            await this.safePause(2000);

            const constraintLayoutSelector = AppLocators.fileManagement.constraintLayoutMain;
            await this.safeClick(constraintLayoutSelector);
            console.log('ConstraintLayoutMain clicked successfully');
        } catch (error) {
            console.log('ConstraintLayoutMain not found or not clickable:', error.message);
            throw error;
        }
    }

    async clickSortByIcon() {
        try {
            // Wait for the app to fully load
            await this.safePause(2000);

            const sortByIconSelectorString = AppLocators.fileManagement.sortByIcon;

            // Use inherited tap method from BasePage
            await this.safeClick(sortByIconSelectorString);
            console.log('Sort By icon clicked');

        } catch (error) {
            console.log('Error clicking Sort By icon:', error.message);
            throw error;
        }
    }

    async verifySortByModal() {
        // Wait for the modal to appear
        await this.safePause(2000);

        // Using AppLocators for Sort By modal elements
        const sortByTitleSelector = AppLocators.sortModal.title;
        const fileNameSelector = AppLocators.sortModal.fileName;
        const fileSizeSelector = AppLocators.sortModal.fileSize;
        const dateCreatedSelector = AppLocators.sortModal.dateCreated;
        const orderByTitleSelector = AppLocators.sortModal.orderByTitle;
        const descendingSelector = AppLocators.sortModal.descending;
        const ascendingSelector = AppLocators.sortModal.ascending;
        const cancelButtonSelector = AppLocators.sortModal.cancelButton;
        const applyButtonSelector = AppLocators.sortModal.applyButton;

        // Use inherited waitForElement method from BasePage and assert elements are displayed
        await this.waitForElement(sortByTitleSelector);
        const sortByTitle = await $(sortByTitleSelector);
        await expect(sortByTitle).toBeDisplayed();

        await this.waitForElement(fileNameSelector);
        const fileName = await $(fileNameSelector);
        await expect(fileName).toBeDisplayed();

        await this.waitForElement(fileSizeSelector);
        const fileSize = await $(fileSizeSelector);
        await expect(fileSize).toBeDisplayed();

        await this.waitForElement(dateCreatedSelector);
        const dateCreated = await $(dateCreatedSelector);
        await expect(dateCreated).toBeDisplayed();

        await this.waitForElement(orderByTitleSelector);
        const orderByTitle = await $(orderByTitleSelector);
        await expect(orderByTitle).toBeDisplayed();

        await this.waitForElement(descendingSelector);
        const descending = await $(descendingSelector);
        await expect(descending).toBeDisplayed();

        await this.waitForElement(ascendingSelector);
        const ascending = await $(ascendingSelector);
        await expect(ascending).toBeDisplayed();

        await this.waitForElement(cancelButtonSelector);
        const cancelButton = await $(cancelButtonSelector);
        await expect(cancelButton).toBeDisplayed();

        await this.waitForElement(applyButtonSelector);
        const applyButton = await $(applyButtonSelector);
        await expect(applyButton).toBeDisplayed();
    }

    async selectFileNameSorting() {
        const fileNameSelector = AppLocators.sortModal.fileName;
        await this.tap(fileNameSelector);
    }

    async selectAscendingOrder() {
        const ascendingSelector = AppLocators.sortModal.ascending;
        await this.tap(ascendingSelector);
    }

    async selectDescendingOrder() {
        const descendingSelector = AppLocators.sortModal.descending;
        await this.tap(descendingSelector);
    }

    async clickApplyButton() {
        const applyButtonSelector = AppLocators.sortModal.applyButton;
        await this.tap(applyButtonSelector);
    }

    async getFileList() {
        // Wait for file list to load
        await this.safePause(2000);

        const fileListSelector = AppLocators.fileManagement.fileItem;
        const fileElements = await $$(fileListSelector);

        const fileNames = [];
        for (const element of fileElements) {
            const fileName = await element.getText();
            fileNames.push(fileName);
        }

        return fileNames;
    }

    async verifyAscendingSortOrder(fileNames) {
        const sortedNames = [...fileNames].sort();
        await expect(fileNames).toEqual(sortedNames);
    }

    async verifyDescendingSortOrder(fileNames) {
        const sortedNames = [...fileNames].sort().reverse();
        await expect(fileNames).toEqual(sortedNames);
    }

    async clickCancelButton() {
        const cancelButtonSelector = AppLocators.sortModal.cancelButton;
        await this.tap(cancelButtonSelector);
    }

    async verifySortByModalClosed() {
        // Wait for modal to close
        await this.safePause(1000);

        const sortByTitleSelector = AppLocators.sortModal.title;
        const sortByTitle = await $(sortByTitleSelector);
        await expect(sortByTitle).not.toBeDisplayed();
    }

    async clickFavoriteTab() {
        const favoriteTabSelector = AppLocators.navigation.favoritesTab;
        await this.tap(favoriteTabSelector);
    }

    async verifyNoFavoriteFiles() {
        const noFavoriteTextSelector = AppLocators.content.noFavoriteFile;
        await this.waitForElement(noFavoriteTextSelector);
        const noFavoriteText = await $(noFavoriteTextSelector);
        await expect(noFavoriteText).toBeDisplayed();
    }

    async clickRecentTab() {
        const recentTabSelector = AppLocators.navigation.recentTab;
        await this.tap(recentTabSelector);
    }

    async verifyRecentTabEnabled() {
        // Wait for tab to be selected
        await this.safePause(1000);

        const recentTabSelector = AppLocators.navigation.recentTab;
        const recentTab = await $(recentTabSelector);

        // Check if tab is selected/enabled
        const isEnabled = await recentTab.getAttribute('enabled');
        const isSelected = await recentTab.getAttribute('selected');

        await expect(isEnabled).toBe('true');
        await expect(isSelected).toBe('true');
    }

    async verifyRecentFiles() {
        // Wait for recent files to load
        await this.safePause(2000);

        const recentFileSelector = AppLocators.content.noRecentFiles;
        await this.waitForElement(recentFileSelector);
        const recentFilesText = await $(recentFileSelector);
        await expect(recentFilesText).toBeDisplayed();
    }

    async clickSettingsTab() {
        const settingsTabSelector = AppLocators.navigation.settingsTab;
        await this.tap(settingsTabSelector);
    }

    async verifySettingsMenu() {
        const aiPdfEditorSelector = AppLocators.content.aiPdfEditor;
        const generalOptionsSelector = AppLocators.content.generalOptions;

        await this.waitForElement(aiPdfEditorSelector);
        const aiPdfEditor = await $(aiPdfEditorSelector);
        await expect(aiPdfEditor).toBeDisplayed();

        await this.waitForElement(generalOptionsSelector);
        const generalOptions = await $(generalOptionsSelector);
        await expect(generalOptions).toBeDisplayed();
    }

    async clickAllFilesTab() {
        const allFilesTabSelector = AppLocators.navigation.allFilesTab;
        await this.tap(allFilesTabSelector);
    }

    async verifyAllFilesView() {
        // Wait for all files view to load
        await this.safePause(2000);

        const samplePdfSelector = AppLocators.fileManagement.samplePdfFile;

        await this.waitForElement(samplePdfSelector);
        const samplePdf = await $(samplePdfSelector);
        await expect(samplePdf).toBeDisplayed();
    }

    async clickEditFloat() {
        const editFloatSelector = AppLocators.editing.editFloat;
        await this.tap(editFloatSelector);
    }

    async clickAnnotateEditText() {
        const annotateEditTextSelector = AppLocators.editing.annotateEditText;
        await this.tap(annotateEditTextSelector);
    }

    async clickOutside() {
        const touchOutside = AppLocators.editing.touchOutside;
        await this.tap(touchOutside);
    }

    async clickCoordinates(x, y) {
        // Tap on coordinates (x, y) using WebDriverIO action command with pointer touch
        // await browser.action('pointer', {
        //     parameters: { pointerType: 'touch' }
        // })
        // .move({ x: x, y: y })
        // .down()
        // .up()
        // .perform();
        // console.log('Tapped on coordinates:', x, y);
        await this.safePause(2000);
        await browser.tap({ x: x, y: y })
    }

    async handleAnimationFeatureGuide() {
        try {
            const animationFeatureGuide = await $(AppLocators.editing.animationFeatureGuide);
            if (await animationFeatureGuide.isDisplayed()) {
                await this.safePause(1000);
                await browser.back();
                console.log('Animation Feature Guide displayed. Clicked back.');
            } else {
                console.log('Animation Feature Guide not displayed.');
            }
        } catch (error) {
            console.log('Error handling Animation Feature Guide:', error.message);
        }
    }
}

module.exports = new LoginPage();