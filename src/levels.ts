export const LEVELS = {
  elementary: { name: '초등', desc: '수와 연산, 기본 도형, 비와 비율' },
  middle: { name: '중등', desc: '방정식, 함수, 기하의 기초' },
  high: { name: '고등', desc: '수열, 지수·로그, 삼각함수, 미적분' },
} as const;
export type Level = keyof typeof LEVELS;
