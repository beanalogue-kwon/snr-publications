/* S&R Lab 논문 앱(SNR_Publications)은 https://papers.beanalogue.com/ 으로 이전했습니다.
 *
 * 이 파일은 이전 주소에 남아 있는 서비스 워커·캐시를 정리하는 '킬 스위치'입니다.
 *  - 새 배포(sw.js 바이트 변경)를 인식하면 즉시 skipWaiting → activate
 *  - 그 시점에 이 앱의 캐시(접두어 `snr-publications-`)만 지우고 스스로 등록 해제한 뒤 화면을 새로 연다
 *    (같은 오리진의 다른 앱 /irb-command-center/·/snr-lounge/ 등의 캐시는 건드리지 않는다)
 *  - 이후로는 어떤 요청도 가로채지 않는다(fetch 핸들러는 통과만)
 */
var PREFIX = 'snr-publications-';

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((function () {
    var jobs = [];

    jobs.push(caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf(PREFIX) === 0) return caches.delete(k);
      }));
    }).catch(function () {}));

    jobs.push(self.registration.unregister().catch(function () {}));

    jobs.push(self.clients.matchAll({ type: 'window' }).then(function (clients) {
      clients.forEach(function (c) {
        try { c.navigate(c.url); } catch (e) { /* 무시 */ }
      });
    }).catch(function () {}));

    return Promise.all(jobs);
  })());
});

/* 가로채지 않고 네트워크로 그대로 넘긴다 */
self.addEventListener('fetch', function () {});
