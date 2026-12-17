// 중학교 고입 내신(고등학교 입학전형용 내신성적) 계산 규칙.
// 각 시·도 교육청이 공개한 2027학년도(현재 중3, 2027년 3월 고교 입학) 원문 지침에서 확인한 숫자만 넣었습니다.
// 지침이 바뀌면 이 파일의 숫자만 고치면 됩니다. 계산은 모두 방문자 브라우저에서 하며, 입력값은 저장하거나 보내지 않습니다.

export const ADMISSION_YEAR = '2027학년도';

/** 소수 자리 반올림(0.5는 올림) */
export const round = (x: number, digits: number) => {
  const f = 10 ** digits;
  return Math.round(x * f + 1e-9 * Math.sign(x)) / f;
};

// ── 입력 형식 ────────────────────────────────────────────────
/** 한 학기 입력: 일반교과 성취도별 과목 수(A~E), 일반교과 원점수 평균, 체육·예술 성취도별 과목 수(A~C) */
export interface SemesterInput {
  on: boolean;          // 성적이 있는 학기인지(자유학기 등은 false)
  gen: number[];        // [A, B, C, D, E] 과목 수
  rawAvg: number;       // 일반교과 원점수 평균 (원점수를 쓰는 지역만)
  pe: number[];         // [A, B, C] 과목 수
}
export interface YearAttendance { absent: number; late: number } // 미인정 결석 일수, 미인정 지각·조퇴·결과 횟수 합
export interface MiddleInput {
  sem: Record<string, SemesterInput>;
  att: Record<number, YearAttendance>;
  svc: Record<number, number>;   // 학년별 봉사 시간 (경기는 1학년 칸에 3년 합계)
  extra: Record<string, number>; // 지역별 추가 항목
  pct?: Record<string, number | null>;   // 학기별 석차백분율(%) — 충북. 빈칸은 null
  rank?: { rank: number; total: number }; // 전 학년 교과 석차와 3학년 재적 수 — 전남·경북
}
export interface Part { label: string; score: number; max: number; note?: string }
export interface Result { parts: Part[]; total: number; max: number; warnings: string[] }

export interface ExtraField { id: string; label: string; min: number; max: number; step: number; value: number; hint?: string }
export interface Semester { key: string; label: string }
export interface Region {
  slug: string;
  name: string;           // 경기도
  office?: string;        // 지침을 낸 교육청 이름 (없으면 name + '교육청')
  notice?: string;        // 지역 이름·적용 범위에 대한 따로 알릴 설명
  total: number;          // 만점
  source: { title: string; url: string; publisher: string };
  scope: string;          // 어떤 학교 입학전형에 쓰이는지
  /** 교과 입력 방식: counts = 성취도별 과목 수(기본), semPct = 학기별 석차백분율, rank = 전 학년 석차와 3학년 학생 수 */
  grades?: 'counts' | 'semPct' | 'rank';
  semesters: Semester[];  // 입력받는 학기
  optionalSemesters: boolean; // 학기별로 '성적 없음'을 고를 수 있는지
  usesRaw: boolean;       // 일반교과 원점수를 쓰는지
  service: 'total' | 'perYear' | 'none';
  serviceLabel?: string;
  extrasTitle: string;    // 가산점 칸 제목
  extras: ExtraField[];
  summary: { label: string; value: string }[]; // 영역별 배점 표
  notes: string[];        // 지침에서 옮긴 주의 사항
  /** 이 점수가 실제 선발에 어떻게 쓰이는지 — 각 시·도 입학전형 기본계획 원문에서 확인한 내용 */
  selection: string[];
  compute: (input: MiddleInput) => Result;
}

// ── 공통 도우미 ──────────────────────────────────────────────
const ACH5 = [5, 4, 3, 2, 1];   // 일반교과 A~E 환산점
const ACH3 = [5, 4, 3];         // 체육·예술 A~C 환산점 (강원·경남·제주)
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
const genCount = (s: SemesterInput) => sum(s.gen);
const genAchSum = (s: SemesterInput) => s.gen.reduce((t, n, i) => t + n * ACH5[i], 0);
const peCount = (s: SemesterInput) => sum(s.pe);
const peAchSum = (s: SemesterInput) => s.pe.reduce((t, n, i) => t + n * ACH3[i], 0);
/** 학년별 출결에 쓰는 결석 일수: 미인정 결석 + 미인정 지각·조퇴·결과 3회당 1일(3회 미만 버림) */
export const absentDays = (a: YearAttendance) => Math.max(0, Math.floor(a.absent)) + Math.floor(Math.max(0, a.late) / 3);
const YEARS = [1, 2, 3];
const sem = (key: string, label: string): Semester => ({ key, label });
const SEM_ALL = [sem('1-1', '1학년 1학기'), sem('1-2', '1학년 2학기'), sem('2-1', '2학년 1학기'), sem('2-2', '2학년 2학기'), sem('3-1', '3학년 1학기'), sem('3-2', '3학년 2학기')];
const pick = (...keys: string[]) => SEM_ALL.filter(s => keys.includes(s.key));

// ── 경기도 ───────────────────────────────────────────────────
// 원문: 2027학년도 경기도 고등학교 입학 내신성적 반영지침(2026. 3., 경기도교육청 중등교육과)
const GG_GEN: Record<string, [number, number, number]> = { // [기본점수, 성취도 평균 배수, 원점수 평균 배수]
  '1-2': [4, 0.8, 0.04], '2-1': [8, 1.6, 0.08], '2-2': [8, 1.6, 0.08], '3-1': [10, 2, 0.1], '3-2': [10, 2, 0.1],
};
const GG_ATT_MAX: Record<number, number> = { 1: 6, 2: 7, 3: 7 };
const GG_ATT_RATIO = [100, 90, 80, 70, 60, 50, 40]; // 결석 0~5일, 6일 이상
export const gyeonggi: Region = {
  slug: 'gyeonggi', name: '경기도', total: 200,
  source: { title: '2027학년도 경기도 고등학교 입학 내신성적 반영지침', url: 'https://www.goe.go.kr/resource/goe/na/bbs_2425/2026/03/79d6624f-b19f-4c8b-a2e8-a78345acbd92.pdf', publisher: '경기도교육청 (2026. 3.)' },
  scope: '경기도 내 일반고(자율형공립고 포함)와 특성화고 추천입학제에 적용됩니다. 평준화 지역과 비평준화 지역 모두 이 점수를 씁니다.',
  semesters: pick('1-2', '2-1', '2-2', '3-1', '3-2'), optionalSemesters: false, usesRaw: true,
  service: 'total', serviceLabel: '1~3학년 봉사활동 시간 합계', extrasTitle: '학교활동',
  extras: [
    { id: 'award', label: '교내 수상 인정 학기 수', min: 0, max: 6, step: 1, value: 0, hint: '교내 대회상·행동발달 표창. 한 학기에 1개만 인정, 1개당 0.5점. 4인 이상 단체(공동) 수상은 인정하지 않음' },
    { id: 'officer', label: '자치회 임원 활동 개월 수', min: 0, max: 30, step: 1, value: 0, hint: '전교·학년 회장·부회장, 학급 회장·부회장. 월 0.1점 (15일 이상이면 1개월)' },
  ],
  summary: [
    { label: '일반교과 (1학년 2학기 12점, 2학년 48점, 3학년 60점)', value: '120점' },
    { label: '체육·예술 교과', value: '30점' },
    { label: '출결 (1학년 6점, 2·3학년 각 7점)', value: '20점' },
    { label: '봉사활동 (3년간 15시간 이상 만점)', value: '20점' },
    { label: '학교활동 (기본 8점 + 수상·임원 최대 2점)', value: '10점' },
  ],
  selection: [
    '경기도 일반고(자율형 공립고 포함)는 평준화지역과 비평준화지역 모두 <strong>이 200점 총점으로 선발</strong>합니다.',
    '평준화지역(수원, 성남, 안양권, 부천, 고양, 광명, 안산, 의정부, 용인)은 학군별 모집 정원만큼 내신성적순으로 선발한 다음, 지망 순위를 반영해 추첨으로 학교를 배정합니다.',
    '비평준화지역 일반고는 학교마다 지원자를 내신성적으로 선발합니다. 평준화지역 안이라도 교육감 배정을 하지 않는 일반고는 비평준화지역 일반고와 같은 방법으로 선발합니다.',
    '근거: 2027학년도 경기도 고등학교 입학전형 기본계획(경기도교육청).',
  ],
  notes: [
    '자유학기제 시행 학기의 교과 성적은 반영하지 않습니다. 재취학·편입학 등으로 한 학기 성적이 전혀 없으면 같은 학년의 다른 학기 성적으로 대체합니다(1학년 2학기는 2학년 1학기로). 이런 경우에는 대체할 학기 성적을 그 칸에 넣으세요.',
    '학기별 점수는 소수 넷째 자리에서 반올림해 셋째 자리까지 구합니다.',
    '원점수는 있으나 성취도가 없는 과목은 원점수로 성취도를 정합니다(90점 이상 A, 80점 이상 B, 70점 이상 C, 60점 이상 D, 60점 미만 E).',
    '동점자는 교과 총점(150점), 일반교과 총점(120점), 그다음 3학년 2학기 → 3학년 1학기 → 2학년 2학기 → 2학년 1학기 → 1학년 2학기 일반교과 성적 순으로 사정합니다.',
    '봉사활동·학교활동(수상·임원)·출결은 3학년 10월 말까지 기록만 반영합니다. 특성화고 추천입학제는 교과를 3학년 2학기 1차 정기시험까지만 반영합니다.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    for (const s of this.semesters) {
      const x = input.sem[s.key]; const n = genCount(x);
      const [base, m1, m2] = GG_GEN[s.key];
      if (!n) { warnings.push(`${s.label} 일반교과 과목 수가 0입니다.`); continue; }
      const v = round(base + (genAchSum(x) / n) * m1 + x.rawAvg * m2, 3);
      parts.push({ label: `${s.label} 일반교과`, score: v, max: base * 3 });
    }
    const pe = this.semesters.reduce((acc, s) => { input.sem[s.key].pe.forEach((n, i) => acc[i] += n); return acc; }, [0, 0, 0]);
    const peN = sum(pe);
    const peScore = round(10 + 20 * (peN ? (3 * pe[0] + 2 * pe[1] + pe[2]) / (3 * peN) : 1 / 3), 3);
    if (!peN) warnings.push('체육·예술 과목이 없으면 지침에 따라 16.667점을 줍니다.');
    parts.push({ label: '체육·예술 교과 (반영 학기 전체)', score: peScore, max: 30 });
    for (const y of YEARS) {
      const d = absentDays(input.att[y]);
      const v = round(GG_ATT_MAX[y] * GG_ATT_RATIO[Math.min(d, 6)] / 100, 1);
      parts.push({ label: `${y}학년 출결 (결석 ${d}일로 계산)`, score: v, max: GG_ATT_MAX[y] });
    }
    const h = Math.floor(Math.max(0, input.svc[1] ?? 0));
    const svc = h >= 15 ? 20 : h <= 7 ? 12 : 20 - (15 - h);
    parts.push({ label: `봉사활동 (${h}시간)`, score: svc, max: 20 });
    const act = 8 + Math.min(2, 0.5 * (input.extra.award ?? 0) + 0.1 * (input.extra.officer ?? 0));
    parts.push({ label: '학교활동 (수상·자치회 임원)', score: round(act, 1), max: 10 });
    const total = round(sum(parts.map(p => p.score)), 3);
    return { parts, total, max: 200, warnings };
  },
};

