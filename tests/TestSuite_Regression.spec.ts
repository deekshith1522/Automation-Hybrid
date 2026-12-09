import {test} from '@playwright/test';
import {General} from '../lib/General';
test.describe('Regression Test Suite', () => {
    test('TC001- Login and Logout',async ({page}) => {
        let obj = new General(page);
        await obj.openApplication();
        await obj.login();
        await obj.logout();
    });
    test('Add New Employee', async ({page}) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.login();
    await obj.waitstmt();
    await obj.addNewEmployee();
    await obj.waitstmt();
    await obj.logout();
    });
});