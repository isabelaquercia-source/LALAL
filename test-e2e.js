const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('file:///workspace/index.html', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 800));

  console.log('cards iniciais:', await page.$$eval('.card', e => e.length));

  // launch registra uso (stub window.open p/ não abrir aba)
  await page.evaluate(() => { window.open = () => null; });
  await page.click('.card[data-id="openai"]');
  await new Promise(r => setTimeout(r, 400));
  const usedMeta = await page.$eval('.card[data-id="openai"] .card-meta span:last-child', e => e.textContent);
  console.log('meta após uso:', usedMeta.trim());

  // filtro nunca usei deve esconder a usada
  await page.click('#filterUnused');
  await new Promise(r => setTimeout(r, 400));
  const n1 = await page.$$eval('.card', e => e.length);
  const checked = await page.$eval('#filterUnused', e => e.checked);
  console.log('com filtro nunca-usei:', n1, 'checked=', checked);

  // reload -> checkbox persiste marcado
  await page.reload({ waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 600));
  const checked2 = await page.$eval('#filterUnused', e => e.checked);
  const n2 = await page.$$eval('.card', e => e.length);
  console.log('pós-reload: checked=', checked2, '| cards=', n2);

  // desliga filtro, confere 34 de novo
  await page.click('#filterUnused');
  await new Promise(r => setTimeout(r, 300));
  console.log('sem filtro:', await page.$$eval('.card', e => e.length));

  // pill deslizante acompanha categoria ativa
  await page.click('.nav-item[data-cat="code"]');
  await new Promise(r => setTimeout(r, 500));
  const pillOk = await page.evaluate(() => {
    const pill = document.getElementById('slidingPill');
    const active = document.querySelector('.nav-item.active');
    return Math.abs(parseFloat(pill.style.transform.replace(/[^\d.-]/g,'')) - active.offsetTop) < 2;
  });
  console.log('pill alinhada à categoria ativa:', pillOk);

  // ripple criado no clique exato
  const rippleSeen = await page.evaluate(async () => {
    const card = document.querySelector('.card');
    const ev = new PointerEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 100 });
    card.dispatchEvent(ev);
    await new Promise(r => setTimeout(r, 100));
    return !!card.querySelector('.ripple');
  });
  console.log('ripple presente no clique:', rippleSeen);

  await page.screenshot({ path: '/tmp/nexus.png' });
  console.log('erros JS:', errors.length ? errors : 'nenhum');
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });
