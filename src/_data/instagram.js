// Posty z Instagrama do sekcji na stronie głównej – z workera ig.hairandhair.pl (instagram-worker/, INSTAGRAM_SETUP.md).
// Build wstawia posty aktualne w chwili budowania; w przeglądarce skrypt w index.njk podmienia je na najnowsze.
// Dostęp do Instagrama ma tylko Behold.so + worker – strona i GitHub nie potrzebują żadnych kluczy.
import site from './site.js';

const PLACEHOLDER = { permalink: site.links.instagram, media_url: '/assets/images/resources/instagram_1.webp', caption: 'Hair & Hair' };

export default async function () {
  try {
    const res = await fetch(site.instagramFeed);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const posts = (await res.json()).map((p) => ({ permalink: p.permalink, media_url: p.image, caption: p.caption }));
    if (!posts.length) throw new Error('brak postów');
    return { posts };
  } catch (error) {
    console.warn(`⚠️  Instagram: ${error.message} – wstawiam zdjęcia zastępcze`);
    return { posts: Array(6).fill(PLACEHOLDER) };
  }
}
