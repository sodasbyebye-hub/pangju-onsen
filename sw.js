const version='pangju-web-20261217-33'
const files=["./","cat.webp","spring.webp","inn.webp","inn.pack","machines.pack","afternoon.mp3","data.json","game.js","index.html","app.webmanifest","three-license.txt"]
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith('pangju-web-')&&k!==version)await caches.delete(k)
 await clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 e.respondWith((async()=>{
  const cache=await caches.open(version),r=await cache.match(e.request,{ignoreSearch:true})
  if(!r)return fetch(e.request)
  const range=e.request.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
  if(!range)return r
  const b=await r.arrayBuffer(),start=+range[1],end=Math.min(range[2]?+range[2]:b.byteLength-1,b.byteLength-1)
  return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type'),'Content-Range':'bytes '+start+'-'+end+'/'+b.byteLength,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})
 })())
})


