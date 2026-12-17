// 고등 내신 계산(5등급제) 홈 화면 바로가기(웹 앱 설치)용 정보. 수학 개념 노트와 따로 설치되도록 id·start_url·scope를 나눕니다.
import type { APIRoute } from 'astro';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const GET: APIRoute = () => new Response(JSON.stringify({
  id: `${base}/naesin/high/`,
  name: '고등 내신 계산',
  short_name: '고등 내신',
  description: '고교 내신 5등급제 석차등급, 성취도, 평균 등급을 계산합니다',
  lang: 'ko',
  start_url: `${base}/naesin/high/`,
  scope: `${base}/naesin/`,
  display: 'standalone',
  background_color: '#fbfaf7',
  theme_color: '#0f766e',
  icons: [
    { src: `${base}/icons/naesin-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: `${base}/icons/naesin-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
  ],
}), { headers: { 'Content-Type': 'application/manifest+json' } });
