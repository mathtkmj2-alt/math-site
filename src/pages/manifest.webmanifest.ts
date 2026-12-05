// 홈 화면 바로가기(웹 앱 설치)용 정보. 배포 경로(BASE_PATH)가 붙도록 빌드 때 만듭니다.
import type { APIRoute } from 'astro';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const GET: APIRoute = () => new Response(JSON.stringify({
  name: '수학 개념 노트',
  short_name: '수학 노트',
  description: '초·중·고 수학 개념과 공식을 찾기 쉽게 정리한 사이트',
  lang: 'ko',
  start_url: `${base}/`,
  scope: `${base}/`,
  display: 'standalone',
  background_color: '#fbfaf7',
  theme_color: '#2f5bd3',
  icons: [
    { src: `${base}/icons/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: `${base}/icons/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
  ],
}), { headers: { 'Content-Type': 'application/manifest+json' } });
