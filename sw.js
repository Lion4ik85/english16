// Офлайн: усі файли сайту в кеші. З інтернетом беремо свіжу версію, без нього (або якщо мережа мовчить 3 с) — кеш.
const CACHE = 'english16-v1'
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css', 'data/english16-data.json',
  'js/english16-trainer.js', 'js/app.js', 'js/core.js', 'js/store.js', 'js/tasks.js', 'js/mini.js', 'js/confuse.js', 'js/pics.js', 'js/drills.js', 'js/drills-more.js', 'js/session.js', 'js/views.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
]

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('english16-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', e => {
  const { request } = e
  if (request.method === 'GET' && /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(request.url)) return e.respondWith(font(request))
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  e.respondWith(answer(e))
})
async function answer(e) {
  const cache = await caches.open(CACHE)
  const cached = await cache.match(e.request, { ignoreSearch: true }) ?? (e.request.mode === 'navigate' ? await cache.match('index.html') : undefined)
  const net = fetch(e.request, { cache: 'no-cache' })
  e.waitUntil(net.then(res => res.ok && cache.put(e.request, res.clone())).catch(() => {}))
  if (!cached) return net
  const slow = new Promise(r => setTimeout(r, 3000, cached))
  return Promise.race([net.then(res => res.ok ? res : cached, () => cached), slow])
}
// Шрифти не змінюються: один раз завантажили й беремо з кешу.
async function font(request) {
  const cache = await caches.open('fonts-english16')
  const hit = await cache.match(request)
  if (hit) return hit
  const res = await fetch(request)
  if (res.ok) await cache.put(request, res.clone())
  return res
}
