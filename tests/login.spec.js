const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { LOGIN_TEST_DATA } = require('../test-data/login.testdata');

test.describe('Login Feature',()=>{

let loginPage;

test.beforeEach(async({page})=>{
loginPage = new LoginPage(page);
await loginPage.openLoginPage();
await loginPage.assertLoginPageDisplayed();
});

test('Login success', async()=>{

await loginPage.login(
LOGIN_TEST_DATA.validCredential.username,
LOGIN_TEST_DATA.validCredential.password
);

await loginPage.assertSecurePageDisplayed();
await loginPage.assertFlashMessage(
LOGIN_TEST_DATA.expectedMessage.loginSuccess
);

await loginPage.logout();

await loginPage.assertLoginPageDisplayed();
await loginPage.assertFlashMessage(
LOGIN_TEST_DATA.expectedMessage.logoutSuccess
);

});

test('Login failed - Password incorrect', async()=>{

await loginPage.login(
LOGIN_TEST_DATA.invalidPasswordCredential.username,
LOGIN_TEST_DATA.invalidPasswordCredential.password
);

await loginPage.assertFlashMessage(
LOGIN_TEST_DATA.expectedMessage.invalidPassword
);

});

test('Login failed - Username not found', async()=>{

await loginPage.login(
LOGIN_TEST_DATA.invalidUsernameCredential.username,
LOGIN_TEST_DATA.invalidUsernameCredential.password
);

await loginPage.assertFlashMessage(
LOGIN_TEST_DATA.expectedMessage.invalidUsername
);

});

});
