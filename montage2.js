const sharp = require('sharp');
(async () => {
  const files = ['shot1-dashboard.png','shot2-hover.png','shot3-ripple.png','shot4-cmdk.png','shot6-scroll.png','shot7-filtro.png'];
  const W = 1080;
  const resized = [];
  for (const f of files) resized.push(await sharp(f).resize(W).toBuffer({resolveWithObject:true}));
  const gap = 16, header = 90;
  const totalH = header + resized.reduce((a,r)=>a+r.info.height,0) + gap*(resized.length+1);
  const svg = `<svg width="${W}" height="${totalH}"><rect width="100%" height="100%" fill="#0a0a0f"/><text x="24" y="52" font-family="sans-serif" font-size="30" font-weight="bold" fill="#fff">NEXUS ⚡ AI LAUNCHER — rodando de verdade</text><text x="24" y="78" font-family="sans-serif" font-size="15" fill="#8b8bf5">capturas ao vivo do browser · 34 cards · zero erros JS</text></svg>`;
  let y = header + gap;
  const composite = [{input: Buffer.from(svg), top:0,left:0}];
  for (const r of resized) { composite.push({input:r.data, top:y, left:0}); y += r.info.height + gap; }
  await sharp({create:{width:W,height:totalH,channels:3,background:'#0a0a0f'}}).composite(composite).jpeg({quality:82}).toFile('MONTAGEM-FUNCIONANDO.jpg');
  console.log('ok', totalH);
})();
