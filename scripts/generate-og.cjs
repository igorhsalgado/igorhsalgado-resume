// Gera public/og.png (1200x630), a imagem de compartilhamento (Open Graph/Twitter).
// Uso: npm run og  (precisa do Playwright: npm i -D playwright && npx playwright install chromium)
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require('playwright');

const root = join(__dirname, '..');
const font = (pkg, file) =>
  readFileSync(join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file)).toString('base64');
const inter = font('inter', 'inter-latin-wght-normal.woff2');
const mono = font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2');
const photo = readFileSync(join(root, 'public', 'img', 'avatar.jpg')).toString('base64');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:100 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:Inter;color:#0f172a;background:#fff;
  background-image:radial-gradient(900px 420px at 88% 0%,#eef0ff,transparent 70%);
  display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;font-feature-settings:"cv11","ss01"}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:48px}
.kicker{display:inline-block;font:500 22px Mono;letter-spacing:.04em;text-transform:uppercase;color:#4f46e5;background:#eef0ff;border-radius:999px;padding:10px 20px}
h1{font-size:92px;line-height:1.02;font-weight:650;letter-spacing:-.03em;margin-top:34px}
.role{font:400 28px Mono;color:#526070;margin-top:22px}
img{width:220px;height:220px;border-radius:28px;object-fit:cover;flex-shrink:0}
.bottom{display:flex;justify-content:space-between;align-items:center;border-top:2px solid #e3e8ee;padding-top:28px;font:500 24px Mono;color:#526070}
.mark{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:12px;background:#4f46e5;color:#fff;font:700 22px Inter;margin-right:18px;vertical-align:middle}
.url{color:#4338ca}
</style></head><body>
<div class="top"><div>
  <span class="kicker">Desenvolvedor Fullstack · Prosperi</span>
  <h1>Igor Hermann<br>Salgado</h1>
  <p class="role">.NET · Angular · Java · PostgreSQL</p>
</div><img src="data:image/jpeg;base64,${photo}" alt=""></div>
<div class="bottom"><span><span class="mark">IS</span>Portfólio</span><span class="url">igorhsalgado.github.io/igorhsalgado-resume</span></div>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, 'public', 'og.png') });
  await browser.close();
  console.log('public/og.png gerado');
})();
