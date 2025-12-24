import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/login';
import { log } from 'node:console';
test('test', async ({ page }) => {
const login =new LoginPage(page);
await login.loginPageGoto();
await login.login('roopavathi.a@changepond.com', 'January@2026')
})


//test('test', async ({ page }) => {
  //await page.goto('https://webmail.changepond.com/aurora9/');
  //await page.getByPlaceholder('Login').click();
 // await page.getByPlaceholder('Login').fill('roopavathi.a@changepond.com');
 // await page.getByPlaceholder('Login').press('Tab');
 // await page.getByPlaceholder('Password').fill('January@2026');
 // await page.getByRole('button', { name: 'Sign In' }).click();
 // console.log('Login Successful');
//});