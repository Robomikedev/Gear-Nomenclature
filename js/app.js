'use strict';

// 6. TOP CONTROLS, SIDEBAR SEARCH, CONTEXT BAR & FORMULA DOCK
// =======================================================================
function updatePlayButton() {
  btnPlayPause.innerHTML = isPlaying ? '&#10074;&#10074; Pause' : '&#9654; Play';
  btnPlayPause.classList.toggle('is-active', !isPlaying);
}

function updateScrubberUI() {
  const deg = ((animPhase % 360) + 360) % 360;
  phaseSlider.value = deg.toFixed(1);
  angleReadout.textContent = `θ = ${deg.toFixed(1).padStart(5, '0')}°`;
}

btnPlayPause.addEventListener('click', () => {
  isPlaying = !isPlaying;
  updatePlayButton();
});

speedGroup.querySelectorAll('.seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    speedMult = parseFloat(btn.dataset.speed);
    speedGroup.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
  });
});

phaseSlider.addEventListener('input', (e) => {
  isPlaying = false;
  updatePlayButton();
  animPhase = parseFloat(e.target.value) % 360;
  updateScrubberUI();
});

function stepFrame(deltaDeg) {
  isPlaying = false;
  updatePlayButton();
  animPhase = (((animPhase + deltaDeg) % 360) + 360) % 360;
  updateScrubberUI();
}

function bindStepButton(btn, deltaDeg) {
  let holdTimer = null;
  let repeatTimer = null;

  const stopHold = () => {
    clearTimeout(holdTimer);
    clearInterval(repeatTimer);
    holdTimer = null;
    repeatTimer = null;
  };

  btn.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    stepFrame(deltaDeg);
    holdTimer = setTimeout(() => {
      repeatTimer = setInterval(() => stepFrame(deltaDeg), 55);
    }, 260);
  });
  btn.addEventListener('pointerup', stopHold);
  btn.addEventListener('pointerleave', stopHold);
  btn.addEventListener('pointercancel', stopHold);
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      stepFrame(deltaDeg);
    }
  });
}

bindStepButton(btnStepBack, -1);
bindStepButton(btnStepFwd, 1);

window.addEventListener('keydown', (e) => {
  const active = document.activeElement;
  if (active === searchInput) return;
  if (active && (active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')) return;

  if (e.code === 'Space' || e.key === ' ') {
    if (active && active.tagName === 'INPUT' && active.type !== 'range') return;
    e.preventDefault();
    isPlaying = !isPlaying;
    updatePlayButton();
    return;
  }

  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const step = e.shiftKey ? 5 : 1;
    stepFrame(e.key === 'ArrowRight' ? step : -step);
  }
});

btnToggleFormula.addEventListener('click', () => {
  showFormulaCard = !showFormulaCard;
  btnToggleFormula.textContent = showFormulaCard ? 'Hide Formula' : 'Show Formula';
  btnToggleFormula.classList.toggle('is-active', !showFormulaCard);
  canvasFormulaCard.classList.toggle('is-hidden', !showFormulaCard);
});

btnToggleNames.addEventListener('click', () => {
  showLabels = !showLabels;
  btnToggleNames.textContent = showLabels ? 'Hide Names' : 'Show Names';
  btnToggleNames.classList.toggle('is-active', !showLabels);
});

btnOverview.addEventListener('click', () => selectPart(null));

function buildSidebar() {
  sidebarList.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const block = document.createElement('div');
    block.className = 'cat-block';
    block.dataset.catId = cat.id;

    const heading = document.createElement('button');
    heading.type = 'button';
    heading.className = 'cat-heading';
    heading.innerHTML = `
      <span class="cat-left">
        <span class="cat-dot" style="background:${cat.color}"></span>
        <span>${cat.title}</span>
      </span>
      <span class="cat-chev">&minus;</span>
    `;
    heading.addEventListener('click', () => {
      block.classList.toggle('collapsed');
      heading.querySelector('.cat-chev').innerHTML = block.classList.contains('collapsed') ? '+' : '&minus;';
    });
    block.appendChild(heading);

    const items = document.createElement('div');
    items.className = 'cat-items';

    PARTS.filter((p) => p.cat === cat.id)
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((part) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-btn';
      btn.dataset.search = `${part.name} ${part.sym.replace(/<[^>]+>/g, '')}`.toLowerCase();
      btn.style.setProperty('--active-tint', part.tint);
      btn.innerHTML = `
        <span class="part-sym">${part.sym}</span>
        <span class="part-name">${part.name}</span>
      `;
      btn.addEventListener('click', () => selectPart(selectedId === part.id ? null : part.id));
      sidebarBtns.set(part.id, btn);
      items.appendChild(btn);
    });

    block.appendChild(items);
    sidebarList.appendChild(block);
  });
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  let totalVisible = 0;
  sidebarList.querySelectorAll('.cat-block').forEach((block) => {
    let catVisible = 0;
    block.querySelectorAll('.part-btn').forEach((btn) => {
      const match = !q || btn.dataset.search.includes(q);
      btn.classList.toggle('is-hidden', !match);
      if (match) catVisible++;
    });
    block.classList.toggle('is-hidden', catVisible === 0);
    if (q && catVisible > 0) block.classList.remove('collapsed');
    totalVisible += catVisible;
  });
  emptySearch.classList.toggle('is-visible', totalVisible === 0);
});