// ── 강원특별자치도 ───────────────────────────────────────────
// 원문: 2027학년도 강원특별자치도 고등학교 입학전형 기본계획(공고) [붙임1] 학교생활기록부 성적 산출 방법
const GW_K: Record<string, number> = { '1-1': 2, '2-1': 3, '2-2': 3, '3-1': 4, '3-2': 4 };
export const gangwon: Region = {
  slug: 'gangwon', name: '강원특별자치도', total: 300,
  source: { title: '2027학년도 강원특별자치도 고등학교 입학전형 기본계획 (2026. 6. 15. 개정)', url: 'https://www.hischool.go.kr/entrance/sido/view.do?nttId=21274', publisher: '강원특별자치도교육청 (고입정보포털 게시, 3월 공고 후 6월 개정 — 성적 산출 방법은 변경 없음)' },
  scope: '교육감 입학전형(평준화: 춘천·원주·강릉)과 학교장 입학전형(비평준화) 후기 일반고 모두 이 점수로 낸 석차백분율을 씁니다.',
  semesters: pick('1-1', '2-1', '2-2', '3-1', '3-2'), optionalSemesters: false, usesRaw: true,
  service: 'perYear', extrasTitle: '자율·동아리·스포츠클럽',
  extras: YEARS.map(y => ({ id: `cr${y}`, label: `${y}학년 자율·동아리·스포츠클럽 가산점`, min: 0, max: 1, step: 0.1, value: 0, hint: '학생회 임원(회장·부회장·부장·차장), 학급 반장·부반장, 동아리·학교스포츠클럽 부서별 부장: 한 학기 0.5점, 한 학년 최대 1점. 본인 과실이 아닌 부득이한 사임(전학·휴학·질병 등)은 월 0.1점(한 학기 최대 0.5점). 학교장 징계·학교폭력 가해 조치 등을 받은 학기는 가산점 없음' })),
  summary: [
    { label: '교과 기본점수', value: '40점' },
    { label: '일반교과 (1학년 1학기 20점, 2학년 60점, 3학년 80점)', value: '160점' },
    { label: '예체능 교과 (학기별 8점 × 5학기)', value: '40점' },
    { label: '출결 (학년별 10점)', value: '30점' },
    { label: '봉사활동 (학년별 5점, 8시간 이상 만점)', value: '15점' },
    { label: '자율·동아리·스포츠클럽 (학년별 기본 4점 + 가산 1점)', value: '15점' },
  ],
  selection: [
    '강원은 이 300점 총점으로 같은 중학교 안 석차를 매긴 뒤, <strong>개인별 석차백분율</strong>(석차 ÷ 재적자 수 × 100, 졸업생 정원이 13명 이하면 재적자 수를 13명으로 계산)을 최종 내신성적으로 씁니다. 학교 전체 점수가 있어야 나오는 값이라 이 계산기로는 구할 수 없습니다.',
    '학교장 입학전형(비평준화) 일반고는 이 석차백분율로 전형합니다.',
    '교육감 입학전형(평준화) 일반고는 춘천·원주·강릉 학교군별로 교육감이 실시하며, 선발·배정 방법은 별도 계획으로 공지됩니다.',
    '근거: 2027학년도 강원특별자치도 고등학교 입학전형 기본계획.',
  ],
  notes: [
    '교과는 1학년 1학기와 2·3학년 성적을 반영합니다. 한 학기 성적이 없으면 대체 학기 성적을 그 칸에 넣으세요: 1학년 1학기는 2학년 1학기 성적(타 시·도 전입생으로 1학년 1학기가 자유학기여서 성적이 없으면 1학년 2학기 성적), 2·3학년은 같은 학년의 다른 학기 성적입니다.',
    '비평준화(학교장 입학전형) 일반고의 동점자는 교과성적, 출결성적, 봉사활동을 뺀 창의적 체험활동 성적, 생년월일이 빠른 순으로 사정합니다.',
    '일반교과는 국어, 사회(역사 포함), 도덕, 수학, 과학, 기술·가정, 정보, 영어, 한문, 생활 외국어입니다. 성취도와 원점수 중 하나만 있는 과목, 환경·보건·진로와 직업 같은 과목은 빠집니다.',
    '예체능 교과는 체육, 음악, 미술입니다. 성취도는 A 5점, B 4점, C 3점, D 2점, E 1점으로 환산합니다.',
    '교과성적(240점)은 소수 넷째 자리에서 반올림해 셋째 자리까지 구합니다.',
    '결석 일수에는 질병·기타 결석을 넣지 않습니다. 미인정 지각·조퇴·결과는 3회를 결석 1일로 봅니다.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    let xs = 0, ys = 0;
    for (const s of this.semesters) {
      const x = input.sem[s.key], n = genCount(x), k = GW_K[s.key];
      if (!n) warnings.push(`${s.label} 일반교과 과목 수가 0입니다.`);
      const X = n ? (genAchSum(x) / n + x.rawAvg * 0.05) * k : 0;
      const pn = peCount(x);
      if (!pn) warnings.push(`${s.label} 예체능 과목 수가 0이어서 그 학기 예체능 점수를 0으로 계산했습니다.`);
      const Y = pn ? (peAchSum(x) / pn) * 1.6 : 0;
      xs += X; ys += Y;
      parts.push({ label: `${s.label} 일반교과`, score: round(X, 3), max: k * 10 });
      parts.push({ label: `${s.label} 예체능`, score: round(Y, 3), max: 8 });
    }
    const S = round(40 + xs + ys, 3);
    parts.unshift({ label: '교과 기본점수', score: 40, max: 40 });
    for (const y of YEARS) {
      const d = absentDays(input.att[y]);
      parts.push({ label: `${y}학년 출결 (결석 ${d}일로 계산)`, score: Math.max(0, 10 - 0.5 * d), max: 10 });
    }
    for (const y of YEARS) {
      const h = Math.floor(Math.max(0, input.svc[y] ?? 0));
      const v = h >= 8 ? 5 : h >= 1 ? 1.5 + 0.5 * (h - 1) : 1;
      parts.push({ label: `${y}학년 봉사활동 (${h}시간)`, score: v, max: 5 });
    }
    for (const y of YEARS) parts.push({ label: `${y}학년 자율·동아리·스포츠클럽`, score: round(4 + Math.min(1, input.extra[`cr${y}`] ?? 0), 1), max: 5 });
    const nonCourse = sum(parts.filter(p => !/일반교과|예체능|교과 기본점수/.test(p.label)).map(p => p.score));
    return { parts, total: round(S + nonCourse, 3), max: 300, warnings };
  },
};

