/**
 * App Locators Fixture
 * Contains all locators used in the PDF Editor app
 * Extracted from set-permissions.js and organized by functionality
 */

const AppLocators = {
    // App Loading Screen
    loading: {
        aiPdfReaderText: '//*[@text="AI PDF Reader"]'
    },

    // Onboarding/Initial Setup
    onboarding: {
        skipButton: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/btnSkip")',
        continueButton: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/btnContinue")',
        closeAdButton: 'android=new UiSelector().className("android.widget.Button")'
    },

    // Permissions
    permissions: {
        allowManageAllFiles: 'android=new UiSelector().text("Allow access to manage all files")',
        samplePdf: 'android=new UiSelector().text("sample_pdf")'
    },

    // Main Navigation
    navigation: {
        allFilesTab: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/navAllFiles")',
        favoritesTab: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/navFavorites")',
        recentTab: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/navRecent")',
        settingsTab: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/navSetting")'
    },

    // File Management
    fileManagement: {
        constraintLayoutMain: 'android=new UiSelector().text("Get_Started_With_Smallpdf")',
        sortByIcon: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/ivSortHome2")',
        fileItem: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/fileItem")',
        samplePdfFile: 'android=new UiSelector().textContains("sample_pdf")'
    },

    // Sort Modal
    sortModal: {
        title: 'android=new UiSelector().text("Sort By")',
        fileName: 'android=new UiSelector().text("File Name")',
        fileSize: 'android=new UiSelector().text("File Size")',
        dateCreated: 'android=new UiSelector().text("Date Created")',
        orderByTitle: 'android=new UiSelector().text("Order by")',
        descending: 'android=new UiSelector().text("Descending")',
        ascending: 'android=new UiSelector().text("Ascending")',
        cancelButton: 'android=new UiSelector().text("Cancel")',
        applyButton: 'android=new UiSelector().text("Apply")'
    },

    // Content Areas
    content: {
        noFavoriteFile: 'android=new UiSelector().text("No Favorite File")',
        noRecentFiles: 'android=new UiSelector().text("No recent files available.")',
        aiPdfEditor: 'android=new UiSelector().text("AI PDF Editor")',
        generalOptions: 'android=new UiSelector().text("General Options")'
    },

    // Edit/Annotation
    editing: {
        editFloat: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/editFloat")',
        annotateEditText: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/llAnnotateEditText")',
        touchOutside: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/touch_outside")',
        animationFeatureGuide: 'android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/animationFeatureGuide")'
    }
};

module.exports = AppLocators;
