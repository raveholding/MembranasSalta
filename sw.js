/* El sistema se mudó a vincularbusiness.github.io/membranas-salta: se apaga la copia guardada de esta dirección */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('svb-app-vb-cli-membranassalta'))await caches.delete(k);await self.registration.unregister();})()));
