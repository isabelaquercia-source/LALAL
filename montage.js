const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox','--disable-setuid-sandbox','--force-device-scale-factor=2'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

  const errors = [];
  page.on('pageerror', e => errors.push(e.message));

  await page.goto('http://localhost:8080/nexus-standalone.html', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1800)); // deixa animações de entrada terminarem

  // CENA 1 — Dashboard inicial
  await page.screenshot({ path: 'shot1-dashboard.png' });

  // CENA 2 — Hover num card (spotlight + elevação + action bar)
  const cards = await page.$$('.ai-card');
  if (cards[4]) {
    const box = await cards[4].boundingBox();
    await page.mouse.move(box.x + box.width/2, box.y + box.height/2, { steps: 12 });
    await new Promise(r => setTimeout(r, 700));
    await page.screenshot({ path: 'shot2-hover.png' });
  }

  // CENA 3 — Ripple ao clicar (captura durante a expansão)
  if (cards[6]) {
    const box = await cards[6].boundingBox();
    await page.mouse.click(box.x + 40, box.y + box.height - 30);
    await new Promise(r => setTimeout(r, 250));
    await page.screenshot({ path: 'shot3-ripple-click.png' });
  }

  // CENA 4 — Command palette aberta com busca digitada
  await page.keyboard.down('Control'); await page.keyboard.press('KeyK'); await page.keyboard.up('Control');
  await new Promise(r => setTimeout(r, 500));
  await page.type('input', 'video', { delay: 45 });
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'shot4-cmdk.png' });
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 400));

  // CENA 5 — Modal de adicionar IA (scale-in elástico)
  const addBtn = await page.$('#btn-add, [data-action="add"], .add-btn');
  if (addBtn) { await addBtn.click(); await new Promise(r => setTimeout(r, 600)); await page.screenshot({ path: 'shot5-modal.png' }); await page.keyboard.press('Escape'); await new Promise(r => setTimeout(r, 300)); }

  // CENA 6 — Scroll do grid bento
  await page.evaluate(() => { const m = document.querySelector('.main, main, .content'); (m||window).scrollTo ? (m||window).scrollBy(0, 700) : window.scrollBy(0,700); });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'shot6-scroll.png' });

  // CENA 7 — Filtro "nunca usei" ativo na sidebar
  const neverBtn = [...await page.$$('button, .nav-item, li')];
  for (const el of neverBtn) {
    const t = (await el.evaluate(e => e.textContent || '')).toLowerCase();
    if (t.includes('nunca')) { await el.click(); break; }
  }
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'shot7-filtro.png' });

  console.log('ERROS JS:', errors.length ? errors : 'NENHUM ✅');
  await browser.close();
})();
