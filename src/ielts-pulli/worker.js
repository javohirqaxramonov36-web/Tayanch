/* global self, clients */
const KUTISH_MS = 30_000;
const otishlar = new Map();
const sessiyalar = new Map();
const ildiz = '/uz/ielts/';
const kalit = '__ielts_otish';

self.addEventListener('install', (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));

self.addEventListener('message', (e) => {
  if (new URL(e.source?.url ?? self.location.href).origin !== self.location.origin) return;
  if (e.data?.tur === 'ielts-chiqish') {
    sessiyalar.clear();
    otishlar.clear();
    return;
  }
  if (e.data?.tur !== 'ielts-kirish' || !e.ports[0] || !e.source?.url) return;
  const { token, endpoint, apikey, yol, muddat } = e.data;
  const manba = new URL(e.source.url);
  if (!manba.pathname.startsWith(ildiz) || manba.pathname !== yol ||
      typeof token !== 'string' || typeof apikey !== 'string' ||
      typeof endpoint !== 'string' || !Number.isFinite(muddat) || muddat <= Date.now()) return;

  const api = new URL(endpoint);
  const supabase = api.protocol === 'https:' && /^[a-z0-9]+\.supabase\.co$/.test(api.hostname);
  const mahalliy = ['127.0.0.1', 'localhost'].includes(self.location.hostname) && api.origin === self.location.origin;
  if (api.pathname !== '/functions/v1/ielts-kontent' || !(supabase || mahalliy)) return;

  const hozir = Date.now();
  for (const [id, kutish] of otishlar) if (kutish.ishlatishGacha <= hozir) otishlar.delete(id);
  for (const [id, sessiya] of sessiyalar) if (sessiya.muddat <= hozir) sessiyalar.delete(id);
  const id = crypto.randomUUID();
  otishlar.set(id, { token, endpoint, apikey, yol, muddat, ishlatishGacha: hozir + KUTISH_MS });
  e.ports[0].postMessage(id);
});

function xususiyFayl(pathname) {
  return pathname.startsWith(ildiz) || pathname.startsWith('/ielts-mock/') ||
    pathname.startsWith('/_ielts-pro/');
}

async function kontent(fayl, sessiya, sorov) {
  if (sessiya.muddat <= Date.now()) return new Response(null, { status: 401 });
  const url = new URL(sessiya.endpoint);
  url.searchParams.set('fayl', fayl);
  const headers = new Headers({ Authorization: `Bearer ${sessiya.token}`, apikey: sessiya.apikey });
  const range = sorov.headers.get('Range');
  if (range) headers.set('Range', range);
  return fetch(url, { method: sorov.method, headers, credentials: 'omit', cache: 'no-store', redirect: 'error' });
}

async function ochiqDarvoza() {
  return fetch('/uz/ielts/kirish/', { cache: 'no-store' });
}

async function sahifa(e, url, sessiya) {
  const fayl = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '');
  try {
    const javob = await kontent(fayl, sessiya, e.request);
    if (!javob.ok) {
      const ochiq = await ochiqDarvoza();
      return new Response(ochiq.body, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
    sessiyalar.set(e.resultingClientId, sessiya);
    return new Response(javob.body, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store' },
    });
  } catch {
    return ochiqDarvoza().then((r) => new Response(r.body, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    }));
  }
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || !xususiyFayl(url.pathname)) return;
  if (e.request.mode === 'navigate') {
    const id = url.searchParams.get(kalit);
    if (!id || !url.pathname.startsWith(ildiz) || url.pathname === '/uz/ielts/kirish/') return;
    const sessiya = otishlar.get(id);
    otishlar.delete(id);
    if (sessiya?.yol === url.pathname && sessiya.ishlatishGacha > Date.now() && e.resultingClientId) {
      e.respondWith(sahifa(e, url, sessiya));
    }
    return;
  }

  const sessiya = sessiyalar.get(e.clientId);
  if (!sessiya || e.request.method !== 'GET' && e.request.method !== 'HEAD') return;
  if (url.pathname === '/uz/ielts/worker.js') return;
  e.respondWith((async () => {
    try {
      const javob = await kontent(decodeURIComponent(url.pathname.slice(1)), sessiya, e.request);
      const headers = new Headers();
      for (const nom of ['content-type', 'content-range', 'accept-ranges']) {
        const qiymat = javob.headers.get(nom);
        if (qiymat) headers.set(nom, qiymat);
      }
      headers.set('Cache-Control', 'private, no-store');
      return new Response(javob.body, { status: javob.status, headers });
    } catch {
      return new Response(null, { status: 503 });
    }
  })());
});
