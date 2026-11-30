'use strict';

// 7. 2D SPUR GEAR DRAWING PRIMITIVES
// =======================================================================
function involutePt(rb, t, baseAngle, sign) {
  const r = rb * Math.sqrt(1 + t * t);
  const theta = baseAngle + sign * (t - Math.atan(t));
  return { x: r * Math.cos(theta), y: r * Math.sin(theta) };
}

function traceInvoluteGear(ctx, cx, cy, z, G, rot, toothScale = 1.0, undercutNotch = false) {
  const pitchAng = (2 * Math.PI) / z;
  const halfToothB = G.halfToothP * toothScale + G.invAlpha;
  const tStart = G.rFlankT > G.rb ? Math.sqrt(Math.max(0, (G.rFlankT / G.rb) * (G.rFlankT / G.rb) - 1)) : 0;
  const invStart = tStart - Math.atan(tStart);
  const steps = 8;

  ctx.beginPath();
  for (let i = 0; i < z; i++) {
    const cA = -Math.PI / 2 + rot + i * pitchAng;
    const aBaseL = cA - halfToothB;
    const aFilletL = aBaseL + invStart;
    const aRootL = aFilletL - G.deltaFillet;

    const prevARootR = cA - pitchAng + halfToothB - invStart + G.deltaFillet;
    if (i === 0) {
      ctx.moveTo(cx + G.rf * Math.cos(aRootL), cy + G.rf * Math.sin(aRootL));
    } else {
      ctx.arc(cx, cy, G.rf, prevARootR, aRootL, false);
    }

    const pFlankL = { x: cx + G.rFlankT * Math.cos(aFilletL), y: cy + G.rFlankT * Math.sin(aFilletL) };
    if (undercutNotch) {
      const aPinchL = aFilletL + 0.055;
      const pCtrlL = { x: cx + (G.rf + 7) * Math.cos(aPinchL), y: cy + (G.rf + 7) * Math.sin(aPinchL) };
      ctx.quadraticCurveTo(pCtrlL.x, pCtrlL.y, pFlankL.x, pFlankL.y);
    } else {
      const pCtrlL = { x: cx + G.rf * Math.cos(aFilletL), y: cy + G.rf * Math.sin(aFilletL) };
      ctx.quadraticCurveTo(pCtrlL.x, pCtrlL.y, pFlankL.x, pFlankL.y);
    }

    for (let s = 0; s <= steps; s++) {
      const t = tStart + (s / steps) * (G.tMax - tStart);
      const pt = involutePt(G.rb, t, aBaseL, 1);
      ctx.lineTo(cx + pt.x, cy + pt.y);
    }

    const aBaseR = cA + halfToothB;
    const aFilletR = aBaseR - invStart;
    const tipSpan = G.tMax - Math.atan(G.tMax);
    ctx.arc(cx, cy, G.ra, aBaseL + tipSpan, aBaseR - tipSpan, false);

    for (let s = steps; s >= 0; s--) {
      const t = tStart + (s / steps) * (G.tMax - tStart);
      const pt = involutePt(G.rb, t, aBaseR, -1);
      ctx.lineTo(cx + pt.x, cy + pt.y);
    }

    if (tStart === 0) {
      ctx.lineTo(cx + G.rFlankT * Math.cos(aFilletR), cy + G.rFlankT * Math.sin(aFilletR));
    }

    const aRootR = aFilletR + G.deltaFillet;
    const pRootR = { x: cx + G.rf * Math.cos(aRootR), y: cy + G.rf * Math.sin(aRootR) };
    if (undercutNotch) {
      const aPinchR = aFilletR - 0.055;
      const pCtrlR = { x: cx + (G.rf + 7) * Math.cos(aPinchR), y: cy + (G.rf + 7) * Math.sin(aPinchR) };
      ctx.quadraticCurveTo(pCtrlR.x, pCtrlR.y, pRootR.x, pRootR.y);
    } else {
      const pCtrlR = { x: cx + G.rf * Math.cos(aFilletR), y: cy + G.rf * Math.sin(aFilletR) };
      ctx.quadraticCurveTo(pCtrlR.x, pCtrlR.y, pRootR.x, pRootR.y);
    }
  }
  const lastARootR = -Math.PI / 2 + rot + (z - 1) * pitchAng + halfToothB - invStart + G.deltaFillet;
  const firstARootL = -Math.PI / 2 + rot + z * pitchAng - halfToothB + invStart - G.deltaFillet;
  ctx.arc(cx, cy, G.rf, lastARootR, firstARootL, false);
  ctx.closePath();
}

function getScale2D() {
  return (Math.min(viewW, viewH) / 480) * cam.z;
}

function w2s(wx, wy) {
  const sc = getScale2D();
  return { x: viewW / 2 + (wx - cam.x) * sc, y: viewH / 2 + (wy - cam.y) * sc };
}

function drawDot(ctx, sx, sy, color, r = 4.0) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.restore();
}

function drawArrowHead(ctx, x, y, angle, color, size = 8.5) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-size, -size * 0.44);
  ctx.lineTo(-size * 0.72, 0);
  ctx.lineTo(-size, size * 0.44);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawVector(ctx, x1, y1, x2, y2, color, width = 2.0, bothEnds = false, dashed = false, dashOffset = 0) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.beginPath();
  if (dashed) {
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = dashOffset;
  }
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.setLineDash([]);
  drawArrowHead(ctx, x2, y2, ang, color, 7 + width);
  if (bothEnds) drawArrowHead(ctx, x1, y1, ang + Math.PI, color, 7 + width);
  ctx.restore();
}

function drawCurvedDirArrow(ctx, cx, cy, r, startAng, endAng, ccw, color, width = 2.4) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, startAng, endAng, ccw);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  const tipX = cx + r * Math.cos(endAng);
  const tipY = cy + r * Math.sin(endAng);
  const tang = ccw ? endAng - Math.PI / 2 : endAng + Math.PI / 2;
  drawArrowHead(ctx, tipX, tipY, tang, color, 9);
  ctx.restore();
}

// STRICT Hide Names Enforcement
function drawLabelPill(ctx, sx, sy, text, borderColor = COL.ink, align = 'center', fillBg = '#FFFFFF') {
  if (!showLabels) return;
  ctx.save();
  ctx.font = '600 11px "JetBrains Mono", monospace';
  const tw = ctx.measureText(text).width;
  const padX = 7;
  const h = 21;
  const w = tw + padX * 2;
  let rx = sx - w / 2;
  if (align === 'left') rx = sx;
  if (align === 'right') rx = sx - w;
  const ry = sy - h / 2;

  ctx.fillStyle = fillBg;
  ctx.fillRect(rx, ry, w, h);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1.25;
  ctx.strokeRect(rx, ry, w, h);

  ctx.fillStyle = COL.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, rx + w / 2, ry + h / 2 + 0.5);
  ctx.restore();
}

