export class LandigPage{
    constructor(page){
        this.page=page
        this.signUpLogoBtnLoc=page.getByRole('link', { name: 'logo' })
        this.emailFieldLoc=page.getByRole('textbox', { name: 'Email id for Sign Up' })
    }

    async launchTheApp(){
        await this.page.goto('https://demo.automationtesting.in/')
    }
    async clickOnSignUpLogo(){
        await this.signUpLogoBtnLoc.click()
    }
    async enterEmailLanding(landingEmail){
        await this.emailFieldLoc.fill(landingEmail)
    }
}

// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://demo.automationtesting.in/');
//   await page.getByRole('textbox', { name: 'Email id for Sign Up' }).click();
// });