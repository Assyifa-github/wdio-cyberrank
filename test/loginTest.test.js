// ===== Locators =====
const loginPageLocators = {
    homePageLoginButton: () => $('a[href="/vas'),
    getFreeAnalysisButton: () => $('a[href="vas/register"]'),
    contactFormModal: () => $('div.contact-form-style-03'),
    emailMailer: () => $('a[href="mailto:contact@iisri.com"]'),
    registerButton: () => $('=Register'),
    emailField: () => $('(//input[@slot="input"])[1]'),
    passwordField: () => $('(//input[@slot="input"])[2]'),
    loginButton: () => $('#submit-button'),
    avatarProfile: () => $('[name="qaengineer1+1@proton.me"]'),
    loginErrorMessage: () => $('=Incorrect email or password'),
};

// ===== Tests =====
import { expect } from 'chai';

describe('Login Tests', () => {
    beforeEach(async () => {
        await browser.url('/');
    });   
    it('Invalid Login with blank form', async () => {
        await loginPageLocators.homePageLoginButton().click();
        await browser.pause(500);
        expect(await browser.getUrl()).to.include('/login');
        await loginPageLocators.loginButton().click();
        await loginPageLocators.loginErrorMessage().waitForDisplayed({ timeout: 10000 });
    });   

    it('Invalid Login with Unregistered Email', async () => {
        await loginPageLocators.homePageLoginButton().click();
        await browser.pause(500);
        expect(await browser.getUrl()).to.include('/login');
        await loginPageLocators.emailField().waitForDisplayed({ timeout: 10000 });
        await loginPageLocators.emailField().waitForEnabled({ timeout: 10000 });
        await loginPageLocators.emailField().setValue("bdhjcbejhvbe@hdsvfddj.com");
        await loginPageLocators.passwordField().setValue("fnjnendkwnd");
        await loginPageLocators.loginButton().click();
        await loginPageLocators.loginErrorMessage().waitForDisplayed({ timeout: 10000 });
    });    

    it('Invalid Login with Valid Email and Invalid Password', async () => {
        await loginPageLocators.homePageLoginButton().click();
        await browser.pause(500);
        expect(await browser.getUrl()).to.include('/login');
        await loginPageLocators.emailField().waitForDisplayed({ timeout: 10000 });
        await loginPageLocators.emailField().waitForEnabled({ timeout: 10000 });
        await loginPageLocators.emailField().setValue("qaengineer1+1@proton.me");
        await loginPageLocators.passwordField().setValue("fnjnendkwnd");
        await loginPageLocators.loginButton().click();
        await loginPageLocators.loginErrorMessage().waitForDisplayed({ timeout: 10000 });
    }); 

    it('Invalid Login with Invalid Email Format', async () => {
        await loginPageLocators.homePageLoginButton().click();
        await browser.pause(500);
        expect(await browser.getUrl()).to.include('/login');
        await loginPageLocators.emailField().waitForDisplayed({ timeout: 10000 });
        await loginPageLocators.emailField().waitForEnabled({ timeout: 10000 });
        await loginPageLocators.emailField().setValue("vbhbevww");
        await loginPageLocators.passwordField().setValue("fnjnendkwnd");
        await loginPageLocators.loginButton().click();
        await loginPageLocators.loginErrorMessage().waitForDisplayed({ timeout: 10000 });
    }); 

    it('Valid Login', async () => {
        await loginPageLocators.homePageLoginButton().click();
        await browser.pause(500);
        expect(await browser.getUrl()).to.include('/login');
        await loginPageLocators.emailField().waitForDisplayed({ timeout: 10000 });
        await loginPageLocators.emailField().waitForEnabled({ timeout: 10000 });
        await loginPageLocators.emailField().setValue("qaengineer1+1@proton.me");
        await loginPageLocators.passwordField().setValue("Passwoods123!");
        await loginPageLocators.loginButton().click();
        await loginPageLocators.avatarProfile().waitForDisplayed({ timeout: 10000 });
    });  
});   