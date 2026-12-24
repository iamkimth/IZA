/* ============================================================================
   IZA TILE MATCH v4.6.0 — SCALABLE OFFLINE-FIRST PWA SERVICE WORKER
   - Decoupled Caches:
       SHELL_CACHE ('iza-shell-v4.6.0') -> Code/HTML/CSS/JS (~151 KB gzip)
       MEDIA_CACHE ('iza-media-v1')     -> Persistent WebP/MP3/Fonts (~23 MB)
     Updating code ONLY bumps SHELL_CACHE; returning players NEVER re-download media!
   - Progressive World Caching:
       Tier 1 (install):   Core Shell + World 1 BG + Sprites (~5.4 MB)
       Tier 2 (activate):  10 IZA Animations + 15 Voices + World 1 Map + Tile Set 2 (~9.1 MB)
       Tier 3 (on-demand & idle background): Worlds 2-10 + Tile Sets 3-5 (~8.9 MB)
     Active players automatically reach 100% Full 10-World Offline Play!
   - Ignores ?r=<seq> query on Animated WebP replays so all 10 IZA poses animate 100% offline
   - Preserves localStorage Save Data (cozy_tile_match_save_v3) 100% untouched
   ============================================================================ */
const SHELL_VERSION = 'v4.6.1';
const MEDIA_VERSION = 'v1';
const SHELL_CACHE = 'iza-shell-' + SHELL_VERSION;
const MEDIA_CACHE = 'iza-media-' + MEDIA_VERSION;

const SHELL_ASSETS = [
  './',
  './index.html',
  './css/v4_phase2.css',
  './js/i18n.js',
  './js/analytics.js',
  './manifest.webmanifest',
  './assets/atlas.json'
];

// Tier 1: Core visuals needed immediately on first paint & Home/Level 1 (~5.4 MB)
const CORE_MEDIA_ASSETS = [
  './icons/favicon-64.png',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './fonts/CozyThai-Regular.otf',
  './fonts/CozyThai-Bold.otf',
  './assets/01_tiles.webp',
  './assets/02_buttons.webp',
  './assets/03_chests.webp',
  './assets/04_leagues.webp',
  './assets/05_rewards.webp',
  './assets/06_avatars.webp',
  './assets/07_logo.webp',
  './assets/08_ui.webp',
  './assets/splash_cover.webp',
  './assets/buttons/Adventure_Map.webp',
  './assets/buttons/Level_Race.webp',
  './backgrounds/BG_01_Paradise_Beach.webp',
  './mascot/iza/01_welcome.webp',
  './mascot/iza/anim/01_welcome.webp'
];

// Tier 2: Essential gameplay pack warmed right after activate (~9.1 MB)
const ESSENTIAL_GAMEPLAY_MEDIA = [
  './audio/voice/manifest.json',
  './audio/voice/aha.mp3',
  './audio/voice/amazing.mp3',
  './audio/voice/awesome.mp3',
  './audio/voice/excellent.mp3',
  './audio/voice/fantastic.mp3',
  './audio/voice/good.mp3',
  './audio/voice/great.mp3',
  './audio/voice/grrr.mp3',
  './audio/voice/hmm.mp3',
  './audio/voice/oops.mp3',
  './audio/voice/perfect.mp3',
  './audio/voice/try_again.mp3',
  './audio/voice/well_done.mp3',
  './audio/voice/wow.mp3',
  './audio/voice/zzz.mp3',
  './mascot/iza/02_happy.webp',
  './mascot/iza/03_cozy_thinking.webp',
  './mascot/iza/04_surprised.webp',
  './mascot/iza/05_encouraging.webp',
  './mascot/iza/06_sleeping.webp',
  './mascot/iza/07_sad.webp',
  './mascot/iza/08_champion.webp',
  './mascot/iza/09_angry.webp',
  './mascot/iza/10_hint.webp',
  './mascot/iza/anim/02_happy.webp',
  './mascot/iza/anim/03_thinking.webp',
  './mascot/iza/anim/04_surprised.webp',
  './mascot/iza/anim/05_cheeky.webp',
  './mascot/iza/anim/06_sleeping.webp',
  './mascot/iza/anim/07_sad.webp',
  './mascot/iza/anim/08_champion.webp',
  './mascot/iza/anim/09_angry.webp',
  './mascot/iza/anim/10_hint.webp',
  './assets/adventure_map/mascot/sliced/iza_adv_jump.webp',
  './assets/adventure_map/mascot/sliced/iza_adv_map.webp',
  './assets/adventure_map/mascot/sliced/iza_adv_walk.webp',
  './assets/adventure_map/mascot/sliced/iza_adv_wave.webp',
  './assets/adventure_map/ui/sliced/btn_completed.webp',
  './assets/adventure_map/ui/sliced/btn_current.webp',
  './assets/adventure_map/ui/sliced/btn_locked.webp',
  './assets/adventure_map/ui/sliced/btn_unlocked.webp',
  './assets/adventure_map/ui/sliced/sign_01.webp',
  './assets/adventure_map/worlds/01_paradise_beach.webp',
  './assets/tiles/02_Sweet_Bakery.webp'
];