const SYMBOL_COLORS = {
  'r<sub>a</sub>': COL.orange, 'd<sub>a</sub>': COL.orange, 'h<sub>a</sub>': COL.orange,
  'h<sub>a1</sub>, h<sub>a2</sub>': COL.orange, 'c': COL.orange, 's&#772;': COL.orange,
  'j<sub>t</sub>': COL.orange, 'W<sub>r</sub>': COL.orange, 'z<sub>min</sub>': COL.orange,
  'r': COL.blue, 'r<sub>p</sub>': COL.blue, 'd': COL.blue, 'd<sub>1</sub>, d<sub>2</sub>': COL.blue,
  'd<sub>w1</sub>': COL.blue, 'h<sub>w</sub>': COL.blue, 'm': COL.blue, 'p': COL.blue,
  's': COL.blue, 's<sub>1</sub>': COL.blue, 'P': COL.blue, 'W<sub>t</sub>': COL.blue,
  'T': COL.blue, 'T<sub>1</sub>': COL.blue, 'D<sub>cyl</sub>': COL.blue,
  'r<sub>b</sub>': COL.emerald, 'd<sub>b</sub>': COL.emerald, 'd<sub>b1</sub>, d<sub>b2</sub>': COL.emerald,
  'p<sub>b</sub>': COL.emerald, 'e': COL.emerald, 'e<sub>2</sub>': COL.emerald,
  'M': COL.emerald, 'd<sub>p</sub>': COL.emerald, 'z': COL.emerald,
  'W<sub>n</sub>': COL.emerald, 'T<sub>2</sub>': COL.emerald,
  'r<sub>f</sub>': COL.violet, 'd<sub>f</sub>': COL.violet, 'h<sub>f</sub>': COL.violet,
  'x': COL.violet, 'g<sub>&alpha;</sub>': COL.violet, '&epsilon;<sub>&alpha;</sub>': COL.violet,
  '&Delta;<sub>c</sub>': COL.violet,
  '&alpha;': COL.amber, '&alpha;<sub>w</sub>': COL.amber, 'L<sub>e</sub>': COL.amber,
  'a': COL.emerald, 'a<sub>w</sub>': COL.amber,
};

