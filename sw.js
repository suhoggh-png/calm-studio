/* calm 스튜디오 서비스 워커 — v2026-12-20-goyangfix
   목적: 안드로이드 Chrome 에서 '앱 설치'(PWA) 조건을 만족시키는 최소 구성.
   캐시는 두지 않는다 — 네트워크 우선 패스스루라 새로 배포한 파일이 바로 반영되고
   예전 캐시가 꼬이는 일이 없다.
   문서(index.html)만 HTTP 캐시까지 건너뛰어(no-store) 새 버전을 즉시 받아온다. */
'use strict';

var SW_VERSION = 'calm-studio-v2026-12-20-goyangfix';

self.addEventListener('install', function () {
  // 새 워커를 기다리게 하지 않고 바로 활성화
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // GET 이외(POST 등)는 브라우저 기본 동작에 맡긴다
  if (event.request.method !== 'GET') return;
  if (event.request.url.indexOf('http') !== 0) return;

  var url = event.request.url;
  var isDoc = event.request.mode === 'navigate' || /\/$|\/index\.html(\?|$)/.test(url);
  if (isDoc) {
    // 배포 직후 예전 HTML 이 캐시에서 나오지 않도록 문서는 no-store 로 새로 받는다
    try {
      event.respondWith(fetch(new Request(url, { cache: 'no-store', credentials: 'same-origin' })));
      return;
    } catch (e) {}
  }
  event.respondWith(fetch(event.request));
});
