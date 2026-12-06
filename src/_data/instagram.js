// Instagram Feed Data Fetcher for 11ty
// Pobiera najnowsze posty z Instagram API.
// Token odświeża workflow .github/workflows/refresh-instagram-token.yml (sekret w GitHub).
// Lokalnie: wklej aktualny token do .env.
// Obrazki są pobierane do dist/ przy buildzie, bo linki z CDN Instagrama wygasają po kilku dniach.

import { mkdir, writeFile } from 'node:fs/promises';

const IMG_DIR = 'dist/assets/instagram'; // musi pasować do output dir w .eleventy.js
const PLACEHOLDER = '/assets/images/resources/instagram_1.jpg';

async function saveLocally(post) {
  try {
    const res = await fetch(post.media_url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(`${IMG_DIR}/${post.id}.jpg`, Buffer.from(await res.arrayBuffer()));
    return { ...post, media_url: `/assets/instagram/${post.id}.jpg` };
  } catch (error) {
    console.warn(`⚠️  Instagram: nie pobrano obrazka ${post.id} (${error.message}), wstawiam placeholder`);
    return { ...post, media_url: PLACEHOLDER };
  }
}

export default async function () {
  // Instagram Access Token - ustaw w zmiennych środowiskowych
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

  // Jeśli nie ma tokena, zwróć przykładowe dane
  if (!accessToken) {
    console.warn(
      '⚠️  INSTAGRAM_ACCESS_TOKEN not found. Using placeholder data.'
    );
    return {
      posts: [
        {
          id: '1',
          permalink: 'https://www.instagram.com/p/DCe5wOforMk/',
          media_url: PLACEHOLDER,
          caption: 'Hair & Hair - Trychologia',
          media_type: 'IMAGE',
        },
        {
          id: '2',
          permalink: 'https://www.instagram.com/hair.and.hair.trychologia/',
          media_url: PLACEHOLDER,
          caption: 'Gabinet Hair & Hair Kraków',
          media_type: 'IMAGE',
        },
      ],
    };
  }

  try {
    // Pobierz najnowsze posty z Instagram API
    const fields =
      'id,caption,media_type,media_url,permalink,thumbnail_url,timestamp';
    const limit = 6; // Liczba postów do wyświetlenia

    const response = await fetch(
      `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${accessToken}`
    );

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(
        `Instagram API error ${response.status}: ${body.error?.message || ''}`
      );
    }

    const data = await response.json();

    // Przefiltruj tylko zdjęcia i karuzele (pomijamy video dla uproszczenia)
    const posts = data.data
      .map((post) => ({
        id: post.id,
        permalink: post.permalink,
        media_url:
          post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url,
        caption: post.caption || '',
        media_type: post.media_type,
        timestamp: post.timestamp,
      }))
      .slice(0, 6); // Bierz tylko 6 najnowszych

    await mkdir(IMG_DIR, { recursive: true });
    const localPosts = await Promise.all(posts.map(saveLocally));

    console.log(`✅ Instagram: Fetched ${localPosts.length} posts`);

    return { posts: localPosts };
  } catch (error) {
    console.error('❌ Instagram API Error:', error.message);

    // Fallback do przykładowych danych
    return {
      posts: [
        {
          id: '1',
          permalink: 'https://www.instagram.com/hair.and.hair.trychologia/',
          media_url: PLACEHOLDER,
          caption: 'Hair & Hair',
          media_type: 'IMAGE',
        },
      ],
    };
  }
}
