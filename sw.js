var C="lugares-v4",F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;var u=new URL(e.request.url);
  if(u.hostname==="www.gstatic.com"&&u.pathname.indexOf("/firebasejs/")===0){
    e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(x){var cp=x.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return x})}));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(function(c){return c.match(e.request).then(function(r){
    var f=fetch(e.request).then(function(x){if(x&&x.ok)c.put(e.request,x.clone());return x}).catch(function(){return r});
    return r||f})}))});
