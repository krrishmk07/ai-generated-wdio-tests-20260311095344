import LoginPage from '../pageobjects/login.page';

describe('Edge Cases', () => {
    it('TC_EDGE_001: Login with maximum character limit in username', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('a'.repeat(255)); // Assuming 255 is the max limit
        await LoginPage.setPassword('validPassword123');
        await LoginPage.submit();
        await expect(browser).toHaveUrlContaining('/dashboard');
    });

    it('TC_EDGE_002: Login with maximum character limit in password', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('validUsername');
        await LoginPage.setPassword('b'.repeat(255)); // Assuming 255 is the max limit
        await LoginPage.submit();
        await expect(browser).toHaveUrlContaining('/dashboard');
    });

    it('TC_EDGE_003: Login with leading and trailing spaces in username', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('  invalidUsername  ');
        await LoginPage.setPassword('validPassword123');
        await LoginPage.submit();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('invalid username');
    });

    it('TC_EDGE_004: Login with leading and trailing spaces in password', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('validUsername');
        await LoginPage.setPassword('  invalidPassword  ');
        await LoginPage.submit();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('invalid password');
    });

    it('TC_EDGE_005: Login with very long username and valid password', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('a'.repeat(300)); // Assuming 300 is too long
        await LoginPage.setPassword('validPassword123');
        await LoginPage.submit();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('username is too long');
    });

    it('TC_EDGE_006: Login with very long password and valid username', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('validUsername');
        await LoginPage.setPassword('b'.repeat(300)); // Assuming 300 is too long
        await LoginPage.submit();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('password is too long');
    });

    it('TC_EDGE_007: Login with valid username and empty password field', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('validUsername');
        await LoginPage.setPassword('');
        await LoginPage.submit();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('password cannot be empty');
    });

    it('TC_EDGE_008: Login with empty username and valid password field', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('');
        await LoginPage.setPassword('validPassword123');
        await LoginPage.submit();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('username cannot be empty');
    });
});