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
      T.pill(ctx, cx + R * 0.45, cy - R * 0.92, `\u03C8g = \u03BB = ${angDeg.toFixed(1)}\u00B0`, C.emerald, C.emeraldTint, 'left', w, h, placed);
      T.pill(ctx, cx + R * 0.88, cy - 16, `\u03C8w = ${(90 - angDeg).toFixed(1)}\u00B0`, C.blue, C.blueTint, 'center', w, h, placed);
      if (w >= 460) {
        T.pill(ctx, cx - R * 0.9, cy + 16, 'Worm Axis', C.blue, C.blueTint, 'center', w, h, placed);
        T.pill(ctx, cx - 10, cy + R * 0.95, 'Gear Axis (90\u00B0)', C.violet, C.violetTint, 'right', w, h, placed);
      }
    } else {
      T.drawRightTriCard(ctx, b2, cfg.rightTri, w, h, placed);
    }
    ctx.restore();
  };

  T.drawSpur2DForceGeom = function (ctx, w, h, cfg) {
    ctx.save();
    T.clear(ctx, w, h);
    T.drawHeader(ctx, w, '2D SPUR MESH & FORCE TRIANGLE', `\u03B1 = ${cfg.alphaDeg.toFixed(1)}\u00B0`);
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
      angleText: `\u03B1 = ${cfg.alphaDeg.toFixed(1)}\u00B0`,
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
    T.pill(ctx, pPitchM.x + 14, pPitchM.y - 16, `\u03B31 = ${g1Deg.toFixed(1)}\u00B0`, C.emerald, C.emeraldTint, 'left', w, h, placed);
    T.pill(ctx, ox + Ao * 0.18, oy - Ao * 0.44, `\u03B32 = ${g2Deg.toFixed(1)}\u00B0`, C.violet, C.violetTint, 'left', w, h, placed);
    if (cfg.focus === 'shaftAngle') {
      T.pill(ctx, box.x + box.w - 10, box.y + 18, `\u03A3 = \u03B31 + \u03B32 = ${sigDeg.toFixed(0)}\u00B0`, C.blue, C.blueTint, 'right', w, h, placed);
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
