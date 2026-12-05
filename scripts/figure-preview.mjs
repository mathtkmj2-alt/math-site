// 도형 그림 미리보기: md 파일의 ```figure 블록을 PNG로 저장해 눈으로 확인합니다.
// 사용: node scripts/figure-preview.mjs <md 파일...> [--out 폴더]
// 결과: <폴더>/<파일이름>-<번호>.png  (기본 폴더: ./figure-preview)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { renderFigure } from '../src/remark-figure.mjs';

const args = process.argv.slice(2);
const oi = args.indexOf('--out');
const outDir = oi >= 0 ? args.splice(oi, 2)[1] : 'figure-preview';
fs.mkdirSync(outDir, { recursive: true });
const css = fs.readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 400, height: 600 }, deviceScaleFactor: 1 });
for (const f of args) {
  const src = fs.readFileSync(f, 'utf8');
  const blocks = [...src.matchAll(/```figure\n([\s\S]*?)```/g)].map(m => m[1]);
  const base = path.basename(f, '.md');
  for (let i = 0; i < blocks.length; i++) {
    let svg;
    try { svg = renderFigure(blocks[i]); } catch (e) { console.log(`${f} #${i}: ${e.message}`); continue; }
    await page.setContent(`<html><head><style>${css}</style></head><body style="padding:8px">${svg}</body></html>`);
    const out = path.join(outDir, `${base}-${i}.png`);
    await (await page.$('figure.fig')).screenshot({ path: out });
    console.log(out);
  }
}
await browser.close();