function getLiveEvalText(part) {
  const alphaDeg = part && part.id === 'pressureAngle' ? activeAlphaDeg : 20;
  const alpha = (alphaDeg * Math.PI) / 180;
  const rb = RP1 * Math.cos(alpha);
  const db = 2 * rb;
  const p = Math.PI * MOD;
  const pb = p * Math.cos(alpha);
  const sMax = Math.sqrt(RA1 * RA1 - rb * rb) - RP1 * Math.sin(alpha);
  const gAlpha = 2 * sMax;
  const epsAlpha = gAlpha / pb;

  if (!part) return 'Model (m = 16 mm, z = 16): i = 16 / 16 = 1.00 (1:1)';

  switch (part.id) {
    case 'tipCircle': return `rₐ = 128 + 16 = ${RA1.toFixed(1)} mm`;
    case 'outsideDia': return `dₐ = 256 + 2(16) = ${(2 * RA1).toFixed(1)} mm`;
    case 'pitchCircle': return `r = (16 × 16) / 2 = ${RP1.toFixed(1)} mm`;
    case 'pitchDia': return `d = 16 × 16 = ${(2 * RP1).toFixed(1)} mm`;
    case 'intermeshingPitch': return `dw1 = 2(256)(16) / (16 + 16) = ${(2 * RP1).toFixed(1)} mm`;
    case 'baseCircle': return `rb = 128 · cos(20°) = ${rb.toFixed(2)} mm`;
    case 'baseDia': return `db = 256 · cos(20°) = ${db.toFixed(2)} mm`;
    case 'rootCircle': return `rf = 128 − 20 = ${RF1.toFixed(1)} mm`;
    case 'rootDia': return `df = 256 − 2(20) = ${(2 * RF1).toFixed(1)} mm`;
    case 'addendum': return `ha = 1.0 × 16 = ${MOD.toFixed(1)} mm`;
    case 'dedendum': return `hf = 1.25 × 16 = ${(1.25 * MOD).toFixed(1)} mm`;
    case 'wholeDepth': return `h = 16.0 + 20.0 = ${(2.25 * MOD).toFixed(1)} mm`;
    case 'workingDepth': return `hw = 16.0 + 16.0 = ${(2 * MOD).toFixed(1)} mm`;
    case 'rootClearance': return `c = 20.0 − 16.0 = ${(0.25 * MOD).toFixed(1)} mm`;
    case 'module': return `m = 256 / 16 = ${MOD.toFixed(1)} mm`;
    case 'diametralPitch': return `P = 25.4 / 16 = ${(25.4 / MOD).toFixed(3)} in⁻¹`;
    case 'numTeeth': return `z = 256 / 16 = ${Z1} teeth`;
    case 'circularPitch': return `p = π × 16 = ${p.toFixed(2)} mm`;
    case 'basePitch': return `pb = ${p.toFixed(2)} · cos(20°) = ${pb.toFixed(2)} mm`;
    case 'circularThickness': return `s = ${p.toFixed(2)} / 2 = ${(p / 2).toFixed(2)} mm`;
    case 'chordalThickness': {
      const sArc = p / 2;
      const sChord = 2 * RP1 * Math.sin(sArc / (2 * RP1));
      return `s̄ = 256 · sin(${(sArc / (2 * RP1)).toFixed(4)}) = ${sChord.toFixed(2)} mm`;
    }
    case 'spaceWidth': return `e = ${p.toFixed(2)} − ${(p / 2).toFixed(2)} = ${(p / 2).toFixed(2)} mm`;
    case 'overPin': {
      const dp = 1.728 * MOD;
      const invA = Math.tan(alpha) - alpha;
      const invTarget = invA + dp / (MOD * Z1 * Math.cos(alpha)) - Math.PI / (2 * Z1);
      let phiP = alpha + 0.1;
      for (let it = 0; it < 10; it++) {
        const t = Math.tan(phiP);
        phiP -= (t - phiP - invTarget) / (t * t);
      }
      const M = db / Math.cos(phiP) + dp;
      return `M = (${db.toFixed(2)} / cos(${((phiP * 180) / Math.PI).toFixed(1)}°)) + ${dp.toFixed(2)} = ${M.toFixed(2)} mm`;
    }
    case 'involuteCurve': {
      const invA = Math.tan(alpha) - alpha;
      return `inv(20°) = tan(20°) − 0.3491 = ${invA.toFixed(5)} rad`;
    }
    case 'involuteProfile': return `r(θ) = 120.28 · √(1 + θ²) ∈ [120.28, 144.0] mm`;
    case 'toothFace': return `Face span: 128.0 mm ≤ r ≤ 144.0 mm (ha = 16 mm)`;
    case 'toothFlank': return `Flank span: 108.0 mm ≤ r ≤ 128.0 mm (hf = 20 mm)`;
    case 'filletRadius': return `rf ≈ 0.38 × 16 = ${(0.38 * MOD).toFixed(2)} mm`;
    case 'profileShift': {
      const sign = profileShiftX >= 0 ? '+' : '';
      const dr = profileShiftX * MOD;
      return `x = ${sign}${profileShiftX.toFixed(2)} → Δr = ${sign}${dr.toFixed(2)} mm`;
    }
    case 'undercut': {
      const zMin = 2 / Math.pow(Math.sin(alpha), 2);
      return `zmin = 2 / sin²(20°) = ${zMin.toFixed(2)} → 18 teeth`;
    }
    case 'stubTeeth': return `Stub: ha = 12.8 mm, hf = 16.0 mm (vs 16 / 20 mm)`;
    case 'backlash': {
      const e2 = p * (1 - 0.5 * 0.86);
      const s1 = p * (0.5 * 0.84);
      return `jt = e₂ − s₁ = ${e2.toFixed(2)} − ${s1.toFixed(2)} = ${(e2 - s1).toFixed(2)} mm`;
    }
    case 'centerDistance': return `a = (256 + 256) / 2 = ${CENTER_DIST.toFixed(1)} mm`;
    case 'pitchPoint': return `v₁ = v₂ = ω · 128.0 mm (Zero sliding at P)`;
    case 'contactPoint': {
      const phaseRad = (animPhase * Math.PI) / 180;
      const pitchStep = (2 * Math.PI) / Z1;
      const halfToothP = Math.PI / (2 * Z1);
      const rawWrap = ((((phaseRad + halfToothP) % pitchStep) + pitchStep) % pitchStep);
      const deltaTheta = rawWrap > pitchStep / 2 ? rawWrap - pitchStep : rawWrap;
      const sCur = rb * deltaTheta;
      return `C offset from P along LoA: s = ${sCur >= 0 ? '+' : ''}${sCur.toFixed(1)} mm`;
    }
    case 'lineOfAction': return `Tangent angle α = 20.0°, Base radius rb = ${rb.toFixed(2)} mm`;
    case 'pathOfContact': return `gα = ${gAlpha.toFixed(2)} mm (Active segment along LoA)`;
    case 'contactRatio': return `εα = ${gAlpha.toFixed(2)} / ${pb.toFixed(2)} = ${epsAlpha.toFixed(2)} pairs`;
    case 'pressureAngle': return `α = ${alphaDeg.toFixed(1)}° → db = 256 · cos(${alphaDeg.toFixed(1)}°) = ${db.toFixed(2)} mm`;
    case 'operatingPressureAngle': {
      const awDist = CENTER_DIST * (1 + centerSpreadPct / 100);
      const awDeg = (Math.acos((CENTER_DIST / awDist) * Math.cos((20 * Math.PI) / 180)) * 180) / Math.PI;
      return `aw = ${awDist.toFixed(1)} mm (+${centerSpreadPct.toFixed(1)}%) → αw = ${awDeg.toFixed(2)}°`;
    }
    case 'drivingGear': return `T₁ = Wt · (256 / 2) = 128 · Wt`;
    case 'drivenGear': return `T₂ = Wt · (256 / 2) = 128 · Wt`;
    case 'dirRotation': return `ω₂ = −(16 / 16) ω₁ = −1.00 ω₁ (Opposite)`;
    case 'idlerGear': return `i = (10 / 12) · (12 / 10) = +1.00 (Same Direction)`;
    case 'speedRatio': return `i = ω₁ / ω₂ = 20 / 10 = 2.00 (Pinion 2× faster)`;
    case 'faceWidth': return `b = 96.0 mm (6.0 × module)`;
    case 'pitchCylinder': return `Dcyl = d = 16 × 16 = 256.0 mm`;
    case 'toothSurface': return `Involute profile extruded across b = 96.0 mm`;
    case 'crowning': return `Δc > 0 → Contact centered at z = 0 (mid-face)`;
    case 'endRelief': return `Le = 14.0 mm tapered relief at both tooth ends`;
    case 'normalForce': return `Wn = Wt / cos(20°) = 1.064 · Wt`;
    case 'tangentialForce': return `Wt = 2T / 256 = T / 128`;
    case 'radialForce': return `Wr = Wt · tan(20°) = 0.364 · Wt`;
    default: return '';
  }
}

