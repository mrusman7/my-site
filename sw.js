var VERSION="recipe-lab-v14";
var FILES=["./","./index.html","./v6.js","./v11.js","./v12.js","./content/notebook2.js","./icons/logo.svg","./class.html","./content/class.js","./content/recipes.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  var q=e.request;
  if(q.method!=="GET"||new URL(q.url).origin!==location.origin||/\/(photos|gallery)\//.test(q.url))return;
  e.respondWith(fetch(q).then(function(r){if(r.status===200){var c=r.clone();caches.open(VERSION).then(function(ca){ca.put(q,c);});}return r;}).catch(function(){return caches.match(q).then(function(m){return m||(q.mode==="navigate"?caches.match("./index.html"):Response.error());});}));
});