// Tier 3: Progressive Worlds 2-10 & Tile Sets 3-5 (~8.9 MB total)
const WORLD_ASSET_GROUPS = [
  ['./backgrounds/BG_01_Paradise_Beach.webp', './assets/adventure_map/worlds/01_paradise_beach.webp', './assets/adventure_map/ui/sliced/sign_01.webp'],
  ['./backgrounds/BG_02_Hibiscus_Garden.webp', './assets/adventure_map/worlds/02_hibiscus_garden.webp', './assets/adventure_map/ui/sliced/sign_02.webp', './assets/tiles/03_Cute_Birds.webp'],
  ['./backgrounds/BG_03_Crystal_Waterfall.webp', './assets/adventure_map/worlds/03_crystal_waterfall.webp', './assets/adventure_map/ui/sliced/sign_03.webp', './assets/tiles/04_Magical_Forest.webp'],
  ['./backgrounds/BG_04_Emerald_Jungle.webp', './assets/adventure_map/worlds/04_emerald_jungle.webp', './assets/adventure_map/ui/sliced/sign_04.webp', './assets/tiles/05_Fantasy_Treasure.webp'],
  ['./backgrounds/BG_05_Butterfly_Valley.webp', './assets/adventure_map/worlds/05_butterfly_valley.webp', './assets/adventure_map/ui/sliced/sign_05.webp'],
  ['./backgrounds/BG_06_Mushroom_Forest.webp', './assets/adventure_map/worlds/06_mushroom_forest.webp', './assets/adventure_map/ui/sliced/sign_06.webp'],
  ['./backgrounds/BG_07_Diamond_Cave.webp', './assets/adventure_map/worlds/07_diamond_cave.webp', './assets/adventure_map/ui/sliced/sign_07.webp'],
  ['./backgrounds/BG_08_Volcano_Island.webp', './assets/adventure_map/worlds/08_volcano_island.webp', './assets/adventure_map/ui/sliced/sign_08.webp'],
  ['./backgrounds/BG_09_Moonlight_Lagoon.webp', './assets/adventure_map/worlds/09_moonlight_lagoon.webp', './assets/adventure_map/ui/sliced/sign_09.webp'],
  ['./backgrounds/BG_10_Golden_Kingdom.webp', './assets/adventure_map/worlds/10_golden_kingdom.webp', './assets/adventure_map/ui/sliced/sign_10.webp']
];

const PROGRESSIVE_REMAINING_MEDIA = WORLD_ASSET_GROUPS.slice(1).flat();

async function cacheMissingList(cacheName, urls, batchSize = 6) {
  const cache = await caches.open(cacheName);
  for (let i = 0; i < urls.length; i += batchSize) {
    const slice = urls.slice(i, i + batchSize);
    await Promise.allSettled(
      slice.map(async (url) => {
        const hit = await cache.match(url, { ignoreSearch: true });
        if (!hit) {
          const resp = await fetch(url, { cache: 'default' });
          if (resp && resp.ok) await cache.put(url, resp);
        }
      })
    );
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    await cacheMissingList(SHELL_CACHE, SHELL_ASSETS, 6);
    await cacheMissingList(MEDIA_CACHE, CORE_MEDIA_ASSETS, 6);
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Delete ONLY obsolete shell caches & legacy caches; NEVER delete current persistent MEDIA_CACHE!
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k !== SHELL_CACHE && k !== MEDIA_CACHE)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();

    // Warm Tier 2 essential gameplay assets (animations, voices, World 1 map, Tile Set 2)
    await cacheMissingList(MEDIA_CACHE, ESSENTIAL_GAMEPLAY_MEDIA, 6);
  })());
});

let progressiveWarmPromise = null;
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'WARM_WORLD' && Number.isInteger(data.worldIndex)) {
    const idx = Math.max(0, Math.min(WORLD_ASSET_GROUPS.length - 1, data.worldIndex));
    const list = [
      ...WORLD_ASSET_GROUPS[idx],
      ...(WORLD_ASSET_GROUPS[idx + 1] || [])
    ];
    event.waitUntil(cacheMissingList(MEDIA_CACHE, list, 4));
  } else if (data.type === 'WARM_REMAINING_WORLDS') {
    if (!progressiveWarmPromise) {
      progressiveWarmPromise = cacheMissingList(MEDIA_CACHE, PROGRESSIVE_REMAINING_MEDIA, 4)
        .catch(() => {})
        .finally(() => { progressiveWarmPromise = null; });
    }
    event.waitUntil(progressiveWarmPromise);
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Stale-While-Revalidate for static JSON manifests (instant repeat loads + background freshness)
  if (url.pathname.endsWith('.json')) {
    event.respondWith((async () => {
      const targetCache = url.pathname.includes('/audio/') ? MEDIA_CACHE : SHELL_CACHE;
      const cache = await caches.open(targetCache);
      const cached = await cache.match(req, { ignoreSearch: true });
      const networkFetch = fetch(req).then((fresh) => {
        if (fresh && fresh.ok) cache.put(url.origin + url.pathname, fresh.clone());
        return fresh;
      }).catch(() => cached);
      return cached || networkFetch;
    })());
    return;
  }

  const isNavOrCode =
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.webmanifest');

  if (isNavOrCode) {
    // Network-First for code/shell so game updates apply seamlessly; falls back to SHELL_CACHE offline
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(SHELL_CACHE);
          cache.put(req, fresh.clone());
        }
        return fresh;
      } catch (err) {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const indexFallback = await caches.match('./index.html', { ignoreSearch: true });
          if (indexFallback) return indexFallback;
        }
        throw err;
      }
    })());
    return;
  }

  // Cache-First for all media (WebP images, Animated WebPs with ?r=<seq>, MP3 voices, fonts, icons)
  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) {
        const cache = await caches.open(MEDIA_CACHE);
        const cleanUrl = url.origin + url.pathname;
        cache.put(cleanUrl, fresh.clone());
      }
      return fresh;
    } catch (err) {
      const fallback = await caches.match(url.origin + url.pathname, { ignoreSearch: true });
      if (fallback) return fallback;
      throw err;
    }
  })());
});