let lastCanvasCardKey = '';
function renderCanvasFormulaCard(part, force = false) {
  if (!showFormulaCard) return;
  const evalText = getLiveEvalText(part);
  const key = `${part ? part.id : 'overview'}|${evalText}`;
  if (!force && key === lastCanvasCardKey) return;
  lastCanvasCardKey = key;

  const catObj = part ? CATEGORIES.find((c) => c.id === part.cat) : null;
  const accent = catObj ? catObj.color : COL.blue;
  canvasFormulaCard.style.setProperty('--accent', accent);

  const title = part ? `${part.sym} · ${part.name}` : 'Overview · Spur Gear Mesh Ratio';
  const formulaHtml = part
    ? part.formula
    : `${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${frac(mv('z<sub>2</sub>'), mv('z<sub>1</sub>'))}`;

  canvasFormulaCard.innerHTML = `
    <div class="cfc-header">
      <span>FORMULA</span>
      <span class="cfc-title">${title}</span>
    </div>
    <div class="cfc-math"><span class="math-expr">${formulaHtml}</span></div>
    <div class="cfc-eval">${evalText}</div>
  `;
}

function renderFormulaDock(part, triggerPulse = false) {
  const catObj = part ? CATEGORIES.find((c) => c.id === part.cat) : null;
  const accent = catObj ? catObj.color : COL.blue;
  const tint = part ? part.tint : COL.blueTint;
  formulaDock.style.setProperty('--accent', accent);
  formulaDock.style.setProperty('--dock-tint', tint);

  const badgeText = part ? `${part.sym} &middot; ${part.name.toUpperCase()}` : 'OVERVIEW &middot; SPUR GEAR MESH RATIO';
  const takeaway = part
    ? part.takeaway
    : 'Mating spur gears roll at equal pitch-line velocity so speed ratio is inversely proportional to pitch diameter and tooth count.';

  const formulaHtml = part
    ? part.formula
    : `${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${frac(mv('z<sub>2</sub>'), mv('z<sub>1</sub>'))}`;

  const evalText = getLiveEvalText(part);

  const legendItems = part
    ? part.legend
    : [
        ['&omega;<sub>1</sub>, &omega;<sub>2</sub>', 'Angular Velocities'],
        ['d<sub>1</sub>, d<sub>2</sub>', 'Pitch Circle Diameters'],
        ['z<sub>1</sub>, z<sub>2</sub>', 'Number of Teeth'],
      ];

  const legendHtml = legendItems
    .map(([sym, def]) => {
      const symCol = SYMBOL_COLORS[sym] || accent;
      return `<span class="legend-chip"><span class="chip-dot" style="background:${symCol}"></span><span class="chip-sym">${sym}</span><span class="chip-def">${def}</span></span>`;
    })
    .join('');

  formulaDock.innerHTML = `
    <div class="dock-top-row">
      <span class="dock-pill">FORMULA &amp; DIAGRAM</span>
      <span class="dock-part-badge" style="border-color:${accent}">${badgeText}</span>
      <span class="dock-eval-pill" id="dockEvalPill">${evalText}</span>
    </div>
    <div class="dock-main-row">
      <div class="formula-box" id="formulaBox" style="--flash-bg:${tint}">
        <span class="formula-box-label">Equation</span>
        <span class="math-expr">${formulaHtml}</span>
      </div>
      <div class="dock-details">
        <div class="dock-takeaway">${takeaway}</div>
        <div class="legend-panel">${legendHtml}</div>
      </div>
    </div>
  `;

  renderCanvasFormulaCard(part, true);

  if (triggerPulse) {
    const box = document.getElementById('formulaBox');
    if (box) {
      box.classList.remove('is-pulsing');
      void box.offsetWidth;
      box.classList.add('is-pulsing');
    }
  }
}

