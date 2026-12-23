import { mkdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { locales, pages, url } from '../config/site';
import { ui } from '../content/site';

for (const locale of locales) {
  for (const route of pages) {
    test(`${locale} ${route} renders and keeps its translation`,async({page})=>{
      const response=await page.goto(url(locale,route));
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang',locale);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://orqsolutions.com'+url(locale,route));
      if (process.env.ORQ_CAPTURE) {
        await mkdir(process.env.ORQ_CAPTURE,{recursive:true});
        await page.evaluate(async()=>{
          await Promise.all(Array.from(document.images,img=>{
            img.loading='eager';
            return img.decode();
          }));
        });
        await page.screenshot({path:process.env.ORQ_CAPTURE+'/'+locale+'-'+route+'-desktop.png',fullPage:true,animations:'disabled'});
        await page.setViewportSize({width:320,height:820});
        await page.screenshot({path:process.env.ORQ_CAPTURE+'/'+locale+'-'+route+'-mobile.png',fullPage:true,animations:'disabled'});
        await page.setViewportSize({width:1280,height:720});
      }
      const other=locale==='fr'?'en':'fr';
      await page.locator('.desktop-nav .languages a[hreflang='+other+']').click();
      await expect(page).toHaveURL(new RegExp(url(other,route)+'$'));
      await page.setViewportSize({width:320,height:820});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
      await expect(page.getByRole('button',{name:ui[other].menu})).toBeVisible();
    });
  }
  test(`${locale} unknown page returns 404`,async({page})=>{
    const response=await page.goto('/'+locale+'/insights/');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading',{name:ui[locale].notFound[0]})).toBeVisible();
  });
}
test('mobile keyboard menu closes with Escape',async({page})=>{
  await page.setViewportSize({width:320,height:780});
  await page.goto('/fr/');
  const menu=page.getByRole('button',{name:'Menu'});
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button',{name:'Fermer'})).toHaveAttribute('aria-expanded','true');
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded','false');
});
test('unconfigured mail preserves input and shows fallback',async({page})=>{
  await page.goto('/fr/contact/');
  await page.getByLabel('Nom complet').fill('Camille Exemple');
  await page.getByLabel('Adresse email').fill('camille@example.com');
  const message=page.getByLabel('Votre message');
  await message.fill('Un exemple de demande de recette.');
  await page.getByRole('button',{name:'Envoyer la demande'}).click();
  await expect(page.getByRole('status')).toContainText('Le service d’envoi est indisponible');
  await expect(message).toHaveValue('Un exemple de demande de recette.');
  await expect(page.getByRole('status').getByRole('link')).toHaveAttribute('href','mailto:office@orqsolutions.com');
});
const sample={name:'Camille Exemple',email:'camille@example.com',organisation:'',category:'',message:'Un exemple de demande de recette.',website:'',submission:'8de377ef-a488-4254-881e-a3ce4e93b3ed'};
test('contact endpoint rejects invalid values and honeypot submissions',async({request,baseURL})=>{
  const headers={origin:new URL(baseURL!).origin};
  for (const data of [{...sample,email:'invalid'},{...sample,website:'filled'},{...sample,message:'a'.repeat(4001)}]) {
    const response=await request.post('/api/contact/',{headers,data});
    expect(response.status()).toBe(422);
  }
  const blocked=await request.post('/api/contact/',{headers:{origin:'https://example.com'},data:sample});
  expect(blocked.status()).toBe(403);
});
test('private preview disallows indexing', async({request})=>{
  const page=await request.get('/fr/');
  expect(page.headers()['x-robots-tag']).toBe('noindex, nofollow');
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
});




test('pending submission blocks a second send and network loss keeps the message',async({page})=>{
  let requests=0;
  let release:()=>void=()=>{};
  const wait=new Promise<void>(resolve=>{release=resolve;});
  await page.route('**/api/contact/',async route=>{
    requests++;
    await wait;
    await route.abort('internetdisconnected');
  });
  await page.goto('/en/contact/');
  await page.getByLabel('Full name').fill('Camille Example');
  await page.getByLabel('Email address').fill('camille@example.com');
  const message=page.getByLabel('Your message');
  await message.fill('A test message for the website review.');
  await page.getByRole('button',{name:'Send enquiry'}).click();
  try {
    await expect(page.getByRole('button',{name:'Sending…'})).toBeDisabled();
    await message.press('Enter');
    expect(requests).toBeLessThanOrEqual(1);
  } finally { release(); }
  await expect(page.getByRole('status')).toContainText('Your message could not be sent');
  await expect(message).toHaveValue('A test message for the website review.\n');
  expect(requests).toBe(1);
});

test('expertise anchors work and home respects reduced motion at wide viewports',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:2560,height:1000});
  await page.goto('/fr/');
  await expect(page.locator('.hero .art img')).toHaveCSS('animation-name','none');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(2560);
  await page.getByRole('link',{name:/AI Solutions/}).click();
  await expect(page).toHaveURL(/\/fr\/expertises\/#ia$/);
  await expect(page.locator('#ia').getByRole('heading',{name:'AI Solutions'})).toBeVisible();
});
