import { test as base, expect } from "@playwright/test";
import { SignUpPage } from "../pages/signUpPage";
import { LandigPage } from "../pages/landingPage";

export const test = base.extend({
  landingPage: async({page},use)=>{
    await use(new LandigPage(page));
  },
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  }
});

export { expect };