function renderContextBar(part) {
  contextBar.innerHTML = '';
  if (!part) {
    contextBar.classList.add('is-hidden');
    return;
  }

  if (part.id === 'backlash') {
    contextBar.classList.remove('is-hidden');
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <div class="seg-group">
          <button type="button" class="seg-btn ${backlashAutoRock ? 'active' : ''}" id="btnRockAuto">Auto Rock</button>
          <button type="button" class="seg-btn ${!backlashAutoRock ? 'active' : ''}" id="btnRockFreeze">Freeze Gap</button>
        </div>
      </div>
      <span class="hint-chip">Bottom gear held fixed &bull; Top tooth rocks inside slot</span>
    `;
    document.getElementById('btnRockAuto').addEventListener('click', () => { backlashAutoRock = true; renderContextBar(part); });
    document.getElementById('btnRockFreeze').addEventListener('click', () => { backlashAutoRock = false; renderContextBar(part); });
    return;
  }

  if (part.id === 'pitchPoint') {
    contextBar.classList.remove('is-hidden');
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <button type="button" class="flat-btn ${showFrictionRollers ? 'is-active' : ''}" id="btnRollers">
          Friction Rollers: ${showFrictionRollers ? 'ON' : 'OFF'}
        </button>
      </div>
      <span class="hint-chip">Pitch Point P stays fixed while Contact Point C crosses it</span>
    `;
    document.getElementById('btnRollers').addEventListener('click', () => { showFrictionRollers = !showFrictionRollers; renderContextBar(part); });
    return;
  }

  if (part.id === 'pressureAngle') {
    contextBar.classList.remove('is-hidden');
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <div class="ctx-slider-panel">
          <span class="ctx-label">&alpha; = <span id="alphaReadout">${activeAlphaDeg.toFixed(1)}</span>&deg;</span>
          <input type="range" min="14.5" max="25" step="0.5" value="${activeAlphaDeg}" class="flat-range" id="alphaSlider" />
        </div>
        <div class="seg-group">
          <button type="button" class="seg-btn ${Math.abs(activeAlphaDeg - 14.5) < 0.1 ? 'active' : ''}" data-alpha="14.5">14.5&deg;</button>
          <button type="button" class="seg-btn ${Math.abs(activeAlphaDeg - 20) < 0.1 ? 'active' : ''}" data-alpha="20">20&deg;</button>
          <button type="button" class="seg-btn ${Math.abs(activeAlphaDeg - 25) < 0.1 ? 'active' : ''}" data-alpha="25">25&deg;</button>
        </div>
      </div>
    `;
    const slider = document.getElementById('alphaSlider');
    const readout = document.getElementById('alphaReadout');
    const snapBtns = contextBar.querySelectorAll('[data-alpha]');
    const setAlpha = (val) => {
      activeAlphaDeg = Math.max(14.5, Math.min(25, parseFloat(val)));
      slider.value = String(activeAlphaDeg);
      readout.textContent = activeAlphaDeg.toFixed(1);
      snapBtns.forEach((b) => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.alpha) - activeAlphaDeg) < 0.1));
      renderFormulaDock(part, false);
    };
    slider.addEventListener('input', (e) => setAlpha(e.target.value));
    snapBtns.forEach((b) => b.addEventListener('click', () => setAlpha(b.dataset.alpha)));
    return;
  }

  if (part.id === 'profileShift') {
    contextBar.classList.remove('is-hidden');
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <div class="ctx-slider-panel">
          <span class="ctx-label">x = <span id="shiftReadout">${profileShiftX >= 0 ? '+' : ''}${profileShiftX.toFixed(2)}</span></span>
          <input type="range" min="-0.4" max="0.6" step="0.05" value="${profileShiftX}" class="flat-range" id="shiftSlider" />
        </div>
        <div class="seg-group">
          <button type="button" class="seg-btn ${Math.abs(profileShiftX + 0.3) < 0.02 ? 'active' : ''}" data-shift="-0.3">-0.3</button>
          <button type="button" class="seg-btn ${Math.abs(profileShiftX) < 0.02 ? 'active' : ''}" data-shift="0">0.0</button>
          <button type="button" class="seg-btn ${Math.abs(profileShiftX - 0.5) < 0.02 ? 'active' : ''}" data-shift="0.5">+0.5</button>
        </div>
      </div>
    `;
    const slider = document.getElementById('shiftSlider');
    const readout = document.getElementById('shiftReadout');
    const snapBtns = contextBar.querySelectorAll('[data-shift]');
    const setShift = (val) => {
      profileShiftX = Math.max(-0.4, Math.min(0.6, parseFloat(val)));
      slider.value = String(profileShiftX);
      readout.textContent = `${profileShiftX >= 0 ? '+' : ''}${profileShiftX.toFixed(2)}`;
      snapBtns.forEach((b) => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.shift) - profileShiftX) < 0.02));
      renderFormulaDock(part, false);
    };
    slider.addEventListener('input', (e) => setShift(e.target.value));
    snapBtns.forEach((b) => b.addEventListener('click', () => setShift(b.dataset.shift)));
    return;
  }

  if (part.id === 'operatingPressureAngle') {
    contextBar.classList.remove('is-hidden');
    const alphaW = (Math.acos((1 / (1 + centerSpreadPct / 100)) * Math.cos((20 * Math.PI) / 180)) * 180) / Math.PI;
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <div class="ctx-slider-panel">
          <span class="ctx-label">Spread: +<span id="spreadReadout">${centerSpreadPct.toFixed(1)}</span>% (&alpha;<sub>w</sub> = <span id="awReadout">${alphaW.toFixed(1)}</span>&deg;)</span>
          <input type="range" min="0" max="4" step="0.2" value="${centerSpreadPct}" class="flat-range" id="spreadSlider" />
        </div>
      </div>
    `;
    const slider = document.getElementById('spreadSlider');
    const sRead = document.getElementById('spreadReadout');
    const aRead = document.getElementById('awReadout');
    slider.addEventListener('input', (e) => {
      centerSpreadPct = parseFloat(e.target.value);
      sRead.textContent = centerSpreadPct.toFixed(1);
      const aw = (Math.acos((1 / (1 + centerSpreadPct / 100)) * Math.cos((20 * Math.PI) / 180)) * 180) / Math.PI;
      aRead.textContent = aw.toFixed(1);
      renderFormulaDock(part, false);
    });
    return;
  }

  if (part.mode === '3d') {
    contextBar.classList.remove('is-hidden');
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <div class="seg-group" role="group" aria-label="Orthographic 3D Views">
          <button type="button" class="seg-btn ${activePreset3D === 'threeQuarter' ? 'active' : ''}" data-preset="threeQuarter">3/4 View</button>
          <button type="button" class="seg-btn ${activePreset3D === 'front' ? 'active' : ''}" data-preset="front">Front</button>
          <button type="button" class="seg-btn ${activePreset3D === 'side' ? 'active' : ''}" data-preset="side">Side</button>
          <button type="button" class="seg-btn ${activePreset3D === 'top' ? 'active' : ''}" data-preset="top">Top</button>
        </div>
      </div>
      <span class="hint-chip">Drag to orbit &bull; True Orthographic Solid Spur Gear</span>
    `;
    contextBar.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const key = b.dataset.preset;
        activePreset3D = key;
        targetYaw3D = PRESETS_3D[key].yaw;
        targetPitch3D = PRESETS_3D[key].pitch;
        renderContextBar(part);
      });
    });
    return;
  }

  contextBar.classList.add('is-hidden');
}

