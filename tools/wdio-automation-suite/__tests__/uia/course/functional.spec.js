import LoginPage from '../pageobjects/login.page.js';

describe('Functional', () => {
    it('TC_FUNC_001: Successful login with valid credentials', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername');
        await LoginPage.enterPassword('validPassword');
        await LoginPage.clickLoginButton();
        await expect(browser).toHaveUrlContaining('/dashboard');
    });

    it('TC_FUNC_002: Login with invalid username', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('invalidUsername');
        await LoginPage.enterPassword('validPassword');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('invalid username');
    });

    it('TC_FUNC_003: Login with invalid password', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername');
        await LoginPage.enterPassword('invalidPassword');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('invalid password');
    });

    it('TC_FUNC_004: Login with empty username and password fields', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('');
        await LoginPage.enterPassword('');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('fields cannot be empty');
    });

    it('TC_FUNC_005: Remember me functionality', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername');
        await LoginPage.enterPassword('validPassword');
        await LoginPage.checkRememberMe();
        await LoginPage.clickLoginButton();
        await LoginPage.logout();
        await LoginPage.open();
        await expect(LoginPage.usernameField).toHaveValue('validUsername');
    });
});