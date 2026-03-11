import { loginPage } from '../pageobjects/login.page';

describe('Api Tests', () => {
    it('TC_API_001: API login with valid credentials', async () => {
        const response = await loginPage.login('validUsername', 'validPassword');
        expect(response.status).toBe(200);
        expect(response.data.authenticated).toBe(true);
    });

    it('TC_API_002: API login with invalid username', async () => {
        const response = await loginPage.login('invalidUsername', 'validPassword');
        expect(response.status).toBe(401);
        expect(response.data.error).toBeDefined();
    });

    it('TC_API_003: API login with invalid password', async () => {
        const response = await loginPage.login('validUsername', 'invalidPassword');
        expect(response.status).toBe(401);
        expect(response.data.error).toBeDefined();
    });

    it('TC_API_004: API login with empty fields', async () => {
        const response = await loginPage.login('', '');
        expect(response.status).toBe(400);
        expect(response.data.error).toBeDefined();
    });

    it('TC_API_005: API login with SQL injection in username', async () => {
        const response = await loginPage.login('\' OR 1=1 --', 'validPassword');
        expect(response.status).toBe(400);
        expect(response.data.error).toBeDefined();
    });

    it('TC_API_006: API login with SQL injection in password', async () => {
        const response = await loginPage.login('validUsername', '\' OR 1=1 --');
        expect(response.status).toBe(400);
        expect(response.data.error).toBeDefined();
    });

    it('TC_API_007: API login with locked account', async () => {
        const response = await loginPage.login('lockedUsername', 'validPassword');
        expect(response.status).toBe(403);
        expect(response.data.error).toBeDefined();
    });

    it('TC_API_008: API login with expired account', async () => {
        const response = await loginPage.login('expiredUsername', 'validPassword');
        expect(response.status).toBe(403);
        expect(response.data.error).toBeDefined();
    });
});