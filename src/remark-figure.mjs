// ```figure 코드 블록을 도형 그림(SVG)으로 바꾸는 remark 플러그인
// 문법은 docs/WRITING_GUIDE.md의 '도형 그림' 절 참고.
// 좌표는 수학 좌표(오른쪽이 x+, 위쪽이 y+)로 적고, 그림 크기에 맞게 자동으로 확대·축소합니다.

const DIRS = {
  n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0],
  ne: [0.75, -0.75], nw: [-0.75, -0.75], se: [0.75, 0.75], sw: [-0.75, 0.75],
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r1 = (x) => Math.round(x * 10) / 10;

// 한 줄을 낱말로 나누되 "따옴표 안"은 한 덩어리로
function tokens(line) {
  const out = [];
  const re = /"([^"]*)"|(\S+)/g;
  let m;
  while ((m = re.exec(line))) out.push(m[1] !== undefined ? { q: m[1] } : m[2]);
  return out;
}

// 수학 이름처럼 보이는 글자(A, B', H_1, x)는 기울여 씀
function labelSvg(text, x, y, anchor = 'middle', cls = 'fig-label') {
  const t = String(text);
  const italic = /^[A-Za-z](?:'{1,2}|_?\d)?$/.test(t);
  let body = esc(t);
  const sub = t.match(/^([A-Za-z])_?(\d)$/);
  if (sub) body = `${esc(sub[1])}<tspan font-size="70%" dy="3">${sub[2]}</tspan>`;
  return `<text class="${cls}${italic ? ' it' : ''}" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}" dominant-baseline="central">${body}</text>`;
}

export function renderFigure(src) {
  const pts = {};
  const cmds = [];
  let W = 260, H = 200, caption = '';
  for (const raw of src.split('\n')) {
    const line = raw.replace(/\s+#.*$/, '').trim();
    if (!line || line.startsWith('#')) continue;
    const tk = tokens(line);
    const op = tk[0];
    if (op === 'point') {
      // point A 0 3 [n|s|e|w|ne|nw|se|sw|-] [dot] ["다른 이름"]
      const [, name, x, y, ...rest] = tk;
      const p = { x: +x, y: +y, pos: null, dot: false, text: name };
      for (const r of rest) {
        if (typeof r === 'object') p.text = r.q;
        else if (r === 'dot') p.dot = true;
        else p.pos = r;
      }
      if (Number.isNaN(p.x) || Number.isNaN(p.y)) throw new Error(`figure: 좌표 오류 "${line}"`);
      pts[name] = p;
    } else if (op === 'size') { W = +tk[1]; H = +(tk[2] ?? tk[1]); }
    else if (op === 'caption') caption = line.slice(8).trim().replace(/^"|"$/g, '');
    else cmds.push(tk);
  }
  const P = (n) => { if (!pts[n]) throw new Error(`figure: 정의되지 않은 점 "${n}"`); return pts[n]; };
  const pair = (s) => { const [a, b] = String(s).split('-'); return [P(a), P(b)]; };
  const chain = (s) => String(s).split('-').map(P);

  // 범위: 점 + 원
  let xs = Object.values(pts).map(p => p.x), ys = Object.values(pts).map(p => p.y);
  for (const c of cmds) if (c[0] === 'circle') {
    const o = P(c[1]); const r = c[2] === 'through' ? Math.hypot(P(c[3]).x - o.x, P(c[3]).y - o.y) : +c[2];
    xs.push(o.x - r, o.x + r); ys.push(o.y - r, o.y + r);
  }
  // 좌표축·포물선도 범위에 넣음
  const num = (c) => c.filter(x => typeof x === 'string' && /^-?[\d.]+$/.test(x)).map(Number);
  const parab = (a, p, q) => (x) => a * (x - p) ** 2 + q;
  for (const c of cmds) {
    if (c[0] === 'axes') { const [x0, x1, y0, y1] = num(c); xs.push(x0, x1); ys.push(y0, y1); }
    if (c[0] === 'parabola') {
      const [a, p, q, x0, x1] = num(c); const f = parab(a, p, q);
      xs.push(x0, x1); ys.push(f(x0), f(x1)); if (p > x0 && p < x1) ys.push(q);
    }
  }
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const pad = 26;
  const k = Math.min((W - 2 * pad) / Math.max(maxX - minX, 1e-9), (H - 2 * pad) / Math.max(maxY - minY, 1e-9));
  const w = (maxX - minX) * k + 2 * pad, h = (maxY - minY) * k + 2 * pad;
  for (const p of Object.values(pts)) { p.X = pad + (p.x - minX) * k; p.Y = pad + (maxY - p.y) * k; }
  const cx = Object.values(pts).reduce((s, p) => s + p.X, 0) / Object.keys(pts).length;
  const cy = Object.values(pts).reduce((s, p) => s + p.Y, 0) / Object.keys(pts).length;

  const fills = [], lines = [], marks = [], labels = [];
  const unit = (dx, dy) => { const l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  // 선분 옆 글자 위치: 그림 중심에서 먼 쪽
  const sideOffset = (a, b, d, toward) => {
    const mx = (a.X + b.X) / 2, my = (a.Y + b.Y) / 2;
    let [nx, ny] = unit(-(b.Y - a.Y), b.X - a.X);
    const ref = toward ?? [cx, cy];
    if ((ref[0] - mx) * nx + (ref[1] - my) * ny > 0) { nx = -nx; ny = -ny; }
    return [mx + nx * d, my + ny * d, nx, ny];
  };

  // 같은 길이 눈금이 있는 변: 평행 표시를 가운데에서 비켜 그림
  const ticked = new Set();
  for (const c of cmds) if (c[0] === 'ticks') for (const sg of c.slice(2)) { const [x, y] = String(sg).split('-'); ticked.add(`${x}-${y}`); ticked.add(`${y}-${x}`); }
  for (const c of cmds) {
    const [op, ...a] = c;
    const opts = a.filter(x => typeof x === 'string');
    const q = a.find(x => typeof x === 'object')?.q;
    switch (op) {
      case 'seg': case 'dash': case 'thick':
        for (const s of opts) {
          const [p1, p2] = pair(s);
          lines.push(`<line class="fig-line${op === 'dash' ? ' dash' : ''}${op === 'thick' ? ' thick' : ''}" x1="${r1(p1.X)}" y1="${r1(p1.Y)}" x2="${r1(p2.X)}" y2="${r1(p2.Y)}"/>`);
        }
        break;
      case 'poly': case 'polydash':
        for (const s of opts) {
          const ps = chain(s);
          lines.push(`<polygon class="fig-line${op === 'polydash' ? ' dash' : ''}" points="${ps.map(p => `${r1(p.X)},${r1(p.Y)}`).join(' ')}"/>`);
        }
        break;
      case 'line': {
        // 양쪽으로 늘린 직선: line A-B [늘릴 비율]
        const [p1, p2] = pair(opts[0]); const ext = +(opts[1] ?? 0.25);
        const dx = p2.X - p1.X, dy = p2.Y - p1.Y;
        lines.push(`<line class="fig-line" x1="${r1(p1.X - dx * ext)}" y1="${r1(p1.Y - dy * ext)}" x2="${r1(p2.X + dx * ext)}" y2="${r1(p2.Y + dy * ext)}"/>`);
        break;
      }
      case 'fill': {
        const ps = chain(opts[0]); const tone = opts[1] ?? '1';
        fills.push(`<polygon class="fig-fill f${esc(tone)}" points="${ps.map(p => `${r1(p.X)},${r1(p.Y)}`).join(' ')}"/>`);
        break;
      }
      case 'circle': {
        const o = P(a[0]); const r = a[1] === 'through' ? Math.hypot(P(a[2]).x - o.x, P(a[2]).y - o.y) : +a[1];
        const cls = (opts.includes('dash') ? ' dash' : '') + (opts.includes('solid') ? ' solid' : '');
        lines.push(`<circle class="fig-line${cls}" cx="${r1(o.X)}" cy="${r1(o.Y)}" r="${r1(r * k)}"/>`);
        break;
      }
      case 'ticks': {
        // ticks 2 B-D D-C : 같은 길이 표시(눈금 개수)
        const n = +opts[0];
        for (const s of opts.slice(1)) {
          const [p1, p2] = pair(s);
          const [ux, uy] = unit(p2.X - p1.X, p2.Y - p1.Y); const [nx, ny] = [-uy, ux];
          const mx = (p1.X + p2.X) / 2, my = (p1.Y + p2.Y) / 2;
          for (let i = 0; i < n; i++) {
            const o = (i - (n - 1) / 2) * 4;
            const x = mx + ux * o, y = my + uy * o;
            marks.push(`<line class="fig-mark" x1="${r1(x - nx * 5)}" y1="${r1(y - ny * 5)}" x2="${r1(x + nx * 5)}" y2="${r1(y + ny * 5)}"/>`);
          }
        }
        break;
      }
      case 'para': {
        // para A-D B-C [개수] : 평행 표시(변 가운데에 비스듬한 사선, 기본 두 줄)
        const n = opts.find(x => /^\d+$/.test(x)) ? +opts.find(x => /^\d+$/.test(x)) : 2;
        for (const s of opts.filter(x => x.includes('-'))) {
          const [p1, p2] = pair(s);
          const [ux, uy] = unit(p2.X - p1.X, p2.Y - p1.Y); const [nx, ny] = [-uy, ux];
          const t = ticked.has(s) ? 0.3 : 0.5;
          const mx = p1.X + (p2.X - p1.X) * t, my = p1.Y + (p2.Y - p1.Y) * t;
          // 선분에 대해 약 60° 기울어진 짧은 사선
          const dx = ux * 3 + nx * 5.2, dy = uy * 3 + ny * 5.2;
          for (let i = 0; i < n; i++) {
            const o = (i - (n - 1) / 2) * 5;
            const x = mx + ux * o, y = my + uy * o;
            marks.push(`<line class="fig-mark" x1="${r1(x - dx)}" y1="${r1(y - dy)}" x2="${r1(x + dx)}" y2="${r1(y + dy)}"/>`);
          }
        }
        break;
      }
      case 'right': {
        // right A H B : 꼭짓점 H의 직각 표시
        const [A, V, B] = opts.map(P); const s = 9;
        const [ax, ay] = unit(A.X - V.X, A.Y - V.Y), [bx, by] = unit(B.X - V.X, B.Y - V.Y);
        marks.push(`<polyline class="fig-mark" points="${r1(V.X + ax * s)},${r1(V.Y + ay * s)} ${r1(V.X + ax * s + bx * s)},${r1(V.Y + ay * s + by * s)} ${r1(V.X + bx * s)},${r1(V.Y + by * s)}"/>`);
        break;
      }
      case 'angle': {
        // angle A V B [호 개수] ["글자"] : 꼭짓점 V에서 VA→VB 사이 각
        const [A, V, B] = opts.slice(0, 3).map(P); const n = +(opts[3] ?? 1);
        let a1 = Math.atan2(A.Y - V.Y, A.X - V.X), a2 = Math.atan2(B.Y - V.Y, B.X - V.X);
        let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
        const sweep = d > 0 ? 1 : 0;
        for (let i = 0; i < n; i++) {
          const r = 15 + i * 4;
          marks.push(`<path class="fig-mark" d="M ${r1(V.X + r * Math.cos(a1))} ${r1(V.Y + r * Math.sin(a1))} A ${r} ${r} 0 0 ${sweep} ${r1(V.X + r * Math.cos(a1 + d))} ${r1(V.Y + r * Math.sin(a1 + d))}"/>`);
        }
        if (q) { const m = a1 + d / 2, r = 15 + (n - 1) * 4 + 12; labels.push(labelSvg(q, V.X + r * Math.cos(m), V.Y + r * Math.sin(m), 'middle', 'fig-note')); }
        break;
      }
      case 'label': {
        // label B-C "12" [in] : 선분 옆 글자 (기본은 그림 바깥쪽)
        const [p1, p2] = pair(opts[0]);
        const inside = opts.includes('in');
        let [x, y] = sideOffset(p1, p2, 11);
        if (inside) { const [ox, oy] = sideOffset(p1, p2, 11); x = 2 * ((p1.X + p2.X) / 2) - ox; y = 2 * ((p1.Y + p2.Y) / 2) - oy; }
        labels.push(labelSvg(q ?? '', x, y, 'middle', 'fig-note'));
        break;
      }
      case 'axes': {
        // axes x0 x1 y0 y1 [noO] : x축·y축(화살표), 원점 O, 축 이름 x·y
        const [x0, x1, y0, y1] = num(c);
        const X = (x) => pad + (x - minX) * k, Y = (y) => pad + (maxY - y) * k;
        const arrow = (x, y, dx, dy) => `<polyline class="fig-line" points="${r1(x - dx * 6 - dy * 3.5)},${r1(y - dy * 6 + dx * 3.5)} ${r1(x)},${r1(y)} ${r1(x - dx * 6 + dy * 3.5)},${r1(y - dy * 6 - dx * 3.5)}"/>`;
        lines.push(`<line class="fig-line axis" x1="${r1(X(x0))}" y1="${r1(Y(0))}" x2="${r1(X(x1))}" y2="${r1(Y(0))}"/>`, arrow(X(x1), Y(0), 1, 0));
        lines.push(`<line class="fig-line axis" x1="${r1(X(0))}" y1="${r1(Y(y0))}" x2="${r1(X(0))}" y2="${r1(Y(y1))}"/>`, arrow(X(0), Y(y1), 0, -1));
        labels.push(labelSvg('x', X(x1) + 2, Y(0) + 12), labelSvg('y', X(0) + 11, Y(y1) + 2));
        if (!opts.includes('noO')) labels.push(labelSvg('O', X(0) - 10, Y(0) + 11));
        break;
      }
      case 'parabola': {
        // parabola a p q x0 x1 [dash] ["글자"] : y = a(x-p)^2 + q 를 x0부터 x1까지
        const [pa, pp, pq, x0, x1] = num(c); const f = parab(pa, pp, pq);
        const X = (x) => pad + (x - minX) * k, Y = (y) => pad + (maxY - y) * k;
        const xm = (x0 + x1) / 2, ym = f(x0) + 2 * pa * (x0 - pp) * (xm - x0); // 2차 베지에 조절점(정확한 포물선)
        lines.push(`<path class="fig-line curve${opts.includes('dash') ? ' dash' : ''}" d="M ${r1(X(x0))} ${r1(Y(f(x0)))} Q ${r1(X(xm))} ${r1(Y(ym))} ${r1(X(x1))} ${r1(Y(f(x1)))}"/>`);
        if (q) { const xe = x1, ye = f(x1); labels.push(labelSvg(q, X(xe) + 4, Y(ye) - 10, 'start', 'fig-note')); }
        break;
      }
      case 'text': {
        // text 1.5 2 "글자" : 좌표 위치에 글자
        const X = pad + (+opts[0] - minX) * k, Y = pad + (maxY - +opts[1]) * k;
        labels.push(labelSvg(q ?? '', X, Y, 'middle', 'fig-note'));
        break;
      }
      default:
        throw new Error(`figure: 알 수 없는 명령 "${op}"`);
    }
  }
  for (const [name, p] of Object.entries(pts)) {
    if (p.dot) marks.push(`<circle class="fig-dot" cx="${r1(p.X)}" cy="${r1(p.Y)}" r="2.6"/>`);
    if (p.pos === '-') continue;
    let [dx, dy] = p.pos && DIRS[p.pos] ? DIRS[p.pos] : unit(p.X - cx, p.Y - cy);
    if (!p.pos && Math.hypot(p.X - cx, p.Y - cy) < 1) [dx, dy] = DIRS.n;
    labels.push(labelSvg(p.text, p.X + dx * 13, p.Y + dy * 13));
  }
  const aria = caption || '도형 그림';
  return `<figure class="fig"><svg viewBox="0 0 ${r1(w)} ${r1(h)}" width="${r1(w)}" height="${r1(h)}" role="img" aria-label="${esc(aria)}">${fills.join('')}${lines.join('')}${marks.join('')}${labels.join('')}</svg>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
}

export default function remarkFigure() {
  return (tree, file) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((ch) => {
        if (ch.type === 'code' && ch.lang === 'figure') {
          try { return { type: 'html', value: renderFigure(ch.value) }; }
          catch (e) { throw new Error(`${file?.path ?? ''}: ${e.message}`); }
        }
        walk(ch);
        return ch;
      });
    };
    walk(tree);
  };
}
