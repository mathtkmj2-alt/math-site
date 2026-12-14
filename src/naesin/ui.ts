// 계산기 화면용 도우미 (브라우저에서 실행). 결과는 화면에만 그리고 어디에도 저장하거나 보내지 않습니다.
import { DISCLAIMER, gradeRanges } from './rules';

export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** 입력란 값을 숫자로. 비어 있으면 NaN */
export const num = (el: HTMLInputElement | null) => (el && el.value.trim() !== '' ? Number(el.value) : NaN);

export const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 결과 바로 아래에 붙는 안내 */
export const disclaimer = () => `<p class="calc-disclaimer">${DISCLAIMER}</p>`;

/** 안내·오류 문장만 보여 줄 때 */
export const message = (text: string) => `<p class="calc-message">${esc(text)}</p>`;

/** 석차 범위 글: "3~10등" / 한 명이면 "3등" / 없으면 "해당 없음" */
export const rankRangeText = (from: number, to: number) =>
  from > to ? '해당 없음' : from === to ? `${from}등` : `${from}~${to}등`;

/** 수강자 수 n의 등급별 석차 범위 표. highlight 등급의 줄을 강조 */
export const rangeTable = (n: number, highlight = 0) => {
  const rows = gradeRanges(n).map(r => `<tr${r.grade === highlight ? ' class="hit"' : ''}>
    <td>${r.grade}등급</td><td>${r.pct}%</td><td>${r.cumCount}명</td><td>${rankRangeText(r.from, r.to)}</td><td>${r.size}명</td></tr>`).join('');
  return `<div class="table-wrap"><table class="calc-table"><thead><tr><th>등급</th><th>누적비율</th><th>누적인원</th><th>석차 범위</th><th>인원</th></tr></thead><tbody>${rows}</tbody></table></div>`;
};

/** 숫자를 소수 자리에 맞춰 글로 (불필요한 0은 그대로 둠) */
export const fixed = (x: number, digits: number) => x.toFixed(digits);
