/* codivia service worker — offline after the first open */
var CACHE='codivia-v1';
var CORE=[
  './',
  './index.html',
  './questions.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  '/NotoKufiArabic-Bold-TMEVUW2S.woff',
  '/NotoSansArabic-Regular-VO6Y2GAS.woff',
  '/NotoSansArabic-SemiBold-LKC7RROX.woff'
];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(CORE); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  var url=new URL(req.url);
  if(url.origin!==location.origin) return;

  if(req.mode==='navigate'){
    e.respondWith(
      fetch(req).then(function(r){ var cp=r.clone(); caches.open(CACHE).then(function(c){ c.put(req,cp); }); return r; })
        .catch(function(){ return caches.match('./index.html').then(function(r){ return r || caches.match('./'); }); })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(r){
        if(r && r.status===200){ var cp=r.clone(); caches.open(CACHE).then(function(c){ c.put(req,cp); }); }
        return r;
      }).catch(function(){ return hit; });
    })
  );
});