// ── 경상남도 ─────────────────────────────────────────────────
// 원문: 2027학년도 경상남도 고등학교 입학전형 기본계획 중 「2027학년도 고등학교 입학전형을 위한 내신성적 산출 지침」
export const gyeongnam: Region = {
  slug: 'gyeongnam', name: '경상남도', total: 200,
  source: { title: '2027학년도 경상남도 고등학교 입학전형 기본계획 — 내신성적 산출 지침', url: 'https://highschool.gne.go.kr/s10/hsa/archive/noticeDetail.do?boardSeq=20', publisher: '경상남도교육청 고입포털 자료실' },
  scope: '평준화 지역 일반고 배정과 비평준화 지역 일반고 선발 모두 이 지침으로 낸 석차백분율을 씁니다. 자율학교 일반고와 특성화고 등은 학교별로 다를 수 있습니다.',
  semesters: SEM_ALL, optionalSemesters: true, usesRaw: true,
  service: 'none', extrasTitle: '학교활동',
  extras: YEARS.map(y => ({ id: `act${y}`, label: `${y}학년 학교활동 가산점`, min: 0, max: 2, step: 0.5, value: 0, hint: '예: 모범·효행·선행·봉사상 0.5점, 교내 대회 학교장상 0.5점, 학생회·학급회·동아리 임원 6개월 이상 0.5점. 학년별 최대 2점(학교가 정한 기준을 따름)' })),
  summary: [
    { label: '교과 (성적이 있는 학기에 똑같이 나눔)', value: '160점' },
    { label: '출결 (학년별 10점)', value: '30점' },
    { label: '학교활동 (기본 4점 + 학년별 가산 최대 2점)', value: '10점' },
  ],
  selection: [
    '경남은 이 점수로 같은 중학교 안 석차를 매긴 <strong>석차백분율</strong>(내신성적 석차연명부)로 선발합니다. 학교 전체 점수가 있어야 나오는 값이라 이 계산기로는 구할 수 없습니다.',
    '평준화지역(1학군 창원 성산·의창, 2학군 마산합포·마산회원, 3학군 진주, 4학군 김해, 5학군 거제) 일반고는 이 석차백분율이 우수한 순으로 학군별 모집 정원만큼 남녀 구분 없이 선발합니다.',
    '합격자는 남녀별로 석차백분율 순에 따라 9개 등급(4·7·12·17·20·17·12·7·4%)으로 나누고, 학교마다 등급별 배정 인원(입학정원 × 등급비율)을 정해 1~3차는 등급별 컴퓨터 무작위 추첨으로, 4차부터는 등급과 관계없이 추첨으로 배정합니다.',
    '비평준화지역 일반고(평준화지역 안에서 학교장이 전형하는 11개교 포함)는 이 석차백분율로 학교별 정원만큼 선발합니다(자율학교 일반고는 학교별 산출 방식을 쓸 수 있음).',
    '근거: 2027학년도 경상남도 고등학교 입학전형 기본계획, <a href="https://highschool.gne.go.kr/s10/hsa/archive/noticeDetail.do?boardSeq=44" target="_blank" rel="noopener">2027학년도 평준화지역 일반고 입학전형 요강</a>(2026. 8. 21. 게시).',
  ],
  notes: [
    '교과는 1학년 1학기부터 3학년 2학기까지 성적이 있는 학기만, 학기마다 같은 비율로 반영합니다. 자유학기처럼 성적이 없는 학기는 "성적 없음"으로 두세요.',
    '학기별 점수 = 20 ÷ (성적이 있는 학기 수) × (성취도 환산점 평균 + 원점수 평균 × 0.03). 성취도 평균에는 체육·예술을 넣고, 원점수 평균에서는 체육·예술을 뺍니다.',
    '일반교과 A~E는 5~1점, 체육·예술 A~C는 5·4·3점으로 환산합니다. P 또는 "이수"로 적힌 과목은 빠집니다.',
    '교과 점수는 소수 다섯째 자리에서 반올림해 넷째 자리까지 구합니다.',
    '미인정 지각·조퇴·결과는 종류와 관계없이 합쳐 3회를 미인정 결석 1일로 봅니다(3회 미만은 버림).',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    const on = this.semesters.filter(s => input.sem[s.key].on);
    const K = on.length;
    let course = 0;
    if (!K) warnings.push('성적이 있는 학기를 하나 이상 고르세요.');
    for (const s of on) {
      const x = input.sem[s.key];
      const b = genCount(x) + peCount(x), d = genCount(x);
      if (!b || !d) { warnings.push(`${s.label} 과목 수가 0입니다.`); continue; }
      const v = (20 / K) * ((genAchSum(x) + peAchSum(x)) / b + x.rawAvg * 0.03);
      course += v;
      parts.push({ label: `${s.label} 교과`, score: round(v, 4), max: round(160 / K, 4) });
    }
    course = round(course, 4);
    for (const y of YEARS) {
      const dd = absentDays(input.att[y]);
      const v = dd === 0 ? 10 : Math.max(6, 10 - 0.5 * Math.ceil(dd / 2));
      parts.push({ label: `${y}학년 출결 (결석 ${dd}일로 계산)`, score: v, max: 10 });
    }
    const bonus = sum(YEARS.map(y => Math.min(2, input.extra[`act${y}`] ?? 0)));
    parts.push({ label: '학교활동 (기본 4점 + 가산점)', score: round(4 + bonus, 1), max: 10 });
    const nonCourse = sum(parts.filter(p => !p.label.endsWith('교과')).map(p => p.score));
    return { parts, total: round(course + nonCourse, 4), max: 200, warnings };
  },
};

// ── 제주특별자치도 ───────────────────────────────────────────
// 원문: 2027학년도 제주특별자치도 고등학교 입학전형 세부계획 Ⅸ. 내신성적 산출 지침
const JJ_W: Record<string, number> = { '2-1': 48, '2-2': 48, '3-1': 72, '3-2': 72 };
export const jeju: Region = {
  slug: 'jeju', name: '제주특별자치도', total: 300,
  source: { title: '2027학년도 제주특별자치도 고등학교 입학전형 세부계획 — 내신성적 산출 지침', url: 'https://www.jje.go.kr/board/view.jje?menuCd=DOM_000000104007002001&boardId=BBS_0000485&dataSid=1478269', publisher: '제주특별자치도교육청 고입전형안내' },
  scope: '제주 일반고(평준화·비평준화)와 자율형 공립고 입학전형은 2026. 11. 19.(목)까지의 기록으로 낸 내신(산출일 11. 20.)을 씁니다. 3학년 1학기 말까지로 낸 1차 내신(산출일 8. 21.)은 평준화 일반고 체육·무용특기자 전형에만 씁니다.',
  semesters: pick('2-1', '2-2', '3-1', '3-2'), optionalSemesters: true, usesRaw: false,
  service: 'perYear', extrasTitle: '자율·동아리·학교스포츠클럽·독서',
  extras: [
    { id: 'auto', label: '자율활동', min: 4, max: 6, step: 0.1, value: 5, hint: '기본 5점, 가산점·감점 최대 1점(건당 0.1~0.5점, 학교가 정함)' },
    { id: 'club', label: '동아리활동', min: 5, max: 6, step: 0.1, value: 5, hint: '기본 5점, 가산 최대 1점' },
    { id: 'sport', label: '학교스포츠클럽', min: 5, max: 6, step: 0.1, value: 5, hint: '기본 5점, 가산 최대 1점' },
    { id: 'read', label: '독서활동', min: 0, max: 6, step: 0.1, value: 5, hint: '기본 5점(학년별 독서활동 기록 1회 이상), 가산 최대 1점. 독서활동 기록이 없으면 감점될 수 있음(건당 0.1~0.5점, 감점 한도는 지침에 없음)' },
  ],
  summary: [
    { label: '교과 (2학년 96점, 3학년 144점, 학기별 48·48·72·72점)', value: '240점' },
    { label: '출결 (학년별 6점)', value: '18점' },
    { label: '봉사활동 (학년별 6점, 12시간 이상 만점)', value: '18점' },
    { label: '자율·동아리·학교스포츠클럽·독서 (각 기본 5점 + 1점)', value: '24점' },
  ],
  selection: [
    '제주는 이 점수 총점으로 같은 중학교 안 석차를 매긴 <strong>개인석차백분율</strong>을 100% 적용해 선발합니다. 학교 전체 점수가 있어야 나오는 값이라 이 계산기로는 구할 수 없습니다.',
    '제주시 평준화 일반고(10개교)는 이 개인석차백분율로 정원만큼 남녀 구분 없이 선발합니다. 합격자는 남녀별로 석차 순에 따라 9개 등급(4·7·12·17·20·17·12·7·4%)으로 나누고, 학교마다 등급별 배정 인원을 정해 지망 순서대로 전산 무작위 추첨으로 배정합니다.',
    '비평준화 일반고와 자율형 공립고도 이 개인석차백분율로 남녀 구분 없이 모집 정원의 100%를 선발합니다.',
    '개인석차백분율 = 개인 석차 ÷ 재적생 수 × 100 입니다. 졸업예정자가 13명 이하인 소규모 학교는 (석차 − 0.5) ÷ 재적생 수 × 100 으로 구합니다.',
    '근거: 2027학년도 제주특별자치도 고등학교 입학전형 기본계획(변경) · 세부계획.',
  ],
  notes: [
    '교과는 2·3학년 성적만 반영합니다. 원점수는 쓰지 않고 성취도만 씁니다.',
    '학기별 점수 = (일반교과·예체능 환산점 합) ÷ (과목 수 × 5) × 배점. 일반교과 A~E는 5~1점, 예체능(체육·음악·미술) A~C는 5·4·3점입니다.',
    '각 학기 교과 점수는 소수 넷째 자리에서 반올림해 셋째 자리까지 구합니다.',
    '한 학년의 한 학기 성적이 없으면 같은 학년 다른 학기 점수를 2배로 칩니다. 2학년 성적이 없으면 3학년 성적만으로 240점을 냅니다. 성적이 없는 학기는 "성적 없음"으로 두세요.',
    '미인정 지각·조퇴·결과는 합쳐 3회를 결석 1일로 봅니다. 같은 날 겹치면 하나로 치고, 결과가 하루에 여러 번이어도 1회로 칩니다.',
    '교양교과(환경, 보건, 진로와 직업 등)는 일반교과에도 예체능에도 넣지 않습니다.',
    '자율·동아리·스포츠클럽·독서의 가산점과 감점은 학교 학업성적관리위원회가 정합니다.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    // 지침 Ⅸ-바): 한 학기 성적이 없으면 같은 학년 다른 학기를 2배, 2학년 성적이 없으면 3학년 성적만으로 240점
    const on = (k: string) => input.sem[k].on;
    const y2 = on('2-1') || on('2-2');
    if (!on('3-1') && !on('3-2')) warnings.push('3학년 성적이 하나도 없으면 이 계산기로 낼 수 없습니다. 학교 학업성적관리위원회가 정합니다.');
    for (const s of this.semesters) {
      if (!on(s.key)) continue;
      const x = input.sem[s.key], T = genCount(x) + peCount(x);
      const yr = s.key[0], mate = `${yr}-${s.key[2] === '1' ? 2 : 1}`;
      let base = JJ_W[s.key];
      if (yr === '3' && !y2) base = 120;
      const mult = on(mate) ? 1 : 2; // 같은 학년 다른 학기가 없으면 학기 점수를 2배
      const w = base * mult;
      if (!T) { warnings.push(`${s.label} 과목 수가 0입니다.`); continue; }
      parts.push({ label: `${s.label} 교과${w !== JJ_W[s.key] ? ` (지침에 따라 ${w}점 만점으로 환산)` : ''}`, score: round(round((genAchSum(x) + peAchSum(x)) / (T * 5) * base, 3) * mult, 3), max: w });
    }
    for (const y of YEARS) {
      const d = absentDays(input.att[y]);
      parts.push({ label: `${y}학년 출결 (결석 ${d}일로 계산)`, score: Math.max(1, 6 - 0.5 * d), max: 6 });
    }
    for (const y of YEARS) {
      const h = Math.floor(Math.max(0, input.svc[y] ?? 0));
      const v = h >= 12 ? 6 : y === 1 ? Math.max(2, 0.5 * h) : h >= 3 ? 0.5 * h : 1;
      parts.push({ label: `${y}학년 봉사활동 (${h}시간)`, score: v, max: 6 });
    }
    for (const f of this.extras) parts.push({ label: f.label, score: round(Math.min(f.max, Math.max(f.min, input.extra[f.id] ?? f.value)), 1), max: 6 });
    return { parts, total: round(sum(parts.map(p => p.score)), 3), max: 300, warnings };
  },
};


