importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAyEsMBWEsDYTSVNKF6nf7Uk3uq9jXIdtU",
  authDomain: "worldchat-72b4e.firebaseapp.com",
  projectId: "worldchat-72b4e",
  storageBucket: "worldchat-72b4e.firebasestorage.app",
  messagingSenderId: "905211596146",
  appId: "1:905211596146:web:efa7afd829fc3f182661eb"
});

const messaging = firebase.messaging();

// Notification recue quand l'app est fermee ou en arriere-plan
messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || (payload.data && payload.data.title) || 'WRLDCHAT';
  const body = (payload.notification && payload.notification.body) || (payload.data && payload.data.body) || 'Nouveau message';
  const url = (payload.data && payload.data.url) || './';
  self.registration.showNotification(title, {
    body: body,
    icon: './icon-192.png',
    badge: './icon-192.png',
    data: { url: url }
  });
});

// Clic sur la notification : ouvrir l'app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      return clients.openWindow(url);
    })
  );
});
