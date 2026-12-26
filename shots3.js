const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox','--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8080/nexus-standalone.html', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2200));

  const cards = await page.$$('.bento .card');
  console.log('cards:', cards.length);

  // HOVER real (spotlight + elevação + action bar "Acessar")
  const box = await cards[3].boundingBox();
  await page.mouse.move(box.x + box.width*0.55, box.y + box.height*0.45, { steps: 15 });
  await new Promise(r => setTimeout(r, 900));
  await page.screenshot({ path: 'shot2-hover.png' });

  // RIPPLE capturado durante a expansão do clique
  const b6 = await cards[6].boundingBox();
  await page.mouse.move(b6.x + 60, b6.y + b6.height - 40);
  await page.mouse.down();
  await new Promise(r => setTimeout(r, 120));
  await page.screenshot({ path: 'shot3-ripple.png' });
  await page.mouse.up();
  await new Promise(r => setTimeout(r, 400));

  // FAVORITAR -> pop da estrela + dock atualizado + toast
  const star = await page.evaluateHandle(() => document.querySelectorAll('.bento .card')[2].querySelector('.star-btn'));
  await star.asElement().click();
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'shot5-fav-toast.png' });

  // MODAL adicionar (via botão no topbar)
  const addBtn = await page.evaluateHandle(() => [...document.querySelectorAll('.btn, button')].find(b => /adicionar|nova/i.test(b.textContent)));
  if (addBtn.asElement()) { await addBtn.asElement().click(); await new Promise(r => setTimeout(r, 650)); await page.screenshot({ path: 'shot6-modal.png' }); await page.keyboard.press('Escape'); }

  // DENSIDADE compacta
  const dens = await page.evaluateHandle(() => [...document.querySelectorAll('button, select, [data-density]')].find(e => /compact|densidade/i.test(e.textContent + (e.getAttribute('title')||''))));
  if (dens.asElement()) { await dens.asElement().click(); await new Promise(r => setTimeout(r, 700)); await page.screenshot({ path: 'shot7-compacto.png' }); }

  console.log('ERROS:', errs.length ? errs : 'NENHUM ✅');
  await browser.close();
})();
