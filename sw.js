importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyBaCeGbZ9lJYIfLb4F4qxbOZfYEDbY2cWc",authDomain:"shopping-25ed8.firebaseapp.com",projectId:"shopping-25ed8",messagingSenderId:"936576886363",appId:"1:936576886363:web:546d56f67e63800857c17e"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{const n=payload.data||payload.notification||{};self.registration.showNotification(n.title||'Hershkop Shop',{body:n.body||'',icon:'icon-192.png',badge:'icon-192.png',vibrate:[200,100,200]})});

self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
