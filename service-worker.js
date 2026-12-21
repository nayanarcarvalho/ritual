/* Ritual - service worker. Guarda o "casco" do app (HTML, CSS, JS, icones) em um cache versionado.
   NAO toca no IndexedDB: os dados pessoais nunca passam por aqui. */
importScripts('js/version.js');
const CACHE='ritual-'+self.APP_VERSION;
const SHELL=['./','index.html','css/app.css','css/fonts.css','js/version.js','js/app.js','js/pwa.js','manifest.json','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))))});
/* Sem skipWaiting automatico: a nova versao so assume quando a usuaria tocar em Atualizar. */
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ritual-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
/* Cada versao responde somente com o proprio cache: arquivos de versoes diferentes nunca se misturam. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;if(u.searchParams.has('nocache'))return;
e.respondWith((async()=>{const c=await caches.open(CACHE);const m=await c.match(r,{ignoreSearch:true});if(m)return m;
try{return await fetch(r)}catch(_){if(r.mode==='navigate'){const i=await c.match('index.html');if(i)return i}return new Response('Sem conexao e arquivo nao disponivel offline.',{status:503,statusText:'Offline',headers:{'Content-Type':'text/plain; charset=utf-8'}})}})())});
