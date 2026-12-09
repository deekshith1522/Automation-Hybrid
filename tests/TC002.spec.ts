import {test} from '@playwright/test';
import {General} from '../lib/General';

test('@Regression_Add New Employee', async ({page}) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.login();
    await obj.waitstmt();
    await obj.addNewEmployee();
    await obj.waitstmt();
    await obj.logout();
})