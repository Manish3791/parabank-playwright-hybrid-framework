import {test, expect} from '@playwright/test';
import { General } from '../Lib/General';
test("Registeration", async({page})=>{
let para = new General(page);
await para.openApplication();
await para.doRegister();
});