function selectPart(id) {
  selectedId = id;
  const part = id ? PARTS.find((p) => p.id === id) : null;
  const is3D = Boolean(part && part.mode === '3d');

  if (!part || part.id !== 'pressureAngle') activeAlphaDeg = 20;

  canvas2d.classList.toggle('is-hidden', is3D);
  canvas3d.classList.toggle('is-hidden', !is3D);

  sidebarBtns.forEach((btn, key) => {
    const active = key === id;
    btn.classList.toggle('active', active);
    if (active) btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  if (!part) {
    targetCam.x = 0;
    targetCam.y = -64;
    targetCam.z = 0.90;
  } else if (part.mode === '2d' && part.cam) {
    targetCam.x = part.cam.x;
    targetCam.y = part.cam.y;
    targetCam.z = part.cam.z;
  } else if (is3D) {
    const preset = part.preset3d || 'threeQuarter';
    activePreset3D = preset;
    targetYaw3D = PRESETS_3D[preset].yaw;
    targetPitch3D = PRESETS_3D[preset].pitch;
  }

  renderFormulaDock(part, true);
  renderContextBar(part);
}

// 3D Drag-to-Orbit Pointer Handlers
canvas3d.addEventListener('pointerdown', (e) => {
  isOrbiting3D = true;
  activePreset3D = '';
  contextBar.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('active'));
  canvas3d.classList.add('is-orbiting');
  canvas3d.setPointerCapture(e.pointerId);
  orbitStart = { x: e.clientX, y: e.clientY, yaw: targetYaw3D, pitch: targetPitch3D };
});

canvas3d.addEventListener('pointermove', (e) => {
  if (!isOrbiting3D) return;
  const dx = e.clientX - orbitStart.x;
  const dy = e.clientY - orbitStart.y;
  targetYaw3D = orbitStart.yaw + dx * 0.009;
  targetPitch3D = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, orbitStart.pitch + dy * 0.009));
});

