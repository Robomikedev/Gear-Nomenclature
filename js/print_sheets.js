(function () {
  'use strict';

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

  function proj34(x, y, z, ox = 186, oy = 31, sc = 0.58) {
    const yaw = 0.56;
    const pitch = 0.42;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const y2 = y * cp - z1 * sp;
    return { x: +(ox + x1 * sc).toFixed(1), y: +(oy - y2 * sc).toFixed(1) };
  }

  function svgArrow(p1, p2, col, lw = 1.7, dashed = false) {
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy);
    if (len < 2) return '';
    const ux = dx / len, uy = dy / len;
    const hl = Math.min(6.6, Math.max(4.4, lw * 2.8));
    const hw = hl * 0.45;
    const ex = +(p2.x - ux * hl * 0.72).toFixed(1);
    const ey = +(p2.y - uy * hl * 0.72).toFixed(1);
    const b1x = +(p2.x - ux * hl - uy * hw).toFixed(1);
    const b1y = +(p2.y - uy * hl + ux * hw).toFixed(1);
    const b2x = +(p2.x - ux * hl + uy * hw).toFixed(1);
    const b2y = +(p2.y - uy * hl - ux * hw).toFixed(1);
    const dashAttr = dashed ? ' stroke-dasharray="3.5,2"' : '';
    return (
      `<line x1="${p1.x}" y1="${p1.y}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="${lw}" stroke-linecap="round"${dashAttr}/>` +
      `<polygon points="${p2.x},${p2.y} ${b1x},${b1y} ${b2x},${b2y}" fill="${col}"/>`
    );
  }

  function svgLine(p1, p2, col, lw = 0.9, dash = '3,2') {
    const d = dash ? ` stroke-dasharray="${dash}"` : '';
    return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${col}" stroke-width="${lw}"${d}/>`;
  }

  function svgRightSq(corner, pA, pB, sz, col) {
    const u1x = pA.x - corner.x, u1y = pA.y - corner.y, m1 = Math.hypot(u1x, u1y) || 1;
    const u2x = pB.x - corner.x, u2y = pB.y - corner.y, m2 = Math.hypot(u2x, u2y) || 1;
    const a = { x: +(corner.x + (u1x / m1) * sz).toFixed(1), y: +(corner.y + (u1y / m1) * sz).toFixed(1) };
    const c = { x: +(corner.x + (u2x / m2) * sz).toFixed(1), y: +(corner.y + (u2y / m2) * sz).toFixed(1) };
    const b = { x: +(a.x + (u2x / m2) * sz).toFixed(1), y: +(a.y + (u2y / m2) * sz).toFixed(1) };
    return `<polyline points="${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}" fill="none" stroke="${col}" stroke-width="1.05"/>`;
  }

  function svgPill(x, y, text, col, bg, anchorPt = null) {
    const w = +(text.length * 4.7 + 7.5).toFixed(1);
    const h = 11.2;
    const rx = +Math.max(2, Math.min(378 - w, x - w * 0.5)).toFixed(1);
    const cx = +(rx + w * 0.5).toFixed(1);
    const ry = +(y - h * 0.5).toFixed(1);
    let leader = '';
    if (anchorPt) {
      const dx = x - anchorPt.x, dy = y - anchorPt.y;
      const dist = Math.hypot(dx, dy) || 1;
      const tx = Math.abs(dx) > 0.01 ? (w * 0.5) / Math.abs(dx) : Infinity;
      const ty = Math.abs(dy) > 0.01 ? (h * 0.5) / Math.abs(dy) : Infinity;
      const t = Math.min(1, Math.min(tx, ty));
      const ex = +(x - dx * t).toFixed(1);
      const ey = +(y - dy * t).toFixed(1);
      if (dist > 5) {
        leader = `<line x1="${anchorPt.x}" y1="${anchorPt.y}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="0.8" stroke-opacity="0.75"/>`;
      }
    }
    return (
      leader +
      `<rect data-pill="${text}" x="${rx}" y="${ry}" width="${w}" height="${h}" fill="${bg}" stroke="${col}" stroke-width="0.9"/>` +
      `<text x="${cx}" y="${+(y + 2.4).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.9" font-weight="700" fill="${col}">${text}</text>`
    );
  }

  function gearOutlinePath(cx, cy, rPitch, teeth, toothH, rotRad = 0, internal = false) {
    const rAdd = internal ? (rPitch - toothH * 0.45) : (rPitch + toothH * 0.45);
    const rDed = internal ? (rPitch + toothH * 0.55) : (rPitch - toothH * 0.55);
    const pts = [];
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = rotRad + i * step;
      const segs = [
        [rDed, a0],
        [rDed, a0 + step * 0.14],
        [rAdd, a0 + step * 0.28],
        [rAdd, a0 + step * 0.52],
        [rDed, a0 + step * 0.66],
        [rDed, a0 + step * 0.90],
      ];
      for (const [r, a] of segs) {
        pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
      }
    }
    return `M ${pts.join(' L ')} Z`;
  }

  // Ultra-wide 380x112 SVGs (3.39:1 aspect ratio -> crisp, compact 29mm hero height)
  function buildGearDiagramSVG(gearId) {
    if (gearId === 'spur') {
      const c1 = { x: 138, y: 52 }, r1 = 21;
      const c2 = { x: 195, y: 52 }, r2 = 36;
      const P = { x: 159, y: 52 };
      const g1Path = gearOutlinePath(c1.x, c1.y, r1, 14, 5.2, 0.11);
      const g2Path = gearOutlinePath(c2.x, c2.y, r2, 24, 5.2, Math.PI + 0.04);
      const alpha = (20 * Math.PI) / 180;
      const loaA = { x: +(P.x - Math.cos(alpha) * 28).toFixed(1), y: +(P.y + Math.sin(alpha) * 28).toFixed(1) };
      const loaB = { x: +(P.x + Math.cos(alpha) * 28).toFixed(1), y: +(P.y - Math.sin(alpha) * 28).toFixed(1) };

      return (
        `<svg class="ps-hero-svg" data-gear-diagram="spur" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">` +
          `<path d="${g1Path}" fill="rgba(29,78,216,0.08)" stroke="${C.blue}" stroke-width="1.1"/>` +
          `<path d="${g2Path}" fill="rgba(109,40,217,0.07)" stroke="${C.violet}" stroke-width="1.1"/>` +
          `<circle cx="${c1.x}" cy="${c1.y}" r="5" fill="${C.white}" stroke="${C.blue}" stroke-width="0.95"/>` +
          `<circle cx="${c2.x}" cy="${c2.y}" r="8" fill="${C.white}" stroke="${C.violet}" stroke-width="0.95"/>` +
          `<circle cx="${c1.x}" cy="${c1.y}" r="${r1}" fill="none" stroke="${C.blue}" stroke-width="1.05" stroke-dasharray="3.5,2"/>` +
          `<circle cx="${c2.x}" cy="${c2.y}" r="${r2}" fill="none" stroke="${C.violet}" stroke-width="1.05" stroke-dasharray="3.5,2"/>` +
          `<circle cx="${c1.x}" cy="${c1.y}" r="${+(r1 * Math.cos(alpha)).toFixed(1)}" fill="none" stroke="${C.emerald}" stroke-width="0.9" stroke-dasharray="2,2"/>` +
          svgLine({ x: 106, y: 52 }, { x: 244, y: 52 }, C.muted, 0.8, '4,2.5') +
          svgLine({ x: P.x, y: 10 }, { x: P.x, y: 96 }, C.soft, 0.85, '3,2') +
          svgLine(loaA, loaB, C.orange, 1.35, '4,2') +
          svgLine({ x: c1.x, y: 92 }, { x: c2.x, y: 92 }, C.ink, 0.95, null) +
          `<circle cx="${P.x}" cy="${P.y}" r="2.8" fill="${C.ink}"/>` +
          svgPill(52, 16, 'Pinion (T1, d1)', C.blue, C.blueTint, { x: 118, y: 38 }) +
          svgPill(324, 16, 'Gear (T2, d2)', C.violet, C.violetTint, { x: 224, y: 28 }) +
          svgPill(320, 42, 'Line of Action (\u03B8p)', C.orange, C.orangeTint, loaB) +
          svgPill(52, 88, 'Base Circle db', C.emerald, C.emeraldTint, { x: 124, y: 68 }) +
          svgPill(320, 88, 'C = (d1 + d2)/2', C.ink, C.white, { x: 176, y: 92 }) +
          `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">SPUR MESH: Pitch Point P, Pitch Circles d1/d2, Base Circle db = d cos\u03B8p</text>` +
        `</svg>`
      );
    }

    if (gearId === 'helical') {
      const psi = (25 * Math.PI) / 180;
      const sx = Math.sin(psi), cy = Math.cos(psi);
      let teethSvg = '';
      for (let k = -3; k <= 3; k++) {
        const mx = 190 + k * 20;
        teethSvg += svgLine({ x: +(mx - sx * 20).toFixed(1), y: +(40 - cy * 20).toFixed(1) }, { x: mx, y: 40 }, C.blue, 1.7, null);
        teethSvg += svgLine({ x: mx, y: 40 }, { x: +(mx + sx * 20).toFixed(1), y: +(40 + cy * 20).toFixed(1) }, C.violet, 1.7, null);
      }
      return (
        `<svg class="ps-hero-svg" data-gear-diagram="helical" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">` +
          `<rect x="116" y="21" width="148" height="19" fill="rgba(29,78,216,0.07)" stroke="${C.blue}" stroke-width="1.05"/>` +
          `<rect x="116" y="40" width="148" height="19" fill="rgba(109,40,217,0.07)" stroke="${C.violet}" stroke-width="1.05"/>` +
          teethSvg +
          svgLine({ x: 102, y: 30.5 }, { x: 278, y: 30.5 }, C.blue, 0.8, '4,2.5') +
          svgLine({ x: 102, y: 49.5 }, { x: 278, y: 49.5 }, C.violet, 0.8, '4,2.5') +
          svgLine({ x: 108, y: 40 }, { x: 272, y: 40 }, C.emerald, 1.2, '3.5,2') +
          `<polygon points="158,92 214,92 214,69" fill="rgba(15,118,110,0.12)" stroke="${C.emerald}" stroke-width="1.15"/>` +
          svgRightSq({ x: 214, y: 92 }, { x: 158, y: 92 }, { x: 214, y: 69 }, 5, C.emerald) +
          svgPill(54, 15, 'Gear 1 (+\u03B8h)', C.blue, C.blueTint, { x: 124, y: 21 }) +
          svgPill(326, 15, 'Gear 2 (\u2212\u03B8h)', C.violet, C.violetTint, { x: 256, y: 40 }) +
          svgPill(322, 66, 'Pcn1 = Pcn2', C.emerald, C.emeraldTint, { x: 258, y: 40 }) +
          svgPill(66, 90, 'Pcn = Pc cos\u03B8h', C.emerald, C.emeraldTint, { x: 158, y: 92 }) +
          svgPill(314, 90, 'Px = Pc / tan\u03B8h', C.orange, C.orangeTint, { x: 214, y: 80 }) +
          `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">HELICAL MESH: Opposite Hands (\u03B8h1+\u03B8h2=0), Normal Plane \u22A5 Helix</text>` +
        `</svg>`
      );
    }

    if (gearId === 'worm') {
      const wx0 = 128, wx1 = 242, wy = 32, wr = 12;
      let threads = '';
      for (let i = 0; i < 4; i++) {
        const tx = 142 + i * 21;
        threads +=
          `<polygon points="${tx},${wy - wr - 3.5} ${tx + 6.5},${wy - wr - 3.5} ${tx + 11},${wy + wr + 3.5} ${tx + 4.5},${wy + wr + 3.5}" ` +
          `fill="rgba(29,78,216,0.14)" stroke="${C.blue}" stroke-width="1.05"/>`;
      }
      const gcx = 185, gcy = 94, gr = 50;
      return (
        `<svg class="ps-hero-svg" data-gear-diagram="worm" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">` +
          `<rect x="${wx0}" y="${wy - wr}" width="${wx1 - wx0}" height="${wr * 2}" fill="rgba(29,78,216,0.06)" stroke="${C.blue}" stroke-width="1.05"/>` +
          `<rect x="114" y="${wy - 5}" width="14" height="10" fill="#F4F4F5" stroke="${C.soft}" stroke-width="0.85"/>` +
          `<rect x="${wx1}" y="${wy - 5}" width="14" height="10" fill="#F4F4F5" stroke="${C.soft}" stroke-width="0.85"/>` +
          threads +
          svgLine({ x: 104, y: wy }, { x: 266, y: wy }, C.blue, 0.85, '4,2.5') +
          `<path d="M 136,76 A ${gr},${gr} 0 0,1 234,76 L 224,96 L 146,96 Z" fill="rgba(194,65,12,0.09)" stroke="${C.orange}" stroke-width="1.15"/>` +
          `<path d="M 140,72 A ${gr - 4.5},${gr - 4.5} 0 0,1 230,72" fill="none" stroke="${C.orange}" stroke-width="1.05" stroke-dasharray="3.5,2"/>` +
          `<circle cx="${gcx}" cy="${gcy}" r="5" fill="${C.white}" stroke="${C.orange}" stroke-width="1.05"/>` +
          svgLine({ x: gcx, y: 12 }, { x: gcx, y: 98 }, C.emerald, 0.85, '3.5,2') +
          `<circle cx="185" cy="44" r="2.6" fill="${C.ink}"/>` +
          svgPill(62, 15, 'Worm (Nw, Dw, \u03B8L)', C.blue, C.blueTint, { x: 146, y: 20 }) +
          svgPill(316, 15, '90\u00B0 Shafts (\u03B8hg = \u03B8L)', C.emerald, C.emeraldTint, { x: 185, y: 44 }) +
          svgPill(326, 48, 'Pxw = Pcg', C.violet, C.violetTint, { x: 204, y: 44 }) +
          svgPill(318, 88, 'Gear (Ng, Dg)', C.orange, C.orangeTint, { x: 224, y: 80 }) +
          svgPill(58, 88, 'C = (Dw+Dg)/2', C.ink, C.white, { x: 185, y: 94 }) +
          `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">90\u00B0 WORM GEARSET: Lead L = Nw\u00B7Pxw,  tan\u03B8L = L/(\u03C0Dw),  \u03B8hw = 90\u00B0\u2212\u03B8L</text>` +
        `</svg>`
      );
    }

    if (gearId === 'planetary') {
      const cx = 178, cy = 52;
      const rs = 13, rp = 11, rr = rs + 2 * rp;
      const sunPath = gearOutlinePath(cx, cy, rs, 12, 3.4, 0.1);
      const ringOuter = rr + 7;
      const ringInner = gearOutlinePath(cx, cy, rr, 32, 3.4, 0.05, true);
      const angles = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6];
      let planetsSvg = '';
      angles.forEach((a, idx) => {
        const px = +(cx + (rs + rp) * Math.cos(a)).toFixed(1);
        const py = +(cy + (rs + rp) * Math.sin(a)).toFixed(1);
        const pPath = gearOutlinePath(px, py, rp, 10, 3.4, idx * 0.2);
        planetsSvg +=
          `<path d="${pPath}" fill="rgba(194,65,12,0.12)" stroke="${C.orange}" stroke-width="1.0"/>` +
          `<circle cx="${px}" cy="${py}" r="2.5" fill="${C.white}" stroke="${C.emerald}" stroke-width="0.95"/>`;
      });
      return (
        `<svg class="ps-hero-svg" data-gear-diagram="planetary" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">` +
          `<circle cx="${cx}" cy="${cy}" r="${ringOuter}" fill="rgba(109,40,217,0.06)" stroke="${C.violet}" stroke-width="1.15"/>` +
          `<path d="${ringInner}" fill="${C.white}" stroke="${C.violet}" stroke-width="1.0"/>` +
          `<circle cx="${cx}" cy="${cy}" r="${rs + rp}" fill="none" stroke="${C.emerald}" stroke-width="1.05" stroke-dasharray="3.5,2"/>` +
          planetsSvg +
          `<path d="${sunPath}" fill="rgba(29,78,216,0.14)" stroke="${C.blue}" stroke-width="1.05"/>` +
          `<circle cx="${cx}" cy="${cy}" r="3.8" fill="${C.white}" stroke="${C.blue}" stroke-width="0.95"/>` +
          svgPill(58, 16, 'ms = mp = mr', C.emerald, C.emeraldTint, { x: cx - 24, y: cy - 30 }) +
          svgPill(322, 16, 'Ring (Tr)', C.violet, C.violetTint, { x: cx + 34, y: cy - 26 }) +
          svgPill(322, 40, 'Planets (Tp, Np)', C.orange, C.orangeTint, { x: cx + 22, y: cy + 12 }) +
          svgPill(322, 64, 'Carrier (C)', C.emerald, C.emeraldTint, { x: cx + 24, y: cy }) +
          svgPill(322, 88, 'Sun (Ts)', C.blue, C.blueTint, { x: cx + 9, y: cy + 7 }) +
          `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">EPICYCLIC TRAIN: Coaxial Tr = Ts + 2Tp,  Equal Module ms = mp = mr</text>` +
        `</svg>`
      );
    }

    const O = { x: 108, y: 84 };
    const Ao = 68, Ai = 44;
    const g1 = (32 * Math.PI) / 180;
    const pt = (r, a) => ({ x: +(O.x + r * Math.cos(a)).toFixed(1), y: +(O.y - r * Math.sin(a)).toFixed(1) });
    const pPinAx = pt(Ao + 14, 0);
    const pGearAx = pt(Ao + 8, Math.PI / 2);
    const pPitchO = pt(Ao, g1), pPitchI = pt(Ai, g1);
    const pPinBotO = pt(Ao, -g1), pPinBotI = pt(Ai, -g1);
    const pGearTopO = pt(Ao, Math.PI - g1), pGearTopI = pt(Ai, Math.PI - g1);

    return (
      `<svg class="ps-hero-svg" data-gear-diagram="bevel" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">` +
        `<polygon points="${pPitchI.x},${pPitchI.y} ${pPitchO.x},${pPitchO.y} ${pPinBotO.x},${pPinBotO.y} ${pPinBotI.x},${pPinBotI.y}" fill="rgba(29,78,216,0.11)" stroke="${C.blue}" stroke-width="1.05"/>` +
        `<polygon points="${pPitchI.x},${pPitchI.y} ${pPitchO.x},${pPitchO.y} ${pGearTopO.x},${pGearTopO.y} ${pGearTopI.x},${pGearTopI.y}" fill="rgba(109,40,217,0.10)" stroke="${C.violet}" stroke-width="1.05"/>` +
        svgLine({ x: 88, y: O.y }, pPinAx, C.blue, 0.95, '4,2.5') +
        svgLine({ x: O.x, y: 96 }, pGearAx, C.violet, 0.95, '4,2.5') +
        svgLine(O, pPitchO, C.emerald, 1.6, null) +
        svgLine(O, pPinBotO, C.blue, 0.8, '3,2') +
        svgLine(O, pGearTopO, C.violet, 0.8, '3,2') +
        svgRightSq(O, pPinAx, pGearAx, 6.5, C.ink) +
        `<circle cx="${O.x}" cy="${O.y}" r="2.8" fill="${C.ink}"/>` +
        `<circle cx="${pPitchO.x}" cy="${pPitchO.y}" r="2.6" fill="${C.orange}"/>` +
        svgPill(46, 90, 'Apex O', C.ink, C.white, O) +
        svgPill(320, 90, 'Pinion (\u03B8c1, T1)', C.blue, C.blueTint, { x: 174, y: 84 }) +
        svgPill(320, 14, 'Gear (\u03B8c2, T2)', C.violet, C.violetTint, { x: 134, y: 20 }) +
        svgPill(320, 40, 'Pitch Cone (Ao)', C.emerald, C.emeraldTint, { x: 142, y: 62 }) +
        svgPill(320, 65, 'Heel (Pd1 = Pd2)', C.orange, C.orangeTint, pPitchO) +
        `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">STRAIGHT BEVEL: Common Cone Apex O,  \u03B8s = \u03B8c1 + \u03B8c2,  Mean Dia dm</text>` +
      `</svg>`
    );
  }

  function build3DPrismSVG(gearId) {
    if (gearId === 'worm' || gearId === 'helical') {
      const isWorm = gearId === 'worm';
      const Lx = 108, Lz = 64, Ly = 56;
      const O = proj34(0, 0, 0, 186, 30, 0.56);
      const Px = proj34(Lx, 0, 0, 186, 30, 0.56);
      const Pz = proj34(0, 0, Lz, 186, 30, 0.56);
      const Pp = proj34(Lx, 0, Lz, 186, 30, 0.56);
      const Pr = proj34(0, -Ly, 0, 186, 30, 0.56);
      const Pxr = proj34(Lx, -Ly, 0, 186, 30, 0.56);
      const Pzr = proj34(0, -Ly, Lz, 186, 30, 0.56);
      const Pn = proj34(Lx, -Ly, Lz, 186, 30, 0.56);

      const xLbl = isWorm ? 'Wx = Wtg' : 'Wt';
      const zLbl = isWorm ? 'Wt = Wtw' : 'Wa';
      const angSummary = isWorm ? '\u03B8L \u00B7 \u03B8p \u00B7 \u03B8n' : '\u03B8h \u00B7 \u03B8p \u00B7 \u03B8n';

      const tris =
        `<polygon points="${O.x},${O.y} ${Px.x},${Px.y} ${Pp.x},${Pp.y}" fill="rgba(15,118,110,0.14)"/>` +
        `<polygon points="${O.x},${O.y} ${Px.x},${Px.y} ${Pxr.x},${Pxr.y}" fill="rgba(29,78,216,0.10)"/>` +
        `<polygon points="${O.x},${O.y} ${Pp.x},${Pp.y} ${Pn.x},${Pn.y}" fill="rgba(194,65,12,0.13)"/>`;

      const edges = [
        [O, Px], [O, Pz], [Px, Pp], [Pz, Pp],
        [Pr, Pxr], [Pr, Pzr], [Pxr, Pn], [Pzr, Pn],
        [O, Pr], [Px, Pxr], [Pz, Pzr], [Pp, Pn],
      ].map(([a, b]) => svgLine(a, b, '#71717A', 0.8, '3,2')).join('');

      const sqs =
        svgRightSq(Px, O, Pp, 6, C.emerald) +
        svgRightSq(Px, O, Pxr, 6, C.blue) +
        svgRightSq(Pp, O, Pn, 6, C.orange);

      const vecs =
        svgArrow(O, Px, C.blue, 1.9, false) +
        svgArrow(O, Pz, C.violet, 1.9, false) +
        svgArrow(O, Pp, C.emerald, 2.0, false) +
        svgArrow(O, Pr, C.orange, 1.9, false) +
        svgArrow(O, Pxr, C.blue, 1.25, true) +
        svgArrow(Pp, Pn, C.orange, 1.35, true) +
        svgArrow(O, Pn, C.ink, 2.3, false);

      const pills =
        svgPill(192, 14, angSummary, C.soft, C.white, O) +
        svgPill(326, 28, xLbl, C.blue, C.blueTint, Px) +
        svgPill(50, 44, zLbl, C.violet, C.violetTint, Pz) +
        svgPill(326, 56, 'Wp', C.emerald, C.emeraldTint, Pp) +
        svgPill(50, 76, 'Wr', C.orange, C.orangeTint, Pr) +
        svgPill(322, 88, 'Wn (Normal)', C.ink, C.white, Pn);

      const dot = `<circle cx="${O.x}" cy="${O.y}" r="3.0" fill="${C.ink}"/>`;
      const legend = `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">3/4 PRISM: ${xLbl} \u22A5 ${zLbl} \u22A5 Wr  \u2192  Wp = \u221A(${isWorm ? 'Wx\u00B2+Wt\u00B2' : 'Wt\u00B2+Wa\u00B2'}),  Wn = \u221A(Wp\u00B2+Wr\u00B2)</text>`;
      return `<svg class="ps-hero-svg" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">${tris}${edges}${sqs}${vecs}${dot}${pills}${legend}</svg>`;
    }

    if (gearId === 'bevel') {
      const Lx = 108, Lz = 64, Ly = 60;
      const O = proj34(0, 0, 0, 184, 28, 0.56);
      const Pt = proj34(Lx, 0, 0, 184, 28, 0.56);
      const Pa = proj34(0, 0, Lz, 184, 28, 0.56);
      const Pr = proj34(0, -Ly, 0, 184, 28, 0.56);
      const Ps = proj34(0, -Ly, Lz, 184, 28, 0.56);
      const Pta = proj34(Lx, 0, Lz, 184, 28, 0.56);
      const Ptr = proj34(Lx, -Ly, 0, 184, 28, 0.56);
      const Pn = proj34(Lx, -Ly, Lz, 184, 28, 0.56);

      const tris =
        `<polygon points="${O.x},${O.y} ${Pt.x},${Pt.y} ${Pn.x},${Pn.y}" fill="rgba(194,65,12,0.12)"/>` +
        `<polygon points="${O.x},${O.y} ${Pr.x},${Pr.y} ${Ps.x},${Ps.y}" fill="rgba(15,118,110,0.14)"/>`;

      const edges = [
        [O, Pt], [O, Pa], [Pt, Pta], [Pa, Pta],
        [Pr, Ptr], [Pr, Ps], [Ptr, Pn], [Ps, Pn],
        [O, Pr], [Pt, Ptr], [Pa, Ps], [Pta, Pn],
      ].map(([a, b]) => svgLine(a, b, '#71717A', 0.8, '3,2')).join('');

      const sqs =
        svgRightSq(Pr, O, Ps, 6, C.emerald) +
        svgRightSq(Pt, O, Pn, 6, C.orange);

      const vecs =
        svgArrow(O, Pt, C.blue, 2.0, false) +
        svgArrow(O, Pa, C.orange, 1.9, false) +
        svgArrow(O, Pr, C.emerald, 1.9, false) +
        svgArrow(O, Ps, C.violet, 2.0, false) +
        svgArrow(O, Pn, C.ink, 2.3, false);

      const pills =
        svgPill(322, 28, 'Wt (Tangential)', C.blue, C.blueTint, Pt) +
        svgPill(50, 42, 'Wa (Axial)', C.orange, C.orangeTint, Pa) +
        svgPill(322, 58, 'Wr (Radial)', C.emerald, C.emeraldTint, Pr) +
        svgPill(50, 80, 'Ws (Separating)', C.violet, C.violetTint, Ps) +
        svgPill(322, 88, 'Wn (Normal)', C.ink, C.white, Pn);

      const dot = `<circle cx="${O.x}" cy="${O.y}" r="3.0" fill="${C.ink}"/>`;
      const legend = `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">3/4 BEVEL PRISM: Ws = Wt tan\u03B8p,  Wa = Ws sin\u03B8c,  Wr = Ws cos\u03B8c,  Wn = \u221A(Wt\u00B2+Wa\u00B2+Wr\u00B2)</text>`;
      return `<svg class="ps-hero-svg" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">${tris}${edges}${sqs}${vecs}${dot}${pills}${legend}</svg>`;
    }

    if (gearId === 'spur') {
      const O = proj34(0, 0, 0, 174, 36, 0.60);
      const Pt = proj34(110, 0, 0, 174, 36, 0.60);
      const Pr = proj34(0, -58, 0, 174, 36, 0.60);
      const Pn = proj34(110, -58, 0, 174, 36, 0.60);
      const Zf = proj34(0, 0, 50, 174, 36, 0.60);
      const Zb = proj34(0, 0, -46, 174, 36, 0.60);

      const tri = `<polygon points="${O.x},${O.y} ${Pt.x},${Pt.y} ${Pn.x},${Pn.y}" fill="rgba(194,65,12,0.14)"/>`;
      const box =
        svgLine(O, Pt, '#71717A', 0.85, '3,2') +
        svgLine(Pt, Pn, '#71717A', 0.85, '3,2') +
        svgLine(O, Pr, '#71717A', 0.85, '3,2') +
        svgLine(Pr, Pn, '#71717A', 0.85, '3,2') +
        svgLine(Zb, Zf, C.emerald, 1.25, '4,2.5');
      const sq = svgRightSq(Pt, O, Pn, 7, C.orange);
      const vecs =
        svgArrow(O, Pt, C.blue, 2.1, false) +
        svgArrow(O, Pr, C.orange, 2.1, false) +
        svgArrow(O, Pn, C.violet, 2.4, false);
      const pills =
        svgPill(62, 32, 'Pitch Line (Wa=0)', C.emerald, C.emeraldTint, Zf) +
        svgPill(322, 32, 'Wt (Tangential)', C.blue, C.blueTint, Pt) +
        svgPill(52, 74, 'Wr (Radial)', C.orange, C.orangeTint, Pr) +
        svgPill(322, 86, 'Wn (Normal)', C.violet, C.violetTint, Pn);
      const dot = `<circle cx="${O.x}" cy="${O.y}" r="3.0" fill="${C.ink}"/>`;
      const legend = `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">3/4 SPUR FORCE TRIANGLE (\u03B8p): Wt = Wn cos\u03B8p,  Wr = Wt tan\u03B8p = Wn sin\u03B8p</text>`;
      return `<svg class="ps-hero-svg" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">${tri}${box}${sq}${vecs}${dot}${pills}${legend}</svg>`;
    }

    const cx = 190, cy = 50;
    const rings =
      `<ellipse cx="${cx}" cy="${cy}" rx="68" ry="33" fill="rgba(109,40,217,0.05)" stroke="${C.violet}" stroke-width="1.3" stroke-dasharray="4,2.5"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="44" ry="21.5" fill="none" stroke="${C.emerald}" stroke-width="1.1" stroke-dasharray="3.5,2"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="20" ry="10" fill="rgba(29,78,216,0.10)" stroke="${C.blue}" stroke-width="1.3"/>` +
      `<ellipse cx="${cx}" cy="${cy - 21.5}" rx="12.5" ry="6.5" fill="rgba(194,65,12,0.12)" stroke="${C.orange}" stroke-width="1.3"/>` +
      `<ellipse cx="${cx - 38}" cy="${cy + 11}" rx="12.5" ry="6.5" fill="rgba(194,65,12,0.12)" stroke="${C.orange}" stroke-width="1.1"/>` +
      `<ellipse cx="${cx + 38}" cy="${cy + 11}" rx="12.5" ry="6.5" fill="rgba(194,65,12,0.12)" stroke="${C.orange}" stroke-width="1.1"/>`;
    const vecs =
      svgArrow({ x: cx - 18, y: cy }, { x: cx + 18, y: cy }, C.blue, 1.7, false) +
      svgArrow({ x: cx, y: cy - 21.5 }, { x: cx + 26, y: cy - 21.5 }, C.emerald, 1.7, false) +
      svgArrow({ x: cx, y: cy - 29 }, { x: cx + 22, y: cy - 29 }, C.orange, 1.5, false);
    const pills =
      svgPill(58, 18, 'Carrier (\u03C9c, \u03C4c)', C.emerald, C.emeraldTint, { x: cx - 32, y: cy - 15 }) +
      svgPill(322, 18, 'Planet (Tp, Np)', C.orange, C.orangeTint, { x: cx + 12, y: cy - 21.5 }) +
      svgPill(58, 84, 'Sun (Ts, \u03C9s, \u03C4s)', C.blue, C.blueTint, { x: cx - 16, y: cy + 7 }) +
      svgPill(322, 84, 'Ring (Tr, \u03C9r, \u03C4r)', C.violet, C.violetTint, { x: cx + 54, y: cy + 18 });
    const dot = `<circle cx="${cx}" cy="${cy}" r="2.8" fill="${C.ink}"/>`;
    const legend = `<text x="6" y="108" font-family="JetBrains Mono, monospace" font-size="6.2" font-weight="600" fill="${C.soft}">3/4 COAXIAL VECTORS: \u03C4s + \u03C4r + \u03C4c = 0,  (\u03C9r\u2212\u03C9c)/(\u03C9s\u2212\u03C9c) = \u2212Ts/Tr</text>`;
    return `<svg class="ps-hero-svg" viewBox="0 0 380 112" xmlns="http://www.w3.org/2000/svg">${rings}${vecs}${dot}${pills}${legend}</svg>`;
  }

  const TOPIC_GUIDES = {
    spur: {
      kicker: 'TOPIC 01 \u00B7 PARALLEL SHAFTS \u00B7 STRAIGHT TEETH',
      conditions: [
        ['Shafts', 'Parallel (\u03B8s = 0\u00B0)'],
        ['Mating Law', 'Pd1=Pd2, m1=m2, VR = T2/T1 = d2/d1 = N1/N2 = τ2/τ1'],
        ['Pressure', '\u03B8p1 = \u03B8p2 (std 20\u00B0 / 25\u00B0)'],
        ['Thrust', 'Wa = 0'],
      ],
      triangles: [
        ['Force (\u03B8p)', 'Wt = Wn cos\u03B8p', 'Wr = Wt tan\u03B8p', 'Wn = \u221A(Wt\u00B2+Wr\u00B2)'],
        ['Base (\u03B8p)', 'db = d cos\u03B8p', 'rb = r cos\u03B8p', 'LOA tangent to db'],
        ['Mesh', 'C = (d1+d2)/2', 'VR = T2/T1', 'T \u2265 2/sin\u00B2\u03B8p (no undercut)'],
      ],
    },
    helical: {
      kicker: 'TOPIC 02 \u00B7 PARALLEL / CROSSED SHAFTS \u00B7 HELICAL TEETH',
      conditions: [
        ['Parallel Hands', '\u03B8h1 + \u03B8h2 = 0\u00B0'],
        ['Equal Pitch', 'Pcn1 = Pcn2; Parallel: Pc1 = Pc2, Px1 = Px2'],
        ['Pressure', '\u03B8n1 = \u03B8n2'],
        ['Thrust', 'Wa = Wt tan\u03B8h'],
      ],
      triangles: [
        ['1. Pitch (\u03B8h)', 'Adj: Wt', 'Opp: Wa = Wt tan\u03B8h', 'Hyp: Wp = Wt/cos\u03B8h'],
        ['2. Trans (\u03B8p)', 'Adj: Wt', 'Opp: Wr = Wt tan\u03B8p', 'tan\u03B8p = tan\u03B8n/cos\u03B8h'],
        ['3. Normal (\u03B8n)', 'Adj: Wp', 'Opp: Wr = Wp tan\u03B8n', 'Hyp: Wn = Wp/cos\u03B8n'],
      ],
    },
    worm: {
      kicker: 'TOPIC 03 \u00B7 90\u00B0 NON-INTERSECTING SHAFTS \u00B7 WORM & WHEEL',
      conditions: [
        ['90\u00B0 Match', '\u03B8hg = \u03B8L = 90\u00B0 \u2212 \u03B8hw'],
        ['Equal Pitch', 'Pxw = Pcg = \u03C0Dg/Ng; Pcnw = Pcng'],
        ['Coupling', 'Wtw = Wag, Waw = Wtg, Wrw = Wrg'],
        ['Self-Lock', 'tan\u03B8L \u2264 f / cos\u03B8n'],
      ],
      triangles: [
        ['1. Pitch (\u03B8L)', 'Adj: Wx = Wtg', 'Opp: Wt = Wtw = Wx tan\u03B8L', 'Hyp: Wp = Wx/cos\u03B8L'],
        ['2. Axial (\u03B8p)', 'Adj: Wx', 'Opp: Wr = Wx tan\u03B8p', 'tan\u03B8p = tan\u03B8n/cos\u03B8L'],
        ['3. Normal (\u03B8n)', 'Adj: Wp', 'Opp: Wr = Wp tan\u03B8n', 'Hyp: Wn = Wp/cos\u03B8n'],
      ],
    },
    planetary: {
      kicker: 'TOPIC 04 \u00B7 COAXIAL EPICYCLIC TRAIN \u00B7 SUN, PLANETS & RING',
      conditions: [
        ['Equal Pitch', 'ms = mp = mr, Pds = Pdp = Pdr'],
        ['Coaxial', 'Tr = Ts + 2Tp (dr = ds + 2dp)'],
        ['Spacing', '(Ts + Tr) / Np = integer'],
        ['Clearance', 'Tp + 2 < (Ts + Tp) sin(\u03C0/Np)'],
      ],
      triangles: [
        ['Willis', '(\u03C9r\u2212\u03C9c)/(\u03C9s\u2212\u03C9c) = \u2212Ts/Tr', 'Ts\u03C9s + Tr\u03C9r = (Ts+Tr)\u03C9c', 'Fixed Ring: VR = 1 + Tr/Ts'],
        ['Torque', '\u03C4s + \u03C4r + \u03C4c = 0', '\u03C4r / \u03C4s = Tr / Ts', '\u03C4c = \u2212(\u03C4s + \u03C4r)'],
        ['Speed', 'vrel = \u03C0 ds |Ns\u2212Nc|', 'vrel = \u03C0 dr |Nr\u2212Nc|', 'Locked: \u03C9s = \u03C9c = \u03C9r (VR=1)'],
      ],
    },
    bevel: {
      kicker: 'TOPIC 05 \u00B7 INTERSECTING SHAFTS \u00B7 CONICAL PITCH SURFACES',
      conditions: [
        ['Common Apex', 'Ao1 = Ao2 (meet at apex O)'],
        ['Equal Pitch', 'Pd1 = Pd2, m1 = m2, Pc1 = Pc2 (heel)'],
        ['90\u00B0 Cones', '\u03B8c1 + \u03B8c2 = 90\u00B0, tan\u03B8c1 = T1/T2'],
        ['Mean Dia', 'dm = d \u2212 b sin\u03B8c (mid-face forces)'],
      ],
      triangles: [
        ['1. Flank (\u03B8p)', 'Adj: Wt = 2\u03C4/dm', 'Opp: Ws = Wt tan\u03B8p', 'Hyp: Wn = Wt/cos\u03B8p'],
        ['2. Cone (\u03B8c)', 'Adj: Wr = Ws cos\u03B8c', 'Opp: Wa = Ws sin\u03B8c', 'Hyp: Ws = \u221A(Wr\u00B2+Wa\u00B2)'],
        ['Angles', '\u03B8f = \u03B8c + \u03B8a', '\u03B8r = \u03B8c \u2212 \u03B8d', 'tan\u03B8c1 = sin\u03B8s/(T2/T1+cos\u03B8s)'],
      ],
    },
  };

  function isAngleOrForce(part) {
    const id = part.id || '';
    const cat = String(part.cat || '').toLowerCase();
    if (cat.includes('force') || cat.includes('angle') || cat.includes('load')) return true;
    return /(Force|Angle|handOfHelix)/.test(id);
  }

  function isAngleOnly(part) {
    return /(Angle|handOfHelix)/.test(part.id || '') || String(part.cat || '').toLowerCase().includes('angle');
  }

  function buildTerseKey(part) {
    const items = (part.terms || []).slice(0, 3).map((t) => {
      const cleanDef = String(t.def || '')
        .replace(/\([^)]*\)/g, '')
        .replace(/\b(the|of|on|for|measured|perpendicular to|along|between|matching|applied to|acting on)\b/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const shortDef = cleanDef.split(/\s+/).slice(0, 3).join(' ');
      return `<strong>${t.sym}</strong>: ${shortDef}`;
    });
    return items.join(' &middot; ');
  }

  function renderCard(gearId, part, coreSet) {
    const isCore = coreSet.has(part.id);
    const af = isAngleOrForce(part);
    const cls = af ? (isAngleOnly(part) ? 'ps-card ps-card--angle' : 'ps-card ps-card--force') : (isCore ? 'ps-card ps-card--core' : 'ps-card');
    const badge = isCore ? '<span class="ps-badge">Core</span>' : '';
    const keyLine = buildTerseKey(part);

    return (
      `<div class="${cls}" data-print-part="${gearId}:${part.id}">` +
        `<div class="ps-card-top">` +
          `<span class="ps-card-title">${part.name}${badge}</span>` +
          `<span class="ps-card-sym">${part.sym}</span>` +
        `</div>` +
        (part.formula && String(part.formula).trim() ? `<div class="ps-formula">${part.formula}</div>` : `<div class="ps-key">${window.formatInlineMath ? window.formatInlineMath(part.takeaway || '') : (part.takeaway || '')}</div>`) +
        (keyLine ? `<div class="ps-key">${keyLine}</div>` : '') +
      `</div>`
    );
  }

  function buildPrintSheets() {
    const rootEl = document.getElementById('printSheetRoot');
    if (!rootEl || !window.GEAR_REGISTRY) return;
    const gears = window.GEAR_REGISTRY.list();

    const html = gears.map((gear) => {
      const guide = TOPIC_GUIDES[gear.id] || { kicker: gear.name, conditions: [], triangles: [] };
      const coreList = typeof getCoreParts === 'function'
        ? getCoreParts(gear)
        : (Array.isArray(gear.coreIds) ? gear.coreIds.map((id) => gear.parts.find((p) => p.id === id)).filter(Boolean) : gear.parts.filter((p) => p.core));
      const coreSet = new Set(coreList.map((p) => p.id));

      const anglesAndForces = gear.parts.filter(isAngleOrForce);
      const afSet = new Set(anglesAndForces.map((p) => p.id));
      const otherCore = coreList.filter((p) => !afSet.has(p.id));
      const coreShownSet = new Set(otherCore.map((p) => p.id));
      const otherRef = gear.parts.filter((p) => !afSet.has(p.id) && !coreShownSet.has(p.id));

      const condHtml = guide.conditions
        .map(([k, v]) => `<span class="ps-cond-chip"><strong>${k}:</strong> ${v}</span>`)
        .join('');

      const triRows = guide.triangles
        .map(([c0, c1, c2, c3]) => `<tr><td><strong>${c0}</strong></td><td>${c1}</td><td>${c2}</td><td>${c3}</td></tr>`)
        .join('');

      return (
        `<section class="ps-topic" data-print-gear="${gear.id}">` +
          `<header class="ps-header">` +
            `<div class="ps-header-top">` +
              `<span class="ps-kicker">${guide.kicker}</span>` +
              `<span class="ps-meta-right">Gear Nomenclature \u00B7 A4 Reference (${gear.parts.length} Formulas)</span>` +
            `</div>` +
            `<div class="ps-title-row">` +
              `<h1 class="ps-title">${gear.name}</h1>` +
              `<div class="ps-cond-strip">${condHtml}</div>` +
            `</div>` +
          `</header>` +
          `<div class="ps-hero">` +
            `<div class="ps-gear-box">` +
              `<div class="ps-box-label"><span>Gear Geometry &amp; Mesh Nomenclature</span><span>2D Technical</span></div>` +
              buildGearDiagramSVG(gear.id) +
            `</div>` +
            `<div class="ps-prism-box">` +
              `<div class="ps-box-label"><span>3/4 View \u00B7 Rectangular Force Prism</span><span>Orthographic</span></div>` +
              build3DPrismSVG(gear.id) +
            `</div>` +
          `</div>` +
          `<div class="ps-tri-strip">` +
            `<table class="ps-tri-table">` +
              `<thead><tr><th>Plane / Governing Rule</th><th>Adjacent / Relation 1</th><th>Opposite / Relation 2</th><th>Hypotenuse / Condition</th></tr></thead>` +
              `<tbody>${triRows}</tbody>` +
            `</table>` +
          `</div>` +
          `<div class="ps-sec-head"><span>01 \u00B7 Angles &amp; Tooth Forces</span><span>${anglesAndForces.length} Formulas</span></div>` +
          `<div class="ps-grid">${anglesAndForces.map((p) => renderCard(gear.id, p, coreSet)).join('')}</div>` +
          `<div class="ps-sec-head"><span>02 \u00B7 Frequently Used Core Formulas (Pitch, Geometry &amp; Kinematics)</span><span>${otherCore.length} Formulas</span></div>` +
          `<div class="ps-grid">${otherCore.map((p) => renderCard(gear.id, p, coreSet)).join('')}</div>` +
          (otherRef.length
            ? `<div class="ps-sec-head"><span>03 \u00B7 Reference Formulas &amp; Design Conditions</span><span>${otherRef.length} Formulas</span></div>` +
              `<div class="ps-grid">${otherRef.map((p) => renderCard(gear.id, p, coreSet)).join('')}</div>`
            : '') +
        `</section>`
      );
    }).join('');

    rootEl.innerHTML = html;
    fitPrintTopics(rootEl);
  }

  function fitPrintTopics(rootEl) {
    if (!rootEl || !rootEl.style) return;
    // Measure each topic at A4 printable width (~760px) and auto-fit within 1030px (~272mm, safe even with Default margins)
    const prevCss = rootEl.style.cssText || '';
    rootEl.style.cssText = 'display:block !important; position:fixed; left:-9999px; top:0; width:760px; visibility:hidden;';
    const topics = rootEl.querySelectorAll ? rootEl.querySelectorAll('.ps-topic') : [];
    const maxPx = 1028;
    topics.forEach((sec) => {
      sec.style.zoom = '1';
      const h = sec.scrollHeight || 0;
      if (h > maxPx) {
        const scale = Math.max(0.84, +(maxPx / h).toFixed(3));
        sec.style.zoom = String(scale);
      }
    });
    rootEl.style.cssText = prevCss;
  }

  window.buildPrintSheets = buildPrintSheets;

  window.addEventListener('beforeprint', buildPrintSheets);
  if (typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('print');
    const onMq = (e) => { if (e && e.matches) buildPrintSheets(); };
    if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onMq);
    else if (typeof mq.addListener === 'function') mq.addListener(onMq);
  }

  const printBtn = document.getElementById('printRefBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      buildPrintSheets();
      window.print();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildPrintSheets);
  } else {
    buildPrintSheets();
  }
})();
