self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(clients.claim()));

self.addEventListener('message', (event) => {
    if (event.data.type === 'TRIGGER_ALARM') {
        self.registration.showNotification("🚨 Life OS: Task Due!", {
            body: event.data.msg,
            icon: "https://cdn-icons-png.flaticon.com/512/3239/3239952.png",
            requireInteraction: true,
            tag: 'alarm-notification'
        });
    }
});