// =======================================================================
// 8. 2D INTERACTIVE SPUR GEAR RENDERER
// =======================================================================
function render2D(part) {
  const sc = getScale2D();
  const phaseRad = (animPhase * Math.PI) / 180;

  // Special Multi-Gear Layouts: Idler Gear (3-gear horizontal train) & Speed Ratio (2:1 unequal pair)
  if (part && part.id === 'idlerGear') {
    renderIdlerTrain2D(sc, phaseRad);
    return;
  }
  if (part && part.id === 'speedRatio') {
    renderSpeedRatio2D(sc, phaseRad);
    return;
  }

  const isBacklash = part && part.id === 'backlash';
  const isPitchPt = part && part.id === 'pitchPoint';
  const isPressure = part && part.id === 'pressureAngle';
  const isOpPressure = part && part.id === 'operatingPressureAngle';
  const isProfileShift = part && part.id === 'profileShift';
  const isUndercut = part && part.id === 'undercut';
  const isStub = part && part.id === 'stubTeeth';

  const alphaDeg = isPressure ? activeAlphaDeg : 20;
  const G = computeGearMetrics(alphaDeg, Z1, MOD, 0, false);
  const spreadDist = isOpPressure ? CENTER_DIST * (1 + centerSpreadPct / 100) : CENTER_DIST;

  const mainScale = isBacklash ? 0.86 : 1.0;
  const ghostScale = isBacklash ? 0.84 : 1.0;

  let rot1 = !part || part.spin ? phaseRad : (typeof part.fixedPhase === 'number' ? part.fixedPhase : 0);
  let rot2 = -rot1 * (Z1 / Z2) + Math.PI / Z2;
  let rockPhase = -1;

  if (isBacklash) {
    rot1 = Math.PI / Z1;
    const slotHalfAng1 = Math.PI / Z1 - G.halfToothP * mainScale;
    const toothHalfAng2 = G.halfToothP * ghostScale;
    const maxShiftAng2 = Math.max(0.005, slotHalfAng1 - toothHalfAng2);
    rockPhase = backlashAutoRock ? Math.max(-1, Math.min(1, Math.sin(phaseRad * 4) * 1.4)) : -1;
    rot2 = -rockPhase * maxShiftAng2;
  }

  const fadeBase = !part
    ? 1.0
    : ['backlash', 'pitchPoint', 'pressureAngle', 'operatingPressureAngle', 'drivingGear', 'dirRotation', 'numTeeth', 'overPin'].includes(part.id)
    ? 0.90
    : ['profileShift', 'stubTeeth', 'undercut'].includes(part.id)
    ? 0.36
    : part.id === 'drivenGear'
    ? 0.24
    : 0.18;

  ctx2d.save();
  ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
  ctx2d.scale(sc, sc);

  // A. Pitch Point Friction Rollers
  if (isPitchPt && showFrictionRollers) {
    const drawRoller = (cy, r, rot, tint, strokeCol) => {
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.arc(0, cy, r, 0, Math.PI * 2);
      ctx2d.fillStyle = tint;
      ctx2d.fill();
      ctx2d.strokeStyle = strokeCol;
      ctx2d.lineWidth = 1.4 / sc;
      ctx2d.stroke();
      ctx2d.strokeStyle = 'rgba(0, 102, 255, 0.45)';
      ctx2d.lineWidth = 1.0 / sc;
      for (let i = 0; i < 24; i++) {
        const a = rot + (i * Math.PI * 2) / 24;
        ctx2d.beginPath();
        ctx2d.moveTo((r - 9) * Math.cos(a), cy + (r - 9) * Math.sin(a));
        ctx2d.lineTo(r * Math.cos(a), cy + r * Math.sin(a));
        ctx2d.stroke();
      }
      ctx2d.restore();
    };
    drawRoller(0, RP1, rot1, 'rgba(0, 102, 255, 0.06)', COL.blue);
    drawRoller(-spreadDist, RP2, rot2, 'rgba(255, 77, 26, 0.06)', COL.orange);
  }

  // B. Mating Top Ghost Gear
  const ghostAlpha = !part
    ? 0.48
    : isBacklash || part.id === 'drivenGear' || part.id === 'dirRotation'
    ? 0.92
    : ['workingDepth', 'rootClearance', 'pitchPoint', 'contactPoint', 'lineOfAction', 'pathOfContact', 'contactRatio', 'pressureAngle', 'operatingPressureAngle', 'centerDistance', 'intermeshingPitch'].includes(part.id)
    ? 0.65
    : 0.12;

  ctx2d.save();
  ctx2d.globalAlpha = ghostAlpha;
  traceInvoluteGear(ctx2d, 0, -spreadDist, Z2, G, rot2, ghostScale, false);
  ctx2d.fillStyle = part && part.id === 'drivenGear' ? COL.emeraldTint : isBacklash ? '#F4F4F5' : '#FAFAFA';
  ctx2d.fill();
  ctx2d.strokeStyle = part && (part.id === 'drivenGear' || part.id === 'dirRotation' || isBacklash) ? COL.ink : '#52525B';
  ctx2d.lineWidth = (isBacklash || (part && part.id === 'drivenGear') ? 1.4 : 1.0) / sc;
  if (!isBacklash && (!part || (part.id !== 'drivenGear' && part.id !== 'dirRotation'))) {
    ctx2d.setLineDash([5 / sc, 3.5 / sc]);
  }
  ctx2d.stroke();
  ctx2d.setLineDash([]);

  ctx2d.beginPath();
  ctx2d.arc(0, -spreadDist, RP2, 0, Math.PI * 2);
  ctx2d.strokeStyle = part && (isPitchPt || part.id === 'intermeshingPitch') ? COL.blue : '#94A3B8';
  ctx2d.lineWidth = (part && (isPitchPt || part.id === 'intermeshingPitch') ? 1.6 : 0.85) / sc;
  ctx2d.setLineDash([8 / sc, 4 / sc, 2 / sc, 4 / sc]);
  ctx2d.stroke();
  ctx2d.restore();

  // C. Bottom Main Spur Gear
  ctx2d.save();
  ctx2d.globalAlpha = fadeBase;
  traceInvoluteGear(ctx2d, 0, 0, Z1, G, rot1, mainScale, false);
  ctx2d.fillStyle = part && part.id === 'drivingGear' ? COL.blueTint : '#FAFAFA';
  ctx2d.fill();
  ctx2d.strokeStyle = COL.ink;
  ctx2d.lineWidth = (isBacklash || (part && part.id === 'drivingGear') ? 1.45 : 1.1) / sc;
  ctx2d.stroke();

  // Bore & Hub
  ctx2d.beginPath();
  ctx2d.arc(0, 0, 44, 0, Math.PI * 2);
  ctx2d.fillStyle = '#FFFFFF';
  ctx2d.fill();
  ctx2d.lineWidth = 0.95 / sc;
  ctx2d.stroke();
  ctx2d.beginPath();
  ctx2d.arc(0, 0, 24, 0, Math.PI * 2);
  ctx2d.stroke();
  ctx2d.restore();

  // Profile Shift / Stub Teeth / Undercut Live Overlays
  if (isProfileShift) {
    const Gshift = computeGearMetrics(20, Z1, MOD, profileShiftX, false);
    ctx2d.save();
    traceInvoluteGear(ctx2d, 0, 0, Z1, Gshift, 0, 1.0, false);
    ctx2d.fillStyle = 'rgba(139, 92, 246, 0.14)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 2.0 / sc;
    ctx2d.stroke();
    ctx2d.restore();
  } else if (isStub) {
    const Gstub = computeGearMetrics(20, Z1, MOD, 0, true);
    ctx2d.save();
    traceInvoluteGear(ctx2d, 0, 0, Z1, Gstub, 0, 1.0, false);
    ctx2d.fillStyle = 'rgba(139, 92, 246, 0.16)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 2.0 / sc;
    ctx2d.stroke();
    ctx2d.restore();
  } else if (isUndercut) {
    ctx2d.save();
    traceInvoluteGear(ctx2d, 0, 0, Z1, G, 0, 1.0, true);
    ctx2d.fillStyle = 'rgba(255, 77, 26, 0.12)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.9 / sc;
    ctx2d.stroke();
    ctx2d.restore();
  }

  // D. Four Clean Broken Diameter Circles (Tip, Pitch, Base, Root)
  const circles = [
    { ids: ['tipCircle', 'outsideDia'], r: RA1,  dash: [10, 5],       color: '#52525B' },
    { ids: ['pitchCircle', 'pitchDia', 'intermeshingPitch'], r: RP1, dash: [12, 4, 2, 4], color: COL.blue },
    { ids: ['baseCircle', 'baseDia', 'basePitch'], r: G.rb, dash: [2.5, 4], color: '#52525B' },
    { ids: ['rootCircle', 'rootDia'], r: RF1, dash: [5, 4], color: '#52525B' },
  ];

  circles.forEach((c) => {
    const isSel = part && c.ids.includes(part.id);
    const forceShow =
      part &&
      ((isPressure && (c.r === G.rb || c.r === RP1)) ||
        (isOpPressure && (c.r === G.rb || c.r === RP1)) ||
        (isPitchPt && c.r === RP1) ||
        (isBacklash && c.r === RP1) ||
        (part.id === 'lineOfAction' && c.r === G.rb) ||
        (part.id === 'pathOfContact' && (c.r === RA1 || c.r === G.rb)));
    ctx2d.save();
    ctx2d.globalAlpha = !part ? 0.85 : isSel || forceShow ? 1.0 : 0.16;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, c.r, 0, Math.PI * 2);
    ctx2d.strokeStyle = isSel ? part.color : forceShow ? (c.r === G.rb ? COL.emerald : COL.blue) : c.color;
    ctx2d.lineWidth = (isSel ? 2.0 : forceShow ? 1.25 : 0.9) / sc;
    ctx2d.setLineDash(c.dash.map((v) => v / sc));
    if (isSel) ctx2d.lineDashOffset = (-animPhase * 0.4) / sc;
    ctx2d.stroke();
    ctx2d.restore();
  });

  // Base Circle on Top Gear for Meshing Geometry
  if (part && ['pressureAngle', 'operatingPressureAngle', 'lineOfAction', 'pathOfContact', 'contactRatio'].includes(part.id)) {
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.arc(0, -spreadDist, G.rb, 0, Math.PI * 2);
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 1.15 / sc;
    ctx2d.setLineDash([3 / sc, 4 / sc]);
    ctx2d.stroke();
    if (isOpPressure && centerSpreadPct > 0.05) {
      const rw = spreadDist / 2;
      ctx2d.strokeStyle = COL.amber;
      ctx2d.lineWidth = 1.3 / sc;
      ctx2d.setLineDash([8 / sc, 4 / sc, 2 / sc, 4 / sc]);
      ctx2d.beginPath();
      ctx2d.arc(0, 0, rw, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(0, -spreadDist, rw, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.restore();
  }

  ctx2d.restore();

  if (!part) return; // Overview: zero label clutter

  render2DPartOverlay(part, G, sc, phaseRad, rot1, rockPhase, mainScale, ghostScale, spreadDist);
}

// Dedicated 3-Gear Idler Train Animation (Driving -> Idler -> Driven)
function renderIdlerTrain2D(sc, phaseRad) {
  const G1 = computeGearMetrics(20, 12, 14);
  const G2 = computeGearMetrics(20, 10, 14);
  const G3 = computeGearMetrics(20, 12, 14);
  const d12 = G1.rp + G2.rp;
  const d23 = G2.rp + G3.rp;
  const x1 = -d12, x2 = 0, x3 = d23;

  // Exact non-colliding mesh phase: z1=12 tooth at 0 meshes into z2=10 space at PI; z2=10 space at 0 meshes z3=12 tooth at PI
  const r1 = phaseRad;
  const r2 = -r1 * (12 / 10);
  const r3 = r1;

  ctx2d.save();
  ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
  ctx2d.scale(sc, sc);

  [
    { x: x1, z: 12, G: G1, r: r1, fill: COL.blueTint, stroke: COL.blue },
    { x: x2, z: 10, G: G2, r: r2, fill: COL.amberTint, stroke: COL.amber },
    { x: x3, z: 12, G: G3, r: r3, fill: COL.emeraldTint, stroke: COL.emerald },
  ].forEach((g) => {
    traceInvoluteGear(ctx2d, g.x, 0, g.z, g.G, g.r, 1.0, false);
    ctx2d.fillStyle = g.fill;
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.2 / sc;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(g.x, 0, g.G.rp, 0, Math.PI * 2);
    ctx2d.strokeStyle = g.stroke;
    ctx2d.lineWidth = 0.9 / sc;
    ctx2d.setLineDash([7 / sc, 4 / sc, 2 / sc, 4 / sc]);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.beginPath();
    ctx2d.arc(g.x, 0, 22, 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.1 / sc;
    ctx2d.stroke();
  });
  ctx2d.restore();

  const s1 = w2s(x1, 0), s2 = w2s(x2, 0), s3 = w2s(x3, 0);
  drawCurvedDirArrow(ctx2d, s1.x, s1.y, 44 * sc, -2.2, -0.8, false, COL.blue, 2.4);
  drawCurvedDirArrow(ctx2d, s2.x, s2.y, 38 * sc, -0.8, -2.2, true, COL.amber, 2.4);
  drawCurvedDirArrow(ctx2d, s3.x, s3.y, 44 * sc, -2.2, -0.8, false, COL.emerald, 2.4);

  drawLabelPill(ctx2d, s1.x, s1.y + (G1.ra + 26) * sc, 'Driving (CW)', COL.blue, 'center', COL.blueTint);
  drawLabelPill(ctx2d, s2.x, s2.y + (G2.ra + 26) * sc, 'Idler Gear (CCW)', COL.amber, 'center', COL.amberTint);
  drawLabelPill(ctx2d, s3.x, s3.y + (G3.ra + 26) * sc, 'Driven (CW · Same)', COL.emerald, 'center', COL.emeraldTint);
}

// Dedicated 2:1 Speed Ratio Animation (Small Pinion z1=10 vs Large Gear z2=20)
function renderSpeedRatio2D(sc, phaseRad) {
  const G1 = computeGearMetrics(20, 10, 14);
  const G2 = computeGearMetrics(20, 20, 14);
  // Centered horizontally: left tip = -140 - 84 = -224, right tip = 70 + 154 = +224
  const x1 = -140;
  const x2 = x1 + G1.rp + G2.rp;
  // Exact non-colliding mesh: z1=10 space at 0 meshes with z2=20 tooth at PI
  const r1 = phaseRad * 2;
  const r2 = -phaseRad;

  ctx2d.save();
  ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
  ctx2d.scale(sc, sc);

  [
    { x: x1, z: 10, G: G1, r: r1, fill: COL.blueTint, col: COL.blue, bore: 18 },
    { x: x2, z: 20, G: G2, r: r2, fill: COL.emeraldTint, col: COL.emerald, bore: 28 },
  ].forEach((g) => {
    traceInvoluteGear(ctx2d, g.x, 0, g.z, g.G, g.r, 1.0, false);
    ctx2d.fillStyle = g.fill;
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.2 / sc;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(g.x, 0, g.G.rp, 0, Math.PI * 2);
    ctx2d.strokeStyle = g.col;
    ctx2d.lineWidth = 0.9 / sc;
    ctx2d.setLineDash([7 / sc, 4 / sc, 2 / sc, 4 / sc]);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.beginPath();
    ctx2d.arc(g.x, 0, g.bore, 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.1 / sc;
    ctx2d.stroke();
    // Reference radial spoke to clearly track 2:1 revolution ratio
    ctx2d.beginPath();
    ctx2d.moveTo(g.x + g.bore * Math.cos(g.r - Math.PI / 2), g.bore * Math.sin(g.r - Math.PI / 2));
    ctx2d.lineTo(g.x + g.G.rp * Math.cos(g.r - Math.PI / 2), g.G.rp * Math.sin(g.r - Math.PI / 2));
    ctx2d.strokeStyle = g.col;
    ctx2d.lineWidth = 2.6 / sc;
    ctx2d.stroke();
  });
  ctx2d.restore();

  const s1 = w2s(x1, 0), s2 = w2s(x2, 0);
  drawCurvedDirArrow(ctx2d, s1.x, s1.y, 40 * sc, -2.2, -0.8, false, COL.blue, 2.2);
  drawCurvedDirArrow(ctx2d, s2.x, s2.y, 68 * sc, -0.8, -2.2, true, COL.emerald, 2.2);
  drawLabelPill(ctx2d, s1.x, s1.y + (G1.ra + 28) * sc, 'Pinion (z₁ = 10 · ω₁ = 2ω₂)', COL.blue, 'center', COL.blueTint);
  drawLabelPill(ctx2d, s2.x, s2.y + (G2.ra + 28) * sc, 'Gear (z₂ = 20 · ω₂)', COL.emerald, 'center', COL.emeraldTint);
}

// 2D Focus Overlays for All 45 2D Spur Gear Terms
function render2DPartOverlay(part, G, sc, phaseRad, rot1, rockPhase, mainScale, ghostScale, spreadDist) {
  const col = part.color;

  switch (part.id) {
    // --- CIRCLES & DIAMETERS ---
    case 'tipCircle':
    case 'pitchCircle':
    case 'rootCircle': {
      const r = part.id === 'tipCircle' ? RA1 : part.id === 'pitchCircle' ? RP1 : RF1;
      const o = w2s(0, 0);
      const p = w2s(r * Math.cos(-0.65), r * Math.sin(-0.65));
      drawVector(ctx2d, o.x, o.y, p.x, p.y, col, 2.0, false, true, -animPhase * 0.4);
      drawDot(ctx2d, o.x, o.y, col, 3.8);
      drawDot(ctx2d, p.x, p.y, col, 4.2);
      drawLabelPill(ctx2d, p.x + 12, p.y - 10, part.name, col, 'left', part.tint);
      break;
    }

    case 'outsideDia':
    case 'pitchDia':
    case 'baseDia':
    case 'rootDia': {
      const r = part.id === 'outsideDia' ? RA1 : part.id === 'pitchDia' ? RP1 : part.id === 'baseDia' ? G.rb : RF1;
      const ang = -0.34;
      const p1 = w2s(-r * Math.cos(ang), -r * Math.sin(ang));
      const p2 = w2s(r * Math.cos(ang), r * Math.sin(ang));
      drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, col, 2.0, true, true, -animPhase * 0.4);
      const lbl = part.id === 'outsideDia' ? 'da · Outside Diameter' : part.id === 'pitchDia' ? 'd · Pitch Circle Diameter' : part.id === 'baseDia' ? 'db · Base Diameter' : 'df · Root Diameter';
      drawLabelPill(ctx2d, (p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - 16, lbl, col, 'center', part.tint);
      break;
    }

    case 'intermeshingPitch': {
      const pPt = w2s(0, -RP1);
      drawDot(ctx2d, pPt.x, pPt.y, COL.blue, 5.2);
      drawLabelPill(ctx2d, pPt.x + 16, pPt.y, 'dw · Intermeshing Pitch Circle', COL.blue, 'left', COL.blueTint);
      break;
    }

    case 'baseCircle':
    case 'involuteCurve': {
      const aBaseR = -Math.PI / 2 + G.halfToothB;
      const sweep = 0.5 - 0.5 * Math.cos(phaseRad * 2);
      const tCur = sweep * G.tMax;

      ctx2d.save();
      ctx2d.beginPath();
      for (let s = 0; s <= 20; s++) {
        const pt = involutePt(G.rb, (s / 20) * tCur, aBaseR, -1);
        const sp = w2s(pt.x, pt.y);
        if (s === 0) ctx2d.moveTo(sp.x, sp.y); else ctx2d.lineTo(sp.x, sp.y);
      }
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 3.0;
      ctx2d.stroke();
      ctx2d.restore();

      const tangAng = aBaseR - tCur;
      const pTang = w2s(G.rb * Math.cos(tangAng), G.rb * Math.sin(tangAng));
      const tipW = involutePt(G.rb, tCur, aBaseR, -1);
      const pTip = w2s(tipW.x, tipW.y);
      const o = w2s(0, 0);

      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.arc(o.x, o.y, G.rb * sc, tangAng - 0.5, tangAng, false);
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 2.4;
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(pTang.x, pTang.y); ctx2d.lineTo(pTip.x, pTip.y);
      ctx2d.stroke();
      ctx2d.restore();

      drawDot(ctx2d, pTang.x, pTang.y, COL.emerald, 4.4);
      drawDot(ctx2d, pTip.x, pTip.y, COL.orange, 5.2);
      drawLabelPill(ctx2d, pTip.x + 14, pTip.y - 12, 'Involute Curve', COL.orange, 'left', COL.orangeTint);
      drawLabelPill(ctx2d, pTang.x - 12, pTang.y + 18, 'Base Circle', COL.emerald, 'right', COL.emeraldTint);
      break;
    }

    // --- RADIAL DEPTHS & CLEARANCE ---
    case 'addendum':
    case 'dedendum':
    case 'wholeDepth': {
      const r1 = part.id === 'addendum' ? RP1 : RF1;
      const r2 = part.id === 'dedendum' ? RP1 : RA1;
      const p1 = w2s(0, -r1);
      const p2 = w2s(0, -r2);
      drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, col, 2.3, true);
      const lbl = part.id === 'addendum' ? 'ha · Addendum' : part.id === 'dedendum' ? 'hf · Dedendum' : 'h · Whole Depth';
      drawLabelPill(ctx2d, p2.x + 18, (p1.y + p2.y) / 2, lbl, col, 'left', part.tint);
      break;
    }

    case 'workingDepth': {
      const pTop = w2s(0, -RA1);
      const pBot = w2s(0, -(CENTER_DIST - RA2));
      ctx2d.save();
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 1.1;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x - 42, pTop.y); ctx2d.lineTo(pTop.x + 18, pTop.y);
      ctx2d.moveTo(pBot.x - 42, pBot.y); ctx2d.lineTo(pBot.x + 18, pBot.y);
      ctx2d.stroke();
      ctx2d.restore();
      drawVector(ctx2d, pTop.x, pTop.y, pBot.x, pBot.y, col, 2.3, true);
      drawLabelPill(ctx2d, pTop.x + 20, (pTop.y + pBot.y) / 2, 'hw · Working Depth', col, 'left', part.tint);
      break;
    }

    case 'rootClearance': {
      const pTip = w2s(0, -(CENTER_DIST - RA2));
      const pRoot = w2s(0, -RF1);
      ctx2d.save();
      ctx2d.fillStyle = 'rgba(255, 77, 26, 0.22)';
      ctx2d.fillRect(pTip.x - 44, pTip.y, 88, pRoot.y - pTip.y);
      ctx2d.restore();
      drawVector(ctx2d, pTip.x, pTip.y, pRoot.x, pRoot.y, COL.orange, 2.2, true);
      drawLabelPill(ctx2d, pRoot.x + 22, (pTip.y + pRoot.y) / 2, 'c · Root Clearance', COL.orange, 'left', COL.orangeTint);
      break;
    }

    // --- PITCH, THICKNESS & SIZING ---
    case 'module':
    case 'diametralPitch': {
      const pL = w2s(-RP1, 0);
      const pR = w2s(RP1, 0);
      drawVector(ctx2d, pL.x, pL.y, pR.x, pR.y, col, 2.0, true);
      const segW = (pR.x - pL.x) / Z1;
      ctx2d.save();
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 1.3;
      for (let i = 1; i < Z1; i++) {
        const tx = pL.x + i * segW;
        ctx2d.beginPath();
        ctx2d.moveTo(tx, pL.y - 6); ctx2d.lineTo(tx, pL.y + 6);
        ctx2d.stroke();
      }
      ctx2d.restore();
      const pA1 = w2s(0, -RP1);
      const pA2 = w2s(0, -RA1);
      drawVector(ctx2d, pA1.x, pA1.y, pA2.x, pA2.y, COL.orange, 2.2, true);
      drawLabelPill(ctx2d, (pL.x + pR.x) / 2, pL.y + 22, part.id === 'module' ? 'm · Module' : 'P · Diametral Pitch', col, 'center', part.tint);
      drawLabelPill(ctx2d, pA2.x + 14, (pA1.y + pA2.y) / 2, 'ha = 1m', COL.orange, 'left', COL.orangeTint);
      break;
    }

    case 'numTeeth': {
      const activeTooth = Math.floor((animPhase / 360) * Z1) % Z1;
      for (let i = 0; i < Z1; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / Z1;
        const pt = w2s((RA1 + 14) * Math.cos(a), (RA1 + 14) * Math.sin(a));
        drawDot(ctx2d, pt.x, pt.y, i === activeTooth ? COL.orange : COL.emerald, i === activeTooth ? 5.5 : 3.2);
      }
      const o = w2s(0, 0);
      drawLabelPill(ctx2d, o.x, o.y, `z · Number of Teeth (${activeTooth + 1}/${Z1})`, COL.emerald, 'center', COL.emeraldTint);
      break;
    }

    case 'circularPitch': {
      const a1 = -Math.PI / 2 - G.halfToothP;
      const a2 = a1 + (2 * Math.PI) / Z1;
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.arc(w2s(0, 0).x, w2s(0, 0).y, RP1 * sc, a1, a2, false);
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 3.0;
      ctx2d.setLineDash([7, 4]);
      ctx2d.lineDashOffset = -animPhase * 0.4;
      ctx2d.stroke();
      ctx2d.restore();
      const p1 = w2s(RP1 * Math.cos(a1), RP1 * Math.sin(a1));
      const p2 = w2s(RP1 * Math.cos(a2), RP1 * Math.sin(a2));
      drawDot(ctx2d, p1.x, p1.y, col, 4.4);
      drawDot(ctx2d, p2.x, p2.y, col, 4.4);
      drawLabelPill(ctx2d, (p1.x + p2.x) / 2 + 12, (p1.y + p2.y) / 2 - 20, 'p · Circular Pitch', col, 'center', part.tint);
      break;
    }

    case 'basePitch': {
      const a1 = -Math.PI / 2 - G.halfToothB;
      const a2 = a1 + (2 * Math.PI) / Z1;
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.arc(w2s(0, 0).x, w2s(0, 0).y, G.rb * sc, a1, a2, false);
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 3.2;
      ctx2d.stroke();
      // Highlight corresponding adjacent left involute flanks
      [a1, a2].forEach((aBase) => {
        ctx2d.beginPath();
        for (let s = 0; s <= 12; s++) {
          const pt = involutePt(G.rb, (s / 12) * G.tMax, aBase, 1);
          const sp = w2s(pt.x, pt.y);
          if (s === 0) ctx2d.moveTo(sp.x, sp.y); else ctx2d.lineTo(sp.x, sp.y);
        }
        ctx2d.lineWidth = 2.6;
        ctx2d.stroke();
      });
      ctx2d.restore();
      const p1 = w2s(G.rb * Math.cos(a1), G.rb * Math.sin(a1));
      const p2 = w2s(G.rb * Math.cos(a2), G.rb * Math.sin(a2));
      drawDot(ctx2d, p1.x, p1.y, COL.emerald, 4.6);
      drawDot(ctx2d, p2.x, p2.y, COL.emerald, 4.6);
      drawLabelPill(ctx2d, (p1.x + p2.x) / 2 + 14, (p1.y + p2.y) / 2 + 18, 'pb · Base Pitch', COL.emerald, 'center', COL.emeraldTint);
      break;
    }

    case 'circularThickness':
    case 'spaceWidth': {
      const a1 = -Math.PI / 2 - G.halfToothP;
      const a2 = -Math.PI / 2 + G.halfToothP;
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.arc(w2s(0, 0).x, w2s(0, 0).y, RP1 * sc, a1, a2, false);
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 3.2;
      ctx2d.stroke();
      ctx2d.restore();
      const p1 = w2s(RP1 * Math.cos(a1), RP1 * Math.sin(a1));
      const p2 = w2s(RP1 * Math.cos(a2), RP1 * Math.sin(a2));
      drawDot(ctx2d, p1.x, p1.y, col, 4.4);
      drawDot(ctx2d, p2.x, p2.y, col, 4.4);
      drawLabelPill(ctx2d, (p1.x + p2.x) / 2, p1.y - 20, part.id === 'circularThickness' ? 's · Circular Thickness' : 'e · Space Width', col, 'center', part.tint);
      break;
    }

    case 'chordalThickness': {
      const cA = -Math.PI / 2;
      const aL = cA - G.halfToothP;
      const aR = cA + G.halfToothP;
      const pL = w2s(RP1 * Math.cos(aL), RP1 * Math.sin(aL));
      const pR = w2s(RP1 * Math.cos(aR), RP1 * Math.sin(aR));
      const pTip = w2s(0, -RA1);
      const jawTopY = pTip.y - 32;
      const clamp = Math.max(0, Math.sin(phaseRad * 2) * 3);

      ctx2d.save();
      ctx2d.fillStyle = COL.gray100;
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.3;
      ctx2d.beginPath();
      ctx2d.moveTo(pL.x - clamp, pL.y + 4); ctx2d.lineTo(pL.x - clamp, jawTopY);
      ctx2d.lineTo(pL.x - 22 - clamp, jawTopY); ctx2d.lineTo(pL.x - 22 - clamp, pL.y - 24);
      ctx2d.closePath(); ctx2d.fill(); ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(pR.x + clamp, pR.y + 4); ctx2d.lineTo(pR.x + clamp, jawTopY);
      ctx2d.lineTo(pR.x + 22 + clamp, jawTopY); ctx2d.lineTo(pR.x + 22 + clamp, pR.y - 24);
      ctx2d.closePath(); ctx2d.fill(); ctx2d.stroke();

      ctx2d.fillRect(pL.x - 36, jawTopY - 13, (pR.x - pL.x) + 72, 13);
      ctx2d.strokeRect(pL.x - 36, jawTopY - 13, (pR.x - pL.x) + 72, 13);
      ctx2d.restore();

      drawVector(ctx2d, pL.x, pL.y, pR.x, pR.y, COL.orange, 2.4, true);
      drawDot(ctx2d, pL.x, pL.y, COL.orange, 4.6);
      drawDot(ctx2d, pR.x, pR.y, COL.orange, 4.6);
      drawLabelPill(ctx2d, (pL.x + pR.x) / 2, pL.y + 22, 's̄ · Chordal Thickness', COL.orange, 'center', COL.orangeTint);
      break;
    }

    case 'backlash': {
      const slotHalfAng1 = Math.PI / Z1 - G.halfToothP * mainScale;
      const toothHalfAng2 = G.halfToothP * ghostScale;
      const maxShiftAng2 = Math.max(0.005, slotHalfAng1 - toothHalfAng2);
      const curShiftAng2 = -rockPhase * maxShiftAng2;

      const pSlotL = w2s(RP1 * Math.cos(-Math.PI / 2 - slotHalfAng1), RP1 * Math.sin(-Math.PI / 2 - slotHalfAng1));
      const pSlotR = w2s(RP1 * Math.cos(-Math.PI / 2 + slotHalfAng1), RP1 * Math.sin(-Math.PI / 2 + slotHalfAng1));
      const aTopC = Math.PI / 2 + curShiftAng2;
      const pTopL = w2s(RP2 * Math.cos(aTopC + toothHalfAng2), -CENTER_DIST + RP2 * Math.sin(aTopC + toothHalfAng2));
      const pTopR = w2s(RP2 * Math.cos(aTopC - toothHalfAng2), -CENTER_DIST + RP2 * Math.sin(aTopC - toothHalfAng2));
      const yPitch = w2s(0, -RP1).y;

      const isLeftGap = (pTopL.x - pSlotL.x) > (pSlotR.x - pTopR.x);
      const gx1 = isLeftGap ? pSlotL.x : pTopR.x;
      const gx2 = isLeftGap ? pTopL.x : pSlotR.x;
      const contactX = isLeftGap ? pSlotR.x : pSlotL.x;

      if (gx2 - gx1 > 2.5) {
        ctx2d.save();
        ctx2d.fillStyle = 'rgba(255, 77, 26, 0.22)';
        ctx2d.fillRect(gx1, yPitch - 24, gx2 - gx1, 48);
        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 1.4;
        ctx2d.beginPath();
        ctx2d.moveTo(gx1, yPitch - 26); ctx2d.lineTo(gx1, yPitch + 26);
        ctx2d.moveTo(gx2, yPitch - 26); ctx2d.lineTo(gx2, yPitch + 26);
        ctx2d.moveTo(gx1, yPitch); ctx2d.lineTo(gx2, yPitch);
        ctx2d.stroke();
        ctx2d.restore();
        drawDot(ctx2d, gx1, yPitch, COL.orange, 3.6);
        drawDot(ctx2d, gx2, yPitch, COL.orange, 3.6);
        drawLabelPill(ctx2d, isLeftGap ? gx1 - 12 : gx2 + 12, yPitch, 'jt · Circumferential Backlash', COL.orange, isLeftGap ? 'right' : 'left', COL.orangeTint);
      }

      if (Math.abs(rockPhase) > 0.82) {
        drawDot(ctx2d, contactX, yPitch, COL.emerald, 5.0);
        drawLabelPill(ctx2d, isLeftGap ? contactX + 12 : contactX - 12, yPitch - 30, 'Driving Contact', COL.emerald, isLeftGap ? 'left' : 'right', COL.emeraldTint);
      }

      drawVector(ctx2d, pSlotL.x, yPitch + 64, pSlotR.x, yPitch + 64, COL.emerald, 1.6, true);
      drawLabelPill(ctx2d, (pSlotL.x + pSlotR.x) / 2, yPitch + 82, 'e₂ · Space Width', COL.emerald, 'center', COL.emeraldTint);
      drawVector(ctx2d, pTopL.x, yPitch - 64, pTopR.x, yPitch - 64, COL.blue, 1.6, true);
      drawLabelPill(ctx2d, (pTopL.x + pTopR.x) / 2, yPitch - 82, 's₁ · Mating Tooth', COL.blue, 'center', COL.blueTint);
      break;
    }

    case 'overPin': {
      // Exact involute over-pin tangency: dp = 1.728 * m, solve inv(phiP) via Newton-Raphson
      const dp = 1.728 * MOD;
      const pinR = dp / 2;
      const invTarget = G.invAlpha + dp / (MOD * Z1 * Math.cos(G.alpha)) - Math.PI / (2 * Z1);
      let phiP = G.alpha + 0.1;
      for (let it = 0; it < 10; it++) {
        const t = Math.tan(phiP);
        phiP -= (t - phiP - invTarget) / (t * t);
      }
      const pinDist = G.rb / Math.cos(phiP);
      const pTop = w2s(0, -pinDist);
      const pBot = w2s(0, pinDist);
      const rPx = pinR * sc;

      [pTop, pBot].forEach((p) => {
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(p.x, p.y, rPx, 0, Math.PI * 2);
        ctx2d.fillStyle = COL.emeraldTint;
        ctx2d.fill();
        ctx2d.strokeStyle = COL.emerald;
        ctx2d.lineWidth = 2.0;
        ctx2d.stroke();
        ctx2d.restore();
      });

      const xDim = pTop.x + (RA1 + 36) * sc;
      const yTopOut = pTop.y - rPx;
      const yBotOut = pBot.y + rPx;

      ctx2d.save();
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.2;
      ctx2d.setLineDash([5, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x, yTopOut); ctx2d.lineTo(xDim + 10, yTopOut);
      ctx2d.moveTo(pBot.x, yBotOut); ctx2d.lineTo(xDim + 10, yBotOut);
      ctx2d.stroke();
      ctx2d.restore();

      drawVector(ctx2d, xDim, yTopOut, xDim, yBotOut, COL.emerald, 2.2, true);
      drawLabelPill(ctx2d, xDim + 12, (yTopOut + yBotOut) / 2, 'M · Over Pin Measurement', COL.emerald, 'left', COL.emeraldTint);
      drawLabelPill(ctx2d, pTop.x - rPx - 12, pTop.y, 'Gauge Pin (dp)', COL.ink, 'right', COL.gray100);
      break;
    }

    // --- TOOTH PROFILE & MODIFICATIONS ---
    case 'involuteProfile': {
      const pTip = w2s(0, -RA1);
      const pMid = w2s(0, -RP1);
      drawDot(ctx2d, pTip.x, pTip.y, COL.violet, 4.4);
      drawLabelPill(ctx2d, pMid.x + 26, pMid.y - 16, 'Involute Tooth Profile', COL.violet, 'left', COL.violetTint);
      break;
    }

    case 'toothFace': {
      const aBaseR = -Math.PI / 2 + G.halfToothB;
      ctx2d.save();
      ctx2d.beginPath();
      for (let s = 0; s <= 12; s++) {
        const pt = involutePt(G.rb, G.tPitch + (s / 12) * (G.tMax - G.tPitch), aBaseR, -1);
        const sp = w2s(pt.x, pt.y);
        if (s === 0) ctx2d.moveTo(sp.x, sp.y); else ctx2d.lineTo(sp.x, sp.y);
      }
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 3.6;
      ctx2d.stroke();
      ctx2d.restore();
      const p2 = w2s(involutePt(G.rb, G.tMax, aBaseR, -1).x, involutePt(G.rb, G.tMax, aBaseR, -1).y);
      drawLabelPill(ctx2d, p2.x + 18, p2.y + 12, 'Tooth Face', col, 'left', part.tint);
      break;
    }

    case 'toothFlank': {
      const aBaseR = -Math.PI / 2 + G.halfToothB;
      const pRoot = w2s(G.rFlankT * Math.cos(aBaseR), G.rFlankT * Math.sin(aBaseR));
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(pRoot.x, pRoot.y);
      for (let s = 0; s <= 10; s++) {
        const pt = involutePt(G.rb, (s / 10) * G.tPitch, aBaseR, -1);
        const sp = w2s(pt.x, pt.y);
        ctx2d.lineTo(sp.x, sp.y);
      }
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 3.6;
      ctx2d.stroke();
      ctx2d.restore();
      drawLabelPill(ctx2d, pRoot.x + 18, pRoot.y - 12, 'Tooth Flank', col, 'left', part.tint);
      break;
    }

    case 'filletRadius': {
      const aBaseR = -Math.PI / 2 + G.halfToothB;
      const aRootR = aBaseR + G.deltaFillet;
      const ptA = w2s(RF1 * Math.cos(aRootR), RF1 * Math.sin(aRootR));
      const ptB = w2s(G.rFlankT * Math.cos(aBaseR), G.rFlankT * Math.sin(aBaseR));
      const ptOf = w2s((RF1 + RFILLET) * Math.cos(aRootR), (RF1 + RFILLET) * Math.sin(aRootR));

      ctx2d.save();
      ctx2d.setLineDash([4, 3]);
      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.2;
      ctx2d.beginPath();
      ctx2d.moveTo(ptOf.x, ptOf.y); ctx2d.lineTo(ptA.x, ptA.y);
      ctx2d.moveTo(ptOf.x, ptOf.y); ctx2d.lineTo(ptB.x, ptB.y);
      ctx2d.stroke();
      ctx2d.restore();

      const angA = Math.atan2(ptA.y - ptOf.y, ptA.x - ptOf.x);
      const angB = Math.atan2(ptB.y - ptOf.y, ptB.x - ptOf.x);
      const rScreen = RFILLET * sc;
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.arc(ptOf.x, ptOf.y, rScreen, angA, angB, false);
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 3.2;
      ctx2d.stroke();
      ctx2d.restore();

      const sweepT = 0.5 + 0.5 * Math.sin(phaseRad * 3);
      let dAng = angB - angA;
      if (dAng < 0) dAng += Math.PI * 2;
      const sAng = angA + sweepT * dAng;
      drawVector(ctx2d, ptOf.x, ptOf.y, ptOf.x + rScreen * Math.cos(sAng), ptOf.y + rScreen * Math.sin(sAng), COL.orange, 2.0);

      drawDot(ctx2d, ptA.x, ptA.y, COL.orange, 4.6);
      drawDot(ctx2d, ptB.x, ptB.y, COL.orange, 4.6);
      drawDot(ctx2d, ptOf.x, ptOf.y, COL.ink, 4.0);
      drawLabelPill(ctx2d, ptA.x + 12, ptA.y + 18, 'Pt A · Root Tangent', COL.orange, 'left', COL.orangeTint);
      drawLabelPill(ctx2d, ptB.x - 12, ptB.y - 16, 'Pt B · Flank Tangent', COL.orange, 'right', COL.orangeTint);
      drawLabelPill(ctx2d, ptOf.x + 12, ptOf.y - 14, 'Of · Fillet Center', COL.ink, 'left');
      break;
    }

    case 'profileShift': {
      const pTip = w2s(0, -RA1 - profileShiftX * MOD);
      drawLabelPill(ctx2d, pTip.x + 22, pTip.y - 14, `x · Profile Shift (${profileShiftX >= 0 ? '+' : ''}${profileShiftX.toFixed(2)})`, COL.violet, 'left', COL.violetTint);
      break;
    }

    case 'undercut': {
      const aBaseR = -Math.PI / 2 + G.halfToothB;
      const pNotch = w2s((RF1 + 6) * Math.cos(aBaseR), (RF1 + 6) * Math.sin(aBaseR));
      drawDot(ctx2d, pNotch.x, pNotch.y, COL.orange, 5.2);
      drawLabelPill(ctx2d, pNotch.x + 16, pNotch.y, 'Undercut Root Notch', COL.orange, 'left', COL.orangeTint);
      break;
    }

    case 'stubTeeth': {
      const pStd = w2s(0, -RA1);
      const pStub = w2s(0, -(RP1 + 0.8 * MOD));
      drawVector(ctx2d, pStd.x, pStd.y, pStub.x, pStub.y, COL.violet, 2.0, true);
      drawLabelPill(ctx2d, pStub.x + 24, pStub.y, 'Stub Teeth (0.8m)', COL.violet, 'left', COL.violetTint);
      break;
    }

    // --- MESHING, KINEMATICS & TRAIN ROLES ---
    case 'centerDistance': {
      const o1 = w2s(0, 0);
      const o2 = w2s(0, -CENTER_DIST);
      drawVector(ctx2d, o1.x, o1.y, o2.x, o2.y, col, 2.2, true, true, -animPhase * 0.4);
      drawDot(ctx2d, o1.x, o1.y, col, 4.4);
      drawDot(ctx2d, o2.x, o2.y, col, 4.4);
      drawLabelPill(ctx2d, o1.x + 14, (o1.y + o2.y) / 2, 'a · Center Distance', col, 'left', part.tint);
      break;
    }

    case 'pitchPoint':
    case 'contactPoint': {
      const o1 = w2s(0, 0);
      const o2 = w2s(0, -CENTER_DIST);
      const pPt = w2s(0, -RP1);
      const cosA = Math.cos(G.alpha);
      const sinA = Math.sin(G.alpha);
      const sMax = Math.sqrt(RA1 * RA1 - G.rb * G.rb) - RP1 * sinA;

      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(o1.x, o1.y); ctx2d.lineTo(o2.x, o2.y);
      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.2;
      ctx2d.setLineDash([7, 4, 2, 4]);
      ctx2d.stroke();
      ctx2d.restore();

      // Driving Line of Action for CW Gear 1: (+cosA, -sinA) in world/screen coords
      const loaExt = (sMax + 18) * sc;
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(pPt.x - cosA * loaExt, pPt.y + sinA * loaExt);
      ctx2d.lineTo(pPt.x + cosA * loaExt, pPt.y - sinA * loaExt);
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.5;
      ctx2d.setLineDash([5, 4]);
      ctx2d.stroke();
      ctx2d.restore();

      // Exact primary contact point glued to active meshing right flank of Gear 1
      const pitchStep = (2 * Math.PI) / Z1;
      const rawWrap = ((((rot1 + G.halfToothP) % pitchStep) + pitchStep) % pitchStep);
      const deltaTheta = rawWrap > pitchStep / 2 ? rawWrap - pitchStep : rawWrap;
      const sCur = G.rb * deltaTheta;
      const cPt = w2s(sCur * cosA, -RP1 - sCur * sinA);

      if (part.id === 'pitchPoint' && Math.abs(sCur) < 4.5) {
        const pulse = 1 - Math.abs(sCur) / 4.5;
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(pPt.x, pPt.y, 12 + (1 - pulse) * 24, 0, Math.PI * 2);
        ctx2d.strokeStyle = COL.orange;
        ctx2d.globalAlpha = pulse;
        ctx2d.lineWidth = 2.4;
        ctx2d.stroke();
        ctx2d.restore();
        drawLabelPill(ctx2d, pPt.x - 18, pPt.y - 32, 'C = P · Pure Rolling (v₁ = v₂)', COL.orange, 'right', COL.orangeTint);
      }

      ctx2d.save();
      ctx2d.strokeStyle = COL.blue;
      ctx2d.lineWidth = 2.0;
      ctx2d.beginPath();
      ctx2d.moveTo(pPt.x - 12, pPt.y); ctx2d.lineTo(pPt.x + 12, pPt.y);
      ctx2d.moveTo(pPt.x, pPt.y - 12); ctx2d.lineTo(pPt.x, pPt.y + 12);
      ctx2d.stroke();
      ctx2d.restore();
      drawDot(ctx2d, pPt.x, pPt.y, COL.blue, 5.0);
      drawDot(ctx2d, cPt.x, cPt.y, COL.orange, 5.4);

      drawLabelPill(ctx2d, pPt.x + 18, pPt.y + 18, 'P · Pitch Point', COL.blue, 'left', COL.blueTint);
      drawLabelPill(ctx2d, cPt.x - 12, cPt.y - 18, 'C · Contact Point', COL.orange, 'right', COL.orangeTint);
      break;
    }

    case 'lineOfAction': {
      // Exact common internal tangent connecting Base Circle 1 (T1) and Base Circle 2 (T2) through P
      const t1 = w2s(-G.rb * Math.sin(G.alpha), -G.rb * Math.cos(G.alpha));
      const t2 = w2s(G.rb * Math.sin(G.alpha), -CENTER_DIST + G.rb * Math.cos(G.alpha));
      const pPt = w2s(0, -RP1);
      const o1 = w2s(0, 0);
      const o2 = w2s(0, -CENTER_DIST);

      ctx2d.save();
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 1.2;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(o1.x, o1.y); ctx2d.lineTo(t1.x, t1.y);
      ctx2d.moveTo(o2.x, o2.y); ctx2d.lineTo(t2.x, t2.y);
      ctx2d.stroke();
      ctx2d.restore();

      drawVector(ctx2d, t1.x, t1.y, t2.x, t2.y, COL.amber, 2.5, true);
      drawDot(ctx2d, t1.x, t1.y, COL.emerald, 4.4);
      drawDot(ctx2d, t2.x, t2.y, COL.emerald, 4.4);
      drawDot(ctx2d, pPt.x, pPt.y, COL.blue, 4.8);
      drawLabelPill(ctx2d, t2.x + 12, t2.y - 6, 'Line of Action (T₁ → T₂)', COL.amber, 'left', COL.amberTint);
      break;
    }

    case 'pathOfContact':
    case 'contactRatio': {
      const cosA = Math.cos(G.alpha);
      const sinA = Math.sin(G.alpha);
      const sMax = Math.sqrt(RA1 * RA1 - G.rb * G.rb) - RP1 * sinA;
      const pb = G.rb * ((2 * Math.PI) / Z1);
      const eps = (2 * sMax) / pb;

      const pStart = w2s(-sMax * cosA, -RP1 + sMax * sinA);
      const pEnd = w2s(sMax * cosA, -RP1 - sMax * sinA);

      drawVector(ctx2d, pStart.x, pStart.y, pEnd.x, pEnd.y, COL.violet, 2.6, true);
      drawDot(ctx2d, pStart.x, pStart.y, COL.violet, 4.2);
      drawDot(ctx2d, pEnd.x, pEnd.y, COL.violet, 4.2);

      // Enumerate all active tooth contact pairs along exact path [-sMax, +sMax]
      const pitchStep = (2 * Math.PI) / Z1;
      const rawWrap = ((((rot1 + G.halfToothP) % pitchStep) + pitchStep) % pitchStep);
      const baseDelta = rawWrap > pitchStep / 2 ? rawWrap - pitchStep : rawWrap;
      let pairCount = 0;
      for (let k = -1; k <= 1; k++) {
        const s = G.rb * (baseDelta + k * pitchStep);
        if (Math.abs(s) <= sMax + 0.5) {
          pairCount++;
          const cp = w2s(s * cosA, -RP1 - s * sinA);
          drawDot(ctx2d, cp.x, cp.y, COL.orange, 5.4);
          if (part.id === 'contactRatio') {
            drawLabelPill(ctx2d, cp.x, cp.y - 20, `Pair ${pairCount}`, COL.orange, 'center', COL.orangeTint);
          }
        }
      }

      drawLabelPill(
        ctx2d,
        pEnd.x + 12,
        pEnd.y - 10,
        part.id === 'pathOfContact' ? 'gα · Length of Path of Contact' : `εα = ${eps.toFixed(2)} (${pairCount} in mesh)`,
        COL.violet,
        'left',
        COL.violetTint
      );
      break;
    }

    case 'pressureAngle': {
      const pPt = w2s(0, -RP1);
      const cosA = Math.cos(G.alpha);
      const sinA = Math.sin(G.alpha);
      const len = 140;

      ctx2d.save();
      ctx2d.setLineDash([6, 4]);
      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.2;
      ctx2d.beginPath();
      ctx2d.moveTo(pPt.x - len, pPt.y); ctx2d.lineTo(pPt.x + len, pPt.y);
      ctx2d.stroke();
      ctx2d.strokeStyle = COL.ink;
      ctx2d.beginPath();
      ctx2d.moveTo(pPt.x - cosA * len, pPt.y + sinA * len);
      ctx2d.lineTo(pPt.x + cosA * len, pPt.y - sinA * len);
      ctx2d.stroke();
      ctx2d.restore();

      const wtPx = 112;
      const wrPx = wtPx * Math.tan(G.alpha);
      const wnX = pPt.x + wtPx;
      const wnY = pPt.y - wrPx;

      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(pPt.x, pPt.y);
      ctx2d.arc(pPt.x, pPt.y, 64, 0, -G.alpha, true);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(255, 77, 26, 0.22)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 2.0;
      ctx2d.stroke();
      ctx2d.restore();

      drawVector(ctx2d, pPt.x, pPt.y, pPt.x + wtPx, pPt.y, COL.blue, 2.5);
      drawVector(ctx2d, pPt.x, pPt.y, pPt.x, pPt.y - wrPx, COL.orange, 2.2, false, true);
      drawVector(ctx2d, pPt.x, pPt.y, wnX, wnY, COL.emerald, 2.6);
      drawDot(ctx2d, pPt.x, pPt.y, COL.ink, 4.6);

      drawLabelPill(ctx2d, pPt.x + wtPx + 10, pPt.y + 14, 'Wt · Tangential Force', COL.blue, 'left', COL.blueTint);
      drawLabelPill(ctx2d, wnX + 10, wnY - 12, 'Wn · Normal Force', COL.emerald, 'left', COL.emeraldTint);
      drawLabelPill(ctx2d, pPt.x - 16, pPt.y - 34, `α = ${activeAlphaDeg.toFixed(1)}°`, COL.orange, 'right', COL.orangeTint);
      break;
    }

    case 'operatingPressureAngle': {
      const pPt = w2s(0, -spreadDist / 2);
      const alphaW = Math.acos((CENTER_DIST / spreadDist) * Math.cos((20 * Math.PI) / 180));
      const len = 132;

      ctx2d.save();
      ctx2d.setLineDash([6, 4]);
      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.2;
      ctx2d.beginPath();
      ctx2d.moveTo(pPt.x - len, pPt.y); ctx2d.lineTo(pPt.x + len, pPt.y);
      ctx2d.stroke();
      ctx2d.restore();

      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(pPt.x, pPt.y);
      ctx2d.arc(pPt.x, pPt.y, 64, 0, -alphaW, true);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(234, 179, 8, 0.25)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.amber;
      ctx2d.lineWidth = 2.0;
      ctx2d.stroke();
      ctx2d.restore();

      const t1 = w2s(-G.rb * Math.sin(alphaW), -G.rb * Math.cos(alphaW));
      const t2 = w2s(G.rb * Math.sin(alphaW), -spreadDist + G.rb * Math.cos(alphaW));
      drawVector(ctx2d, t1.x, t1.y, t2.x, t2.y, COL.amber, 2.4, true);
      drawDot(ctx2d, pPt.x, pPt.y, COL.ink, 4.6);
      drawLabelPill(ctx2d, pPt.x + 18, pPt.y + 24, `αw · Operating Pressure Angle (${((alphaW * 180) / Math.PI).toFixed(1)}°)`, COL.amber, 'left', COL.amberTint);
      break;
    }

    case 'drivingGear': {
      const o1 = w2s(0, 0);
      drawCurvedDirArrow(ctx2d, o1.x, o1.y, 62 * sc, -2.3, -0.7, false, COL.blue, 2.6);
      drawLabelPill(ctx2d, o1.x, o1.y, 'Driving Gear (T₁)', COL.blue, 'center', COL.blueTint);
      break;
    }

    case 'drivenGear': {
      const o2 = w2s(0, -CENTER_DIST);
      drawCurvedDirArrow(ctx2d, o2.x, o2.y, 62 * sc, 2.3, 0.7, true, COL.emerald, 2.6);
      drawLabelPill(ctx2d, o2.x, o2.y, 'Driven Gear (T₂)', COL.emerald, 'center', COL.emeraldTint);
      break;
    }

    case 'dirRotation': {
      const o1 = w2s(0, 0);
      const o2 = w2s(0, -CENTER_DIST);
      drawCurvedDirArrow(ctx2d, o1.x, o1.y, 64 * sc, -2.3, -0.7, false, COL.blue, 2.6);
      drawCurvedDirArrow(ctx2d, o2.x, o2.y, 64 * sc, 2.3, 0.7, true, COL.orange, 2.6);
      drawLabelPill(ctx2d, o1.x, o1.y, 'CW (+ω₁)', COL.blue, 'center', COL.blueTint);
      drawLabelPill(ctx2d, o2.x, o2.y, 'CCW (-ω₂)', COL.orange, 'center', COL.orangeTint);
      break;
    }
  }
}

// =======================================================================
