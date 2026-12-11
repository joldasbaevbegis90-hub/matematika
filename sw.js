const V='mat-v2',SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* Tashqi kutubxonalar (Supabase kitapxanasi, KaTeX, jsPDF, shriftlar): bir marta yuklansa keshda saqlanadi */
const CDN=['cdn.jsdelivr.net','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  /* Oz saytimiz: avval internet (yangi versiya), internet yoq bolsa keshdan */
  if(u.origin===location.origin){
    /* Internet sekin bolsa 4 sekunddan keyin keshdagi nusxa ashıladı (sayt qotıp qalmaydı) */
    const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});
    const slow=new Promise(ok=>setTimeout(()=>ok(null),4000)).then(()=>caches.match(r)).then(m=>m||new Promise(()=>{}));
    e.respondWith(Promise.race([net,slow]).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  /* CDN: avval keshdan, fonda yangilanadi */
  if(CDN.includes(u.hostname)){
    e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||net}));return}
  /* Supabase va YouTube ga tegilmaydi */
});
