// โหลดเวอร์ชันล่าสุดจากเว็บก่อนเสมอ ใช้สำเนาในเครื่องเฉพาะตอนไม่มีอินเทอร์เน็ต
const C='mdm-quote-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return r})
    .catch(async()=>(await caches.match('./'))||Response.error()));
});