// ── 충청남도 ─────────────────────────────────────────────────
// 원문: 2027학년도 충청남도 고등학교 입학전형 기본계획 【붙임 1】 고등학교 입학전형 내신성적 산출 방법(일반고, 특성화고)
const GROUPS = [sem('12', '1·2학년 (학기 구분 없이 모두 합쳐서)'), sem('3', '3학년 (두 학기 모두 합쳐서)')];
/** 일반교과 한 묶음의 (성취도 평균 + 원점수 평균 × 0.01). 과목이 없으면 NaN */
const genAvg01 = (x: SemesterInput) => { const n = genCount(x); return n ? genAchSum(x) / n + x.rawAvg * 0.01 : NaN; };
const peAll = (input: MiddleInput, keys: string[]) => keys.reduce((acc, k) => { if (input.sem[k].on) input.sem[k].pe.forEach((n, i) => acc[i] += n); return acc; }, [0, 0, 0]);
const peAvg = (pe: number[]) => { const n = sum(pe); return n ? pe.reduce((t, c, i) => t + c * ACH3[i], 0) / n : NaN; };
const totalAbsent = (input: MiddleInput) => {
  const absent = YEARS.reduce((t, y) => t + Math.max(0, Math.floor(input.att[y].absent)), 0);
  const late = YEARS.reduce((t, y) => t + Math.max(0, input.att[y].late), 0);
  return absent + Math.floor(late / 3);
};
export const chungnam: Region = {
  slug: 'chungnam', name: '충청남도', total: 200,
  source: { title: '2027학년도 충청남도 고등학교 입학전형 기본계획 【붙임 1】 내신성적 산출 방법(일반고, 특성화고)', url: 'https://www.hischool.go.kr/entrance/sido/view.do?nttId=21276', publisher: '충청남도교육청 (고입정보포털 게시)' },
  scope: '일반고(천안·아산 교육감 전형 포함), 자율형공립고, 특성화고에 적용됩니다. 예술고·체육고·마이스터고 등은 160점 감점 방식(【붙임 2】)이라 이 계산기와 다릅니다.',
  semesters: GROUPS, optionalSemesters: true, usesRaw: true,
  service: 'total', serviceLabel: '1~3학년 봉사활동 시간 합계', extrasTitle: '창의적 체험활동 · 행동특성',
  extras: [
    ...YEARS.map(y => ({ id: `cr${y}`, label: `${y}학년 창의적 체험활동 가산점`, min: 0, max: 1, step: 0.1, value: 0, hint: '학생회 회장·부회장, 반장 학기당 0.5 / 학생회 부장·차장, 부반장 학기당 0.3 / 동아리 반장 0.2 / 스포츠클럽 반장 0.1 / 활동 유공 학교장 표창 0.1. 학년별 최대 1점' })),
    ...YEARS.map(y => ({ id: `bh${y}`, label: `${y}학년 행동특성 가산점`, min: 0, max: 1, step: 0.5, value: 0, hint: '효행상·선행상·봉사상·모범상 등 교내 표창 학기당 0.5점. 학년별 최대 1점' })),
  ],
  summary: [
    { label: '일반교과 1·2학년', value: '48점' },
    { label: '일반교과 3학년', value: '72점' },
    { label: '체육·예술 교과 (전 학년)', value: '40점' },
    { label: '출결 (3년 합산)', value: '14점' },
    { label: '창의적 체험활동 (기본 4점 + 학년별 가산 1점)', value: '7점' },
    { label: '봉사활동 (3년 합산 20시간 이상 만점)', value: '12점' },
    { label: '행동특성 및 종합의견 (기본 4점 + 학년별 가산 1점)', value: '7점' },
  ],
  selection: [
    '충남은 이 200점으로 같은 중학교 안 석차를 매기고, 석차백분율 = (석차 − 0.5) ÷ 대상자 수 × 100을 구한 뒤 <strong>내신성적 = 50 + 150 × (1 − 석차백분율 ÷ 100)</strong>으로 다시 바꿔 씁니다. 학교 전체 점수가 있어야 나오는 값이라 이 계산기로는 구할 수 없습니다.',
    '교육감전형(천안학군·아산학군) 일반고는 이 내신성적 상위 순으로 학군별 정원만큼 선발한 뒤 추첨으로 배정합니다.',
    '학교장전형 일반고(자율형 공립고 포함)도 일반전형에서 이 내신성적을 전형자료로 씁니다.',
    '근거: 2027학년도 충청남도 고등학교 입학전형 기본계획.',
  ],
  notes: [
    '일반교과는 1·2학년을 학년·학기 구분 없이 합쳐서, 3학년은 학기 구분 없이 계산합니다. 체육·예술은 전 학년을 합쳐서 계산합니다. 자유학기 성적은 넣지 마세요.',
    '일반교과 점수 = (성취도 환산점수 평균 + 원점수 평균 × 0.01) × 8(1·2학년) 또는 × 12(3학년). 체육·예술 = 성취도 환산점수 평균 × 8.',
    '일반교과 A~E는 5~1점, 체육·예술 A~C는 5·4·3점입니다. 진로와 직업·보건·환경 같은 과목은 빠집니다.',
    '1·2학년 일반교과 성적이 모두 없으면 3학년 성적으로, 3학년 성적이 없으면 1·2학년 성적으로 계산합니다.',
    '출결은 3년간 미인정 결석 일수로 매기며, 미인정 지각·조퇴·결과 3회를 결석 1일로 봅니다. 결석 1일마다 1점씩 깎입니다.',
    '실제 전형에서는 이 200점으로 학교 안 석차를 매긴 뒤 내신성적(50~200점)으로 다시 바꿉니다. 그 값은 학교 전체 성적이 있어야 나옵니다.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    const on12 = input.sem['12'].on && genCount(input.sem['12']) > 0;
    const on3 = input.sem['3'].on && genCount(input.sem['3']) > 0;
    // 지침: 성취도 평균, 원점수 평균×0.01, ×8(×12)한 값을 각각 소수 넷째 자리에서 반올림
    const cnAvg = (x: SemesterInput) => { const n = genCount(x); return n ? round(genAchSum(x) / n, 3) + round(x.rawAvg * 0.01, 3) : NaN; };
    let a12 = on12 ? cnAvg(input.sem['12']) : NaN, a3 = on3 ? cnAvg(input.sem['3']) : NaN;
    if (!on12 && !on3) warnings.push('일반교과 과목 수를 넣어 주세요.');
    if (!on12 && on3) { a12 = a3; warnings.push('1·2학년 일반교과 성적이 없어 지침에 따라 3학년 성적으로 계산했습니다.'); }
    if (on12 && !on3) { a3 = a12; warnings.push('3학년 일반교과 성적이 없어 지침에 따라 1·2학년 성적으로 계산했습니다.'); }
    if (!Number.isNaN(a12)) parts.push({ label: '일반교과 1·2학년', score: round(a12 * 8, 3), max: 48 });
    if (!Number.isNaN(a3)) parts.push({ label: '일반교과 3학년', score: round(a3 * 12, 3), max: 72 });
    const pa = peAvg(peAll(input, ['12', '3']));
    if (Number.isNaN(pa)) warnings.push('체육·음악·미술 과목 수가 0이어서 체육·예술 점수를 0으로 계산했습니다.');
    parts.push({ label: '체육·예술 교과 (전 학년)', score: Number.isNaN(pa) ? 0 : round(pa * 8, 3), max: 40 });
    const d = totalAbsent(input);
    parts.push({ label: `출결 (3년 결석 ${d}일로 계산)`, score: Math.max(0, 14 - d), max: 14 });
    parts.push({ label: '창의적 체험활동', score: round(4 + sum(YEARS.map(y => Math.min(1, input.extra[`cr${y}`] ?? 0))), 3), max: 7 });
    const h = Math.floor(Math.max(0, input.svc[1] ?? 0));
    parts.push({ label: `봉사활동 (${h}시간)`, score: h >= 20 ? 12 : Math.max(0, h - 8), max: 12 });
    parts.push({ label: '행동특성 및 종합의견', score: round(4 + sum(YEARS.map(y => Math.min(1, input.extra[`bh${y}`] ?? 0))), 3), max: 7 });
    return { parts, total: round(sum(parts.map(p => p.score)), 3), max: 200, warnings };
  },
};

