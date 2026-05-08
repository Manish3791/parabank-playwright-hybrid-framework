import {Page} from '@playwright/test';
export class Gloabl{
constructor(public page: Page){
this.page = page;
}
//***********Test Data***************

public url : string = "https://parabank.parasoft.com/"
public fname : string = "Manish";
public lname : string = "kumar";
public address : any = "Hno: 14-200, Street-1"
public city : string = "Hyderabad";
public state : string = "Telangana";
public zipcode : string = "500090";
public ssn : any = "ABC123";
public username : string = "SidharthRoy";
public password : string = "Test@123"
public amount : string = "7500";

//*********PageObjects******************
public link_register = "//a[text()='Register']";
public label_SigningupisEasy = '//h1[text()="Signing up is easy!"]'
public tb_firstname = '//input[@name="customer.firstName"]';
public tb_lastname = '//input[@name="customer.lastName"]';
public tb_address = '//input[@name="customer.address.street"]';
public tb_city = '//input[@name="customer.address.city"]';
public tb_state = '//input[@name="customer.address.state"]';
public tb_zipcode = '//input[@name="customer.address.zipCode"]';
public tb_ssn = '//input[@name="customer.ssn"]';
public tb_Regusername = '//input[@name="customer.username"]';
public tb_Regpassword = '//input[@name="customer.password"]';
public tb_confirm = '//input[@name="repeatedPassword"]';
public button_register = '//input[@value="Register"]';
//Login
public label_AccountServices = "//h2[text()='Account Services']";
public tb_logusername ='//input[@name="username"]';
public tb_logpassword ='//input[@name="password"]';
public button_login = '//input[@value="Log In"]';
// Account Open
public link_accountopen = '//a[text()="Open New Account"]';
public dropdown_type = '//select[@id="type"]';
public dropdown_fromaccount = '//select[@id="fromAccountId"]';
public button_opennewaccount = '//input[@value="Open New Account"]';
public labele_accountopened = "//h1[text()='Account Opened!']";
public link_newaccountid = '//a[@id="newAccountId"]';

//Funds Transfer
public link_transferfunds = '//a[text()="Transfer Funds"]';
public tb_amount = '//input[@id="amount"]'
public dropdown_FTfromaccount = '//select[@id="fromAccountId"]';
public dropdown_FTtoaccount = '//select[@id="toAccountId"]';
public button_transferfunds = '//input[@value="Transfer"]';
public label_trfcomplete = '//h1[text()="Transfer Complete!"]'

}