function endOrbit() {
  isOrbiting3D = false;
  canvas3d.classList.remove('is-orbiting');
}
canvas3d.addEventListener('pointerup', endOrbit);
canvas3d.addEventListener('pointercancel', endOrbit);

// =======================================================================


// 10. MAIN 60 FPS RENDER LOOP
// =======================================================================
function tick(ts) {
  if (!lastTs) lastTs = ts;
  const dt = Math.min((ts - lastTs) / 1000, 0.05);
  lastTs = ts;

  if (isPlaying) {
    animPhase = (animPhase + 48 * speedMult * dt) % 360;
    updateScrubberUI();
  }

  const k = Math.min(1, dt * 10);
  cam.x += (targetCam.x - cam.x) * k;
  cam.y += (targetCam.y - cam.y) * k;
  cam.z += (targetCam.z - cam.z) * k;

  if (Math.abs(targetYaw3D - yaw3D) < 0.001) yaw3D = targetYaw3D;
  else yaw3D += (targetYaw3D - yaw3D) * k;

  if (Math.abs(targetPitch3D - pitch3D) < 0.001) pitch3D = targetPitch3D;
  else pitch3D += (targetPitch3D - pitch3D) * k;

  const part = selectedId ? PARTS.find((p) => p.id === selectedId) : null;

  if (part && part.id === 'contactPoint') {
    const evalPill = document.getElementById('dockEvalPill');
    if (evalPill) evalPill.textContent = getLiveEvalText(part);
    renderCanvasFormulaCard(part, false);
  }

  if (part && part.mode === '3d') {
    ctx3d.save();
    ctx3d.scale(dpr, dpr);
    ctx3d.fillStyle = '#FFFFFF';
    ctx3d.fillRect(0, 0, viewW, viewH);
    render3D(part);
    ctx3d.restore();
  } else {
    ctx2d.save();
    ctx2d.scale(dpr, dpr);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, viewW, viewH);
    render2D(part);
    ctx2d.restore();
  }

  requestAnimationFrame(tick);
}

// Initialize Application
buildSidebar();
renderFormulaDock(null, false);
updatePlayButton();
updateScrubberUI();
requestAnimationFrame(tick);
