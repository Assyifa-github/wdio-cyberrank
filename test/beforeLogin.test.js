// ===== Locators =====
const homePageLocators = {
    loginButton: () => $('a[href="/vas'),
    getFreeAnalysisButton: () => $('a[href="vas/register"]'),
    contactFormModal: () => $('div.contact-form-style-03'),
    emailMailer: () => $('a[href="mailto:contact@iisri.com"]'),
    registerButton: () => $('=Register'),
    emailField: () => $('(//input[@slot="input"])[1]'),
    passwordField: () => $('(//input[@slot="input"])[2]'),
    confirmPasswordField: () => $('(//input[@slot="input"])[3]'),
    agreeCheckbox: () => $('#agree-checkbox'),
    registerFinalButton: () => $('#submit-button'),
    successRegisterMessage: () => $('=Registration Success'),

};

// ===== Tests =====
import { expect } from 'chai';

describe('Onboarding Tests', () => {
    beforeEach(async () => {
        await browser.url('/');
    });

    it('Onboarding Homepage', async () => {
      try {
        const title = await browser.getTitle();
        expect(title).to.include('CyberRank', 'Page title does not include "CyberRank"');
  
        const loginButtonExists = await homePageLocators.loginButton().isExisting();
        expect(loginButtonExists).to.be.true;
  
        const getFreeAnalysisButtonExists = await homePageLocators.getFreeAnalysisButton().isExisting();
        expect(getFreeAnalysisButtonExists).to.be.true;
  
        const contactFormModalExists = await homePageLocators.contactFormModal().isExisting();
        expect(contactFormModalExists).to.be.true;
  
        const emailMailerExists = await homePageLocators.emailMailer().isExisting();
        expect(emailMailerExists).to.be.true;
  
        const loginButtonClickable = await homePageLocators.loginButton().isClickable();
        expect(loginButtonClickable).to.be.true;
  
        const getFreeAnalysisButtonClickable = await homePageLocators.getFreeAnalysisButton().isClickable();
        expect(getFreeAnalysisButtonClickable).to.be.true;
  
      } catch (error) {
        throw new Error(`Homepage UI elements test failed: ${error.message}`);
      }
    });

    it('Redirect to Login Page', async () => {
        await homePageLocators.loginButton().click();
        expect(await browser.getUrl()).to.include('/login');
    });

    it('Register', async () => {
        await homePageLocators.loginButton().click();
        await browser.pause(500);
        expect(await browser.getUrl()).to.include('/login');
    
        await homePageLocators.registerButton().click();
    
        const randomNumber = Math.floor(Math.random() * 90000 + 10000); 
        const email = `qaengineer1+${randomNumber}@proton.me`;

        await homePageLocators.emailField().waitForDisplayed({ timeout: 10000 });
        await homePageLocators.emailField().waitForEnabled({ timeout: 10000 });
        await homePageLocators.emailField().setValue(email);
        await homePageLocators.passwordField().setValue('TestTesting123!');
        await homePageLocators.confirmPasswordField().setValue('TestTesting123!');
        await homePageLocators.agreeCheckbox().click();
        await homePageLocators.registerFinalButton().click();
        await homePageLocators.successRegisterMessage().waitForDisplayed({ timeout: 50000 });
    });       
});