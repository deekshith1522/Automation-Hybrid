# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TestSuite_Regression.spec.ts >> Regression Test Suite >> TC001- Login and Logout
- Location: tests\TestSuite_Regression.spec.ts:4:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://sureshitacademy.in/hrms/login.php
Call log:
  - navigating to "https://sureshitacademy.in/hrms/login.php", waiting until "load"

```

# Test source

```ts
  1  | //To provide re-usable functions/methods related to the application
  2  | import {Global} from "./Global";
  3  | export class General extends Global {
  4  |     //re-usable functions related to the application
  5  |     //user-defined methods
  6  |     async openApplication(){
> 7  |         await this.page.goto(this.url);
     |                         ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://sureshitacademy.in/hrms/login.php
  8  |         console.log("Application is opened successfully");
  9  |     }
  10 |     async login(){
  11 |         await this.page.locator(this.loginname_textbox).fill(this.username);
  12 |         await this.page.locator(this.password_textbox).fill(this.password);
  13 |         await this.page.locator(this.login_button).click();
  14 |         console.log("Login is done successfully");
  15 |     }
  16 |     async logout(){
  17 |         await this.page.locator(this.logout_link).click();
  18 |         console.log("Logout is done successfully");
  19 |     }
  20 |     async addNewEmployee(){
  21 |         const frame = this.page.frameLocator(this.frame_empinfo);
  22 |         await frame.locator(this.addEmp_button).click();
  23 |         await frame.locator(this.emp_firstname_textbox).fill(this.emp_firstname);
  24 |         await frame.locator(this.emp_lastname_textbox).fill(this.emp_lastname);
  25 |         await frame.locator(this.emp_save_button).click();
  26 |         console.log("New Employee is added successfully");
  27 |     }
  28 |     async waitstmt(){
  29 |         await this.page.waitForTimeout(3000);
  30 |         console.log("Waited for 3 seconds");
  31 |     }
  32 | }
```