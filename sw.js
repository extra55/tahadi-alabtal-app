const CACHE_NAME = 'tahadi-alabtal-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // تمرير جميع طلبات البيانات مباشرة إلى الشبكة لضمان تحديث النقاط والاشتراكات لحظياً
  event.respondWith(fetch(event.request));
});