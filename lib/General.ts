//To provide re-usable functions/methods related to the application
import {Global} from "./Global";
export class General extends Global {
    //re-usable functions related to the application
    //user-defined methods
    async openApplication(){
        await this.page.goto(this.url);
        console.log("Application is opened successfully");
    }
    async login(){
        await this.page.locator(this.loginname_textbox).fill(this.username);
        await this.page.locator(this.password_textbox).fill(this.password);
        await this.page.locator(this.login_button).click();
        console.log("Login is done successfully");
    }
    async logout(){
        await this.page.locator(this.logout_link).click();
        console.log("Logout is done successfully");
    }
    async addNewEmployee(){
        const frame = this.page.frameLocator(this.frame_empinfo);
        await frame.locator(this.addEmp_button).click();
        await frame.locator(this.emp_firstname_textbox).fill(this.emp_firstname);
        await frame.locator(this.emp_lastname_textbox).fill(this.emp_lastname);
        await frame.locator(this.emp_save_button).click();
        console.log("New Employee is added successfully");
    }
    async waitstmt(){
        await this.page.waitForTimeout(3000);
        console.log("Waited for 3 seconds");
    }
}