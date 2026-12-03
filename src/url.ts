// 사이트가 하위 경로(예: /math-site)에 배포돼도 링크가 깨지지 않게 합니다.
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
