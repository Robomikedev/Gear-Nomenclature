'use strict';

// 9. TRUE ORTHOGRAPHIC SOLID 3D SPUR GEAR ENGINE (SPUR GEAR ONLY)
//    Strict orthographic projection: exact Front, Side, Top with ZERO bleed!
// =======================================================================
const vSub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const vCross = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
const vDot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const vNorm = (a) => { const l = Math.hypot(a.x, a.y, a.z) || 1; return { x: a.x / l, y: a.y / l, z: a.z / l }; };

function rotateOrtho(p, yaw, pitch) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const y2 = p.y * cp - z1 * sp;
  const z2 = p.y * sp + z1 * cp;
  return { x: x1, y: y2, z: z2 };
}

function getOrthoScale() {
  return Math.min(viewW, viewH) / 310;
}

function projectOrtho(p) {
  const r = rotateOrtho(p, yaw3D, pitch3D);
  const sc = getOrthoScale();
  return { x: viewW / 2 + r.x * sc, y: viewH / 2 - r.y * sc + 8, z: r.z };
}

const F_WIDTH_3D = 96;
const Z_HALF_3D = F_WIDTH_3D / 2;
const R_HUB_3D = 76;
const Y_SHIFT_3D = -110;

// Builds watertight solid 5-tooth spur gear mesh (supports straight, crowning, or endRelief)
function buildSpur3DMesh(modType = 'standard') {
  const G = computeGearMetrics(20, Z1, MOD);
  const pitchAng = (2 * Math.PI) / Z1;
  const prof = [];

  for (let idx = -2; idx <= 2; idx++) {
    const cA = Math.PI / 2 + idx * pitchAng;
    const halfRoot = pitchAng / 2;
    const aFlankR = cA - G.halfToothB;
    const aFlankL = cA + G.halfToothB;

    const push = (alpha, r, isCrease = false, tag = '') => {
      prof.push({ alpha, r, isCrease, tag, toothIdx: idx });
    };

    if (idx === -2) push(cA - halfRoot, RF1, true);
    push(aFlankR - 0.028, RF1, true);
    push(aFlankR, G.rb, true, idx === 0 ? 'flankR' : '');
    for (let s = 1; s <= 3; s++) {
      const t = (s / 3) * G.tMax;
      const r = G.rb * Math.sqrt(1 + t * t);
      const a = aFlankR + (t - Math.atan(t));
      push(a, r, s === 3, idx === 0 ? (s === 3 ? 'top' : 'flankR') : '');
    }
    push(cA, RA1, false, idx === 0 ? 'top' : '');
    for (let s = 3; s >= 1; s--) {
      const t = (s / 3) * G.tMax;
      const r = G.rb * Math.sqrt(1 + t * t);
      const a = aFlankL - (t - Math.atan(t));
      push(a, r, s === 3, idx === 0 ? (s === 3 ? 'top' : 'flankL') : '');
    }
    push(aFlankL, G.rb, true, idx === 0 ? 'flankL' : '');
    push(aFlankL + 0.028, RF1, true);
    push(cA + halfRoot, RF1, idx === 2);
  }

  const clean = [];
  for (let i = 0; i < prof.length; i++) {
    if (clean.length === 0 || prof[i].alpha > clean[clean.length - 1].alpha + 0.0005) {
      clean.push(prof[i]);
    }
  }

  // Axial slice subdivisions for smooth Crowning or End Relief
  const zSlices =
    modType === 'crowning'
      ? [-48, -36, -24, -12, 0, 12, 24, 36, 48]
      : modType === 'endRelief'
      ? [-48, -34, 34, 48]
      : [-48, 48];

  // Angular flank relief offset (exaggerated cleanly for visual clarity)
  const flankAdjust = (ptObj, z) => {
    if (ptObj.r <= RF1 + 2) return ptObj.alpha;
    const cA = Math.PI / 2 + ptObj.toothIdx * pitchAng;
    const sign = ptObj.alpha < cA ? 1 : -1; // Pulls flanks slightly inward toward tooth center
    const u = Math.abs(z) / Z_HALF_3D;
    if (modType === 'crowning') {
      return ptObj.alpha + sign * 0.036 * u * u;
    }
    if (modType === 'endRelief') {
      const endU = Math.max(0, (Math.abs(z) - 34) / 14);
      return ptObj.alpha + sign * 0.042 * endU;
    }
    return ptObj.alpha;
  };

  const pt = (a, r, z) => ({ x: r * Math.cos(a), y: r * Math.sin(a) + Y_SHIFT_3D, z });
  const quads = [];

  const addQuad = (p0, p1, p2, p3, expectedOut, creases, tag = '') => {
    let verts = [p0, p1, p2, p3];
    let flags = [creases[0], creases[1], creases[2], creases[3]];
    let n = vCross(vSub(verts[1], verts[0]), vSub(verts[2], verts[0]));
    if (vDot(n, expectedOut) < 0) {
      verts = [p0, p3, p2, p1];
      flags = [creases[3], creases[2], creases[1], creases[0]];
      n = vCross(vSub(verts[1], verts[0]), vSub(verts[2], verts[0]));
    }
    quads.push({ verts, normal: vNorm(n), creases: flags, tag });
  };

  const N = clean.length;

  // 1. Front & Back radial convex quads
  [
    { z: Z_HALF_3D, out: { x: 0, y: 0, z: 1 } },
    { z: -Z_HALF_3D, out: { x: 0, y: 0, z: -1 } },
  ].forEach(({ z, out }) => {
    for (let i = 0; i < N - 1; i++) {
      const a0 = flankAdjust(clean[i], z), a1 = flankAdjust(clean[i + 1], z);
      const r0 = clean[i].r, r1 = clean[i + 1].r;
      addQuad(pt(a0, R_HUB_3D, z), pt(a1, R_HUB_3D, z), pt(a1, r1, z), pt(a0, r0, z), out, [true, i === N - 2, true, i === 0]);
    }
  });

  // 2. Outer extruded spur tooth skin across zSlices
  for (let s = 0; s < zSlices.length - 1; s++) {
    const z0 = zSlices[s], z1 = zSlices[s + 1];
    const isEndSlice = s === 0 || s === zSlices.length - 2;
    for (let i = 0; i < N - 1; i++) {
      const pA = clean[i], pB = clean[i + 1];
      const q0 = pt(flankAdjust(pA, z0), pA.r, z0);
      const q1 = pt(flankAdjust(pB, z0), pB.r, z0);
      const q2 = pt(flankAdjust(pB, z1), pB.r, z1);
      const q3 = pt(flankAdjust(pA, z1), pA.r, z1);
      const out = { x: q1.y - q0.y, y: -(q1.x - q0.x), z: 0 };
      let tag = '';
      if (pA.tag === 'top' && pB.tag === 'top') tag = 'top';
      else if (pA.toothIdx === 0 && (pA.tag === 'flankR' || pB.tag === 'flankR')) tag = isEndSlice && modType === 'endRelief' ? 'endRelief' : 'flankR';
      else if (pA.toothIdx === 0 && (pA.tag === 'flankL' || pB.tag === 'flankL')) tag = isEndSlice && modType === 'endRelief' ? 'endRelief' : 'flankL';
      addQuad(q0, q1, q2, q3, out, [s === 0, pB.isCrease, s === zSlices.length - 2, pA.isCrease], tag);
    }
  }

  // 3. Inner hub cylinder extrusion
  for (let i = 0; i < N - 1; i++) {
    const a0 = clean[i].alpha, a1 = clean[i + 1].alpha;
    const aMid = (a0 + a1) / 2;
    addQuad(
      pt(a0, R_HUB_3D, -Z_HALF_3D), pt(a1, R_HUB_3D, -Z_HALF_3D),
      pt(a1, R_HUB_3D, Z_HALF_3D), pt(a0, R_HUB_3D, Z_HALF_3D),
      { x: -Math.cos(aMid), y: -Math.sin(aMid), z: 0 },
      [true, i === N - 2, true, i === 0]
    );
  }

  // 4. Two flat radial end-caps
  [
    { alpha: clean[0].alpha, rOut: clean[0].r, sign: 1 },
    { alpha: clean[N - 1].alpha, rOut: clean[N - 1].r, sign: -1 },
  ].forEach(({ alpha, rOut, sign }) => {
    addQuad(
      pt(alpha, R_HUB_3D, -Z_HALF_3D), pt(alpha, rOut, -Z_HALF_3D),
      pt(alpha, rOut, Z_HALF_3D), pt(alpha, R_HUB_3D, Z_HALF_3D),
      { x: sign * Math.sin(alpha), y: -sign * Math.cos(alpha), z: 0 },
      [true, true, true, true]
    );
  });

  return quads;
}

