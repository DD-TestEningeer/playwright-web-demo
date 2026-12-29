

import {test} from '@playwright/test';


// write the test case 

test("1) Locator - getByRole ", async({page})=>{

// add test steps

await page.goto('https://ddtestacademy-practice2.vercel.app/login.html');

// enter username 
await page.getByRole('textbox', {name : 'username'}).fill("student");

//enter password 
await page.getByRole('textbox', {name : 'password'}).fill("Password123");

// click on the login button 
await page.getByRole('button', {name : 'Login'}).click();



});


// register the user with valid details 
test("2) Register User with valid details", async ({page})=>{

// open url 
await page.goto('https://ddtestacademy-practice2.vercel.app/register.html');

// enter the username 
await page.getByRole('textbox', {name : 'userName'}).fill("Rahul");

// enter the email address => test@gmail.com
await page.getByRole('textbox', {name : 'userEmail'}).fill("test@gmail.com");

// enter the password 
await page.getByRole('textbox', {name : 'password'}).fill("Test1234");

// click on Register button 
await page.getByRole('button', {name : 'Register'}).click();





});


