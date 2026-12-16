// Feed Instagrama dla strony (osobny Cloudflare Worker – bez dostępu do voucherów). Instrukcja: ../../INSTAGRAM_SETUP.md
//   cron co godzinę  pobiera posty z feedu JSON Behold.so (Behold trzyma dostęp do Instagrama) i zapisuje je w KV
//   GET /posts       lista postów dla strony: link, opis, adres zdjęcia
//   GET /img/<id>    zdjęcie posta przez nasz serwer – odwiedzający nie łączą się z Behold ani Instagramem
// Odwiedzający czytają tylko to, co zapisał cron – nie zużywają limitu Behold (plan darmowy: 1 200 pobrań/mies.).

const POSTS = 6;
const FEED = /^https:\/\/feeds\.behold\.so\/[A-Za-z0-9]+$/;

// Tylko zdjęcia z Behold i linki do instagram.com – serwer nie pobierze niczego innego.
const IMG_HOST = /^https:\/\/([a-z0-9-]+\.)?behold\.pictures\//;
const POST_LINK = /^https:\/\/www\.instagram\.com\//;
const ID = /^[A-Za-z0-9_-]{1,64}$/;

// Posty z feedu Behold: sizes.medium = webp do 700 px (też dla wideo – miniatura).
export function cleanPosts(posts) {
  return (posts ?? [])
    .map((p) => ({
      id: String(p.id ?? ''),
      permalink: p.permalink,
      caption: String(p.altText || p.prunedCaption || p.caption || '').slice(0, 200),
      src: p.sizes?.medium?.mediaUrl,
    }))
    .filter((p) => ID.test(p.id) && POST_LINK.test(p.permalink ?? '') && IMG_HOST.test(p.src ?? ''))
    .slice(0, POSTS);
}

// Adres feedu jest sekretem: nie jest groźny, ale ktoś mógłby zużyć nasz limit pobrań.
async function update(env) {
  if (!FEED.test(env.BEHOLD_FEED_URL ?? '')) throw new Error('Instagram: brak sekretu BEHOLD_FEED_URL (INSTAGRAM_SETUP.md)');
  const res = await fetch(env.BEHOLD_FEED_URL);
  const data = await res.json().catch(() => ({}));
  const posts = cleanPosts(data.posts);
  // przy błędzie zostają ostatnie dobre posty
  if (!posts.length) throw new Error(`Instagram: brak postów z Behold (HTTP ${res.status})`);
  await env.IG.put('posts', JSON.stringify(posts));
}

const headers = (env, extra) => ({ 'Access-Control-Allow-Origin': env.SITE_URL, 'X-Content-Type-Options': 'nosniff', ...extra });

async function handle(request, env) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
  const url = new URL(request.url);
  const posts = (await env.IG.get('posts', 'json')) ?? [];

  if (url.pathname === '/posts') {
    const body = posts.map(({ id, permalink, caption }) => ({ permalink, caption, image: `${url.origin}/img/${id}` }));
    return new Response(JSON.stringify(body), { headers: headers(env, { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' }) });
  }

  const id = url.pathname.match(/^\/img\/([A-Za-z0-9_-]{1,64})$/)?.[1];
  const post = id && posts.find((p) => p.id === id); // tylko aktualne posty – nie da się pobrać dowolnego adresu
  if (post) {
    const img = await fetch(post.src, { cf: { cacheTtl: 86400, cacheEverything: true } });
    const type = img.headers.get('Content-Type') ?? '';
    if (img.ok && type.startsWith('image/')) {
      return new Response(img.body, { headers: headers(env, { 'Content-Type': type, 'Cache-Control': 'public, max-age=3600', 'Cross-Origin-Resource-Policy': 'cross-origin' }) });
    }
  }
  return new Response('not found', { status: 404, headers: headers(env) });
}

export default {
  fetch: (request, env) => handle(request, env).catch((err) => (console.error(err), new Response('error', { status: 500 }))),
  scheduled: (_event, env, ctx) => ctx.waitUntil(update(env)),
};
