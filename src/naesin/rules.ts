// 내신 계산: 2022 개정 교육과정(2025학년도 고1부터) 성적 규칙의 숫자를 모두 여기 모아 둡니다.
// 규칙이 바뀌면 이 파일의 상수만 고치면 계산기와 설명 쪽이 함께 바뀝니다.
// 계산은 모두 방문자 브라우저에서 하며, 입력한 성적은 저장하거나 보내지 않습니다.

/** 적용 시작: 2025학년도 고1, 고1~3 전 학년 적용 */
export const START_YEAR = 2025;
export const ALL_GRADES_YEAR = 2027;

/** 5등급제 석차등급 누적비율(%). 인덱스 0이 1등급 */
export const FIVE_GRADE_CUM = [10, 34, 66, 90, 100] as const;

/** 9등급제 석차등급 누적비율(%) — 참고 환산용 */
export const NINE_GRADE_CUM = [4, 11, 23, 40, 60, 77, 89, 96, 100] as const;

/** 이 인원 이하인 과목은 학교에 따라 등급 대신 '·'으로 적을 수 있음 */
export const SMALL_CLASS_MAX = 5;

/** 성취도 기준. min은 성취율(%) 이상. below는 마지막 기준 미만일 때 */
export type AchievementType = 'common' | 'elective' | 'scienceLab' | 'peArts';
export interface AchievementRule {
  label: string;
  levels: { grade: string; min: number }[];
  below: { grade: string | null; message: string };
}
export const ACHIEVEMENT: Record<AchievementType, AchievementRule> = {
  common: {
    label: '공통과목',
    levels: [{ grade: 'A', min: 90 }, { grade: 'B', min: 80 }, { grade: 'C', min: 70 }, { grade: 'D', min: 60 }, { grade: 'E', min: 40 }],
    below: { grade: null, message: '최소 성취수준 보장지도 대상(이수하면 E)' },
  },
  elective: {
    label: '선택과목',
    levels: [{ grade: 'A', min: 90 }, { grade: 'B', min: 80 }, { grade: 'C', min: 70 }, { grade: 'D', min: 60 }],
    below: { grade: 'E', message: '' },
  },
  scienceLab: {
    label: '과학탐구실험',
    levels: [{ grade: 'A', min: 80 }, { grade: 'B', min: 60 }, { grade: 'C', min: 40 }],
    below: { grade: null, message: '이 규칙에 40% 미만의 기준이 없으니 학교 학업성적관리규정을 확인하세요' },
  },
  peArts: {
    label: '체육·예술',
    levels: [{ grade: 'A', min: 80 }, { grade: 'B', min: 60 }],
    below: { grade: 'C', message: '' },
  },
};
export const ACHIEVEMENT_TYPES = Object.keys(ACHIEVEMENT) as AchievementType[];

/** 석차등급이 나오지 않는 과목 */
export const NO_RANK_SUBJECTS = [
  { name: '사회·과학 융합선택 과목', record: '성취도(A~E)만 적음' },
  { name: '과학탐구실험', record: '성취도(A~C)만 적음' },
  { name: '체육·예술 과목', record: '성취도(A~C)만 적음' },
  { name: '교양 과목', record: '이수 여부(P)만 적음' },
] as const;

export const DISCLAIMER = '학교 학업성적관리규정에 따라 다를 수 있는 참고값입니다.';
export const PRIVACY_NOTE = '입력한 성적은 저장하지 않습니다. 계산은 이 기기의 브라우저 안에서만 이루어집니다.';
export const CONVERT_NOTICE = '공식 환산표가 없어 석차백분율로 본 참고값입니다';

// ---------------------------------------------------------------------------
// 계산 함수 (모두 정수로 계산해 소수 오차가 없게 함)

/** 수강자 수 × 누적비율을 반올림(0.5는 올림)한 누적인원 */
export const cumCount = (n: number, pct: number) => Math.floor((n * pct + 50) / 100);

/** 1~5등급 누적인원 */
export const cumCounts = (n: number, cum: readonly number[] = FIVE_GRADE_CUM) => cum.map(p => cumCount(n, p));

/** 등급별 석차 범위. from > to이면 그 등급은 나오지 않음 */
export const gradeRanges = (n: number, cum: readonly number[] = FIVE_GRADE_CUM) => {
  const counts = cumCounts(n, cum);
  return counts.map((to, i) => {
    const from = (i === 0 ? 0 : counts[i - 1]) + 1;
    return { grade: i + 1, pct: cum[i], cumCount: to, from, to, size: Math.max(0, to - from + 1) };
  });
};

