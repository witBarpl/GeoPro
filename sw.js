/* GeoPro Ultimate – praca bez internetu. Autor aplikacji: Wit Bartosik.
   Cała aplikacja, razem z Tailwind CSS, Leaflet.js i czcionkami, jest w index.html, więc wystarczy zapisać ten jeden plik. */
const PREFIX = 'geopro-ultimate-';
const CACHE = PREFIX + 'v1';
const APP = new URL('./index.html', self.location).href;
const HOME = new URL('./', self.location).href;

/** Pobiera index.html z serwera i zapisuje go w pamięci podręcznej. Błędnej odpowiedzi (np. 404) nie zapisuje. */
async function save() {
  const res = await fetch(APP, { cache: 'no-cache' });
  if (!res.ok || !/text\/html/.test(res.headers.get('content-type') || '')) throw new Error('Nie udało się pobrać aplikacji: ' + res.status);
  // po przekierowaniu przeglądarka nie przyjęłaby odpowiedzi, dlatego tworzę ją od nowa
  const page = res.redirected ? new Response(await res.blob(), { headers: { 'content-type': 'text/html; charset=utf-8' } }) : res;
  await (await caches.open(CACHE)).put(APP, page.clone());
  return page;
}

/* Pierwsze otwarcie: zapis aplikacji. */
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(save()); });

/* Usuwa tylko własne stare kopie. Inne strony z tego samego konta GitHub zostają nietknięte. */
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

/* Otwarcie aplikacji: od razu z pamięci, a w tle sprawdzenie nowszej wersji, która pokaże się przy następnym uruchomieniu.
   Mapy z sieci i pozostałe żądania idą zwykłą drogą. */
self.addEventListener('fetch', e => {
  const url = e.request.url.split(/[?#]/)[0];
  if (e.request.mode !== 'navigate' || (url !== HOME && url !== APP)) return;
  e.respondWith((async () => {
    const ready = await (await caches.open(CACHE)).match(APP);
    if (!ready) return save();
    e.waitUntil(save().catch(() => {}));
    return ready;
  })());
});
