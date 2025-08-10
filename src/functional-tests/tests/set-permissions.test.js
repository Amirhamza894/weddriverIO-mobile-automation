const LoginPage = require('../../pages/set-permissions');
const BasePage = require('../../pages/BasePage');
const Base = new BasePage();

describe('PDF Editor App Permission Test', () => {
    it('Verify app permission is working when enable from app', async () => {

        await LoginPage.clickSkipButton();

        await LoginPage.clickContinueButton();

        await LoginPage.allowManageAllFilesPermission();

    });

    it('Verify the document is opening and user can edit the document', async () => {

        await LoginPage.closeTestAd();

        await LoginPage.clickConstraintLayoutMain();

        // Tap on edit float button
        await LoginPage.clickEditFloat();

        // await LoginPage.clickOutside();
        await LoginPage.handleAnimationFeatureGuide();

        await LoginPage.clickAnnotateEditText();

        // await LoginPage.clickOutside();
        await LoginPage.handleAnimationFeatureGuide();
  
        // Tap on coordinates (540, 574)
        await Base.safePause(3000);
        await LoginPage.clickCoordinates(570, 570);
        await LoginPage.clickCoordinates(570, 570);

        await LoginPage.closeTestAd();


    });

    it('Verify "Sort By" Option', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Step 2: Tap on the "Sort By" icon in the top right corner
        await LoginPage.clickSortByIcon();

        // Expected Result: Verify Sort By modal appears with options
        await LoginPage.verifySortByModal();
    });

    it('Verify Sorting by "File Name" (Ascending)', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Follow steps for Test Case 1.1
        await LoginPage.clickSortByIcon();

        // Tap on "File Name"
        await LoginPage.selectFileNameSorting();

        // Ensure "Ascending" is selected
        await LoginPage.selectAscendingOrder();

        // Tap "Apply"
        await LoginPage.clickApplyButton();

        // Expected Result: Verify files are sorted alphabetically in ascending order
        const fileNames = await LoginPage.getFileList();
        await LoginPage.verifyAscendingSortOrder(fileNames);
    });

    it('Verify Sorting by "File Name" (Descending)', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Follow steps for Test Case 1.1
        await LoginPage.clickSortByIcon();

        // Tap on "File Name"
        await LoginPage.selectFileNameSorting();

        // Tap on "Descending"
        await LoginPage.selectDescendingOrder();

        // Tap "Apply"
        await LoginPage.clickApplyButton();

        // Expected Result: Verify files are sorted alphabetically in descending order
        const fileNames = await LoginPage.getFileList();
        await LoginPage.verifyDescendingSortOrder(fileNames);
    });

    it('Verify "Cancel" Button in Sort By Dialog', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Follow steps for Test Case 1.1
        await LoginPage.clickSortByIcon();

        // Tap "Cancel"
        await LoginPage.clickCancelButton();

        // Expected Result: Sort By modal should disappear
        await LoginPage.verifySortByModalClosed();
    });

    it('Verify "Favorites" Tab', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Tap on the "Favorite" tab
        await LoginPage.clickFavoriteTab();

        // Expected Result: Display "No Favorite File"
        await LoginPage.verifyNoFavoriteFiles();
    });

    it('Verify "Recent" Tab', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Tap on the "Recent" tab
        await LoginPage.clickRecentTab();

        // Verify that Recent tab is enabled/selected
        await LoginPage.verifyRecentTabEnabled();

        // Expected Result: Display recently opened files
        // await LoginPage.verifyRecentFiles();
    });

    it('Verify "Settings" Tab', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Tap on the "Setting" tab
        await LoginPage.clickSettingsTab();

        // Expected Result: Display Settings menu with options
        await LoginPage.verifySettingsMenu();
    });

    it('Verify "All Files" Tab', async () => {
        // Close any test ads first
        await LoginPage.closeTestAd();

        // Navigate to another tab first
        await LoginPage.clickFavoriteTab();

        // Tap on the "All Files" tab
        await LoginPage.clickAllFilesTab();

        // Expected Result: Return to main view with all PDF files
        await LoginPage.verifyAllFilesView();
    });

});