/** 석차 하나(동점 없음)의 등급 */
export const gradeOfRank = (n: number, rank: number) => cumCounts(n).findIndex(c => rank <= c) + 1;

export interface RankResult {
  grade: number;
  midRank: number;         // 중간석차
  midPct: number;          // 중간석차 백분율
  crossesBoundary: boolean; // 동점자가 등급 경계에 걸렸는지
  firstGrade: number;      // 동점자 중 가장 높은 석차의 등급
  lastGrade: number;       // 동점자 중 가장 낮은 석차의 등급
}

/** 석차등급: 수강자 수 n, 석차 rank, 동점자 수 ties(자기 포함) */
export const rankGrade = (n: number, rank: number, ties = 1): RankResult => {
  const last = rank + ties - 1;
  const firstGrade = gradeOfRank(n, rank), lastGrade = gradeOfRank(n, last);
  const midRank = rank + (ties - 1) / 2;
  const midPct = (midRank / n) * 100;
  if (firstGrade === lastGrade) return { grade: firstGrade, midRank, midPct, crossesBoundary: false, firstGrade, lastGrade };
  // 중간석차 백분율 ≤ 누적비율인 가장 높은 등급. (2·석차 + 동점자 − 1)·100 ≤ 2·n·누적비율 로 정수 비교
  const twice = (2 * rank + ties - 1) * 100;
  const grade = FIVE_GRADE_CUM.findIndex(p => twice <= 2 * n * p) + 1;
  return { grade, midRank, midPct, crossesBoundary: true, firstGrade, lastGrade };
};

/** 입력 검사: 문제가 있으면 안내 문장, 없으면 null */
export const checkRankInput = (n: number, rank: number, ties: number): string | null => {
  if (!Number.isInteger(n) || n < 1) return '수강자 수를 1 이상의 자연수로 넣어 주세요.';
  if (!Number.isInteger(rank) || rank < 1) return '석차를 1 이상의 자연수로 넣어 주세요.';
  if (!Number.isInteger(ties) || ties < 1) return '동점자 수를 1 이상의 자연수로 넣어 주세요. 동점자가 없으면 1입니다.';
  if (rank > n) return '석차가 수강자 수보다 클 수 없습니다.';
  if (rank + ties - 1 > n) return `석차 ${rank}부터 동점자 ${ties}명이면 수강자 수(${n}명)를 넘습니다.`;
  return null;
};

/** 소수 자리 반올림(0.5는 올림). 부동소수 오차를 줄이려 작은 값을 더함 */
export const roundHalfUp = (x: number, digits: number) => {
  const f = 10 ** digits;
  return Math.round(x * f + 1e-9 * Math.sign(x)) / f;
};

/** 성취도: 성취율(%)에 해당하는 성취도와 안내 */
export const achievementOf = (type: AchievementType, rate: number) => {
  const rule = ACHIEVEMENT[type];
  const hit = rule.levels.find(l => rate >= l.min);
  if (hit) return { grade: hit.grade, message: '' };
  return { grade: rule.below.grade, message: rule.below.message };
};

/** 성취도 기준을 "A 90% 이상" 같은 글로 */
export const achievementTable = (type: AchievementType) => {
  const { levels, below } = ACHIEVEMENT[type];
  const rows = levels.map((l, i) => ({
    grade: l.grade,
    range: i === 0 ? `${l.min}% 이상` : `${l.min}% 이상 ~ ${levels[i - 1].min}% 미만`,
  }));
  const lastMin = levels[levels.length - 1].min;
  rows.push({ grade: below.grade ?? '—', range: `${lastMin}% 미만${below.message ? ` (${below.message})` : ''}` });
  return rows;
};

/** 백분율 구간 (lo, hi] — 상위 lo% 초과 hi% 이하 */
export const pctRange = (cum: readonly number[], grade: number) => ({ lo: grade === 1 ? 0 : cum[grade - 2], hi: cum[grade - 1] });

/** 한 등급제의 등급 구간과 겹치는 다른 등급제의 등급들 */
export const overlapGrades = (fromCum: readonly number[], toCum: readonly number[], grade: number) => {
  const { lo, hi } = pctRange(fromCum, grade);
  return toCum.map((_, i) => ({ grade: i + 1, ...pctRange(toCum, i + 1) }))
    .filter(r => Math.min(hi, r.hi) > Math.max(lo, r.lo))
    .map(r => ({ grade: r.grade, lo: Math.max(lo, r.lo), hi: Math.min(hi, r.hi), range: r }));
};
