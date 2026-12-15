/* calm 스튜디오 서비스 워커
   목적: 안드로이드 Chrome 에서 '앱 설치'(PWA) 조건을 만족시키는 최소 구성.
   캐시는 두지 않는다 — 네트워크 우선 패스스루라 새로 배포한 파일이 바로 반영되고
   예전 캐시가 꼬이는 일이 없다. */
'use strict';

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
  event.respondWith(fetch(event.request));
});
