import {test, expect} from '@playwright/test';
import { General } from '../Lib/General';
test("OpenAccount", async({page})=>{
let para =new General(page);
await para.openAccount();
}

)