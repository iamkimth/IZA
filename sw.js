/* ============================================================================
   IZA TILE MATCH — OFFLINE-FIRST PWA SERVICE WORKER
   - Versioned cache (safe automatic updates; NEVER touches localStorage Save Data!)
   - Ignores ?r=<seq> query on Animated WebP replays so all 10 IZA poses animate 100% offline
   - Zero external requests, zero analytics, zero ads
   ============================================================================ */
const CACHE_VERSION = 'iza-tile-match-v4.5.0';
const SHELL_CACHE = CACHE_VERSION + '-shell';
const MEDIA_CACHE = CACHE_VERSION + '-media';

const CORE_SHELL_ASSETS = [
  "./",
  "./index.html",
  "./css/v4_phase2.css",
  "./js/i18n.js",
  "./manifest.webmanifest",
  "./icons/favicon-64.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./fonts/CozyThai-Regular.otf",
  "./fonts/CozyThai-Bold.otf",
  "./assets/atlas.json",
  "./assets/01_tiles.png",
  "./assets/02_buttons.png",
  "./assets/03_chests.png",
  "./assets/04_leagues.png",
  "./assets/05_rewards.png",
  "./assets/06_avatars.png",
  "./assets/07_logo.png",
  "./assets/08_ui.png",
  "./assets/splash_cover.png",
  "./assets/buttons/Adventure_Map.png",
  "./assets/buttons/Level_Race.png",
  "./backgrounds/BG_01_Paradise_Beach.png",
  "./mascot/iza/01_welcome.png",
  "./mascot/iza/anim/01_welcome.webp"
];

const FULL_OFFLINE_MEDIA = [
  "./assets/adventure_map/mascot/sliced/iza_adv_jump.png",
  "./assets/adventure_map/mascot/sliced/iza_adv_map.png",
  "./assets/adventure_map/mascot/sliced/iza_adv_walk.png",
  "./assets/adventure_map/mascot/sliced/iza_adv_wave.png",
  "./assets/adventure_map/ui/sliced/btn_completed.png",
  "./assets/adventure_map/ui/sliced/btn_current.png",
  "./assets/adventure_map/ui/sliced/btn_locked.png",
  "./assets/adventure_map/ui/sliced/btn_unlocked.png",
  "./assets/adventure_map/ui/sliced/sign_01.png",
  "./assets/adventure_map/ui/sliced/sign_02.png",
  "./assets/adventure_map/ui/sliced/sign_03.png",
  "./assets/adventure_map/ui/sliced/sign_04.png",
  "./assets/adventure_map/ui/sliced/sign_05.png",
  "./assets/adventure_map/ui/sliced/sign_06.png",
  "./assets/adventure_map/ui/sliced/sign_07.png",
  "./assets/adventure_map/ui/sliced/sign_08.png",
  "./assets/adventure_map/ui/sliced/sign_09.png",
  "./assets/adventure_map/ui/sliced/sign_10.png",
  "./assets/adventure_map/worlds/01_paradise_beach.png",
  "./assets/adventure_map/worlds/02_hibiscus_garden.png",
  "./assets/adventure_map/worlds/03_crystal_waterfall.png",
  "./assets/adventure_map/worlds/04_emerald_jungle.png",
  "./assets/adventure_map/worlds/05_butterfly_valley.png",
  "./assets/adventure_map/worlds/06_mushroom_forest.png",
  "./assets/adventure_map/worlds/07_diamond_cave.png",
  "./assets/adventure_map/worlds/08_volcano_island.png",
  "./assets/adventure_map/worlds/09_moonlight_lagoon.png",
  "./assets/adventure_map/worlds/10_golden_kingdom.png",
  "./assets/tiles/02_Sweet_Bakery.webp",
  "./assets/tiles/03_Cute_Birds.webp",
  "./assets/tiles/04_Magical_Forest.webp",
  "./assets/tiles/05_Fantasy_Treasure.webp",
  "./audio/voice/aha.mp3",
  "./audio/voice/amazing.mp3",
  "./audio/voice/awesome.mp3",
  "./audio/voice/excellent.mp3",
  "./audio/voice/fantastic.mp3",
  "./audio/voice/good.mp3",
  "./audio/voice/great.mp3",
  "./audio/voice/grrr.mp3",
  "./audio/voice/hmm.mp3",
  "./audio/voice/manifest.json",
  "./audio/voice/oops.mp3",
  "./audio/voice/perfect.mp3",
  "./audio/voice/try_again.mp3",
  "./audio/voice/well_done.mp3",
  "./audio/voice/wow.mp3",
  "./audio/voice/zzz.mp3",
  "./backgrounds/BG_02_Hibiscus_Garden.png",
  "./backgrounds/BG_03_Crystal_Waterfall.png",
  "./backgrounds/BG_04_Emerald_Jungle.png",
  "./backgrounds/BG_05_Butterfly_Valley.png",
  "./backgrounds/BG_06_Mushroom_Forest.png",
  "./backgrounds/BG_07_Diamond_Cave.png",
  "./backgrounds/BG_08_Volcano_Island.png",
  "./backgrounds/BG_09_Moonlight_Lagoon.png",
  "./backgrounds/BG_10_Golden_Kingdom.png",
  "./mascot/iza/02_happy.png",
  "./mascot/iza/03_cozy_thinking.png",
  "./mascot/iza/04_surprised.png",
  "./mascot/iza/05_encouraging.png",
  "./mascot/iza/06_sleeping.png",
  "./mascot/iza/07_sad.png",
  "./mascot/iza/08_champion.png",
  "./mascot/iza/09_angry.png",
  "./mascot/iza/10_hint.png",
  "./mascot/iza/anim/02_happy.webp",
  "./mascot/iza/anim/03_thinking.webp",
  "./mascot/iza/anim/04_surprised.webp",
  "./mascot/iza/anim/05_cheeky.webp",
  "./mascot/iza/anim/06_sleeping.webp",
  "./mascot/iza/anim/07_sad.webp",
  "./mascot/iza/anim/08_champion.webp",
  "./mascot/iza/anim/09_angry.webp",
  "./mascot/iza/anim/10_hint.webp"
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    await Promise.allSettled(CORE_SHELL_ASSETS.map((url) => shell.add(url)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Clean up obsolete caches from older game versions (Save Data in localStorage is untouched!)
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k !== SHELL_CACHE && k !== MEDIA_CACHE)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();

    // Warm-cache remaining game worlds, tile sets, voices & animations in batches for full offline play
    const media = await caches.open(MEDIA_CACHE);
    const BATCH = 8;
    for (let i = 0; i < FULL_OFFLINE_MEDIA.length; i += BATCH) {
      const slice = FULL_OFFLINE_MEDIA.slice(i, i + BATCH);
      await Promise.allSettled(
        slice.map(async (url) => {
          const hit = await media.match(url, { ignoreSearch: true });
          if (!hit) await media.add(url);
        })
      );
    }
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNavOrCode =
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.webmanifest') ||
    url.pathname.endsWith('.json');

  if (isNavOrCode) {
    // Network-First so version updates roll out seamlessly; falls back to cached shell offline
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

  // Cache-First for images, Animated WebPs (including ?r=<seq> restarts!), audio MP3s & fonts
  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) {
        const cache = await caches.open(MEDIA_CACHE);
        // Store under clean search-stripped key so Animated WebP ?r=N replays hit cache offline!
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
