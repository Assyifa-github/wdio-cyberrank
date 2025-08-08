import { expect } from 'chai';

// ===== Locators =====
const loginPageLocators = {
    homePageLoginButton: () => $('a[href="/vas"]'),
    getFreeAnalysisButton: () => $('a[href="vas/register"]'),
    contactFormModal: () => $('div.contact-form-style-03'),
    emailMailer: () => $('a[href="mailto:contact@iisri.com"]'),
    registerButton: () => $('=Register'),
    emailField: () => $('(//input[@slot="input"])[1]'),
    passwordField: () => $('(//input[@slot="input"])[2]'),
    loginButton: () => $('#submit-button'),
    loginErrorMessage: () => $('=Incorrect email or password'),
};

const afterLoginPageLocators = {
    avatarProfile: () => $('[name="qaengineer1+1@proton.me"]'),
    signOutButton: () => $('=Sign Out'),
    directoryTab: () => $('[path="directory"]'),
    questionnairesTab: () => $('[path="questionnaire"]'),
    OrganizationColumn: () => $('span=Organization'),
    websiteUrlColumn: () => $('span=Website URL'),
    ratingColumn: () => $('span=Rating'),
    riskColumn: () => $('span=Risk'),
    date: () => $('span=Date'),
    risksRaisedColumn: () => $('span=Risks Raised'),
    reportColumn: () => $('span=Report'),
    selectQuestionnaire: () => $('[placeholder*="Select a questionnaire"]'),
    createFromTemplateButton: () => $('=Create from template'),
    previewAsRespondentButton: () => $('=Preview as Respondent'),
    billingTab: () => $('[path="billing"]'),
    topUpTab: () => $('=Top-Up'),
    creditHistoryTab: () => $('=Credit History'),
    buyCreditsButton: () => $('=Buy Credits'),
    enterCouponButton: () => $('=Enter Coupon'),
};

// ===== Login Function to be Reused =====
async function doLogin() {
    await browser.url('/');
    await loginPageLocators.homePageLoginButton().waitForDisplayed({ timeout: 10000 });
    await loginPageLocators.homePageLoginButton().click();
    await loginPageLocators.emailField().waitForDisplayed({ timeout: 10000 });
    await loginPageLocators.emailField().waitForEnabled({ timeout: 10000 });
    await loginPageLocators.emailField().setValue("qaengineer1+1@proton.me");
    await loginPageLocators.passwordField().setValue("Passwoods123!");
    await loginPageLocators.loginButton().click();
    await afterLoginPageLocators.avatarProfile().waitForDisplayed({ timeout: 20000 });
}

// ===== Tests =====
describe('After Login Tests', () => {
    before(async () => {
        //Log in before each test
        await doLogin();
    });

    afterEach(async () => {
        //Log out test as after each
        afterLoginPageLocators.avatarProfile().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.avatarProfile().click();
        afterLoginPageLocators.signOutButton().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.signOutButton().click();
    });

    it('Open Directory Tab', async () => {
        afterLoginPageLocators.directoryTab().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.directoryTab().click();
        afterLoginPageLocators.OrganizationColumn().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.websiteUrlColumn().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.ratingColumn().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.riskColumn().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.date().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.risksRaisedColumn().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.reportColumn().waitForDisplayed({ timeout: 10000 });
    });

    it('Open Questionnaires Tab', async () => {
        afterLoginPageLocators.questionnairesTab().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.questionnairesTab().click();
        afterLoginPageLocators.selectQuestionnaire().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.createFromTemplateButton().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.previewAsRespondentButton().waitForDisplayed({ timeout: 10000 });
    });


    it('Open Billing Tab', async () => {
        afterLoginPageLocators.billingTab().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.billingTab().click();
        afterLoginPageLocators.topUpTab().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.creditHistoryTab().waitForDisplayed();
        afterLoginPageLocators.buyCreditsButton().waitForDisplayed({ timeout: 10000 });
        afterLoginPageLocators.enterCouponButton().waitForDisplayed();
    });
})