// ── 전북특별자치도 ───────────────────────────────────────────
// 원문: 2027학년도 전북특별자치도 고등학교 입학전형 기본계획(공고 제2026-119호) Ⅻ. 중학교 내신성적 산출 지침
const JB_ATT = (d: number) => d === 0 ? 10 : d <= 3 ? 9 : d <= 7 ? 8 : d <= 11 ? 7 : d <= 15 ? 6 : d <= 19 ? 5 : 4;
export const jeonbuk: Region = {
  slug: 'jeonbuk', name: '전북특별자치도', total: 300,
  source: { title: '2027학년도 전북특별자치도 고등학교 입학전형 기본계획 Ⅻ. 중학교 내신성적 산출 지침', url: 'https://www.hischool.go.kr/entrance/sido/view.do?nttId=21277', publisher: '전북특별자치도교육청 공고 제2026-119호 (고입정보포털 게시)' },
  scope: '전북 모든 고등학교 입학전형에 적용됩니다. 평준화 지역(전주·군산·익산) 일반고는 이 점수로 낸 석차백분율로 선발합니다. 자기주도학습전형 등 특별 전형은 따로 정합니다.',
  semesters: GROUPS, optionalSemesters: true, usesRaw: true,
  service: 'total', serviceLabel: '1~3학년 봉사활동 시간 합계', extrasTitle: '행동특성 및 종합의견 · 창의적 체험활동',
  extras: YEARS.map(y => ({ id: `bc${y}`, label: `${y}학년 가산점`, min: 0, max: 2, step: 0.5, value: 0, hint: '항목마다 0.5점, 학년별 최대 2점. 예: 인성 관련 학교장 표창, 반장·부반장·학생회 임원(한 학기 이상), 동아리 반장·부반장, 활동 우수 표창 (학교가 정한 기준을 따름)' })),
  summary: [
    { label: '일반교과 1·2학년', value: '90점' },
    { label: '일반교과 3학년', value: '90점' },
    { label: '체육·예술 교과 (전 학년)', value: '60점' },
    { label: '출결 (학년별 10점)', value: '30점' },
    { label: '봉사활동 (3년 합산 30시간 이상 만점)', value: '15점' },
    { label: '행동특성 및 종합의견 · 창의적 체험활동 (학년별 기본 3점 + 가산 2점)', value: '15점' },
  ],
  selection: [
    '전북은 이 300점 총점으로 같은 중학교 안 석차를 매긴 <strong>석차백분율</strong>로 선발합니다. 학교 전체 점수가 있어야 나오는 값이라 이 계산기로는 구할 수 없습니다.',
    '평준화지역(전주시, 군산시·익산시 동 지역) 일반고는 이 석차백분율로 학군별 정원만큼 남녀 구분 없이 선발한 뒤, 선지원·후추첨으로 배정합니다.',
    '그 밖의 지역은 학교의 장이 전형을 실시합니다.',
    '근거: 2027학년도 전북특별자치도 고등학교 입학전형 기본계획.',
  ],
  notes: [
    '일반교과는 1·2학년을 합쳐서, 3학년을 따로 계산해 각각 50%씩 반영합니다. 체육·예술은 전 학년을 합쳐서 계산합니다. 자유학기처럼 성취도가 없는 학기는 넣지 마세요.',
    '일반교과 점수 = (성취도 환산점수 평균 + 원점수 평균 × 0.01) × 15. 체육·예술 = 성취도 환산점수 평균 × 12.',
    '1·2학년 성적만 있거나 3학년 성적만 있으면 일반교과를 × 30(180점)으로 계산합니다. 3학년 일반교과 성적만 있고 체육·예술 성적도 없으면 × 40(240점)으로 계산합니다.',
    '모든 점수는 소수 다섯째 자리에서 반올림해 넷째 자리까지 구합니다.',
    '출결은 학년별 미인정 결석 일수로 매깁니다(0일 10점, 1~3일 9점, 4~7일 8점 … 20일 이상 4점). 미인정 지각·조퇴·결과 3회를 결석 1일로 봅니다.',
    '봉사활동은 1회 1시간 이상인 활동만 인정되고, 3년 합계로 매깁니다(5시간 이하 2점).',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    const on12 = input.sem['12'].on && genCount(input.sem['12']) > 0;
    const on3 = input.sem['3'].on && genCount(input.sem['3']) > 0;
    const pe = peAll(input, ['12', '3']), pa = peAvg(pe);
    if (on12 && on3) {
      parts.push({ label: '일반교과 1·2학년', score: round(genAvg01(input.sem['12']) * 15, 4), max: 90 });
      parts.push({ label: '일반교과 3학년', score: round(genAvg01(input.sem['3']) * 15, 4), max: 90 });
    } else if (on12 || on3) {
      const k = on12 ? '12' : '3';
      const only3NoPe = !on12 && Number.isNaN(pa);
      const m = only3NoPe ? 40 : 30;
      warnings.push(`${on12 ? '1·2학년' : '3학년'} 성적만 있어 지침에 따라 일반교과를 × ${m}(${m * 6}점)으로 계산했습니다.`);
      parts.push({ label: `일반교과 ${on12 ? '1·2학년' : '3학년'}`, score: round(genAvg01(input.sem[k]) * m, 4), max: m * 6 });
    } else warnings.push('일반교과 과목 수를 넣어 주세요.');
    if (!Number.isNaN(pa)) parts.push({ label: '체육·예술 교과 (전 학년)', score: round(pa * 12, 4), max: 60 });
    else if (on12 && on3) { warnings.push('체육·음악·미술 과목 수가 0이어서 체육·예술 점수를 0으로 계산했습니다.'); parts.push({ label: '체육·예술 교과 (전 학년)', score: 0, max: 60 }); }
    for (const y of YEARS) {
      const d = absentDays(input.att[y]);
      parts.push({ label: `${y}학년 출결 (결석 ${d}일로 계산)`, score: JB_ATT(d), max: 10 });
    }
    const h = Math.floor(Math.max(0, input.svc[1] ?? 0));
    parts.push({ label: `봉사활동 (${h}시간)`, score: h >= 30 ? 15 : h <= 5 ? 2 : Math.floor(h / 2), max: 15 });
    for (const y of YEARS) parts.push({ label: `${y}학년 행동특성·창의적 체험활동`, score: 3 + Math.min(2, input.extra[`bc${y}`] ?? 0), max: 5 });
    return { parts, total: round(sum(parts.map(p => p.score)), 4), max: 300, warnings };
  },
};