const MESH_STD = buildSpur3DMesh('standard');
const MESH_CROWN = buildSpur3DMesh('crowning');
const MESH_RELIEF = buildSpur3DMesh('endRelief');

function draw3DArrow(p1, p2, color, width = 2.6, dashed = false) {
  const s1 = projectOrtho(p1);
  const s2 = projectOrtho(p2);
  const ang = Math.atan2(s2.y - s1.y, s2.x - s1.x);
  ctx3d.save();
  ctx3d.beginPath();
  if (dashed) ctx3d.setLineDash([6, 4]);
  ctx3d.moveTo(s1.x, s1.y);
  ctx3d.lineTo(s2.x, s2.y);
  ctx3d.strokeStyle = color;
  ctx3d.lineWidth = width;
  ctx3d.lineCap = 'round';
  ctx3d.stroke();
  ctx3d.setLineDash([]);
  drawArrowHead(ctx3d, s2.x, s2.y, ang, color, 8 + width * 0.7);
  ctx3d.restore();
  return { s1, s2 };
}

const G3D = computeGearMetrics(20, Z1, MOD);

function render3D(part) {
  const quads = part.id === 'crowning' ? MESH_CROWN : part.id === 'endRelief' ? MESH_RELIEF : MESH_STD;
  const keyLight = vNorm({ x: -0.4, y: 0.7, z: 0.65 });
  const visible = [];

  for (let i = 0; i < quads.length; i++) {
    const q = quads[i];
    const nRot = rotateOrtho(q.normal, yaw3D, pitch3D);
    if (nRot.z <= 1e-4) continue;

    const proj = q.verts.map(projectOrtho);
    const avgZ = (proj[0].z + proj[1].z + proj[2].z + proj[3].z) * 0.25;
    const ndl = Math.max(0, vDot(nRot, keyLight));
    const gray = Math.round(212 + (252 - 212) * (0.35 + 0.65 * ndl));

    let fill = `rgb(${gray}, ${gray}, ${gray})`;
    if (part.id === 'faceWidth' && q.tag === 'top') fill = '#DBEAFE';
    else if (part.id === 'toothSurface' && q.tag === 'flankR') fill = '#D1FAE5';
    else if (part.id === 'crowning' && (q.tag === 'flankR' || q.tag === 'flankL')) fill = '#EDE9FE';
    else if (part.id === 'endRelief' && q.tag === 'endRelief') fill = '#FEF08A';

    visible.push({ proj, avgZ, fill, creases: q.creases, isCyl: false });
  }

  // Depth-sorted Pitch Cylinder quads so addenda cleanly occlude the cylinder
  if (part.id === 'pitchCylinder') {
    const aStart = Math.PI / 2 - 0.78;
    const aEnd = Math.PI / 2 + 0.78;
    const aSteps = 20;
    const zSteps = 4;
    for (let iz = 0; iz < zSteps; iz++) {
      const z0 = -Z_HALF_3D + (iz / zSteps) * F_WIDTH_3D;
      const z1 = -Z_HALF_3D + ((iz + 1) / zSteps) * F_WIDTH_3D;
      for (let ia = 0; ia < aSteps; ia++) {
        const a0 = aStart + (ia / aSteps) * (aEnd - aStart);
        const a1 = aStart + ((ia + 1) / aSteps) * (aEnd - aStart);
        const verts = [
          { x: RP1 * Math.cos(a0), y: RP1 * Math.sin(a0) + Y_SHIFT_3D, z: z0 },
          { x: RP1 * Math.cos(a1), y: RP1 * Math.sin(a1) + Y_SHIFT_3D, z: z0 },
          { x: RP1 * Math.cos(a1), y: RP1 * Math.sin(a1) + Y_SHIFT_3D, z: z1 },
          { x: RP1 * Math.cos(a0), y: RP1 * Math.sin(a0) + Y_SHIFT_3D, z: z1 },
        ];
        const proj = verts.map(projectOrtho);
        const avgZ = (proj[0].z + proj[1].z + proj[2].z + proj[3].z) * 0.25;
        const creases = [iz === 0, ia === aSteps - 1, iz === zSteps - 1, ia === 0];
        visible.push({ proj, avgZ, fill: 'rgba(0, 102, 255, 0.22)', creases, isCyl: true });
      }
    }
  }

  visible.sort((a, b) => a.avgZ - b.avgZ);

  for (let i = 0; i < visible.length; i++) {
    const f = visible[i];
    ctx3d.beginPath();
    ctx3d.moveTo(f.proj[0].x, f.proj[0].y);
    ctx3d.lineTo(f.proj[1].x, f.proj[1].y);
    ctx3d.lineTo(f.proj[2].x, f.proj[2].y);
    ctx3d.lineTo(f.proj[3].x, f.proj[3].y);
    ctx3d.closePath();

    ctx3d.fillStyle = f.fill;
    ctx3d.fill();
    if (!f.isCyl) {
      ctx3d.strokeStyle = f.fill;
      ctx3d.lineWidth = 0.65;
      ctx3d.stroke();
    }

    ctx3d.strokeStyle = f.isCyl ? COL.blue : COL.inkSoft;
    ctx3d.lineWidth = f.isCyl ? 1.5 : 1.15;
    for (let e = 0; e < 4; e++) {
      if (!f.creases[e]) continue;
      const pA = f.proj[e], pB = f.proj[(e + 1) % 4];
      ctx3d.beginPath();
      ctx3d.moveTo(pA.x, pA.y);
      ctx3d.lineTo(pB.x, pB.y);
      ctx3d.stroke();
    }
  }

  // Shaft Z-Axis centerline
  const zBack = projectOrtho({ x: 0, y: Y_SHIFT_3D, z: -Z_HALF_3D - 30 });
  const zFront = projectOrtho({ x: 0, y: Y_SHIFT_3D, z: Z_HALF_3D + 30 });
  ctx3d.save();
  ctx3d.beginPath();
  ctx3d.moveTo(zBack.x, zBack.y); ctx3d.lineTo(zFront.x, zFront.y);
  ctx3d.strokeStyle = COL.gray500;
  ctx3d.lineWidth = 1.1;
  ctx3d.setLineDash([8, 4, 2, 4]);
  ctx3d.stroke();
  ctx3d.restore();

  // Contextual 3D Overlays
  if (part.id === 'faceWidth') {
    const yTop = RA1 + Y_SHIFT_3D;
    const pB = projectOrtho({ x: 0, y: yTop, z: -Z_HALF_3D });
    const pF = projectOrtho({ x: 0, y: yTop, z: Z_HALF_3D });
    const dB = projectOrtho({ x: 0, y: yTop + 26, z: -Z_HALF_3D });
    const dF = projectOrtho({ x: 0, y: yTop + 26, z: Z_HALF_3D });

    ctx3d.save();
    ctx3d.strokeStyle = COL.blue;
    ctx3d.lineWidth = 1.2;
    ctx3d.setLineDash([4, 3]);
    ctx3d.beginPath();
    ctx3d.moveTo(pB.x, pB.y); ctx3d.lineTo(dB.x, dB.y);
    ctx3d.moveTo(pF.x, pF.y); ctx3d.lineTo(dF.x, dF.y);
    ctx3d.stroke();
    ctx3d.restore();

    drawVector(ctx3d, dB.x, dB.y, dF.x, dF.y, COL.blue, 2.3, true);
    drawDot(ctx3d, dB.x, dB.y, COL.blue, 4.0);
    drawDot(ctx3d, dF.x, dF.y, COL.blue, 4.0);
    drawLabelPill(ctx3d, (dB.x + dF.x) / 2, (dB.y + dF.y) / 2 - 16, 'b · Face Width', COL.blue, 'center', COL.blueTint);
    return;
  }

  if (part.id === 'pitchCylinder') {
    const pLbl = projectOrtho({ x: 0, y: RP1 + Y_SHIFT_3D + 22, z: 0 });
    drawLabelPill(ctx3d, pLbl.x, pLbl.y - 18, 'Pitch Cylinder (Dcyl = d)', COL.blue, 'center', COL.blueTint);
    return;
  }

  if (part.id === 'toothSurface') {
    const flankX = RP1 * Math.sin(G3D.halfToothP);
    const pMid = projectOrtho({ x: flankX, y: RP1 * Math.cos(G3D.halfToothP) + Y_SHIFT_3D, z: 0 });
    drawDot(ctx3d, pMid.x, pMid.y, COL.emerald, 4.8);
    drawLabelPill(ctx3d, pMid.x + 16, pMid.y - 16, 'Tooth Surface', COL.emerald, 'left', COL.emeraldTint);
    return;
  }

  if (part.id === 'crowning') {
    const aBase = Math.PI / 2 - G3D.halfToothP;
    const refB = projectOrtho({ x: RP1 * Math.cos(aBase), y: RP1 * Math.sin(aBase) + Y_SHIFT_3D, z: -Z_HALF_3D });
    const refF = projectOrtho({ x: RP1 * Math.cos(aBase), y: RP1 * Math.sin(aBase) + Y_SHIFT_3D, z: Z_HALF_3D });
    const midP = projectOrtho({ x: RP1 * Math.cos(aBase), y: RP1 * Math.sin(aBase) + Y_SHIFT_3D, z: 0 });

    // Straight dashed nominal flank reference vs convex crowned trace
    ctx3d.save();
    ctx3d.strokeStyle = COL.gray500;
    ctx3d.lineWidth = 1.3;
    ctx3d.setLineDash([5, 4]);
    ctx3d.beginPath();
    ctx3d.moveTo(refB.x, refB.y); ctx3d.lineTo(refF.x, refF.y);
    ctx3d.stroke();

    ctx3d.setLineDash([]);
    ctx3d.strokeStyle = COL.violet;
    ctx3d.lineWidth = 2.4;
    ctx3d.beginPath();
    for (let s = 0; s <= 16; s++) {
      const z = -Z_HALF_3D + (s / 16) * F_WIDTH_3D;
      const u = Math.abs(z) / Z_HALF_3D;
      const a = aBase + 0.036 * u * u;
      const p = projectOrtho({ x: RP1 * Math.cos(a), y: RP1 * Math.sin(a) + Y_SHIFT_3D, z });
      if (s === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
    }
    ctx3d.stroke();
    ctx3d.restore();

    drawDot(ctx3d, midP.x, midP.y, COL.violet, 5.2);
    drawLabelPill(ctx3d, midP.x + 18, midP.y - 18, 'Δc · Crowning (Centered Contact)', COL.violet, 'left', COL.violetTint);
    return;
  }

  if (part.id === 'endRelief') {
    const aBase = Math.PI / 2 - G3D.halfToothP;
    const xNom = RP1 * Math.cos(aBase);
    const yNom = RP1 * Math.sin(aBase) + Y_SHIFT_3D;
    const pB1 = projectOrtho({ x: xNom, y: yNom, z: -Z_HALF_3D });
    const pB2 = projectOrtho({ x: xNom, y: yNom, z: -34 });
    const pF1 = projectOrtho({ x: xNom, y: yNom, z: 34 });
    const pF2 = projectOrtho({ x: xNom, y: yNom, z: Z_HALF_3D });
    drawVector(ctx3d, pB1.x, pB1.y, pB2.x, pB2.y, COL.amber, 2.4, true);
    drawVector(ctx3d, pF1.x, pF1.y, pF2.x, pF2.y, COL.amber, 2.4, true);
    drawLabelPill(ctx3d, pF2.x + 16, pF2.y - 14, 'Le · End Relief', COL.amber, 'left', COL.amberTint);
    return;
  }

  // 3D Spur Gear Forces (NormalForce, TangentialForce, RadialForce — Exact 20° Force Triangle on Flank)
  const flankX = RP1 * Math.sin(G3D.halfToothP);
  const flankY = RP1 * Math.cos(G3D.halfToothP) + Y_SHIFT_3D;
  const O = { x: flankX, y: flankY, z: 0 };
  const alphaRad = (20 * Math.PI) / 180;
  const pulse = 1 + Math.sin((animPhase * Math.PI) / 90) * 0.03;
  const lenWt = 96 * pulse;
  const lenWr = lenWt * Math.tan(alphaRad);

  const PT = { x: O.x + lenWt, y: O.y, z: O.z };
  const PR = { x: O.x, y: O.y - lenWr, z: O.z };
  const PN = { x: O.x + lenWt, y: O.y - lenWr, z: O.z };

  const sO = projectOrtho(O);
  const sT = projectOrtho(PT);
  const sR = projectOrtho(PR);
  const sN = projectOrtho(PN);

  ctx3d.save();
  ctx3d.fillStyle = 'rgba(0, 102, 255, 0.08)';
  ctx3d.beginPath();
  ctx3d.moveTo(sO.x, sO.y); ctx3d.lineTo(sT.x, sT.y); ctx3d.lineTo(sN.x, sN.y); ctx3d.lineTo(sR.x, sR.y);
  ctx3d.closePath();
  ctx3d.fill();
  ctx3d.strokeStyle = COL.gray600;
  ctx3d.lineWidth = 1.1;
  ctx3d.setLineDash([4, 3]);
  ctx3d.beginPath();
  ctx3d.moveTo(sT.x, sT.y); ctx3d.lineTo(sN.x, sN.y);
  ctx3d.moveTo(sR.x, sR.y); ctx3d.lineTo(sN.x, sN.y);
  ctx3d.stroke();
  ctx3d.restore();

  const alphaFor = (id) => (part.id === id ? 1.0 : 0.28);

  ctx3d.save();
  ctx3d.globalAlpha = alphaFor('tangentialForce');
  draw3DArrow(O, PT, COL.blue, part.id === 'tangentialForce' ? 3.0 : 2.1);
  drawLabelPill(ctx3d, sT.x + 10, sT.y - 6, 'Wt · Tangential Force', COL.blue, 'left', COL.blueTint);
  ctx3d.restore();

  ctx3d.save();
  ctx3d.globalAlpha = alphaFor('radialForce');
  draw3DArrow(O, PR, COL.orange, part.id === 'radialForce' ? 3.0 : 2.1);
  drawLabelPill(ctx3d, sR.x - 10, sR.y + 14, 'Wr · Radial Force', COL.orange, 'right', COL.orangeTint);
  ctx3d.restore();

  ctx3d.save();
  ctx3d.globalAlpha = alphaFor('normalForce');
  draw3DArrow(O, PN, COL.emerald, part.id === 'normalForce' ? 3.2 : 2.3);
  drawLabelPill(ctx3d, sN.x + 10, sN.y + 12, 'Wn · Normal Force (α = 20°)', COL.emerald, 'left', COL.emeraldTint);
  ctx3d.restore();

  drawDot(ctx3d, sO.x, sO.y, COL.ink, 4.8);
}

// =======================================================================
