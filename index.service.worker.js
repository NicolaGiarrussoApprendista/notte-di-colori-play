// Dopo la prima apertura il gioco funziona senza connessione.
// Una versione nuova si scarica in secondo piano e si usa dall'apertura successiva.
const NOME = 'notte-di-colori-play-82f5dd558299';
const FILE = ['index.html', 'index.js', 'index.wasm', 'index.pck', 'index.audio.worklet.js', 'index.audio.position.worklet.js', 'index.manifest.json', 'index.icon.png', 'index.apple-touch-icon.png', 'index.144x144.png', 'index.180x180.png', 'index.512x512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NOME).then((c) => c.addAll(FILE.map((f) => new Request(f, {cache: 'no-cache'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
	.then((k) => Promise.all(k.filter((n) => n.startsWith('notte-di-colori-play-') && n !== NOME).map((n) => caches.delete(n))))
	.then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
	if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
	const cosa = e.request.mode === 'navigate' ? 'index.html' : e.request;
	e.respondWith(caches.open(NOME).then((c) => c.match(cosa, {ignoreSearch: true})).then((r) => r || fetch(e.request)));
});
