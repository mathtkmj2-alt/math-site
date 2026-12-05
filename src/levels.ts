export const LEVELS = {
  elementary: { name: '초등', desc: '수와 연산, 기본 도형, 비와 비율' },
  middle: { name: '중등', desc: '방정식, 함수, 기하의 기초' },
  high: { name: '고등', desc: '수열, 지수·로그, 삼각함수, 미적분' },
} as const;
export type Level = keyof typeof LEVELS;

// 드롭다운에 보일 학년(과목) 순서
export const GRADES: Record<Level, string[]> = {
  elementary: ['초1', '초2', '초3', '초4', '초5', '초6'],
  middle: ['중1', '중2', '중3'],
  high: ['공통수학1', '공통수학2', '대수', '미적분Ⅰ', '확률과 통계', '미적분Ⅱ', '기하'],
};

export const GRADE_LABEL: Record<string, string> = {
  '초1': '1학년', '초2': '2학년', '초3': '3학년', '초4': '4학년', '초5': '5학년', '초6': '6학년',
  '공통수학1': '공통수학1 (고1 1학기)', '공통수학2': '공통수학2 (고1 2학기)',
};
export const gradeLabel = (g: string) => GRADE_LABEL[g] ?? g;

// 중학교 단원별 학기 (2022 개정 교과서 목차 기준)
const MIDDLE_TERM: Record<string, 1 | 2> = {
  '소인수분해': 1, '정수와 유리수': 1, '문자와 식': 1, '좌표평면과 그래프': 1,
  '기본 도형': 2, '평면도형의 성질': 2, '입체도형의 성질': 2, '자료의 정리와 해석': 2,
  '수와 식': 1, '일차부등식': 1, '연립일차방정식': 1, '일차함수': 1,
  '도형의 성질': 2, '삼각형의 성질': 2, '사각형의 성질': 2, '도형의 닮음': 2, '닮음의 응용': 2, '피타고라스 정리': 2, '확률': 2,
  '실수와 그 계산': 1, '다항식의 곱셈과 인수분해': 1, '이차방정식': 1, '이차함수': 1,
  '삼각비': 2, '원의 성질': 2, '통계': 2,
};
// 학기: frontmatter의 term이 있으면 그 값, 없으면 중학교는 단원 이름으로 정함
export const termOf = (level: Level, category: string, term?: 1 | 2): 1 | 2 | null =>
  term ?? (level === 'middle' ? MIDDLE_TERM[category] ?? null : null);
export const HAS_TERMS: Record<Level, boolean> = { elementary: true, middle: true, high: false };

// 학년·과목별 고유 주소 (/level/<level>/<slug>/), 학기는 <slug>-<학기>
export const GRADE_SLUG: Record<string, string> = {
  '초1': '1', '초2': '2', '초3': '3', '초4': '4', '초5': '5', '초6': '6',
  '중1': '1', '중2': '2', '중3': '3',
  '공통수학1': 'common-math-1', '공통수학2': 'common-math-2', '대수': 'algebra',
  '미적분Ⅰ': 'calculus-1', '확률과 통계': 'probability-statistics', '미적분Ⅱ': 'calculus-2', '기하': 'geometry',
};
export const gradeSlug = (grade: string, term?: 1 | 2 | null) => GRADE_SLUG[grade] + (term ? `-${term}` : '');
export const gradePath = (level: Level, grade: string, term?: 1 | 2 | null) => `/level/${level}/${gradeSlug(grade, term)}/`;
// 제목·검색용 이름: 초등은 "초등 3학년", 중등은 "중1", 고등은 과목명
export const gradeTitle = (level: Level, grade: string, term?: 1 | 2 | null) =>
  (level === 'elementary' ? `초등 ${gradeLabel(grade)}` : grade) + (term ? ` ${term}학기` : '');
// 검색에서 흔히 쓰는 다른 표기
export const GRADE_ALIAS: Record<string, string> = { '미적분Ⅰ': '미적분1', '미적분Ⅱ': '미적분2', '확률과 통계': '확통' };
