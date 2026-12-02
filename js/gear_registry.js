'use strict';

// =============================================================================
// 1. SHARED TECHNICAL CAD PALETTE & SYMBOLIC MATH HELPERS
// =============================================================================
const COL = {
  ink: '#141414',
  inkSoft: '#262626',
  gray600: '#4A4A52',
  gray500: '#6E6E77',
  gray300: '#CECED3',
  gray200: '#E2E2E5',
  gray100: '#F2F2F3',
  orange: '#B91C1C',
  orangeTint: '#FCF4F4',
  blue: '#1D4ED8',
  blueTint: '#F3F6FC',
  emerald: '#0F766E',
  emeraldTint: '#F2F8F7',
  violet: '#4338CA',
  violetTint: '#F4F4FC',
  amber: '#9A3412',
  amberTint: '#FBF6F2',
};

const mv = (v) => `<span class="mv">${v}</span>`;
const mu = (u) => `<span class="mu">${u}</span>`;
const mfn = (f) => `<span class="mfn">${f}</span>`;
const mop = (o) => `<span class="mop">${o}</span>`;
const frac = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
const fstack = (rows) =>
  `<span class="formula-stack">${rows
    .map(
      (r) =>
        `<span class="formula-row">${r.tag ? `<span class="formula-row-tag">${r.tag}</span>` : ''}<span class="formula-row-eq">${r.expr}</span></span>`
    )
    .join('')}</span>`;

// =============================================================================
// 2. MULTI-GEAR MODULE REGISTRY
//    Drop additional gear modules in js/gears/*.js and call registerGearType()
// =============================================================================
window.GEAR_REGISTRY = (() => {
  const gears = [];
  const byId = new Map();

  function register(gearDef) {
    if (!gearDef || !gearDef.id) throw new Error('Gear module must define an id.');
    if (byId.has(gearDef.id)) {
      const idx = gears.findIndex((g) => g.id === gearDef.id);
      gears[idx] = gearDef;
    } else {
      gears.push(gearDef);
    }
    byId.set(gearDef.id, gearDef);
  }

  function get(id) {
    return byId.get(id) || gears[0] || null;
  }

  function list() {
    return gears.slice();
  }

  return { register, get, list };
})();