// ── 충청북도 ─────────────────────────────────────────────────
// 원문: 2027학년도 충청북도 고등학교 입학전형 기본계획, 고입 내신성적 산출 지침
// 교과는 학기마다 같은 학교 안 석차백분율로 매깁니다. 학교에서 받은 석차백분율을 넣어야 합니다.
const CB_SVC = (y: number, h: number) => { // 학년별 봉사 가산점 (1학년 권장 5시간, 2·3학년 10시간, 1시간당 0.2점)
  const full = y === 1 ? 5 : 10;
  const hh = Math.floor(Math.max(0, h));
  return hh >= full ? 1 : Math.max(0, hh - (full - 5)) * 0.2;
};
export const chungbuk: Region = {
  slug: 'chungbuk', name: '충청북도', total: 300,
  source: { title: '2027학년도 충청북도 고등학교 입학전형 기본계획 (중학교 내신성적 산출 지침)', url: 'https://www.hischool.go.kr/entrance/sido/view.do?nttId=21275', publisher: '충청북도교육청 (고입정보포털 게시)' },
  scope: '충북 고등학교 입학전형 내신성적에 적용됩니다. 평준화 지역(청주·충주 등)과 비평준화 지역 일반고 모두 이 점수를 씁니다.',
  grades: 'semPct',
  semesters: pick('1-1', '2-1', '2-2', '3-1', '3-2'), optionalSemesters: false, usesRaw: false,
  service: 'perYear', extrasTitle: '행동특성 · 창의적 체험활동',
  extras: [
    ...YEARS.map(y => ({ id: `bh${y}`, label: `${y}학년 행동특성 가산점`, min: 0, max: 1, step: 1, value: 0, hint: '효행상·봉사상·모범학생상·선행상 등 학교장 수상이 있으면 1점 (학년별 1회)' })),
    ...YEARS.map(y => ({ id: `cr${y}`, label: `${y}학년 창의적 체험활동 가산점`, min: 0, max: 1, step: 0.05, value: 0, hint: '학급 실장·부실장, 학생회 서기·부장급 이상 0.6점 / 창체 관련 학교장 수상 1점. 학년별 최대 1점' })),
  ],
  summary: [
    { label: '교과 (기본 150점 + 1학년 10·2학년 30·3학년 50점)', value: '240점' },
    { label: '출석 (3년 합산)', value: '24점' },
    { label: '행동특성 (기본 9점 + 학년별 가산 1점)', value: '12점' },
    { label: '창의적 체험활동 (기본 9점 + 학년별 가산 1점)', value: '12점' },
    { label: '봉사활동 (기본 9점 + 학년별 가산 1점)', value: '12점' },
  ],
  selection: [
    '충북 일반고(자율형 공립고 포함)는 <strong>이 300점 총점으로 선발</strong>합니다. 교과 점수 안에 이미 학기별 석차백분율이 들어가 있습니다.',
    '평준화지역(청주시, 충주시 등)은 이 점수로 지역 전체 정원만큼 선발한 뒤, 남녀별 석차백분율로 4개 성적 군(10%·40%·40%·10%)으로 나눠 학교를 배정합니다.',
    '근거: 2027학년도 충청북도 고등학교 입학전형 기본계획.',
  ],
  notes: [
    '교과 성적 = 240 − {18 × M1 + 27 × (M21 + M22) + 45 × (M31 + M32)} ÷ 180. M은 학기별 석차백분율(%)이고, 1학년은 1학기만 씁니다.',
    '학기별 석차백분율은 학기별 평균 성적(성취도 평균 + 원점수 평균 × 0.05)으로 매긴 학교 안 석차 ÷ 학생 수 × 100입니다. 학교에서 확인해 넣으세요.',
    '한 학년에 한 학기 성적만 있으면 그 성적을 두 학기에 똑같이 씁니다. 1학년 성적이 없으면 ‘2학년 때 편입학’ 방법으로 240 − {36 × (M21 + M22) + 54 × (M31 + M32)} ÷ 200 으로 계산합니다.',
    '출석은 3년 미인정 결석 일수로 매기며, 미인정 지각·조퇴·결과 3회를 결석 1일로 봅니다(0일 24점, 2일마다 1점씩 줄어 15일 이상 16점).',
    '봉사활동은 학년마다 기본 3점에 가산점을 더합니다. 1학년은 5시간, 2·3학년은 10시간이 만점이고 모자라는 1시간마다 0.2점씩 줄어듭니다.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    const m = input.pct ?? {};
    const g = (k: string) => m[k] ?? null;
    const yearPair = (a: string, b: string, y: number): [number, number] | null => {
      const x = g(a), z = g(b);
      if (x === null && z === null) return null;
      if (x === null || z === null) warnings.push(`${y}학년은 한 학기 성적만 있어 지침에 따라 그 성적을 두 학기에 똑같이 썼습니다.`);
      return [x ?? z!, z ?? x!];
    };
    const m2 = yearPair('2-1', '2-2', 2), m3 = yearPair('3-1', '3-2', 3);
    const m1 = g('1-1');
    if (!m2 || !m3) { warnings.push('2학년과 3학년 석차백분율을 학년마다 한 학기 이상 넣어 주세요.'); return { parts, total: NaN, max: 300, warnings }; }
    const r3 = (x: number) => round(x, 3);
    let subj: number;
    if (m1 === null) {
      // 지침: 1학년 성적이 없으면 ‘2학년 때 편입학’ 방법 — 240 − {36(M21+M22) + 54(M31+M32)} ÷ 200
      subj = 240 - (36 * (r3(m2[0]) + r3(m2[1])) + 54 * (r3(m3[0]) + r3(m3[1]))) / 200;
      warnings.push('1학년 성적이 없어 지침의 ‘2학년 때 편입학’ 방법(2·3학년 4:6)으로 계산했습니다.');
    } else subj = 240 - (18 * r3(m1) + 27 * (r3(m2[0]) + r3(m2[1])) + 45 * (r3(m3[0]) + r3(m3[1]))) / 180;
    parts.push({ label: '교과', score: round(subj, 3), max: 240 });
    const d = totalAbsent(input);
    parts.push({ label: `출석 (3년 결석 ${d}일로 계산)`, score: Math.max(16, 24 - Math.ceil(d / 2)), max: 24 });
    parts.push({ label: '행동특성', score: 9 + sum(YEARS.map(y => Math.min(1, input.extra[`bh${y}`] ?? 0))), max: 12 });
    parts.push({ label: '창의적 체험활동', score: round(9 + sum(YEARS.map(y => Math.min(1, input.extra[`cr${y}`] ?? 0))), 3), max: 12 });
    parts.push({ label: '봉사활동', score: round(9 + sum(YEARS.map(y => CB_SVC(y, input.svc[y] ?? 0))), 3), max: 12 });
    return { parts, total: round(sum(parts.map(p => p.score)), 3), max: 300, warnings };
  },
};

