describe('PDF Editor App Visual Test', () => {

    it("Verify on-boarding screens visually", async() => {

        // Wait for the skip button to appear
        const skipButton = await $('android=new UiSelector().resourceId("ai.pdfeditor.pdfreader:id/btnSkip")');
        await skipButton.waitForDisplayed({ timeout: 20000 });

        await browser.pause(2000);
        // Take visual screenshot and compare
        const result = await browser.checkScreen('on-boarding-screen');
        expect(result).toBeLessThanOrEqual(0.01);
    })
})