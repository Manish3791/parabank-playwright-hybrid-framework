import { expect, Page } from "@playwright/test";
import { Gloabl } from "./Global";
export class General extends Gloabl{

    async openApplication() {
    await this.page.goto(this.url);
    }
async doRegister(){

await this.page.locator(this.link_register).click();
await expect(this.page.locator('//h1[text()="Signing up is easy!"]')).toBeVisible();
await this.page.locator(this.tb_firstname).fill(this.fname);
await this.page.locator(this.tb_lastname).fill(this.lname);
await this.page.locator(this.tb_address).fill(this.address);
await this.page.locator(this.tb_city).fill(this.city);
await this.page.locator(this.tb_state).fill(this.state);
await this.page.locator(this.tb_zipcode).fill(this.zipcode);
await this.page.locator(this.tb_ssn).fill(this.ssn);
await this.page.locator(this.tb_Regusername).fill(this.username);
await this.page.locator(this.tb_Regpassword).fill(this.password);
await this.page.locator(this.tb_confirm).fill(this.password);
await this.page.locator(this.button_register).click();
await expect(this.page.locator("//h2[text()='Account Services']")).toBeVisible();
}

async loginToApplication(){
await this.page.goto(this.url);
await this.page.locator(this.tb_logusername).fill(this.username);
await this.page.locator(this.tb_logpassword).fill(this.password);
await this.page.locator(this.button_login).click();
//await this.page.waitForTimeout(5000);
}

async openAccount()
{
await this.page.goto(this.url);
await this.page.locator(this.tb_logusername).fill(this.username);
await this.page.locator(this.tb_logpassword).fill(this.password);
await this.page.locator(this.button_login).click();
await this.page.locator(this.link_accountopen).click();
await this.page.locator(this.dropdown_type).selectOption({value : '1'});
await this.page.locator(this.dropdown_fromaccount).selectOption({value:'14010'})
await this.page.locator(this.button_opennewaccount).click();
await expect(this.page.locator(this.labele_accountopened)).toBeVisible();
const newaccnum = await this.page.locator(this.link_newaccountid).textContent();
console.log("The New Account Number is" + newaccnum);}

async fundsTransfer(){
await this.page.locator(this.link_transferfunds).click();
await this.page.locator(this.tb_amount).fill(this.amount);
await this.page.locator(this.dropdown_FTfromaccount).selectOption({value: '14121'});
await this.page.locator(this.dropdown_FTtoaccount).selectOption({value: '15231'});
await this.page.locator(this.button_transferfunds).click();
await expect(this.page.locator(this.label_trfcomplete)).toBeVisible();
console.log("Funds Transfer success")

}


}
















