// 待辦事項通知 service worker（sw.js）
// 與 index.html 放在同一個目錄（GitHub repo 根目錄），手機通知靠它發出。
self.addEventListener('install', function (event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var dataUrl = event.notification.data && event.notification.data.url;
  var targetUrl = dataUrl ? new URL(dataUrl, self.registration.scope).href : self.registration.scope;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
      for (var i = 0; i < clientList.length; i++) {
        if ('focus' in clientList[i]) return clientList[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