// ── 전라남도 ─────────────────────────────────────────────────
// 원문: 2027학년도 전라남도 고등학교 입학전형 기본계획 中 2027학년도 중학교 내신 성적 산출 지침
export const jeonnam: Region = {
  slug: 'jeonnam', name: '전남광주통합특별시(구 전남)', office: '전라남도교육청', total: 300,
  notice: '전남광주통합특별시는 2026. 7. 1. 출범했지만, 2027학년도 고입은 통합 전 기준대로 옛 광주 지역과 옛 전남 지역이 따로 합니다. 옛 전남 지역은 전라남도교육청이 2026. 3. 공고한 「2027학년도 전라남도 고등학교 입학전형 기본계획」을 따르고, 옛 광주 지역은 「2027학년도 광주광역시 고등학교 입학전형 기본계획」(2026. 3. 31. 공고)과 그에 따른 구 광주 전형요강을 따릅니다. 이 계산기는 옛 전남 지역(목포·여수·순천 등) 기준입니다. 옛 광주 지역은 전남광주통합특별시(구 광주) 계산기를 쓰세요.',
  source: { title: '2027학년도 전라남도 고등학교 입학전형 기본계획 (2027학년도 중학교 내신 성적 산출 지침)', url: 'https://www.hischool.go.kr/entrance/sido/view.do?nttId=21278', publisher: '전라남도교육청 (2026. 3., 고입정보포털 게시)' },
  scope: '옛 전남 지역 고등학교 입학전형에 적용됩니다.',
  grades: 'rank',
  semesters: [], optionalSemesters: false, usesRaw: false,
  service: 'none', extrasTitle: '창의적 체험활동 · 행동 특성',
  extras: [
    ...YEARS.map(y => ({ id: `cr${y}`, label: `${y}학년 창의적 체험활동 가감점`, min: -1, max: 1, step: 0.1, value: 0, hint: '기본 11점에서 ±1점 범위. 정·부반장, 학생회 간부, 교내상, 활동 우수자는 가산 / 활동 소극·미인정 이탈은 감점 (학업성적관리위원회 결정)' })),
    ...YEARS.map(y => ({ id: `bh${y}`, label: `${y}학년 행동 특성 가감점`, min: -1, max: 1, step: 0.1, value: 0, hint: '기본 5점에서 ±1점 범위. 효행상·선행상·봉사상은 가산 / 선도규정 징계는 감점' })),
  ],
  summary: [
    { label: '교과 (기본 84점 + 석차 반영 126점)', value: '210점' },
    { label: '출석 (기본 20점, 3년 결석 일수에 따라 감점)', value: '36점' },
    { label: '창의적 체험활동 (학년당 기본 11점 ±1점, 봉사 포함)', value: '36점' },
    { label: '행동 특성 (학년당 기본 5점 ±1점)', value: '18점' },
  ],
  selection: [
    '전남은 이 300점 총점으로 같은 중학교 안 석차를 매긴 <strong>개인별 석차백분율</strong>(내신 석차 연명부)로 선발합니다. 학교 전체 점수가 있어야 나오는 값이라 이 계산기로는 구할 수 없습니다.',
    '평준화지역(목포, 여수, 순천) 일반고는 이 석차백분율 순위로 지역별 전체 정원만큼 남녀 구분 없이 선발한 뒤, 선지원·후추첨으로 학교를 배정합니다.',
    '비평준화지역 일반고도 이 석차백분율로 전형합니다.',
    '근거: 2027학년도 전라남도 고등학교 입학전형 기본계획.',
  ],
  notes: [
    '교과 성적 = 210 − 126 × (개인별 평균 평점의 석차 − 1) ÷ 고입전형 성적 산출 대상자 수. 소수 둘째 자리까지 구합니다.',
    '평균 평점은 전 학년 모든 과목(체육·예술 포함)의 성취도 평점(A 5점 … E 1점, 체육·예술 A 5·B 4·C 3점) 평균입니다. 석차는 같은 중학교 3학년 안에서 매기며 학교에서 확인해야 합니다.',
    '대상자 수는 성적 산출일 기준 그 중학교 3학년 재적생 수입니다.',
    '출석은 3년 미인정 결석 일수로 매기며, 미인정 지각·조퇴·결과 3회를 결석 1일로 봅니다(0일 36점, 2일마다 1점씩 줄어 31일 이상 20점).',
    '봉사활동은 따로 점수를 매기지 않고 창의적 체험활동 안에 들어갑니다.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    const rk = input.rank;
    if (!rk || !(rk.total >= 1) || !(rk.rank >= 1) || rk.rank > rk.total) { warnings.push('석차와 3학년 학생 수를 넣어 주세요. 석차는 학생 수보다 클 수 없습니다.'); return { parts, total: NaN, max: 300, warnings }; }
    parts.push({ label: `교과 (${rk.total}명 중 ${rk.rank}등)`, score: round(210 - 126 * (rk.rank - 1) / rk.total, 2), max: 210 });
    const d = totalAbsent(input);
    parts.push({ label: `출석 (3년 결석 ${d}일로 계산)`, score: Math.max(20, 36 - Math.ceil(d / 2)), max: 36 });
    parts.push({ label: '창의적 체험활동', score: round(33 + sum(YEARS.map(y => input.extra[`cr${y}`] ?? 0)), 3), max: 36 });
    parts.push({ label: '행동 특성', score: round(15 + sum(YEARS.map(y => input.extra[`bh${y}`] ?? 0)), 3), max: 18 });
    return { parts, total: round(sum(parts.map(p => p.score)), 3), max: 300, warnings };
  },
};

// ── 전남광주통합특별시(구 광주) ───────────────────────────────
// 원문: 2027학년도 전남광주통합특별시(구 광주) 고등학교 신입생 입학 전형요강 【부록 1】 2027학년도 고등학교 입학전형을 위한 중학교 내신 성적 산출 지침
const GJ_W: Record<string, number> = { '1-2': 18, '2-1': 36, '2-2': 36, '3-1': 45, '3-2': 45 };
const GJ_SVC = (h: number) => (h >= 7 ? 5 : h >= 6 ? 4.5 : h >= 5 ? 4 : h >= 4 ? 3.5 : 3);
export const gwangju: Region = {
  slug: 'gwangju', name: '전남광주통합특별시(구 광주)', office: '전남광주통합특별시교육청', total: 300,
  notice: '전남광주통합특별시는 2026. 7. 1. 출범했지만, 구 광주 전형요강에 “2027학년도 고등학교 입학전형은 2026. 3. 31. 공고된 「2027학년도 광주광역시 고등학교 입학전형 기본계획」에 따라 시행”하며 요강의 ‘광주광역시’는 종전 광주광역시 관할구역을 뜻한다고 적혀 있습니다. 옛 전남 지역은 전라남도교육청의 2027학년도 기본계획을 따로 따릅니다. 이 계산기는 옛 광주 지역 기준입니다. 옛 전남 지역은 전남광주통합특별시(구 전남) 계산기를 쓰세요.',
  source: { title: '2027학년도 전남광주통합특별시(구 광주) 고등학교 신입생 입학 전형요강 【부록 1】 중학교 내신 성적 산출 지침', url: 'https://www.hischool.go.kr/entrance/sido/view.do?nttId=21266', publisher: '전남광주통합특별시교육청 공고 제2026-10007호 (2026. 7. 10.)' },
  scope: '옛 광주 지역 교육감 선발 후기 고등학교(평준화 일반고 등) 입학전형에 적용됩니다. 학교장이 선발하는 학교는 각 학교 전형요강을 따릅니다.',
  semesters: pick('1-2', '2-1', '2-2', '3-1', '3-2'), optionalSemesters: true, usesRaw: false,
  service: 'perYear', extrasTitle: '창의적 체험활동 · 행동발달',
  extras: [
    ...YEARS.map(y => ({ id: `cr${y}`, label: `${y}학년 창의적 체험활동(자율·동아리·진로) 가산점`, min: 0, max: 0.5, step: 0.1, value: 0, hint: '기본 4.5점에 0.5점 범위에서 가산. 정·부반장, 대의원, 학생회 간부, 학교행사 유공 학교장 표창, 동아리 부서 정·부반장 등 (학업성적관리위원회 결정)' })),
    ...YEARS.map(y => ({ id: `bh${y}`, label: `${y}학년 행동발달 가산점`, min: 0, max: 0.5, step: 0.1, value: 0, hint: '기본 4.5점에 0.5점 범위에서 가산. 교내 효행상·선행상·모범상 등 표창 (학업성적관리위원회 결정)' })),
  ],
  summary: [
    { label: '일반교과 (1학년 18 · 2학년 72 · 3학년 90점)', value: '180점' },
    { label: '체육·음악·미술 (3년 합산)', value: '60점' },
    { label: '출석 (학년별 5점)', value: '15점' },
    { label: '봉사활동 (학년별 기본 3점 + 2점)', value: '15점' },
    { label: '창의적 체험활동 (학년별 기본 4.5점 + 0.5점)', value: '15점' },
    { label: '행동발달 (학년별 기본 4.5점 + 0.5점)', value: '15점' },
  ],
  notes: [
    '일반교과는 1학년 2학기 18점, 2학년 학기마다 36점, 3학년 학기마다 45점입니다. 학기 점수 = (성취도 환산점수 합 ÷ (과목 수 × 5)) × 학기 배점. 원점수는 쓰지 않습니다.',
    '체육·음악·미술은 3년 전체를 합쳐 60 × (A 개수×5 + B 개수×4 + C 개수×3) ÷ (전체 과목 수 × 5)로 계산합니다. 1학년 1학기에 체육·예술 성적이 있으면 1학년 2학기 칸에 더해 넣으세요.',
    '한 학년에서 한 학기 성적이 없으면 같은 학년 다른 학기 성적으로, 한 학년 성적이 모두 없으면 바로 위 학년 성적으로, 위 학년도 없으면 바로 아래 학년 성적으로 학기별로 대신합니다.',
    '출석은 학년마다 미인정 결석 일수로 매기며, 미인정 지각·조퇴·결과 3회를 결석 1일로 봅니다(0일 5점, 1~2일 4점 … 9일 이상 0점).',
    '봉사활동은 학년마다 연간 7시간 이상 5점, 6시간 4.5점, 5시간 4점, 4시간 3.5점, 3시간 이하 3점입니다.',
  ],
  selection: [
    '옛 광주 지역 평준화 일반고는 이 300점 총점으로 같은 중학교 안 석차를 매긴 <strong>석차백분율</strong>(석차 ÷ 3학년 재적자 수 × 100)로 합격자를 정합니다. 학교 전체 점수가 있어야 나오는 값이라 이 계산기로는 구할 수 없습니다.',
    '남녀 구분 없이 석차백분율이 낮은(성적이 좋은) 순서로 일반고 총 정원만큼 합격자를 뽑습니다. 지원자가 정원보다 적으면 원칙적으로 전원 합격입니다.',
    '합격자는 남녀별로 석차백분율에 따라 3등급(8% 이하, 8% 초과~80% 이하, 80% 초과)으로 나눈 뒤, 선지원으로 정원의 20%, 후지원으로 80%를 등급별 추첨으로 배정합니다(등급별 배정 인원은 조정될 수 있음).',
    '비평준화 일반고(광일고, 호남삼육고, 서진여고 보통과) 등 학교장이 선발하는 학교는 각 학교 전형요강을 따릅니다.',
    '근거: 2027학년도 전남광주통합특별시(구 광주) 고등학교 신입생 입학 전형요강.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    const has = (k: string) => input.sem[k].on && genCount(input.sem[k]) > 0;
    const pairs: Record<number, string[]> = { 1: ['1-2'], 2: ['2-1', '2-2'], 3: ['3-1', '3-2'] };
    const src: Record<string, string> = {};
    for (const y of [3, 2, 1]) {
      const ks = pairs[y];
      const avail = ks.filter(has);
      for (const k of ks) {
        if (has(k)) { src[k] = k; continue; }
        if (avail.length) { src[k] = avail[0]; warnings.push(`${k.replace('-', '학년 ')}학기 성적이 없어 같은 학년 다른 학기 성적으로 대신했습니다.`); continue; }
        const up = y < 3 ? pairs[y + 1] : [];
        const alt = (k.endsWith('-2') ? up[up.length - 1] : up[0]);
        if (alt && src[alt]) { src[k] = src[alt]; warnings.push(`${y}학년 성적이 없어 ${y + 1}학년 성적으로 대신했습니다.`); }
      }
    }
    // 위 학년도 없으면 바로 아래 학년의 같은 학기로 (3-1←2-1, 3-2←2-2, 2-1←1-2)
    const down: Record<string, string> = { '3-1': '2-1', '3-2': '2-2', '2-1': '1-2', '2-2': '1-2' };
    for (const k of ['2-1', '2-2', '3-1', '3-2']) {
      if (src[k]) continue;
      const d = down[k];
      if (src[d]) { src[k] = src[d]; warnings.push(`${k[0]}학년 성적이 없어 ${d[0]}학년 성적으로 대신했습니다.`); }
    }
    let gen = 0;
    for (const k of Object.keys(GJ_W)) {
      const from = src[k];
      if (!from) { warnings.push('일반교과 과목 수를 넣어 주세요.'); return { parts, total: NaN, max: 300, warnings }; }
      const x = input.sem[from];
      const v = round(genAchSum(x) / (genCount(x) * 5), 5) * GJ_W[k];
      gen += v;
    }
    parts.push({ label: '일반교과', score: round(gen, 3), max: 180 });
    const pe = peAll(input, Object.keys(GJ_W));
    const pn = sum(pe);
    if (!pn) warnings.push('체육·음악·미술 과목 수가 0이어서 체육·예술 점수를 0으로 계산했습니다.');
    parts.push({ label: '체육·음악·미술', score: pn ? round(60 * round(pe.reduce((t, c, i) => t + c * ACH3[i], 0) / (pn * 5), 3), 3) : 0, max: 60 });
    for (const y of YEARS) { const d = absentDays(input.att[y]); parts.push({ label: `${y}학년 출석 (결석 ${d}일로 계산)`, score: Math.max(0, 5 - Math.ceil(d / 2)), max: 5 }); }
    for (const y of YEARS) { const h = Math.floor(Math.max(0, input.svc[y] ?? 0)); parts.push({ label: `${y}학년 봉사활동 (${h}시간)`, score: GJ_SVC(h), max: 5 }); }
    parts.push({ label: '창의적 체험활동', score: round(13.5 + sum(YEARS.map(y => Math.min(0.5, input.extra[`cr${y}`] ?? 0))), 3), max: 15 });
    parts.push({ label: '행동발달', score: round(13.5 + sum(YEARS.map(y => Math.min(0.5, input.extra[`bh${y}`] ?? 0))), 3), max: 15 });
    return { parts, total: round(sum(parts.map(p => p.score)), 3), max: 300, warnings: [...new Set(warnings)] };
  },
};

