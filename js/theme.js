(function () {
  'use strict';

  const STORAGE_KEY = 'gearNomenclatureTheme';

  const DARK_FILL_MAP = {
    '#ffffff': '#141414',
    '#fff':    '#141414',
    '#fafafa': '#1c1c1c',
    '#f8fafc': '#1f1f1f',
    '#f9fafb': '#1f1f1f',
    '#f4f4f5': '#232323',
    '#f1f5f9': '#252525',
    '#f3f4f6': '#242424',
    '#e4e4e7': '#2c2c2c',
    '#e5e7eb': '#2c2c2c',
    '#d4d4d8': '#363636',
    '#cbd5e1': '#3a3a3a',
    '#a1a1aa': '#737373',
    '#94a3b8': '#7a7a7a',
    '#71717a': '#9e9e9e',
    '#64748b': '#9e9e9e',
    '#52525b': '#b8b8b8',
    '#475569': '#b8b8b8',
    '#3f3f46': '#d4d4d4',
    '#27272a': '#e5e5e5',
    '#18181b': '#eeeeee',
    '#09090b': '#eeeeee',
    '#000000': '#eeeeee',
    '#000':    '#eeeeee',
    '#1d4ed8': '#60A5FA',
    '#2563eb': '#60A5FA',
    '#1e40af': '#60A5FA',
    '#0369a1': '#38BDF8',
    '#0284c7': '#38BDF8',
    '#0f766e': '#2DD4BF',
    '#0d9488': '#2DD4BF',
    '#047857': '#34D399',
    '#059669': '#34D399',
    '#15803d': '#4ADE80',
    '#c2410c': '#FB923C',
    '#ea580c': '#FB923C',
    '#d97706': '#FBBF24',
    '#b45309': '#FBBF24',
    '#6d28d9': '#C084FC',
    '#7c3aed': '#C084FC',
    '#9333ea': '#C084FC',
    '#b91c1c': '#F87171',
    '#dc2626': '#F87171',
    '#be123c': '#FB7185',
    '#e11d48': '#FB7185',
    '#eff6ff': '#172334',
    '#dbeafe': '#1A293E',
    '#f0f9ff': '#152533',
    '#f0fdfa': '#132826',
    '#ccfbf1': '#16302E',
    '#ecfdf5': '#142A20',
    '#fff7ed': '#2E1E13',
    '#ffedd5': '#362316',
    '#fffbeb': '#2E2612',
    '#f5f3ff': '#241934',
    '#ede9fe': '#2B1E3E',
    '#fef2f2': '#301719',
    '#fee2e2': '#381B1D',
    '#fff1f2': '#30171D',
  };

  const DARK_STROKE_MAP = Object.assign({}, DARK_FILL_MAP, {
    '#ffffff': '#2e2e2e',
    '#fff':    '#2e2e2e',
    '#fafafa': '#303030',
    '#f4f4f5': '#343434',
    '#e4e4e7': '#383838',
    '#d4d4d8': '#454545',
    '#cbd5e1': '#4a4a4a',
    '#a1a1aa': '#737373',
    '#94a3b8': '#7a7a7a',
    '#71717a': '#949494',
    '#64748b': '#969696',
    '#52525b': '#b5b5b5',
    '#3f3f46': '#d0d0d0',
    '#18181b': '#f0f0f0',
  });

  function isDark() {
    return Boolean(document.documentElement && document.documentElement.dataset.theme === 'dark');
  }

  function parseRgba(s) {
    if (s === 'white') return [255, 255, 255, 1];
    if (s === 'black') return [0, 0, 0, 1];
    const hx = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/);
    if (hx) {
      const h = hx[1];
      if (h.length === 3) {
        return [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16), 1];
      }
      if (h.length === 6) {
        return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1];
      }
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), parseInt(h.slice(6, 8), 16) / 255];
    }
    const rg = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/);
    if (rg) {
      return [parseFloat(rg[1]), parseFloat(rg[2]), parseFloat(rg[3]), rg[4] !== undefined ? parseFloat(rg[4]) : 1];
    }
    return null;
  }

  const HEX2 = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  const FMT = (r, g, b, a) => (a < 0.99 ? `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${+a.toFixed(2)})` : `#${HEX2(r)}${HEX2(g)}${HEX2(b)}`);

  function mapDarkColor(val, isStroke) {
    if (!isDark() || typeof val !== 'string') return val;
    const lo = val.trim().toLowerCase();
    const table = isStroke ? DARK_STROKE_MAP : DARK_FILL_MAP;
    if (Object.prototype.hasOwnProperty.call(table, lo)) return table[lo];

    const parsed = parseRgba(lo);
    if (!parsed) return val;
    const [r, g, b, a] = parsed;
    const spread = Math.max(r, g, b) - Math.min(r, g, b);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    /* THEME_3D_MONOTONIC */
    const mx = Math.max(r, g, b);
    const sat = mx > 0 ? spread / mx : 0;

    // 1. Pure & near-neutral grays (continuous monotonic dark steel ramp for fills)
    if (spread <= 18) {
      if (!isStroke) {
        if (lum >= 253) return FMT(20, 20, 20, a);
        if (lum >= 90) {
          const v = 34 + ((lum - 90) / 162) * 58;
          return FMT(v, v, v, a);
        }
        const v = 238 - (lum / 90) * 44;
        return FMT(v, v, v, a);
      } else {
        if (lum >= 245) return FMT(48, 48, 48, a);
        if (lum >= 190) {
          const v = 56 + ((245 - lum) / 55) * 32;
          return FMT(v, v, v, a);
        }
        if (lum >= 85) {
          const v = 138 + ((190 - lum) / 105) * 44;
          return FMT(v, v, v, a);
        }
        const v = 240 - (lum / 85) * 26;
        return FMT(v, v, v, a);
      }
    }

    // 2a. Shaded 3D pastel/metallic solid surfaces (monotonic: lit stays brighter, shadow stays darker)
    if (sat <= 0.45 && lum >= 85 && a >= 0.95) {
      const t = Math.max(0, Math.min(1, (lum - 85) / 165));
      const targetLum = 32 + t * 68;
      const avg = (r + g + b) / 3;
      const chromaK = 0.58 + 0.28 * t;
      const nr = Math.max(16, Math.min(176, targetLum + (r - avg) * chromaK));
      const ng = Math.max(16, Math.min(176, targetLum + (g - avg) * chromaK));
      const nb = Math.max(16, Math.min(176, targetLum + (b - avg) * chromaK));
      return FMT(nr, ng, nb, a);
    }

    // 2b. Translucent light pastel tints (overlays, soft bands, pills)
    if (!isStroke && lum > 165) {
      const t = (255 - lum) / 90;
      const targetLum = 26 + t * 48;
      const avg = (r + g + b) / 3;
      const nr = Math.max(14, Math.min(115, targetLum + (r - avg) * 0.42));
      const ng = Math.max(14, Math.min(115, targetLum + (g - avg) * 0.42));
      const nb = Math.max(14, Math.min(115, targetLum + (b - avg) * 0.42));
      return FMT(nr, ng, nb, a);
    }

    // 3. Saturated accents: high-contrast luminous palette with luminance cap (never blows out to white)
    let nr, ng, nb;
    if (r > g + 20 && b > g + 20) {
      nr = 192; ng = 132; nb = 252;
    } else if (b > r + 25 && b > g + 10) {
      nr = 96; ng = 165; nb = 250;
    } else if (g > r + 15 && b >= r) {
      nr = 45; ng = 212; nb = 191;
    } else if (r > b + 40 && g > b + 10) {
      nr = 251; ng = 146; nb = 60;
    } else if (r > g + 30 && r > b + 30) {
      nr = 248; ng = 113; nb = 113;
    } else if (g > r + 20 && g > b + 20) {
      nr = 74; ng = 222; nb = 128;
    } else {
      const sc = Math.min(1.35, 180 / Math.max(lum, 1));
      nr = Math.min(220, r * sc);
      ng = Math.min(220, g * sc);
      nb = Math.min(220, b * sc);
    }
    const na = a < 0.85 ? Math.min(1, a * 1.28) : a;
    return FMT(nr, ng, nb, na);
  }

  function wrapCanvasContext(ctx) {
    if (!ctx || ctx.__themeWrapped) return;
    ctx.__themeWrapped = true;

    const proto = Object.getPrototypeOf(ctx);
    ['fillStyle', 'strokeStyle', 'shadowColor'].forEach((prop) => {
      const isStroke = prop === 'strokeStyle';
      const desc =
        (proto && Object.getOwnPropertyDescriptor(proto, prop)) ||
        Object.getOwnPropertyDescriptor(ctx, prop);

      const mapPropVal = (self, val) => {
        if (prop === 'fillStyle') {
          const mapped = mapDarkColor(val, false);
          self.__lastRawFill = typeof val === 'string' ? val : null;
          self.__lastMappedFill = mapped;
          return mapped;
        }
        if (isStroke && isDark() && typeof val === 'string' && val === self.__lastRawFill && self.__lastMappedFill) {
          return self.__lastMappedFill;
        }
        return mapDarkColor(val, isStroke);
      };

      if (desc && typeof desc.get === 'function' && typeof desc.set === 'function') {
        Object.defineProperty(ctx, prop, {
          configurable: true,
          enumerable: true,
          get() { return desc.get.call(this); },
          set(val) { desc.set.call(this, mapPropVal(this, val)); },
        });
      } else {
        let internal = ctx[prop];
        Object.defineProperty(ctx, prop, {
          configurable: true,
          enumerable: true,
          get() { return internal; },
          set(val) { internal = mapPropVal(this, val); },
        });
      }
    });

    ['createLinearGradient', 'createRadialGradient'].forEach((fnName) => {
      const orig = ctx[fnName];
      if (typeof orig !== 'function') return;
      ctx[fnName] = function () {
        const grad = orig.apply(this, arguments);
        if (grad && typeof grad.addColorStop === 'function' && !grad.__themeWrapped) {
          grad.__themeWrapped = true;
          const origAdd = grad.addColorStop.bind(grad);
          grad.addColorStop = function (offset, color) {
            return origAdd(offset, mapDarkColor(color, false));
          };
        }
        return grad;
      };
    });
  }

  function wrapAllCanvases() {
    if (typeof ctx2d !== 'undefined' && ctx2d) wrapCanvasContext(ctx2d);
    if (typeof ctx3d !== 'undefined' && ctx3d) wrapCanvasContext(ctx3d);
    if (typeof ctx !== 'undefined' && ctx) wrapCanvasContext(ctx);
    ['canvas2d', 'canvas3d'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && typeof el.getContext === 'function') {
        const c = el.getContext('2d');
        if (c) wrapCanvasContext(c);
      }
    });
  }

  function syncInlineAccents() {
    if (!document.querySelectorAll) return;
    const dark = isDark();
    document.querySelectorAll('[style]').forEach((el) => {
      if (!el.style || (el.closest && el.closest('#printSheetRoot'))) return;
      ['borderLeftColor', 'borderColor', 'color', 'backgroundColor'].forEach((prop) => {
        const origKey = 'orig_' + prop;
        if (dark) {
          const cur = el.style[prop];
          if (cur && !el.dataset[origKey]) el.dataset[origKey] = cur;
          const src = el.dataset[origKey];
          if (src) {
            const mapped = mapDarkColor(src, prop !== 'backgroundColor');
            if (mapped && mapped !== src) el.style[prop] = mapped;
          }
        } else if (el.dataset && el.dataset[origKey]) {
          el.style[prop] = el.dataset[origKey];
          delete el.dataset[origKey];
        }
      });
    });
  }

  function redrawActiveGear() {
    try {
      const gear = typeof getActiveGear === 'function' ? getActiveGear() : null;
      if (!gear) return;
      let part = null;
      if (typeof getActivePart === 'function') part = getActivePart();
      else if (typeof selectedId !== 'undefined' && selectedId && Array.isArray(gear.parts)) {
        part = gear.parts.find((p) => p.id === selectedId) || null;
      }
      const use3d = typeof isPart3D === 'function' ? isPart3D(gear, part) : false;
      if (use3d && typeof gear.render3D === 'function') gear.render3D(part);
      else if (typeof gear.render2D === 'function') gear.render2D(part);
    } catch (e) {}
  }

  function ensureToggleButton() {
    let btn = document.getElementById('themeToggleBtn');
    if (btn) return btn;
    if (!document.querySelectorAll || !document.createElement) return null;
    const btns = Array.from(document.querySelectorAll('button'));
    const refBtn = btns.find((b) => /^(Formulas|Labels)$/i.test((b.textContent || '').trim()));
    if (refBtn && refBtn.parentElement && typeof refBtn.parentElement.insertBefore === 'function') {
      btn = document.createElement('button');
      btn.id = 'themeToggleBtn';
      btn.type = 'button';
      btn.className = (refBtn.className || '').replace(/\bactive\b/g, '').trim();
      btn.textContent = 'Dark';
      refBtn.parentElement.insertBefore(btn, refBtn);
    }
    return btn;
  }

  function updateToggleBtn() {
    const btn = ensureToggleButton();
    if (!btn) return;
    const dark = isDark();
    btn.textContent = dark ? 'Light' : 'Dark';
    btn.classList.toggle('active', dark);
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.title = dark ? 'Switch to Light Mode' : 'Switch to Charcoal Dark Mode';
  }

  function setTheme(mode) {
    const dark = mode === 'dark';
    if (document.documentElement) {
      if (dark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
    }
    try { window.localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light'); } catch (e) {}
    wrapAllCanvases();
    updateToggleBtn();
    syncInlineAccents();
    redrawActiveGear();
  }

  function toggleTheme() {
    setTheme(isDark() ? 'light' : 'dark');
  }

  function initTheme() {
    wrapAllCanvases();
    let saved = 'light';
    try { saved = window.localStorage.getItem(STORAGE_KEY) || 'light'; } catch (e) {}
    if (saved === 'dark' || isDark()) {
      if (document.documentElement) document.documentElement.dataset.theme = 'dark';
    }
    const btn = ensureToggleButton();
    updateToggleBtn();
    syncInlineAccents();
    redrawActiveGear();

    if (btn && !btn.__themeBound) {
      btn.__themeBound = true;
      btn.addEventListener('click', toggleTheme);
    }

    if (typeof MutationObserver !== 'undefined' && document.body) {
      let scheduled = false;
      const obs = new MutationObserver(() => {
        if (!isDark() || scheduled) return;
        scheduled = true;
        setTimeout(() => {
          scheduled = false;
          syncInlineAccents();
        }, 0);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  window.THEME_MGR = { isDark, setTheme, toggleTheme, mapDarkColor, wrapAllCanvases };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
  } else {
    initTheme();
  }
})();
