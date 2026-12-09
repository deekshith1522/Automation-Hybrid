//To provide test data & objects/elements related to the application
import {Page} from "@playwright/test";
export class Global {
    //Page reference for whole project
    constructor(public page: Page){
    }
//********Test Data ************************/
    public url : string = "https://sureshitacademy.in/hrms/login.php";
    public username : string = "sureshit";
    public password : string = "sureshit";
    public emp_firstname : string = "Suresh";
    public emp_lastname : string = "IT";
//**********Objects / Elements**************/
    public loginname_textbox : string = "//input[@name='txtUserName']";
    public password_textbox : string = "//input[@name='txtPassword']";
    public login_button : string = "//input[@name='Submit']";
    public logout_link : string = "//a[text()='Logout']";
    public frame_empinfo : string = "//iframe[@id='rightMenu']";
    public addEmp_button : string = "//input[@value='Add']";
    public emp_firstname_textbox : string = "//input[@name='txtEmpFirstName']";
    public emp_lastname_textbox : string = "//input[@name='txtEmpLastName']";
    public emp_save_button : string = "//input[@id='btnEdit']";
}