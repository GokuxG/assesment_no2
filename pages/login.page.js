const { BasePage } = require('./base.page');
const { LOGIN_PAGE_LOCATORS } = require('../locators/login-page.locators');

class LoginPage extends BasePage{

  constructor(page){
    super(page);

    this.textPageTitle = page.locator(LOGIN_PAGE_LOCATORS.text_page_title);
    this.inputUsername = page.locator(LOGIN_PAGE_LOCATORS.input_username);
    this.inputPassword = page.locator(LOGIN_PAGE_LOCATORS.input_password);
    this.buttonLogin = page.locator(LOGIN_PAGE_LOCATORS.button_login);
    this.textFlashMessage = page.locator(LOGIN_PAGE_LOCATORS.text_flash_message);
    this.buttonLogout = page.locator(LOGIN_PAGE_LOCATORS.button_logout);
  }

  async openLoginPage(){
    await this.open('/login');
  }

  async login(username,password){
    await this.fill(this.inputUsername,username);
    await this.fill(this.inputPassword,password);
    await this.click(this.buttonLogin);
  }

  async logout(){
    await this.click(this.buttonLogout);
  }

  async assertLoginPageDisplayed(){
    await this.assertUrlContains('/login');
    await this.assertTextEquals(this.textPageTitle,'Login Page');
  }

  async assertSecurePageDisplayed(){
    await this.assertUrlContains('/secure');
    await this.assertVisible(this.buttonLogout);
  }

  async assertFlashMessage(text){
    await this.assertTextContains(this.textFlashMessage,text);
  }
}

module.exports = { LoginPage };
