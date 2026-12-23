import { defineConfig } from '@playwright/test';
const existingOrigin=process.env.ORQ_TEST_URL;
const origin=existingOrigin??'http://127.0.0.1:4320';
export default defineConfig({
  testDir:'./tests',workers:2,use:{baseURL:origin,channel:'msedge'},
  webServer:existingOrigin?undefined:{command:process.env.ORQ_TEST_PRODUCTION==='true'?'npm run start -- --hostname 127.0.0.1 --port 4320':'npm run dev -- --hostname 127.0.0.1 --port 4320',url:origin+'/fr/',reuseExistingServer:!process.env.CI,timeout:120000,
    env:{SITE_LOCAL_PREVIEW:'true',SITE_PUBLIC:'false',SMTP_HOST:'',RESEND_API_KEY:'',RESEND_FROM:''}},
});