// ── 경상북도 ─────────────────────────────────────────────────
// 원문: 2027학년도 경상북도 고등학교 입학전형 기본계획(변경본) [부록 1] 2027학년도 고입전형 중학교 내신 성적 산출지침
const GB_SVC = (h: number) => (h >= 10 ? 6 : h >= 6 ? 5 : 4);
export const gyeongbuk: Region = {
  slug: 'gyeongbuk', name: '경상북도', total: 300,
  source: { title: '2027학년도 경상북도 고등학교 입학전형 기본계획(변경본) [부록 1] 고입전형 중학교 내신 성적 산출지침', url: 'https://www.hischool.go.kr/entrance/sido/view.do?nttId=21279', publisher: '경상북도교육청 (고입정보포털 게시)' },
  scope: '경북 고등학교 입학전형 내신성적에 적용됩니다. 평준화 지역(포항시)과 비평준화 지역 일반고 모두 이 점수를 씁니다.',
  grades: 'rank',
  semesters: [], optionalSemesters: false, usesRaw: false,
  service: 'perYear', extrasTitle: '행동특성 · 창의적 체험활동',
  extras: [
    ...YEARS.map(y => ({ id: `bh${y}`, label: `${y}학년 행동특성 가산점`, min: 0, max: 1, step: 1, value: 0, hint: '선행상·효행상·모범학생상 등 교내상이 있으면 1점' })),
    ...YEARS.map(y => ({ id: `cr${y}`, label: `${y}학년 창의적 체험활동 가산점`, min: 0, max: 1, step: 0.5, value: 0, hint: '학급 실장·부실장, 학생회 서기·부장급 이상 1년 1점(한 학기 0.5점) / 창체 관련 교내상 1점. 학년별 최대 1점' })),
  ],
  summary: [
    { label: '교과 (기본 96점 + 석차 반영 144점)', value: '240점' },
    { label: '출석 (3년 합산)', value: '18점' },
    { label: '봉사활동 (학년당 6점)', value: '18점' },
    { label: '행동특성 (학년당 기본 3점 + 가산 1점)', value: '12점' },
    { label: '창의적 체험활동 (봉사 제외, 학년당 기본 3점 + 가산 1점)', value: '12점' },
  ],
  selection: [
    '경북 일반고는 <strong>이 300점 총점으로 선발</strong>합니다. 교과 점수 안에 이미 학교 안 석차가 들어가 있습니다.',
    '평준화지역(포항시 14개교)은 이 점수로 지역 전체 정원만큼 남녀 구분 없이 선발한 뒤, 선지원·후추첨으로 배정합니다.',
    '비평준화지역 일반고도 이 300점으로 전형합니다.',
    '근거: 2027학년도 경상북도 고등학교 입학전형 기본계획(변경본).',
  ],
  notes: [
    '교과 성적 = 96 + 144 × (1 − 개인별 석차 ÷ 3학년 재적자 수). 재적자가 10명 이하면 10명으로 계산하고, 소수 셋째 자리까지 구합니다.',
    '석차는 학기별 성취도 평균 평점(A 5점 … E 1점, 체육·예술 A 5·B 4·C 3점)을 모든 학기에 걸쳐 더한 총합으로 같은 중학교 3학년 안에서 매깁니다. 학교에서 확인해야 합니다.',
    '출석은 3년 미인정 결석 일수로 매기며, 미인정 지각·조퇴·결과 3회를 결석 1일로 봅니다(0일 18점, 2일마다 1점씩 줄어 17일 이상 9점).',
    '봉사활동은 학년마다 10시간 이상 6점, 6~9시간 5점, 5시간 이하 4점입니다.',
  ],
  compute(input) {
    const parts: Part[] = [], warnings: string[] = [];
    const rk = input.rank;
    if (!rk || !(rk.total >= 1) || !(rk.rank >= 1) || rk.rank > rk.total) { warnings.push('석차와 3학년 학생 수를 넣어 주세요. 석차는 학생 수보다 클 수 없습니다.'); return { parts, total: NaN, max: 300, warnings }; }
    const n = Math.max(10, rk.total);
    if (rk.total <= 10) warnings.push('3학년 재적자가 10명 이하라 지침에 따라 10명으로 계산했습니다.');
    parts.push({ label: `교과 (${rk.total}명 중 ${rk.rank}등)`, score: round(96 + 144 * (1 - rk.rank / n), 3), max: 240 });
    const d = totalAbsent(input);
    parts.push({ label: `출석 (3년 결석 ${d}일로 계산)`, score: Math.max(9, 18 - Math.ceil(d / 2)), max: 18 });
    for (const y of YEARS) { const h = Math.floor(Math.max(0, input.svc[y] ?? 0)); parts.push({ label: `${y}학년 봉사활동 (${h}시간)`, score: GB_SVC(h), max: 6 }); }
    parts.push({ label: '행동특성', score: 9 + sum(YEARS.map(y => Math.min(1, input.extra[`bh${y}`] ?? 0))), max: 12 });
    parts.push({ label: '창의적 체험활동 (봉사 제외)', score: 9 + sum(YEARS.map(y => Math.min(1, input.extra[`cr${y}`] ?? 0))), max: 12 });
    return { parts, total: round(sum(parts.map(p => p.score)), 3), max: 300, warnings };
  },
};

export const REGIONS: Region[] = [gyeonggi, gangwon, chungbuk, chungnam, jeonbuk, jeonnam, gwangju, gyeongbuk, gyeongnam, jeju];

/** 지침 원문은 확인했지만, 교과 점수를 학교 안 석차로 매겨 성적표만으로는 계산할 수 없어 아직 만들지 않은 지역 */
export const PENDING_REGIONS: string[] = [];
