import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { preview } from 'astro';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

let server, browser, home;
before(async () => {
  server = await preview({ server: { host: '127.0.0.1', port: 4329 }, logLevel: 'silent' });
  home = 'http://127.0.0.1:' + server.port + (process.env.BASE_PATH || '').replace(/\/$/, '') + '/';
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  await server?.stop();
});

for (const [width, height, colorScheme] of [[1440, 900, 'light'], [360, 800, 'dark']]) {
  test('Pages, assets and accessibility at ' + width + 'px', async () => {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) });
    for (const lang of ['en', 'es']) {
      const index = home + (lang === 'es' ? 'es/' : '');
      await page.goto(index);
      if (lang === 'en') {
        await page.waitForSelector('html.dark');
        if (colorScheme === 'light') await page.click('#theme');
      }
      assert.equal(await page.locator('html').evaluate(el => el.classList.contains('dark')), colorScheme === 'dark');
      const email = page.locator('#contact a[href^="mailto:"]');
      assert.equal((await email.innerText()).trim(), lang === 'es' ? 'Enviar un email' : 'Send me an email');
      assert.match(await email.getAttribute('href'), /^mailto:[^@\s]+@[^@\s]+$/);
      assert.equal(await page.locator('a[href^="tel:"]').count(), 0);
      assert.equal(await page.locator('.despensa24 img').getAttribute('src'), new URL('images/logo.png', home).pathname);
      const projects = await page.locator('.preview').evaluateAll(nodes => nodes.map(n => n.href));
      assert.ok(projects.length >= 3);
      const sql = index + 'projects/postgresql-in-practice/';
      assert.ok(projects.includes(sql));
      assert.equal((await page.locator('.preview[href="' + new URL(sql).pathname + '"] h3').innerText()).trim(),
        lang === 'es' ? 'PostgreSQL en la práctica' : 'PostgreSQL in Practice');
      assert.equal(projects[projects.indexOf(sql) + 1], index + 'projects/adventurers/');
      for (const url of [index, ...projects]) {
        assert.ok(url.startsWith(index), url);
        await page.goto(url);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(await page.locator('h1').count(), 1);
        const invalid = await page.evaluate(async () => {
          await document.fonts.ready;
          const problems = [];
          if (document.documentElement.scrollWidth > innerWidth) problems.push('Horizontal overflow');
          for (const image of document.images) {
            image.loading = 'eager';
            try { await image.decode() } catch { problems.push(image.src) }
          }
          for (const link of document.links) {
            if (link.origin !== location.origin) continue;
            const response = await fetch(link.href);
            if (!response.ok) problems.push(link.href);
            else if (link.hash) {
              const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
              if (!doc.getElementById(link.hash.slice(1))) problems.push(link.href);
            }
          }
          return problems;
        });
        assert.deepEqual(invalid, [], url + ' ' + invalid);
        const {violations} = await new AxeBuilder({page}).analyze();
        for (const violation of violations) {
          errors.push([url, violation.id, violation.nodes.map(n => n.target.join(' '))]);
        }
      }
    }
    await context.close();
    assert.deepEqual(errors, []);
  });
}

test('Menu, language, layout, theme and project navigation', async () => {
  const page = await browser.newPage({ viewport: {width: 390, height: 844}, colorScheme: 'light' });
  page.setDefaultTimeout(4000);
  await page.goto(home);
  await page.waitForSelector('html.dark');
  await page.click('#theme');
  await page.waitForSelector('html:not(.dark)');
  await page.reload();
  await page.waitForSelector('html:not(.dark)');
  await page.click('#menu');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('nav').isVisible(), false);
  await page.click('#menu');
  await page.click('[data-id="projects"]');
  await page.waitForSelector('[data-id="projects"][aria-current]', {state: 'attached'});
  await page.click('.views button:last-child');
  await page.waitForSelector('.projects.rows');
  await page.click('.views button:first-child');
  await page.waitForSelector('.projects:not(.rows)');
  await page.click('#theme');
  await page.click('[hreflang="es"]:visible');
  await page.waitForURL(home + 'es/#projects');
  await page.waitForSelector('html.dark');
  await page.locator('.preview').first().click();
  const project = page.url().slice((home + 'es/').length);
  await page.click('[hreflang="en"]:visible');
  await page.waitForURL(home + project);
  await page.click('.next');
  assert.notEqual(page.url(), home + project);
  await page.click('.back');
  await page.waitForURL(home + '#projects');
  await page.goto(home + 'projects/postgresql-in-practice/');
  await page.click('[hreflang="es"]:visible');
  await page.waitForURL(home + 'es/projects/postgresql-in-practice/');
  assert.equal((await page.locator('h1').innerText()).trim(), 'PostgreSQL en la práctica.');
  assert.match(await page.title(), /^PostgreSQL en la práctica/);
  await page.click('[hreflang="en"]:visible');
  await page.waitForURL(home + 'projects/postgresql-in-practice/');
  assert.equal((await page.locator('h1').innerText()).trim(), 'PostgreSQL in Practice.');
  await page.close();
});
