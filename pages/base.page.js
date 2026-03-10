const { expect } = require('@playwright/test');

class BasePage {
  constructor(page){
    this.page = page;
  }

  async open(path){
    await this.page.goto(path);
  }

  async fill(locator,value){
    await locator.fill(value);
  }

  async click(locator){
    await locator.click();
  }

  async assertUrlContains(path){
    await expect(this.page).toHaveURL(new RegExp(`.*${path}`));
  }

  async assertTextContains(locator,text){
    await expect(locator).toContainText(text);
  }

  async assertTextEquals(locator,text){
    await expect(locator).toHaveText(text);
  }

  async assertVisible(locator){
    await expect(locator).toBeVisible();
  }
}

module.exports = { BasePage };
