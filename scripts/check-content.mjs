// 개념 Markdown 파일 검사: 필수 항목, 수식 오류, 선행 개념 id, 긴 수식 경고
// 사용법: node scripts/check-content.mjs [폴더 또는 파일...]
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import yaml from 'js-yaml';
import { renderFigure } from '../src/remark-figure.mjs';

const ROOT = 'src/content/concepts';
const toc = fs.readFileSync('TOC.md', 'utf8');
const tocIds = new Set([...toc.matchAll(/\(`([a-z0-9-]+)`\)/g)].map(m => m[1]));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.md') ? [path.join(d, e.name)] : []);
const targets = (process.argv.slice(2).length ? process.argv.slice(2) : [ROOT])
  .flatMap(t => fs.statSync(t).isDirectory() ? walk(t) : [t]);
const allIds = new Set(walk(ROOT).map(f => path.relative(ROOT, f).replace(/\.md$/, '')));

let errors = 0, warns = 0;
const err = (f, m) => { errors++; console.log(`ERROR ${f}: ${m}`); };
const warn = (f, m) => { warns++; console.log(`WARN  ${f}: ${m}`); };
const render = (f, tex, display) => {
  try { katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore' }); }
  catch (e) { err(f, `수식 오류: ${e.message.slice(0, 120)} :: ${tex.slice(0, 60)}`); }
};
// 화면 폭 추정: 한글 \text는 넓으므로 가중치
const width = tex => tex.replace(/\\(begin|end)\{[a-z*]+\}|\\\\|&|\\left|\\right|\\quad|\\,|\;/g, '')
  .replace(/\\(dfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, (_, __, a, b) => (a.length > b.length ? a : b))
  .replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}^_]/g, '')
  .split('').reduce((w, c) => w + (/[가-힣]/.test(c) ? 1.8 : 1), 0);

for (const f of targets) {
  const src = fs.readFileSync(f, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { err(f, 'frontmatter 없음'); continue; }
  const [, fm, body0] = m;
  // 도형 그림 블록: 그려지는지 검사하고, 수식 검사에서는 뺌
  for (const fb of body0.matchAll(/```figure\n([\s\S]*?)```/g)) {
    try { renderFigure(fb[1]); } catch (e) { err(f, e.message); }
  }
  const body = body0.replace(/```[\s\S]*?```/g, '');
  try { yaml.load(fm); } catch (e) { err(f, `frontmatter YAML 오류 (콜론 등은 따옴표로 감싸기): ${e.message.split('\n')[0]}`); }
  for (const k of ['title', 'level', 'grade', 'category', 'summary', 'formula', 'order'])
    if (!new RegExp(`^${k}:`, 'm').test(fm)) err(f, `frontmatter에 ${k} 없음`);
  const id = path.relative(ROOT, f).replace(/\.md$/, '');
  if (!tocIds.has(id.split('/').pop())) warn(f, `TOC.md에 없는 id: ${id}`);
  const formula = fm.match(/^formula:\s*'(.*)'\s*$/m);
  if (formula) render(f, formula[1].replace(/''/g, "'"), true);
  else err(f, "formula는 작은따옴표 한 줄로: formula: '...'");
  // 핵심 정리(points): 각 줄의 $...$ 수식 검사, 짝 안 맞는 $ 검사
  let data = {}; try { data = yaml.load(fm) || {}; } catch {}
  // 이름 붙은 공식(formulas): 이름·공식 필수, 수식 검사
  for (const fx of data.formulas || []) {
    if (!fx || typeof fx.name !== 'string' || typeof fx.tex !== 'string') { err(f, 'formulas 항목에는 name과 tex가 필요합니다'); continue; }
    render(f, fx.tex, true);
    for (const m of String(fx.name).matchAll(/\$([^$]+)\$/g)) render(f, m[1], false);
    if (fx.note) for (const m of String(fx.note).matchAll(/\$([^$]+)\$/g)) render(f, m[1], false);
  }
  if (data.figure) { try { renderFigure(String(data.figure)); } catch (e) { err(f, 'figure: ' + e.message); } }
  for (const p of data.points || []) {
    if (typeof p !== 'string') { err(f, 'points 항목은 문자열이어야 합니다'); continue; }
    if ((p.match(/\$/g) || []).length % 2) err(f, `points의 $ 짝이 맞지 않음: ${p.slice(0, 40)}`);
    for (const m of p.matchAll(/\$([^$]+)\$/g)) render(f, m[1], false);
  }
  const pre = fm.match(/^prerequisites:\s*\[(.*)\]/m);
  if (pre) for (const p of pre[1].split(',').map(s => s.trim()).filter(Boolean))
    if (!allIds.has(p)) warn(f, `선행 개념 파일이 아직 없음: ${p}`);
  const blocks = [...body.matchAll(/\$\$\n?([\s\S]*?)\n?\$\$/g)];
  for (const b of blocks) {
    render(f, b[1], true);
    for (const line of b[1].split('\\\\')) if (width(line) > 44) warn(f, `긴 수식(휴대폰에서 잘릴 수 있음): ${line.trim().slice(0, 70)}`);
  }
  const rest = body.replace(/\$\$[\s\S]*?\$\$/g, '');
  for (const i of rest.matchAll(/\$([^$\n]+?)\$/g)) render(f, i[1], false);
  if ((rest.match(/\$/g) || []).length % 2) err(f, '짝이 맞지 않는 $ 가 있음');
}
console.log(`\n${targets.length}개 파일 검사: 오류 ${errors}, 경고 ${warns}`);
process.exit(errors ? 1 : 0);
