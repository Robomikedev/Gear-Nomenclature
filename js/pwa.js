(function () {
  'use strict';

  let deferredPrompt = null;

  function isStandalone() {
    try {
      return Boolean(
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true
      );
    } catch (e) {
      return false;
    }
  }

  function isIosSafari() {
    const ua = (window.navigator && window.navigator.userAgent) || '';
    const isIos = /iPad|iPhone|iPod/i.test(ua) || (ua.includes('Macintosh') && 'ontouchend' in document);
    const isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua);
    return isIos && isSafari;
  }

  function syncThemeColorMeta() {
    const meta = document.getElementById('metaThemeColor') || document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const dark = Boolean(document.documentElement && document.documentElement.dataset.theme === 'dark');
    meta.setAttribute('content', dark ? '#141414' : '#FFFFFF');
  }

  function syncOfflinePill() {
    const pill = document.getElementById('offlinePill');
    if (!pill) return;
    const online = typeof navigator !== 'undefined' && 'onLine' in navigator ? navigator.onLine : true;
    pill.classList.toggle('is-hidden', online);
  }

  function showIosInstallHint() {
    let backdrop = document.getElementById('iosInstallBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'iosInstallBackdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.innerHTML =
        '<div class="ios-install-sheet">' +
          '<div class="ios-install-head">' +
            '<strong>Install Gear Nomenclature Offline</strong>' +
            '<button type="button" class="flat-btn" id="btnCloseIosInstall">&times; Close</button>' +
          '</div>' +
          '<ol class="ios-install-steps">' +
            '<li>Tap the Safari <strong>Share</strong> button (square with arrow).</li>' +
            '<li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>' +
            '<li>Tap <strong>Add</strong> &mdash; the app launches full-screen and works completely offline.</li>' +
          '</ol>' +
        '</div>';
      document.body.appendChild(backdrop);
      const close = () => backdrop.classList.add('is-hidden');
      backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
      const closeBtn = document.getElementById('btnCloseIosInstall');
      if (closeBtn) closeBtn.addEventListener('click', close);
    }
    backdrop.classList.remove('is-hidden');
  }

  function initInstallFlow() {
    const btn = document.getElementById('btnInstallApp');
    if (!btn || isStandalone()) return;

    // Show manual instructions button on iOS/iPadOS Safari
    if (isIosSafari()) {
      btn.classList.remove('is-hidden');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      btn.classList.remove('is-hidden');
    });

    btn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          const res = await deferredPrompt.userChoice;
          if (res && res.outcome === 'accepted') btn.classList.add('is-hidden');
        } catch (_) {}
        deferredPrompt = null;
      } else if (isIosSafari()) {
        showIosInstallHint();
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      btn.classList.add('is-hidden');
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const proto = window.location && window.location.protocol;
    const host = window.location && window.location.hostname;
    const isSecure = proto === 'https:' || host === 'localhost' || host === '127.0.0.1';
    if (!isSecure) return;

    const doReg = () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((reg) => {
          if (reg && reg.addEventListener) {
            reg.addEventListener('updatefound', () => {
              const nw = reg.installing;
              if (!nw) return;
              nw.addEventListener('statechange', () => {
                if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                  nw.postMessage({ type: 'SKIP_WAITING' });
                }
              });
            });
          }
        })
        .catch(() => {});
    };

    if (document.readyState === 'complete') doReg();
    else window.addEventListener('load', doReg);
  }

  // Mobile & Tablet Touch Gestures: 2-finger pinch zoom + double-tap camera reset on 2D/3D canvases
  function initTouchGestures() {
    const c2 = document.getElementById('canvas2d');
    const c3 = document.getElementById('canvas3d');

    if (c2) {
      let pinchStartDist = 0;
      let pinchStartZ = 1;
      let lastTap2d = 0;

      const touchDist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

      c2.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2 && typeof targetCam !== 'undefined') {
          pinchStartDist = touchDist(e.touches) || 1;
          pinchStartZ = targetCam.z;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lastTap2d < 300 && typeof targetCam !== 'undefined') {
            const gear = typeof getActiveGear === 'function' ? getActiveGear() : null;
            const part = gear && typeof selectedId !== 'undefined' && selectedId
              ? gear.parts.find((p) => p.id === selectedId)
              : null;
            const def = (part && part.cam) || (gear && gear.overview && gear.overview.defaultCam) || { x: 0, y: 0, z: 0.92 };
            targetCam.x = def.x;
            targetCam.y = def.y;
            targetCam.z = def.z;
            lastTap2d = 0;
          } else {
            lastTap2d = now;
          }
        }
      }, { passive: true });

      c2.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2 && pinchStartDist > 0 && typeof targetCam !== 'undefined') {
          e.preventDefault();
          const ratio = touchDist(e.touches) / pinchStartDist;
          targetCam.z = Math.max(0.62, Math.min(2.25, pinchStartZ * ratio));
        }
      }, { passive: false });

      c2.addEventListener('touchend', (e) => {
        if (e.touches.length < 2) pinchStartDist = 0;
      }, { passive: true });
    }

    if (c3) {
      let lastTap3d = 0;
      c3.addEventListener('touchend', (e) => {
        if (e.changedTouches && e.changedTouches.length === 1 && e.touches.length === 0) {
          const now = Date.now();
          if (now - lastTap3d < 300 && typeof PRESETS_3D !== 'undefined' && typeof targetYaw3D !== 'undefined') {
            const gear = typeof getActiveGear === 'function' ? getActiveGear() : null;
            const part = gear && typeof selectedId !== 'undefined' && selectedId
              ? gear.parts.find((p) => p.id === selectedId)
              : null;
            const preset = (part && part.preset3d) || (gear && gear.overview && gear.overview.preset3d) || 'threeQuarter';
            if (PRESETS_3D[preset]) {
              activePreset3D = preset;
              targetYaw3D = PRESETS_3D[preset].yaw;
              targetPitch3D = PRESETS_3D[preset].pitch;
            }
            lastTap3d = 0;
          } else {
            lastTap3d = now;
          }
        }
      }, { passive: true });
    }
  }

  function init() {
    syncThemeColorMeta();
    syncOfflinePill();
    initInstallFlow();
    registerServiceWorker();
    // Canvas pinch-zoom & double-tap reset are handled by initDiagramZoom() in js/app.js

    window.addEventListener('online', syncOfflinePill);
    window.addEventListener('offline', syncOfflinePill);

    // Keep PWA status-bar theme-color synchronized whenever Light/Dark mode toggles
    if (typeof MutationObserver !== 'undefined' && document.documentElement) {
      new MutationObserver(syncThemeColorMeta).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    }
  }

  window.PWA_MGR = {
    isStandalone,
    syncThemeColorMeta,
    syncOfflinePill,
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
