const { remote } = require('webdriverio');

const capabilities = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android',
    'browserName': 'Chrome',
    'appium:autoGrantPermissions': true,
    'wdio:enforceWebDriverClassic': true ,
    'appium:autoAcceptAlerts': true,
    'appium:noReset': true,
    'appium:fullReset': false,
    'appium:chromeOptions': {
        args: ['--incognito'] // Pozostaw incognito, by nie mieszać z kontem Google
    }
    
};

const wdOpts = {
    hostname: process.env.APPIUM_HOST || 'localhost',
    port: parseInt(process.env.APPIUM_PORT, 10) || 4723,
    enforceWebDriverClassic: true,
    logLevel: 'info',
    automationProtocol: 'webdriver',
    capabilities,
};

async function runTest() {
    const driver = await remote(wdOpts);
    try {
        // 1. Przejście na stronę saucedemo.com
        await driver.url('https://www.saucedemo.com');

        // 2. Opcjonalne: Sprawdzenie tytułu strony dla pewności
        const title = await driver.getTitle();
        console.log('Tytuł strony to:', title);

        // 3. Znalezienie pól logowania (używając standardowych selektorów webowych)
        const username = await driver.$('#user-name');
        const password = await driver.$('#password');
        const loginButton = await driver.$('#login-button');

        // 4. Interakcja
        await username.setValue('standard_user');
        await password.setValue('secret_sauce');
        await loginButton.click();

        // 5. Krótka pauza, żeby zobaczyc efekt zalogowania
        await driver.pause(5000);

    } catch (error) {
        console.error('Błąd podczas testu:', error);
    } finally {
        // Zawsze zamykamy sesję
        await driver.deleteSession();
    }
}

runTest().catch(console.error);