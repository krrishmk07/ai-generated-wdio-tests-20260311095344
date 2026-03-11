import LoginPage from '../pageobjects/login.page';

describe('Negative', () => {
    it('TC_NEG_001: SQL Injection attempt in username field', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername("' OR '1'='1");
        await LoginPage.enterPassword('anyPassword');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toBeDisplayed();
    });

    it('TC_NEG_002: Cross-site scripting (XSS) attempt in password field', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername');
        await LoginPage.enterPassword('<script>alert("XSS")</script>');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toBeDisplayed();
    });

    it('TC_NEG_003: Login attempt with expired account', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('expiredUser');
        await LoginPage.enterPassword('expiredPassword');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toHaveTextContaining('Account is expired');
    });

    it('TC_NEG_004: Login attempt with locked account', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('lockedUser');
        await LoginPage.enterPassword('lockedPassword');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toHaveTextContaining('Account is locked');
    });

    it('TC_NEG_005: Login attempt with special characters in username', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('!@#$%^&*()');
        await LoginPage.enterPassword('anyPassword');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toHaveTextContaining('Invalid username');
    });

    it('TC_NEG_006: Login attempt with special characters in password', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername');
        await LoginPage.enterPassword('!@#$%^&*()');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toHaveTextContaining('Invalid password');
    });

    it('TC_NEG_007: Login attempt with too many login attempts', async () => {
        await LoginPage.open();
        for (let i = 0; i < 5; i++) {
            await LoginPage.enterUsername('validUsername');
            await LoginPage.enterPassword('invalidPassword');
            await LoginPage.clickLoginButton();
        }
        await expect(LoginPage.errorMessage).toHaveTextContaining('Too many login attempts');
    });
});