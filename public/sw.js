// 홈 화면 바로가기(설치)를 위한 최소한의 서비스 워커. 캐시는 하지 않고 네트워크 그대로 씁니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
