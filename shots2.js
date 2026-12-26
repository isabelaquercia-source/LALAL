const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox','--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:8080/nexus-standalone.html', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1500));

  // Hover real num card
  const cards = await page.$$('.ai-card');
  console.log('cards:', cards.length);
  const box = await cards[3].boundingBox();
  await page.mouse.move(box.x + box.width*0.6, box.y + box.height*0.4, { steps: 15 });
  await new Promise(r => setTimeout(r, 900));
  await page.screenshot({ path: 'shot2-hover.png' });

  // Favoritar (clicar estrela) -> pop + toast
  const star = await page.evaluateHandle((i) => document.querySelectorAll('.ai-card')[i].querySelector('.fav-btn, .star, [data-fav]'), 5);
  const el = star.asElement();
  if (el) { await el.click(); await new Promise(r => setTimeout(r, 350)); await page.screenshot({ path: 'shot3-fav-toast.png' }); }

  // Modal de adicionar — procura botão por texto
  const btns = await page.$$('button, a, .btn, [role="button"]');
  let opened = false;
  for (const b of btns) {
    const t = (await b.evaluate(e => e.textContent.trim())).toLowerCase();
    if ((t.includes('adicionar') || t.includes('+ nova') || t === '+' || t.includes('nova ia')) && !opened) {
      await b.click(); opened = true; break;
    }
  }
  if (!opened) { await page.keyboard.press('KeyN'); } // fallback atalho comum
  await new Promise(r => setTimeout(r, 700));
  await page.screenshot({ path: 'shot5-modal.png' });
  await browser.close();
  console.log('ok');
})();
