const C="quran-v1";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","style.css?v=5","data.json","manifest.json"]))));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(e.request.method!=="GET"||(u.origin!==location.origin&&!u.pathname.startsWith("/v1/surah")&&!u.pathname.startsWith("/api/v3/reciters")))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:u.origin===location.origin})));
});
