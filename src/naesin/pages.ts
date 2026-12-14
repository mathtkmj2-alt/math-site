// 내신 계산 쪽 목록: 첫 화면 카드, 쪽 아래 "다른 계산기·설명" 목록에 씁니다.
export interface NaesinPage { slug: string; title: string; desc: string }

export const CALCULATORS: NaesinPage[] = [
  { slug: 'rank-grade', title: '석차등급 계산', desc: '수강자 수·석차·동점자 수로 5등급제 석차등급과 중간석차 백분율을 구합니다.' },
  { slug: 'cutoff', title: '등급 커트라인표', desc: '수강자 수만 넣으면 1~5등급 석차 범위를 표로 보여 줍니다.' },
  { slug: 'achievement', title: '성취도 계산', desc: '평가 항목별 점수와 반영비율로 성취율과 성취도(A~E)를 구합니다.' },
  { slug: 'average', title: '학기 평균 등급', desc: '과목별 학점과 등급으로 학점 가중 평균 등급을 구합니다.' },
  { slug: 'convert', title: '9등급 ↔ 5등급 참고 환산', desc: '석차백분율이 겹치는 범위로 9등급과 5등급을 견주어 봅니다.' },
];

export const GUIDES: NaesinPage[] = [
  { slug: 'five-grade-system', title: '5등급제에서 바뀐 점', desc: '언제부터 적용되는지, 성적표에 성취도와 석차등급을 어떻게 함께 적는지 정리합니다.' },
  { slug: 'class-size', title: '수강자 수가 등급을 바꾸는 이유', desc: '누적인원 반올림 규칙과, 수강자 5명이면 1등급이 1명·4명이면 0명인 까닭.' },
  { slug: 'ties', title: '동점자와 중간석차', desc: '"5(3)" 읽는 법과, 등급 경계에서만 중간석차를 쓰는 이유를 예시로 봅니다.' },
  { slug: 'no-rank-subjects', title: '석차등급이 나오지 않는 과목', desc: '융합선택, 과학탐구실험, 체육·예술, 교양 과목의 성적 표시 방법.' },
  { slug: 'faq', title: '자주 묻는 질문', desc: '9등급과 5등급 비교, 학교마다 다를 수 있는 점, 계산 결과가 공식 등급이 아닌 이유.' },
];

export const naesinPath = (slug = '') => `/naesin/${slug ? slug + '/' : ''}`;