// === DRAW_2D_TECH_START ===
(function () {
  'use strict';

  const C = {
    ink: '#18181B',
    soft: '#52525B',
    muted: '#71717A',
    line: '#D4D4D8',
    grid: '#F4F4F5',
    blue: '#1D4ED8',
    blueTint: '#EFF6FF',
    emerald: '#0F766E',
    emeraldTint: '#F0FDFA',
    orange: '#C2410C',
    orangeTint: '#FFF7ED',
    violet: '#6D28D9',
    violetTint: '#F5F3FF',
    white: '#FFFFFF',
  };

  const T = { _lastPills: [] };

  T.clear = function (ctx, w, h) {
    T._lastPills = [];
    ctx.save();
    if (typeof ctx.setTransform === 'function') {
      const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ctx.fillStyle = C.white;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  };

  T.vec = function (ctx, x1, y1, x2, y2, col, lw = 2.4, dashed = false) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ux = dx / len, uy = dy / len;
    const hl = Math.min(11, Math.max(6, lw * 3.4));
    const hw = hl * 0.44;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    if (dashed) ctx.setLineDash([5, 3.5]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - ux * hl * 0.72, y2 - uy * hl * 0.72);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - ux * hl - uy * hw, y2 - uy * hl + ux * hw);
    ctx.lineTo(x2 - ux * hl + uy * hw, y2 - uy * hl - ux * hw);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  T.seg = function (ctx, x1, y1, x2, y2, col, lw = 1.4, dash = null) {
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  };

  T.rightSq = function (ctx, cx, cy, ux, uy, vx, vy, sz, col) {
    const ax = cx + ux * sz, ay = cy + uy * sz;
    const bx = ax + vx * sz, by = ay + vy * sz;
    const dx = cx + vx * sz, dy = cy + vy * sz;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(dx, dy);
    ctx.stroke();
    ctx.restore();
  };

  T.angleArc = function (ctx, cx, cy, r, a1, a2, col, fill) {
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const ccw = diff < 0;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a1, a1 + diff, ccw);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    ctx.beginPath();
    ctx.arc(cx, cy, r, a1, a1 + diff, ccw);
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
    const mid = a1 + diff * 0.5;
    return { x: cx + Math.cos(mid) * (r + 12), y: cy + Math.sin(mid) * (r + 12), mid };
  };

  T.pill = function (ctx, x, y, text, col, bg, align, w, h, placed) {
    if (typeof showLabels !== 'undefined' && !showLabels) return null;
    ctx.save();
    const fs = w < 460 ? 10.5 : 11.5;
    ctx.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
    const tw = ctx.measureText(text).width;
    const pw = tw + 12;
    const ph = fs + 8;
    let px = align === 'right' ? x - pw : align === 'left' ? x : x - pw * 0.5;
    let py = y - ph * 0.5;
    const pad = 6;
    px = Math.max(pad, Math.min(w - pw - pad, px));
    py = Math.max(pad, Math.min(h - ph - pad, py));

    if (placed) {
      for (let iter = 0; iter < 18; iter++) {
        let hit = false;
        for (let i = 0; i < placed.length; i++) {
          const b = placed[i];
          if (px < b.x + b.w + 2 && px + pw + 2 > b.x && py < b.y + b.h + 2 && py + ph + 2 > b.y) {
            const dy = (py + ph * 0.5) >= (b.y + b.h * 0.5) ? (b.y + b.h + 3 - py) : (b.y - ph - 3 - py);
            py = Math.max(pad, Math.min(h - ph - pad, py + dy));
            hit = true;
          }
        }
        if (!hit) break;
      }
      placed.push({ x: px, y: py, w: pw, h: ph, text });
    }
    T._lastPills.push({ x: px, y: py, w: pw, h: ph, text });

    ctx.fillStyle = bg || C.white;
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.rect(px, py, pw, ph);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, px + pw * 0.5, py + ph * 0.5 + 0.5);
    ctx.restore();
    return { x: px, y: py, w: pw, h: ph };
  };

  T.drawHeader = function (ctx, w, title, sub) {
    ctx.save();
    const padX = w < 460 ? 12 : 18;
    ctx.font = `700 ${w < 460 ? 10 : 11}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillStyle = C.soft;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(title.toUpperCase(), padX, 12);
    if (sub && w >= 440) {
      ctx.font = '500 11px "Inter", system-ui, sans-serif';
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'right';
      ctx.fillText(sub, w - padX, 12);
    }
    ctx.restore();
  };

  T.drawCardFrame = function (ctx, box, tag, accent, active) {
    ctx.save();
    ctx.fillStyle = active ? '#FAFAFB' : C.white;
    ctx.strokeStyle = active ? accent : C.line;
    ctx.lineWidth = active ? 1.8 : 1.0;
    ctx.beginPath();
    ctx.rect(box.x, box.y, box.w, box.h);
    ctx.fill();
    ctx.stroke();
    ctx.font = `700 ${box.w < 220 ? 9.5 : 10.5}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillStyle = active ? accent : C.muted;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(tag.toUpperCase(), box.x + 10, box.y + 8);
    ctx.restore();
  };

  T.drawRightTriCard = function (ctx, box, cfg, w, h, placed) {
    const active = Boolean(cfg.active);
    const accent = cfg.accent || C.blue;
    T.drawCardFrame(ctx, box, cfg.tag, accent, active);

    const angRad = Math.max(0.18, Math.min(1.18, (cfg.angleDeg * Math.PI) / 180));
    const padL = box.w < 220 ? 18 : 26;
    const padR = box.w < 220 ? 48 : 66;
    const padT = 36;
    const padB = 34;
    const availW = Math.max(46, box.w - padL - padR);
    const availH = Math.max(38, box.h - padT - padB);

    let legA = availW;
    let legO = legA * Math.tan(angRad);
    if (legO > availH) {
      legO = availH;
      legA = legO / Math.tan(angRad);
    }
    const down = cfg.oppDown !== false;
    const ax = box.x + padL + (availW - legA) * 0.42;
    const ay = down ? (box.y + padT + (availH - legO) * 0.35) : (box.y + box.h - padB - (availH - legO) * 0.35);
    const bx = ax + legA, by = ay;
    const cx = bx, cy = down ? (ay + legO) : (ay - legO);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.fillStyle = active ? (cfg.fillActive || 'rgba(29, 78, 216, 0.12)') : 'rgba(113, 113, 122, 0.05)';
    ctx.fill();
    ctx.restore();

    const sq = Math.max(6, Math.min(11, legA * 0.16, legO * 0.22));
    T.rightSq(ctx, bx, by, -1, 0, 0, down ? 1 : -1, sq, active ? accent : C.muted);

    const arcR = Math.max(16, Math.min(34, legA * 0.36));
    const aHyp = Math.atan2(cy - ay, cx - ax);
    T.angleArc(ctx, ax, ay, arcR, 0, aHyp, active ? accent : C.muted, active ? (cfg.fillActive || 'rgba(29, 78, 216, 0.18)') : 'rgba(113,113,122,0.09)');

    const alpha = active ? 1 : 0.5;
    ctx.save();
    ctx.globalAlpha = alpha;
    T.vec(ctx, ax, ay, bx, by, cfg.adjCol || C.blue, cfg.hi === 'adj' ? 3.2 : 2.1, false);
    T.vec(ctx, bx, by, cx, cy, cfg.oppCol || C.orange, cfg.hi === 'opp' ? 3.2 : 2.1, false);
    T.vec(ctx, ax, ay, cx, cy, cfg.hypCol || C.violet, cfg.hi === 'hyp' ? 3.2 : 2.2, false);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = C.ink;
    ctx.beginPath(); ctx.arc(ax, ay, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    const adjY = down ? (ay - 13) : (ay + 14);
    const hypMidX = (ax + cx) * 0.5 - 16;
    const hypMidY = (ay + cy) * 0.5 + (down ? 15 : -15);
    T.pill(ctx, (ax + bx) * 0.5, adjY, cfg.adjLabel, cfg.adjCol || C.blue, cfg.adjBg || C.blueTint, 'center', w, h, placed);
    T.pill(ctx, bx + 8, (by + cy) * 0.5, cfg.oppLabel, cfg.oppCol || C.orange, cfg.oppBg || C.orangeTint, 'left', w, h, placed);
    T.pill(ctx, hypMidX, hypMidY, cfg.hypLabel, cfg.hypCol || C.violet, cfg.hypBg || C.violetTint, 'right', w, h, placed);
    T.pill(ctx, box.x + box.w - 8, box.y + 14, cfg.angleText, accent, cfg.angleBg || C.white, 'right', w, h, placed);
  };

  T.drawTriSheet = function (ctx, w, h, title, sub, cards) {
    ctx.save();
    T.clear(ctx, w, h);
    T.drawHeader(ctx, w, title, sub);
    const placed = [];
    const pad = w < 460 ? 8 : 14;
    const topY = 34;
    const gap = w < 460 ? 8 : 12;
    const availW = w - pad * 2;
    const availH = h - topY - pad;

    if (cards.length === 2) {
      if (w >= 540) {
        const cw = (availW - gap) * 0.5;
        T.drawRightTriCard(ctx, { x: pad, y: topY, w: cw, h: availH }, cards[0], w, h, placed);
        T.drawRightTriCard(ctx, { x: pad + cw + gap, y: topY, w: cw, h: availH }, cards[1], w, h, placed);
      } else {
        const ch = (availH - gap) * 0.5;
        T.drawRightTriCard(ctx, { x: pad, y: topY, w: availW, h: ch }, cards[0], w, h, placed);
        T.drawRightTriCard(ctx, { x: pad, y: topY + ch + gap, w: availW, h: ch }, cards[1], w, h, placed);
      }
      ctx.restore();
      return;
    }

    if (cards.length === 3) {
      const ch = (availH - gap) * 0.5;
      const cw = (availW - gap) * 0.5;
      T.drawRightTriCard(ctx, { x: pad, y: topY, w: cw, h: ch }, cards[0], w, h, placed);
      T.drawRightTriCard(ctx, { x: pad + cw + gap, y: topY, w: cw, h: ch }, cards[1], w, h, placed);
      T.drawRightTriCard(ctx, { x: pad, y: topY + ch + gap, w: availW, h: ch }, cards[2], w, h, placed);
    }
    ctx.restore();
  };

  T.drawUnwrappedHelix2D = function (ctx, w, h, cfg) {
    ctx.save();
    T.clear(ctx, w, h);
    T.drawHeader(ctx, w, cfg.title, cfg.sub);
    const placed = [];
    const pad = w < 460 ? 8 : 14;
    const topY = 34;
    const gap = w < 460 ? 8 : 12;
    const horiz = w >= 540;
    const b1 = horiz
      ? { x: pad, y: topY, w: (w - pad * 2 - gap) * 0.5, h: h - topY - pad }
      : { x: pad, y: topY, w: w - pad * 2, h: (h - topY - pad - gap) * 0.5 };
    const b2 = horiz
      ? { x: b1.x + b1.w + gap, y: topY, w: b1.w, h: b1.h }
      : { x: pad, y: b1.y + b1.h + gap, w: b1.w, h: b1.h };

    T.drawCardFrame(ctx, b1, cfg.leftTag, cfg.accent || C.emerald, true);
    const angDeg = cfg.angleDeg;
    const angRad = Math.max(0.18, Math.min(1.22, (angDeg * Math.PI) / 180));
    const pL = 22, pR = 46, pT = 36, pB = 34;
    const aw = Math.max(50, b1.w - pL - pR), ah = Math.max(40, b1.h - pT - pB);
    let rw = aw, rh = rw * Math.tan(angRad);
    if (rh > ah) { rh = ah; rw = rh / Math.tan(angRad); }
    const x0 = b1.x + pL + (aw - rw) * 0.45;
    const y0 = b1.y + b1.h - pB - (ah - rh) * 0.35;
    const x1 = x0 + rw, y1 = y0 - rh;

    ctx.save();
    ctx.fillStyle = 'rgba(15, 118, 110, 0.08)';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y1); ctx.closePath(); ctx.fill();
    ctx.restore();
    T.seg(ctx, x0, y1, x1, y1, C.line, 1.1, [4, 3]);
    T.seg(ctx, x0, y0, x0, y1, C.blue, 1.4, [4, 3]);
    T.seg(ctx, x0, y0, x1, y0, C.ink, 2.0);
    T.seg(ctx, x1, y0, x1, y1, C.violet, 2.0);
    T.seg(ctx, x0, y0, x1, y1, cfg.accent || C.emerald, 3.0);
    T.rightSq(ctx, x1, y0, -1, 0, 0, -1, Math.min(10, rw * 0.16, rh * 0.2), C.soft);
    T.angleArc(ctx, x0, y0, Math.min(34, rw * 0.35), 0, -angRad, C.emerald, 'rgba(15, 118, 110, 0.20)');
    if (cfg.isWorm) {
      T.angleArc(ctx, x0, y0, Math.min(24, rh * 0.38), -Math.PI / 2, -angRad, C.blue, 'rgba(29, 78, 216, 0.16)');
    }
    T.pill(ctx, (x0 + x1) * 0.5, y0 + 14, cfg.baseLabel, C.ink, C.white, 'center', w, h, placed);
    T.pill(ctx, x1 + 6, (y0 + y1) * 0.5, cfg.riseLabel, C.violet, C.violetTint, 'left', w, h, placed);
    T.pill(ctx, b1.x + b1.w - 8, b1.y + 14, cfg.anglePill, C.emerald, C.emeraldTint, 'right', w, h, placed);
    if (cfg.compPill) {
      T.pill(ctx, x0 + 6, y1 - 8, cfg.compPill, C.blue, C.blueTint, 'left', w, h, placed);
    }

    if (cfg.isWorm) {
      T.drawCardFrame(ctx, b2, '2. 90\u00B0 MESH TOP VIEW (\u03C8g = \u03BB)', C.blue, true);
      const cx = b2.x + b2.w * 0.5;
      const cy = b2.y + b2.h * 0.54;
      const R = Math.min(b2.w, b2.h) * 0.33;
      T.seg(ctx, cx - R * 1.25, cy, cx + R * 1.25, cy, C.blue, 1.8, [6, 4]);
      T.seg(ctx, cx, cy - R * 1.12, cx, cy + R * 1.12, C.violet, 1.8, [6, 4]);
      T.rightSq(ctx, cx, cy, 1, 0, 0, -1, 10, C.soft);
      const tx = Math.sin(angRad) * R * 1.05;
      const ty = -Math.cos(angRad) * R * 1.05;
      T.seg(ctx, cx - tx, cy - ty, cx + tx, cy + ty, C.ink, 3.0);
      T.vec(ctx, cx, cy, cx + Math.cos(angRad) * R * 0.85, cy + Math.sin(angRad) * R * 0.85, C.emerald, 2.2, true);
      T.angleArc(ctx, cx, cy, R * 0.62, -Math.PI / 2, -Math.PI / 2 + angRad, C.emerald, 'rgba(15, 118, 110, 0.24)');
      T.angleArc(ctx, cx, cy, R * 0.44, 0, -Math.PI / 2 + angRad, C.blue, 'rgba(29, 78, 216, 0.16)');
      ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(cx, cy, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      T.pill(ctx, cx + R * 0.45, cy - R * 0.92, '\u03C8g = \u03BB', C.emerald, C.emeraldTint, 'left', w, h, placed);
      T.pill(ctx, cx + R * 0.88, cy - 16, '\u03C8w', C.blue, C.blueTint, 'center', w, h, placed);
      if (w >= 460) {
        T.pill(ctx, cx - R * 0.9, cy + 16, 'Worm Axis', C.blue, C.blueTint, 'center', w, h, placed);
        T.pill(ctx, cx - 10, cy + R * 0.95, 'Gear Axis', C.violet, C.violetTint, 'right', w, h, placed);
      }
    } else {
      T.drawRightTriCard(ctx, b2, cfg.rightTri, w, h, placed);
    }
    ctx.restore();
  };

  T.drawSpur2DForceGeom = function (ctx, w, h, cfg) {
    ctx.save();
    T.clear(ctx, w, h);
    T.drawHeader(ctx, w, '2D SPUR MESH & FORCE TRIANGLE', '\u03B1');
    const placed = [];
    const pad = w < 460 ? 8 : 14;
    const topY = 34;
    const gap = w < 460 ? 8 : 12;
    const horiz = w >= 540;
    const b1 = horiz
      ? { x: pad, y: topY, w: (w - pad * 2 - gap) * 0.5, h: h - topY - pad }
      : { x: pad, y: topY, w: w - pad * 2, h: (h - topY - pad - gap) * 0.5 };
    const b2 = horiz
      ? { x: b1.x + b1.w + gap, y: topY, w: b1.w, h: b1.h }
      : { x: pad, y: b1.y + b1.h + gap, w: b1.w, h: b1.h };

    T.drawCardFrame(ctx, b1, '1. MESH GEOMETRY (LINE OF ACTION)', C.blue, true);
    const cx = b1.x + b1.w * 0.5;
    const cy = b1.y + b1.h * 0.54;
    const R = Math.min(b1.w * 0.42, b1.h * 0.34);
    const aRad = (cfg.alphaDeg * Math.PI) / 180;
    ctx.save();
    ctx.strokeStyle = C.blue; ctx.lineWidth = 1.6; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.arc(cx, cy - R, R, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy + R, R, -Math.PI * 0.82, -Math.PI * 0.18); ctx.stroke();
    ctx.restore();
    T.seg(ctx, cx - R * 0.95, cy, cx + R * 0.95, cy, C.soft, 1.3, [4, 3]);
    const lx = Math.cos(aRad) * R * 0.95, ly = Math.sin(aRad) * R * 0.95;
    T.seg(ctx, cx - lx, cy - ly, cx + lx, cy + ly, C.violet, 2.0, [6, 3]);
    T.angleArc(ctx, cx, cy, R * 0.45, 0, aRad, C.orange, 'rgba(194, 65, 12, 0.2)');
    T.vec(ctx, cx, cy, cx + R * 0.72, cy, C.blue, cfg.hi === 'adj' ? 3.2 : 2.1);
    T.vec(ctx, cx, cy, cx, cy + R * 0.72 * Math.tan(aRad), C.orange, cfg.hi === 'opp' ? 3.2 : 2.1);
    T.vec(ctx, cx, cy, cx + R * 0.72, cy + R * 0.72 * Math.tan(aRad), C.violet, cfg.hi === 'hyp' ? 3.2 : 2.1);
    ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    T.pill(ctx, cx - 10, cy - 18, 'Pitch Point P', C.ink, C.white, 'right', w, h, placed);
    T.pill(ctx, cx + R * 0.72, cy - 16, 'Line of Action', C.violet, C.violetTint, 'center', w, h, placed);

    T.drawRightTriCard(ctx, b2, {
      tag: '2. 2D FORCE RIGHT TRIANGLE (\u03B1)',
      angleDeg: cfg.alphaDeg,
      angleText: '\u03B1',
      accent: C.orange,
      active: true,
      hi: cfg.hi,
      adjLabel: 'Wt \u00B7 Tangential', adjCol: C.blue, adjBg: C.blueTint,
      oppLabel: 'Wr \u00B7 Radial', oppCol: C.orange, oppBg: C.orangeTint,
      hypLabel: 'Wn \u00B7 Normal', hypCol: C.violet, hypBg: C.violetTint,
      fillActive: 'rgba(194, 65, 12, 0.13)',
    }, w, h, placed);
    ctx.restore();
  };

  T.drawBevel2DConeSection = function (ctx, w, h, cfg) {
    ctx.save();
    T.clear(ctx, w, h);
    const sigDeg = cfg.sigmaDeg || 90;
    const g1Deg = cfg.gamma1Deg || 30;
    const g2Deg = Math.max(8, sigDeg - g1Deg);
    T.drawHeader(ctx, w, '2D BEVEL AXIAL CROSS-SECTION', `\u03A3 = ${sigDeg.toFixed(0)}\u00B0 \u00B7 \u03B31 = ${g1Deg.toFixed(1)}\u00B0 \u00B7 \u03B32 = ${g2Deg.toFixed(1)}\u00B0`);
    const placed = [];
    const pad = w < 460 ? 10 : 18;
    const box = { x: pad, y: 34, w: w - pad * 2, h: h - 34 - pad };
    T.drawCardFrame(ctx, box, `CONE GEOMETRY THROUGH APEX O (${cfg.focusLabel})`, cfg.accent || C.blue, true);

    const g1 = (g1Deg * Math.PI) / 180;
    const sig = (sigDeg * Math.PI) / 180;
    const aa = (4.5 * Math.PI) / 180;
    const ad = (5.4 * Math.PI) / 180;
    const ox = box.x + box.w * 0.22;
    const oy = box.y + box.h * 0.78;
    const Ao = Math.min(box.w * 0.62, box.h * 0.68);
    const Ai = Ao * 0.66;
    const Am = (Ao + Ai) * 0.5;
    const pt = (r, ang) => ({ x: ox + Math.cos(ang) * r, y: oy - Math.sin(ang) * r });

    const pPinAx = pt(Ao * 1.05, 0);
    const pGearAx = pt(Ao * 1.05, sig);
    const pPitchO = pt(Ao, g1), pPitchI = pt(Ai, g1), pPitchM = pt(Am, g1);
    const pFaceO = pt(Ao, g1 + aa), pFaceI = pt(Ai, g1 + aa);
    const pRootO = pt(Ao, g1 - ad), pRootI = pt(Ai, g1 - ad);

    ctx.save();
    ctx.fillStyle = 'rgba(29, 78, 216, 0.12)';
    ctx.beginPath();
    ctx.moveTo(pFaceI.x, pFaceI.y); ctx.lineTo(pFaceO.x, pFaceO.y);
    ctx.lineTo(pRootO.x, pRootO.y); ctx.lineTo(pRootI.x, pRootI.y);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.blue; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();

    T.seg(ctx, ox - 16, oy, pPinAx.x, pPinAx.y, C.ink, 1.8, [7, 4]);
    T.seg(ctx, ox, oy, pGearAx.x, pGearAx.y, C.violet, 1.8, [7, 4]);
    T.seg(ctx, ox, oy, pPitchO.x, pPitchO.y, C.emerald, 2.6);
    T.seg(ctx, ox, oy, pFaceO.x, pFaceO.y, C.orange, cfg.focus === 'faceAngle' || cfg.focus === 'addendumAngle' ? 2.4 : 1.1, [4, 3]);
    T.seg(ctx, ox, oy, pRootO.x, pRootO.y, C.violet, cfg.focus === 'rootAngle' || cfg.focus === 'dedendumAngle' ? 2.4 : 1.1, [4, 3]);

    T.angleArc(ctx, ox, oy, Ao * 0.34, 0, -g1, C.emerald, 'rgba(15, 118, 110, 0.18)');
    T.angleArc(ctx, ox, oy, Ao * 0.25, -g1, -sig, C.violet, 'rgba(109, 40, 217, 0.14)');
    if (cfg.focus === 'addendumAngle' || cfg.focus === 'faceAngle') {
      T.angleArc(ctx, ox, oy, Ao * 0.56, -g1, -(g1 + aa), C.orange, 'rgba(194, 65, 12, 0.28)');
    }
    if (cfg.focus === 'dedendumAngle' || cfg.focus === 'rootAngle') {
      T.angleArc(ctx, ox, oy, Ao * 0.52, -(g1 - ad), -g1, C.violet, 'rgba(109, 40, 217, 0.25)');
    }

    ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ox, oy, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    T.pill(ctx, ox - 8, oy + 14, 'Cone Apex O', C.ink, C.white, 'center', w, h, placed);
    T.pill(ctx, pPinAx.x - 10, pPinAx.y + 14, 'Pinion Axis', C.ink, C.white, 'right', w, h, placed);
    T.pill(ctx, pGearAx.x + 12, pGearAx.y + 8, 'Gear Axis', C.violet, C.violetTint, 'left', w, h, placed);
    T.pill(ctx, pPitchM.x + 14, pPitchM.y - 16, '\u03B31', C.emerald, C.emeraldTint, 'left', w, h, placed);
    T.pill(ctx, ox + Ao * 0.18, oy - Ao * 0.44, '\u03B32', C.violet, C.violetTint, 'left', w, h, placed);
    if (cfg.focus === 'shaftAngle') {
      T.pill(ctx, box.x + box.w - 10, box.y + 18, '\u03A3 = \u03B31 + \u03B32', C.blue, C.blueTint, 'right', w, h, placed);
    } else if (cfg.focus === 'addendumAngle' || cfg.focus === 'faceAngle') {
      T.pill(ctx, pFaceO.x + 8, pFaceO.y - 8, cfg.focus === 'faceAngle' ? '\u03B3o = \u03B31 + \u03B1a' : '\u03B1a \u00B7 Addendum Angle', C.orange, C.orangeTint, 'left', w, h, placed);
    } else if (cfg.focus === 'dedendumAngle' || cfg.focus === 'rootAngle') {
      T.pill(ctx, pRootO.x + 8, pRootO.y + 10, cfg.focus === 'rootAngle' ? '\u03B3r = \u03B31 \u2212 \u03B1d' : '\u03B1d \u00B7 Dedendum Angle', C.violet, C.violetTint, 'left', w, h, placed);
    }
    ctx.restore();
  };

  window.DRAW_2D_TECH = T;
})();
// === DRAW_2D_TECH_END ===

