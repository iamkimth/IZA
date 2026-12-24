/* ============================================================================
   IZA TILE MATCH — PRIVACY-FIRST GOOGLE ANALYTICS 4 MODULE (v4.6.1)
   Measurement ID : G-WDVZ03MFFJ
   Production URL : https://iamkimth.github.io/IZA/
   Guarantees:
   - Loads gtag.js directly (async, singleton — never injects duplicate tags)
   - Consent BEFORE load: zero Google requests/cookies until user taps Accept
   - Instant consent withdrawal anytime via Settings -> Manage Game
   - Players who decline play 100% normally without errors or nagging
   - Strictly Production-only (Staging / localhost / file:// never pollute GA4)
   - Strictly zero PII (whitelisted anonymous gameplay parameters only)
   - Built-in deduplication for page_view, game_play, level_start & level_end
   - 100% offline-safe & preserves Save Data (cozy_tile_match_save_v3) untouched
   ============================================================================ */
(function () {
  'use strict';

  const MEASUREMENT_ID = 'G-WDVZ03MFFJ';
  const CONSENT_STORAGE_KEY = 'iza_analytics_consent_v1';
  const RETURNING_STORAGE_KEY = 'iza_analytics_returning_v1';
  const PROD_HOST = 'iamkimth.github.io';
  const PROD_PATH_PREFIX = '/IZA';

  const IS_PROD = (
    location.protocol === 'https:' &&
    location.hostname === PROD_HOST &&
    (location.pathname === PROD_PATH_PREFIX || location.pathname.startsWith(PROD_PATH_PREFIX + '/'))
  );

  const IS_DEBUG_VIEW = (() => {
    try {
      const q = new URLSearchParams(location.search);
      return q.get('ga_debug') === '1' || location.hash.includes('ga_debug=1');
    } catch (e) {
      return false;
    }
  })();

  // Safe localStorage wrapper (never crashes in private mode or file://)
  function lsGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function lsSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) {}
  }

  // Non-PII new vs returning player classification (boolean flag only)
  const WAS_RETURNING = lsGet(RETURNING_STORAGE_KEY) === '1';
  const PLAYER_TYPE = WAS_RETURNING ? 'returning' : 'new';

  // Whitelisted anonymous parameters only — guarantees zero PII leakage
  const ALLOWED_PARAMS = new Set([
    'entry_source',
    'game_mode',
    'player_type',
    'level_number',
    'world_number',
    'difficulty',
    'tile_set',
    'success',
    'outcome',
    'stars',
    'duration_sec',
    'auto_finished',
    'is_retry',
    'debug_mode'
  ]);

  function sanitizeParams(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    for (const k of Object.keys(raw)) {
      if (!ALLOWED_PARAMS.has(k)) continue;
      const v = raw[k];
      if (v === undefined || v === null) continue;
      if (typeof v === 'boolean' || typeof v === 'number') {
        if (typeof v === 'number' && !Number.isFinite(v)) continue;
        out[k] = v;
      } else if (typeof v === 'string') {
        // Keep short safe enum tokens only (never user-entered text)
        const clean = v.trim().slice(0, 40);
        if (clean) out[k] = clean;
      }
    }
    return out;
  }

  // Internal state
  let consentState = (() => {
    const v = lsGet(CONSENT_STORAGE_KEY);
    return (v === 'granted' || v === 'denied') ? v : null;
  })();

  let gtagConfigured = false;
  let gtagScriptInjected = false;
  let pageViewSent = false;
  let onlineListenerBound = false;

  // Deduplication guards
  let gamePlaySentInSession = false;
  let attemptSeq = 0;
  let activeAttemptId = 0;
  let lastStartedSig = '';
  let lastStartedMs = 0;
  let lastEndedAttemptId = -1;
  let activeAttemptStartMs = 0;

  // Pending event queue if player interacts just before clicking Accept
  let pendingPlayEvent = null;
  let pendingLevelStartEvent = null;

  // In-memory inspection log (capped at 100 entries for QA/DevTools verification)
  const debugLog = [];
  function pushLog(entry) {
    debugLog.push(Object.assign({ ts: Date.now(), isProd: IS_PROD }, entry));
    if (debugLog.length > 100) debugLog.shift();
    if (IS_DEBUG_VIEW && typeof console !== 'undefined' && console.info) {
      console.info('[IZAAnalytics]', entry);
    }
  }

  function clearGACookies() {
    try {
      const cookies = (document.cookie || '').split(';');
      const host = location.hostname;
      const hostParts = host.split('.');
      const domains = [''];
      if (host && host !== 'localhost') {
        domains.push(host);
        if (hostParts.length >= 2) {
          domains.push('.' + hostParts.slice(-2).join('.'));
        }
      }
      const paths = ['/', '/IZA', '/IZA/'];
      for (const rawCookie of cookies) {
        const name = rawCookie.split('=')[0].trim();
        if (!name || !(name === '_ga' || name.startsWith('_ga_') || name === '_gid')) continue;
        for (const p of paths) {
          for (const d of domains) {
            const domPart = d ? '; domain=' + d : '';
            document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=' + p + domPart + '; SameSite=Lax';
          }
        }
      }
    } catch (e) {}
  }

  function ensureGtagStub() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
  }

  function injectGtagScriptOnce() {
    if (!IS_PROD || consentState !== 'granted') return false;
    if (navigator.onLine === false) {
      if (!onlineListenerBound) {
        onlineListenerBound = true;
        window.addEventListener('online', () => {
          onlineListenerBound = false;
          if (consentState === 'granted') loadAndConfigureGA4();
        }, { once: true });
      }
      return false;
    }

    // Hard singleton guard: never inject duplicate gtag.js script tags
    const existing = document.querySelector(
      'script[data-iza-ga4="' + MEASUREMENT_ID + '"], script[src*="googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID + '"]'
    );
    if (existing) {
      gtagScriptInjected = true;
      return true;
    }

    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    s.setAttribute('data-iza-ga4', MEASUREMENT_ID);
    s.onerror = () => {
      // Fail silently offline or if blocked by content blockers
      gtagScriptInjected = false;
    };
    (document.head || document.documentElement).appendChild(s);
    gtagScriptInjected = true;
    return true;
  }

  function loadAndConfigureGA4() {
    if (consentState !== 'granted') return;
    window['ga-disable-' + MEASUREMENT_ID] = false;
    // Mark returning flag only after consent is granted
    lsSet(RETURNING_STORAGE_KEY, '1');

    if (!IS_PROD) {
      if (!pageViewSent) {
        pageViewSent = true;
        pushLog({ event: 'page_view', status: 'dry_run_non_prod', params: { player_type: PLAYER_TYPE } });
      }
      flushPendingEvents();
      return;
    }

    ensureGtagStub();
    injectGtagScriptOnce();

    if (!gtagConfigured) {
      gtagConfigured = true;
      window.gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      window.gtag('js', new Date());
      const cfg = {
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        send_page_view: false
      };
      if (IS_DEBUG_VIEW) cfg.debug_mode = true;
      window.gtag('config', MEASUREMENT_ID, cfg);
    } else {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }

    if (!pageViewSent) {
      pageViewSent = true;
      const pvParams = IS_DEBUG_VIEW ? { debug_mode: true } : {};
      window.gtag('event', 'page_view', pvParams);
      pushLog({ event: 'page_view', status: 'sent_ga4', params: pvParams });
    }

    flushPendingEvents();
  }

  function sendEvent(eventName, rawParams) {
    const params = sanitizeParams(rawParams);
    if (IS_DEBUG_VIEW) params.debug_mode = true;

    if (consentState !== 'granted') {
      pushLog({ event: eventName, status: 'blocked_no_consent', params });
      return false;
    }

    if (!IS_PROD) {
      pushLog({ event: eventName, status: 'dry_run_non_prod', params });
      return true;
    }

    if (window['ga-disable-' + MEASUREMENT_ID] === true) {
      pushLog({ event: eventName, status: 'blocked_disabled', params });
      return false;
    }

    if (!gtagConfigured) loadAndConfigureGA4();
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
      pushLog({ event: eventName, status: 'sent_ga4', params });
      return true;
    }
    return false;
  }

  function flushPendingEvents() {
    if (consentState !== 'granted') return;
    if (pendingPlayEvent) {
      const p = pendingPlayEvent;
      pendingPlayEvent = null;
      sendEvent('game_play', p);
    }
    if (pendingLevelStartEvent) {
      const l = pendingLevelStartEvent;
      pendingLevelStartEvent = null;
      sendEvent('level_start', l);
    }
  }

  function syncUI() {
    const banner = document.getElementById('ga-consent-banner');
    if (banner) {
      const shouldShow = (consentState === null);
      banner.classList.toggle('show', shouldShow);
      banner.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
    }

    const sw = document.getElementById('toggle-analytics-consent');
    if (sw) {
      const isOn = (consentState === 'granted');
      sw.classList.toggle('on', isOn);
      sw.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    }

    const statusEl = document.getElementById('analytics-consent-status');
    if (statusEl && window.I18N) {
      statusEl.textContent = consentState === 'granted'
        ? window.I18N.t('analytics_status_on')
        : window.I18N.t('analytics_status_off');
    }
  }

  function setConsent(decision) {
    const normalized = (decision === 'granted') ? 'granted' : 'denied';
    consentState = normalized;
    lsSet(CONSENT_STORAGE_KEY, normalized);

    if (normalized === 'granted') {
      loadAndConfigureGA4();
    } else {
      window['ga-disable-' + MEASUREMENT_ID] = true;
      pendingPlayEvent = null;
      pendingLevelStartEvent = null;
      if (typeof window.gtag === 'function') {
        try {
          window.gtag('consent', 'update', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
        } catch (e) {}
      }
      clearGACookies();
      pushLog({ event: 'consent_withdrawn', status: 'denied', params: {} });
    }

    syncUI();
    return consentState;
  }

  // Public gameplay tracking methods with strict deduplication
  function trackGamePlay(meta) {
    if (gamePlaySentInSession) return false;
    gamePlaySentInSession = true;

    const payload = sanitizeParams({
      entry_source: (meta && meta.entrySource) || 'home_play',
      game_mode: (meta && meta.gameMode) || 'adventure',
      player_type: PLAYER_TYPE
    });

    if (consentState === null) {
      pendingPlayEvent = payload;
      pushLog({ event: 'game_play', status: 'queued_pending_consent', params: payload });
      return false;
    }
    return sendEvent('game_play', payload);
  }

  function trackLevelStart(meta) {
    const mode = (meta && meta.gameMode) || 'adventure';
    const levelNum = Math.max(1, Number((meta && meta.levelNumber) || 1));
    const worldNum = Math.max(1, Number((meta && meta.worldNumber) || (Math.floor((levelNum - 1) / 50) + 1)));
    const difficulty = (meta && meta.difficulty) || 'normal';
    const tileSet = (meta && meta.tileSet) || 'tropical';
    const isRetry = !!(meta && meta.isRetry);

    // Guard against rapid duplicate invocation (e.g. double-tap within 500ms)
    const now = Date.now();
    const sig = `${mode}|${levelNum}|${difficulty}|${isRetry ? 1 : 0}`;
    if (sig === lastStartedSig && (now - lastStartedMs) < 500) {
      return false;
    }
    lastStartedSig = sig;
    lastStartedMs = now;

    attemptSeq += 1;
    activeAttemptId = attemptSeq;
    activeAttemptStartMs = now;

    // Starting any level also guarantees game_play is recorded once per session
    if (!gamePlaySentInSession) {
      trackGamePlay({ entrySource: (meta && meta.entrySource) || mode, gameMode: mode });
    }

    const payload = sanitizeParams({
      level_number: levelNum,
      world_number: worldNum,
      game_mode: mode,
      difficulty: difficulty,
      tile_set: tileSet,
      is_retry: isRetry
    });

    if (consentState === null) {
      pendingLevelStartEvent = payload;
      pushLog({ event: 'level_start', status: 'queued_pending_consent', params: payload });
      return false;
    }
    return sendEvent('level_start', payload);
  }

  function trackLevelEnd(meta) {
    // Strictly one level_end per level attempt (prevents duplicate win/lose firing)
    if (activeAttemptId > 0 && lastEndedAttemptId === activeAttemptId) {
      return false;
    }
    lastEndedAttemptId = activeAttemptId;

    const mode = (meta && meta.gameMode) || 'adventure';
    const levelNum = Math.max(1, Number((meta && meta.levelNumber) || 1));
    const worldNum = Math.max(1, Number((meta && meta.worldNumber) || (Math.floor((levelNum - 1) / 50) + 1)));
    const difficulty = (meta && meta.difficulty) || 'normal';
    const success = !!(meta && meta.success);
    const outcome = success ? 'win' : ((meta && meta.outcome) || 'lose');
    const stars = success ? Math.max(1, Math.min(3, Number((meta && meta.stars) || 1))) : 0;

    let durationSec = Number((meta && meta.durationSec) || 0);
    if (!Number.isFinite(durationSec) || durationSec <= 0) {
      durationSec = activeAttemptStartMs > 0 ? Math.round((Date.now() - activeAttemptStartMs) / 1000) : 1;
    }
    durationSec = Math.max(1, Math.min(7200, Math.round(durationSec)));

    const payload = sanitizeParams({
      level_number: levelNum,
      world_number: worldNum,
      game_mode: mode,
      difficulty: difficulty,
      success: success,
      outcome: outcome,
      stars: stars,
      duration_sec: durationSec,
      auto_finished: !!(meta && meta.autoFinished)
    });

    return sendEvent('level_end', payload);
  }

  function initUI() {
    const acceptBtn = document.getElementById('btn-ga-accept');
    const declineBtn = document.getElementById('btn-ga-decline');
    const toggleBtn = document.getElementById('toggle-analytics-consent');

    if (acceptBtn && !acceptBtn.dataset.gaBound) {
      acceptBtn.dataset.gaBound = '1';
      acceptBtn.addEventListener('click', () => setConsent('granted'));
    }
    if (declineBtn && !declineBtn.dataset.gaBound) {
      declineBtn.dataset.gaBound = '1';
      declineBtn.addEventListener('click', () => setConsent('denied'));
    }
    if (toggleBtn && !toggleBtn.dataset.gaBound) {
      toggleBtn.dataset.gaBound = '1';
      toggleBtn.addEventListener('click', () => {
        setConsent(consentState === 'granted' ? 'denied' : 'granted');
      });
    }

    // Set initial disable flag BEFORE any network activity
    if (consentState === 'granted') {
      loadAndConfigureGA4();
    } else {
      window['ga-disable-' + MEASUREMENT_ID] = true;
    }

    // Show consent banner gently after splash settles if undecided
    if (consentState === null) {
      setTimeout(syncUI, 900);
    } else {
      syncUI();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }

  window.IZAAnalytics = {
    MEASUREMENT_ID,
    isProduction: () => IS_PROD,
    isDebugView: () => IS_DEBUG_VIEW,
    getConsent: () => consentState,
    setConsent,
    syncUI,
    trackGamePlay,
    trackLevelStart,
    trackLevelEnd,
    getLog: () => debugLog.slice(),
    getStatus: () => ({
      measurementId: MEASUREMENT_ID,
      isProduction: IS_PROD,
      isDebugView: IS_DEBUG_VIEW,
      consent: consentState,
      gtagScriptInjected,
      gtagConfigured,
      pageViewSent,
      gamePlaySentInSession,
      playerType: PLAYER_TYPE,
      gaDisabledFlag: !!window['ga-disable-' + MEASUREMENT_ID],
      gtagScriptCount: document.querySelectorAll('script[src*="googletagmanager.com/gtag/js"]').length,
      eventsLogged: debugLog.length
    })
  };
})();
