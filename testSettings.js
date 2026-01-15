const { remote } = require('webdriverio');

const capabilities = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android',
    // Wskazujemy konkretną aplikację zamiast przeglądarki
    'appium:appPackage': 'com.android.settings',
    'appium:appActivity': '.Settings',
    'appium:autoGrantPermissions': true,
    'wdio:enforceWebDriverClassic': true 
};

const options = {
    hostname: process.env.APPIUM_HOST || 'localhost',
    port: parseInt(process.env.APPIUM_PORT, 10) || 4723,
    logLevel: 'info',
    capabilities,
};

async function runTest() {
    const driver = await remote(options);
    try {
        console.log('Aplikacja Ustawienia została uruchomiona');

        const networkOption = await driver.$('//android.widget.TextView[@resource-id="android:id/title" and @text="Apps"]');
        const notificationOption = await driver.$('(//android.widget.RelativeLayout[@resource-id="com.android.settings:id/text_frame"])[5]')

        if (await networkOption.isDisplayed()) {
            console.log('Znaleziono opcję Bateria, klikam...');
            await networkOption.click();
        }

        // await notificationOption.click()

        await driver.pause(3000);

    } catch (error) {
        console.error('Błąd podczas testu natywnego:', error);
    } finally {
        await driver.deleteSession();
    }
}

runTest().catch(console.error);