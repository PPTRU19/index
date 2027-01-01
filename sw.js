// Kalau dah ada sw.js, tambah kod ni ke dalamnya (jangan ganti).
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(self.registration.showNotification(data.title || 'Update baru', {
    body: data.body || '',
    tag: data.tag
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow(self.registration.scope));
});