// === EQUAL_PITCH_2D_START ===
(function () {
  'use strict';
  if (!window.DRAW_2D_TECH) return;
  const T = window.DRAW_2D_TECH;
  const C = {
    ink: '#18181B',
    soft: '#52525B',
    muted: '#71717A',
    line: '#D4D4D8',
    blue: '#1D4ED8',
    blueTint: '#EFF6FF',
    emerald: '#0F766E',
    emeraldTint: '#F0FDFA',
    orange: '#C2410C',
    orangeTint: '#FFF7ED',
    violet: '#6D28D9',
    violetTint: '#F5F3FF',
    white: '#FFFFFF',
  };

  // Non-oscillating 2D nearest-free-spot pill placer
  function placeEqPill(ctx, prefX, prefY, text, col, bg, align, w, h, placed) {
    if (typeof showLabels !== 'undefined' && !showLabels) return;
    ctx.save();
    const fs = w < 460 ? 10 : 11.5;
    ctx.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
    const pw = ctx.measureText(text).width + 12;
    const ph = fs + 9;
    const pad = 8, topSafe = 38, botSafe = h - 10;
    const minX = pad + pw * 0.5, maxX = Math.max(minX, w - pad - pw * 0.5);
    const minY = topSafe + ph * 0.5, maxY = Math.max(minY, botSafe - ph * 0.5);
    const clampX = (x) => Math.max(minX, Math.min(maxX, x));
    const clampY = (y) => Math.max(minY, Math.min(maxY, y));
    const isFree = (x, y) => {
      const x0 = x - pw * 0.5, y0 = y - ph * 0.5;
      for (let i = 0; i < placed.length; i++) {
        const b = placed[i];
        if (x0 < b.x + b.w + 4 && x0 + pw + 4 > b.x && y0 < b.y + b.h + 4 && y0 + ph + 4 > b.y) return false;
      }
      return true;
    };
    const targetX = align === 'left' ? prefX + pw * 0.5 : align === 'right' ? prefX - pw * 0.5 : prefX;
    const bx = clampX(targetX), by = clampY(prefY);
    let cx = bx, cy = by;
    if (!isFree(bx, by)) {
      const stepY = ph + 5, stepX = Math.max(20, pw * 0.45);
      let best = null, bestD2 = Infinity;
      for (let ix = -4; ix <= 4; ix++) {
        for (let iy = -10; iy <= 10; iy++) {
          if (ix === 0 && iy === 0) continue;
          const tx = clampX(bx + ix * stepX), ty = clampY(by + iy * stepY);
          if (!isFree(tx, ty)) continue;
          const d2 = (tx - targetX) * (tx - targetX) * 1.15 + (ty - prefY) * (ty - prefY);
          if (d2 < bestD2) { bestD2 = d2; best = { x: tx, y: ty }; }
        }
      }
      if (!best) {
        for (let ty = minY; ty <= maxY; ty += ph + 4) {
          for (let tx = minX; tx <= maxX; tx += 18) {
            if (!isFree(tx, ty)) continue;
            const d2 = (tx - targetX) * (tx - targetX) + (ty - prefY) * (ty - prefY);
            if (d2 < bestD2) { bestD2 = d2; best = { x: tx, y: ty }; }
          }
        }
      }
      if (best) { cx = best.x; cy = best.y; }
    }
    const box = { x: cx - pw * 0.5, y: cy - ph * 0.5, w: pw, h: ph, text };
    placed.push(box);
    T._lastPills.push(box);

    ctx.fillStyle = bg || C.white;
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function dimBracket(ctx, x1, y1, x2, y2, col) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    T.seg(ctx, x1, y1, x2, y2, col, 2.0);
    T.seg(ctx, x1 - nx * 6, y1 - ny * 6, x1 + nx * 6, y1 + ny * 6, col, 1.8);
    T.seg(ctx, x2 - nx * 6, y2 - ny * 6, x2 + nx * 6, y2 + ny * 6, col, 1.8);
  }

  T.drawEqualPitch2D = function (ctx, w, h, gearId) {
    ctx.save();
    T.clear(ctx, w, h);
    const placed = [];
    const pad = w < 460 ? 10 : 18;
    const box = { x: pad, y: 34, w: w - pad * 2, h: h - 34 - pad };
    const cx = box.x + box.w * 0.5;
    const cy = box.y + box.h * 0.54;
    const S = Math.min(box.w, box.h);

    if (gearId === 'spur') {
      T.drawHeader(ctx, w, '2D SPUR EQUAL PITCH CONDITION', 'Pd1 = Pd2  \u00B7  m1 = m2  \u00B7  Pc1 = Pc2');
      T.drawCardFrame(ctx, box, 'IDENTICAL TOOTH SPACING ON MATING PITCH CIRCLES', C.emerald, true);
      const r1 = S * 0.25, r2 = S * 0.37;
      const x1 = cx - r1, x2 = cx + r2;
      // Pitch circles tangent at (cx, cy)
      ctx.save();
      ctx.strokeStyle = C.blue; ctx.lineWidth = 2.0; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(x1, cy, r1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = C.violet;
      ctx.beginPath(); ctx.arc(x2, cy, r2, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      // Equal arc-length tooth markers along both pitch circles
      const pc = S * 0.14;
      const dA1 = pc / r1, dA2 = pc / r2;
      for (let k = -2; k <= 2; k++) {
        const a1 = k * dA1;
        const p1x = x1 + Math.cos(a1) * r1, p1y = cy + Math.sin(a1) * r1;
        T.seg(ctx, x1 + Math.cos(a1) * (r1 - 10), cy + Math.sin(a1) * (r1 - 10), x1 + Math.cos(a1) * (r1 + 10), cy + Math.sin(a1) * (r1 + 10), C.blue, 2.2);
        const a2 = Math.PI - k * dA2;
        T.seg(ctx, x2 + Math.cos(a2) * (r2 - 10), cy + Math.sin(a2) * (r2 - 10), x2 + Math.cos(a2) * (r2 + 10), cy + Math.sin(a2) * (r2 + 10), C.violet, 2.2);
        if (k === 0) {
          ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(p1x, p1y, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
      // Highlight one identical pitch arc on Pinion (top) and Gear (bottom)
      ctx.save();
      ctx.strokeStyle = C.emerald; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(x1, cy, r1, -dA1, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(x2, cy, r2, Math.PI - dA2, Math.PI); ctx.stroke();
      ctx.restore();

      placeEqPill(ctx, x1, cy - r1 * 0.45, 'Pinion', C.blue, C.blueTint, 'center', w, h, placed);
      placeEqPill(ctx, x2, cy - r2 * 0.45, 'Gear', C.violet, C.violetTint, 'center', w, h, placed);
      placeEqPill(ctx, cx - 22, cy - pc * 1.15, 'Pc1', C.emerald, C.emeraldTint, 'right', w, h, placed);
      placeEqPill(ctx, cx + 22, cy + pc * 1.15, 'Pc2', C.emerald, C.emeraldTint, 'left', w, h, placed);
      placeEqPill(ctx, cx, box.y + box.h - 22, 'Pc1 = Pc2  \u00B7  Pd1 = Pd2', C.emerald, C.emeraldTint, 'center', w, h, placed);
    } else if (gearId === 'helical') {
      T.drawHeader(ctx, w, '2D HELICAL EQUAL PITCH CONDITION', 'Pcn1 = Pcn2  \u00B7  Parallel: Pc1 = Pc2, |\u03C81| = |\u03C82|');
      T.drawCardFrame(ctx, box, 'OPPOSITE-HAND HELICAL MESH TOP VIEW (NORMAL & TRANSVERSE PITCH)', C.emerald, true);
      const psi = (26 * Math.PI) / 180;
      const dx = Math.sin(psi), dy = Math.cos(psi);
      const pc = S * 0.18;
      const bandH = S * 0.24;
      // Pitch mesh line
      T.seg(ctx, box.x + 24, cy, box.x + box.w - 24, cy, C.soft, 1.5, [6, 4]);
      // Slanted teeth on Gear 1 (top) and mating Gear 2 (bottom, identical trace across contact)
      for (let k = -2; k <= 2; k++) {
        const mx = cx + k * pc;
        T.seg(ctx, mx - dx * bandH, cy - dy * bandH, mx, cy, C.blue, 2.6);
        T.seg(ctx, mx, cy, mx + dx * bandH, cy + dy * bandH, C.violet, 2.6);
      }
      // Transverse pitch Pc bracket along the pitch line
      dimBracket(ctx, cx, cy - 10, cx + pc, cy - 10, C.blue);
      // Normal pitch Pcn perpendicular between adjacent slanted teeth (k=0 and k=1)
      const nx = dy, ny = -dx;
      const pcn = pc * Math.cos(psi);
      const a0x = cx - dx * bandH * 0.55, a0y = cy - dy * bandH * 0.55;
      dimBracket(ctx, a0x, a0y, a0x + nx * pcn, a0y + ny * pcn, C.emerald);
      const b0x = cx + dx * bandH * 0.55, b0y = cy + dy * bandH * 0.55;
      dimBracket(ctx, b0x, b0y, b0x + nx * pcn, b0y + ny * pcn, C.emerald);

      placeEqPill(ctx, box.x + 22, cy - bandH * 0.72, 'Gear 1 (+\u03C8)', C.blue, C.blueTint, 'left', w, h, placed);
      placeEqPill(ctx, box.x + 22, cy + bandH * 0.72, 'Gear 2 (\u2212\u03C8)', C.violet, C.violetTint, 'left', w, h, placed);
      placeEqPill(ctx, a0x + nx * pcn * 0.5, a0y - 22, 'Pcn1', C.emerald, C.emeraldTint, 'center', w, h, placed);
      placeEqPill(ctx, b0x + nx * pcn * 0.5, b0y + 22, 'Pcn2', C.emerald, C.emeraldTint, 'center', w, h, placed);
      placeEqPill(ctx, cx + pc * 0.5, cy - 28, 'Pc1 = Pc2', C.blue, C.blueTint, 'center', w, h, placed);
      placeEqPill(ctx, cx, box.y + box.h - 22, 'Pcn1 = Pcn2', C.emerald, C.emeraldTint, 'center', w, h, placed);
    } else if (gearId === 'worm') {
      T.drawHeader(ctx, w, '2D WORM EQUAL PITCH CONDITION', '90\u00B0 Shafts: Pxw = Pcg  \u00B7  Pcnw = Pcng');
      T.drawCardFrame(ctx, box, 'WORM AXIAL PITCH (Pxw) MATCHES GEAR CIRCULAR PITCH (Pcg)', C.emerald, true);
      const px = S * 0.19;
      const toothH = S * 0.14;
      // Pitch line between worm (top) and worm gear (bottom)
      T.seg(ctx, box.x + 24, cy, box.x + box.w - 24, cy, C.emerald, 1.8, [6, 4]);
      // Draw worm trapezoidal threads above pitch line
      ctx.save();
      ctx.strokeStyle = C.blue; ctx.fillStyle = 'rgba(29, 78, 216, 0.10)'; ctx.lineWidth = 2.0;
      ctx.beginPath();
      const startX = cx - px * 2.25;
      ctx.moveTo(startX, cy - toothH * 1.45);
      for (let k = -2; k <= 1; k++) {
        const tx = cx + k * px;
        ctx.lineTo(tx - px * 0.34, cy - toothH * 0.65);
        ctx.lineTo(tx - px * 0.16, cy + toothH * 0.45);
        ctx.lineTo(tx + px * 0.16, cy + toothH * 0.45);
        ctx.lineTo(tx + px * 0.34, cy - toothH * 0.65);
      }
      ctx.lineTo(cx + px * 2.25, cy - toothH * 1.45);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Draw mating worm gear teeth below pitch line (shifted by half pitch)
      ctx.strokeStyle = C.orange; ctx.fillStyle = 'rgba(194, 65, 12, 0.10)'; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(startX, cy + toothH * 1.45);
      for (let k = -2; k <= 1; k++) {
        const gx = cx + (k + 0.5) * px;
        ctx.lineTo(gx - px * 0.34, cy + toothH * 0.65);
        ctx.lineTo(gx - px * 0.16, cy - toothH * 0.45);
        ctx.lineTo(gx + px * 0.16, cy - toothH * 0.45);
        ctx.lineTo(gx + px * 0.34, cy + toothH * 0.65);
      }
      ctx.lineTo(cx + px * 2.25, cy + toothH * 1.45);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      // Aligned equal-width brackets for Pxw (top) and Pcg (bottom)
      dimBracket(ctx, cx - px, cy - toothH * 1.65, cx, cy - toothH * 1.65, C.blue);
      dimBracket(ctx, cx - px * 0.5, cy + toothH * 1.65, cx + px * 0.5, cy + toothH * 1.65, C.orange);
      // Vertical dashed alignment guides
      T.seg(ctx, cx - px, cy - toothH * 1.65, cx - px, cy, C.blue, 1.0, [3, 3]);
      T.seg(ctx, cx, cy - toothH * 1.65, cx, cy, C.blue, 1.0, [3, 3]);

      placeEqPill(ctx, cx - px * 0.5, cy - toothH * 2.1, 'Pxw (Worm Axial)', C.blue, C.blueTint, 'center', w, h, placed);
      placeEqPill(ctx, cx, cy + toothH * 2.1, 'Pcg (Gear Circular)', C.orange, C.orangeTint, 'center', w, h, placed);
      placeEqPill(ctx, box.x + box.w - 18, cy, 'Pxw = Pcg', C.emerald, C.emeraldTint, 'right', w, h, placed);
    } else if (gearId === 'planetary') {
      T.drawHeader(ctx, w, '2D PLANETARY EQUAL PITCH CONDITION', 'ms = mp = mr  \u00B7  Pds = Pdp = Pdr');
      T.drawCardFrame(ctx, box, 'COMMON MODULE ACROSS SUN, PLANETS & INTERNAL RING', C.emerald, true);
      const rs = S * 0.14, rp = S * 0.11, rr = rs + 2 * rp;
      const py = cy - (rs + rp);
      ctx.save();
      ctx.setLineDash([6, 4]); ctx.lineWidth = 2.0;
      ctx.strokeStyle = C.blue; ctx.beginPath(); ctx.arc(cx, cy, rs, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = C.orange; ctx.beginPath(); ctx.arc(cx, py, rp, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = C.violet; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      // Highlight matching pitch arcs at both mesh points
      const spY = cy - rs, prY = cy - rr;
      ctx.save();
      ctx.fillStyle = C.emerald;
      ctx.beginPath(); ctx.arc(cx, spY, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, prY, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      T.seg(ctx, cx - 18, spY, cx + 18, spY, C.emerald, 2.6);
      T.seg(ctx, cx - 18, prY, cx + 18, prY, C.emerald, 2.6);

      placeEqPill(ctx, cx, cy + 4, 'Sun (ms)', C.blue, C.blueTint, 'center', w, h, placed);
      placeEqPill(ctx, cx + rp + 14, py, 'Planet (mp)', C.orange, C.orangeTint, 'left', w, h, placed);
      placeEqPill(ctx, cx + rr * 0.78, cy + rr * 0.55, 'Ring (mr)', C.violet, C.violetTint, 'left', w, h, placed);
      placeEqPill(ctx, cx - rr * 0.45, spY, 'Pcs = Pcp', C.emerald, C.emeraldTint, 'right', w, h, placed);
      placeEqPill(ctx, cx - rr * 0.45, prY, 'Pcp = Pcr', C.emerald, C.emeraldTint, 'right', w, h, placed);
      placeEqPill(ctx, cx, box.y + box.h - 20, 'ms = mp = mr', C.emerald, C.emeraldTint, 'center', w, h, placed);
    } else {
      // BEVEL GEAR
      T.drawHeader(ctx, w, '2D BEVEL EQUAL PITCH CONDITION', 'Pd1 = Pd2  \u00B7  Pc1 = Pc2  \u00B7  Ao1 = Ao2');
      T.drawCardFrame(ctx, box, 'SHARED CONE APEX O & MATCHING BACK-CONE PITCH', C.emerald, true);
      const ox = box.x + box.w * 0.24, oy = box.y + box.h * 0.76;
      const Ao = Math.min(box.w * 0.54, box.h * 0.62);
      const Ai = Ao * 0.64;
      const g1 = (32 * Math.PI) / 180;
      const pt = (r, a) => ({ x: ox + Math.cos(a) * r, y: oy - Math.sin(a) * r });
      const pPin = pt(Ao * 1.04, 0), pGear = pt(Ao * 1.04, Math.PI / 2);
      const pHeel = pt(Ao, g1), pToe = pt(Ai, g1);
      // Pinion & Gear pitch cone sectors
      ctx.save();
      ctx.fillStyle = 'rgba(29, 78, 216, 0.10)';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(pt(Ao, 0).x, pt(Ao, 0).y); ctx.lineTo(pHeel.x, pHeel.y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(109, 40, 217, 0.10)';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(pt(Ao, Math.PI / 2).x, pt(Ao, Math.PI / 2).y); ctx.lineTo(pHeel.x, pHeel.y); ctx.closePath(); ctx.fill();
      ctx.restore();
      T.seg(ctx, ox, oy, pPin.x, pPin.y, C.blue, 1.8, [6, 4]);
      T.seg(ctx, ox, oy, pGear.x, pGear.y, C.violet, 1.8, [6, 4]);
      T.seg(ctx, ox, oy, pHeel.x, pHeel.y, C.emerald, 3.0);
      // Back-cone chord at heel (outer pitch circles meet here)
      const bcNx = -Math.sin(g1), bcNy = -Math.cos(g1);
      T.seg(ctx, pHeel.x - bcNx * 34, pHeel.y - bcNy * 34, pHeel.x + bcNx * 34, pHeel.y + bcNy * 34, C.orange, 2.4);
      ctx.save();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ox, oy, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.orange; ctx.beginPath(); ctx.arc(pHeel.x, pHeel.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      placeEqPill(ctx, ox, oy + 16, 'Apex O', C.ink, C.white, 'center', w, h, placed);
      placeEqPill(ctx, pPin.x - 10, pPin.y + 14, 'Pinion Axis', C.blue, C.blueTint, 'right', w, h, placed);
      placeEqPill(ctx, pGear.x + 12, pGear.y + 8, 'Gear Axis', C.violet, C.violetTint, 'left', w, h, placed);
      placeEqPill(ctx, (ox + pToe.x) * 0.5 + 16, (oy + pToe.y) * 0.5 + 8, 'Ao1 = Ao2', C.emerald, C.emeraldTint, 'left', w, h, placed);
      placeEqPill(ctx, pHeel.x + 14, pHeel.y - 16, 'Pd1 = Pd2 \u00B7 Pc1 = Pc2', C.orange, C.orangeTint, 'left', w, h, placed);
    }

    ctx.restore();
  };
})();
// === EQUAL_PITCH_2D_END ===
