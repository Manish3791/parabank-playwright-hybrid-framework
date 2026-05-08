import {test, expect} from '@playwright/test';
import { General } from '../Lib/General';
test("FundsTransfer", async({page})=>{
let para = new General(page);
await para.loginToApplication();
await para.fundsTransfer();
})