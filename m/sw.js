// 電波がない所でも開けるように、一度開いたページとアイコンを端末にしまっておく。
// 電波があるときは毎回ネットから新しいものを取りにいき（置き直した中身がすぐ出る）、取れないときだけしまってある分を出す
const C='saishouin-m-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;})
    .catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))));
});
