'use strict';

// =============================================================================
// 1. PLAYBACK, SCRUBBER, KEYBOARD & GEAR SWITCHER CONTROLS
// =============================================================================
function getActiveGear() {
  return window.GEAR_REGISTRY.get(activeGearId);
}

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

function applyPhaseFromSlider(val) {
  isPlaying = false;
  updatePlayButton();
  const parsed = parseFloat(val);
  if (!Number.isNaN(parsed)) {
    animPhase = ((parsed % 360) + 360) % 360;
    updateScrubberUI();
  }
}

phaseSlider.addEventListener('pointerdown', () => {
  if (isPlaying) {
    isPlaying = false;
    updatePlayButton();
  }
});
phaseSlider.addEventListener('input', (e) => applyPhaseFromSlider(e.target.value));
phaseSlider.addEventListener('change', (e) => applyPhaseFromSlider(e.target.value));

function stepFrame(deltaDeg) {
  isPlaying = false;
  updatePlayButton();
  animPhase = (((animPhase + deltaDeg) % 360) + 360) % 360;
  updateScrubberUI();
}

function bindStepButton(btn, deltaDeg) {
  let holdTimer = null;
  let repeatTimer = null;
  let activePtrId = null;

  const stopHold = (e) => {
    if (e && activePtrId !== null && typeof e.pointerId === 'number' && e.pointerId !== activePtrId) return;
    activePtrId = null;
    clearTimeout(holdTimer);
    clearInterval(repeatTimer);
    holdTimer = null;
    repeatTimer = null;
  };

  btn.addEventListener('contextmenu', (e) => e.preventDefault());
  btn.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (activePtrId !== null) return;
    e.preventDefault();
    activePtrId = e.pointerId;
    try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    stepFrame(deltaDeg);
    holdTimer = setTimeout(() => {
      repeatTimer = setInterval(() => stepFrame(deltaDeg), 55);
    }, 260);
  });
  btn.addEventListener('pointerup', stopHold);
  btn.addEventListener('pointercancel', stopHold);
  btn.addEventListener('lostpointercapture', () => stopHold());
  window.addEventListener('blur', () => stopHold());
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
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
    if (active && active.tagName === 'INPUT' && active.id !== 'phaseSlider') return;
    e.preventDefault();
    const step = e.shiftKey ? 5 : 1;
    stepFrame(e.key === 'ArrowRight' ? step : -step);
  }
});

btnToggleNames.addEventListener('click', () => {
  showLabels = !showLabels;
  btnToggleNames.textContent = showLabels ? 'Hide Names' : 'Show Names';
  btnToggleNames.classList.toggle('is-active', !showLabels);
});

btnOverview.addEventListener('click', () => selectPart(null));

function buildGearSwitcher() {
  const allGears = window.GEAR_REGISTRY.list();
  gearTypeGroup.innerHTML = '';
  allGears.forEach((g) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `seg-btn ${g.id === activeGearId ? 'active' : ''}`;
    btn.textContent = g.name;
    btn.addEventListener('click', () => {
      if (activeGearId === g.id) return;
      activeGearId = g.id;
      searchInput.value = '';
      buildGearSwitcher();
      buildSidebar();
      selectPart(null);
    });
    gearTypeGroup.appendChild(btn);
  });
}

// =============================================================================
// 2. SIDEBAR & SIDE-BY-SIDE FORMULA PANEL
// =============================================================================
function buildSidebar() {
  const gear = getActiveGear();
  sidebarBtns.clear();
  sidebarList.innerHTML = '';
  if (!gear) return;

  gear.categories.forEach((cat) => {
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

    gear.parts
      .filter((p) => p.cat === cat.id)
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
    if (q && catVisible > 0) {
      block.classList.remove('collapsed');
      const chev = block.querySelector('.cat-chev');
      if (chev) chev.innerHTML = '&minus;';
    }
    totalVisible += catVisible;
  });
  emptySearch.classList.toggle('is-visible', totalVisible === 0);
});

function renderFormulaPane(part, triggerPulse = false) {
  const gear = getActiveGear();
  const overview = gear ? gear.overview : { badge: 'OVERVIEW', title: 'Gear Ratio', formula: '', takeaway: '', terms: [] };
  const catObj = part && gear ? gear.categories.find((c) => c.id === part.cat) : null;
  const accent = catObj ? catObj.color : COL.blue;

  const titleText = part ? part.name : overview.title;
  const formulaHtml = part ? part.formula : overview.formula;
  const descText = part ? part.takeaway : overview.takeaway;
  const terms = part ? (part.terms || []) : (overview.terms || []);
  const currentId = part ? part.id : null;

  const termsHtml = terms.length
    ? `<div class="fp-terms">
        <div class="fp-terms-heading">Where</div>
        <div class="fp-terms-list">
          ${terms
            .map((t) => {
              const targetPart =
                t.ref && t.ref !== currentId && gear
                  ? gear.parts.find((p) => p.id === t.ref)
                  : null;
              if (targetPart) {
                return `<button type="button" class="term-row is-link" data-ref="${targetPart.id}" title="Go to ${targetPart.name}">
                  <span class="term-sym">${t.sym}</span>
                  <span class="term-def">${t.def}</span>
                  <span class="term-arrow" aria-hidden="true">&rarr;</span>
                </button>`;
              }
              return `<div class="term-row is-static">
                <span class="term-sym">${t.sym}</span>
                <span class="term-def">${t.def}</span>
              </div>`;
            })
            .join('')}
        </div>
      </div>`
    : '';

  formulaPane.innerHTML = `
    <div class="fp-header">
      <span class="fp-tag" style="background:${accent}">FORMULA</span>
      <h2 class="fp-title">${titleText}</h2>
    </div>
    <div class="formula-card" id="formulaCard" style="--accent:${accent}">
      <span class="math-expr">${formulaHtml}</span>
    </div>
    <p class="fp-desc">${descText}</p>
    ${termsHtml}
  `;

  formulaPane.querySelectorAll('.term-row.is-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.ref;
      if (!targetId) return;
      const sideBtn = sidebarBtns.get(targetId);
      if (sideBtn) {
        const block = sideBtn.closest('.cat-block');
        if (block && block.classList.contains('collapsed')) {
          block.classList.remove('collapsed');
          const chev = block.querySelector('.cat-chev');
          if (chev) chev.innerHTML = '&minus;';
        }
      }
      selectPart(targetId);
    });
  });

  if (triggerPulse) {
    const card = document.getElementById('formulaCard');
    if (card) {
      card.classList.remove('is-pulsing');
      void card.offsetWidth;
      card.classList.add('is-pulsing');
    }
  }
}
// =============================================================================
// 3. CONTEXTUAL INLINE SLIDERS & PART SELECTION
// =============================================================================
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
    };
    slider.addEventListener('input', (e) => setAlpha(e.target.value));
    slider.addEventListener('change', (e) => setAlpha(e.target.value));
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
    };
    slider.addEventListener('input', (e) => setShift(e.target.value));
    slider.addEventListener('change', (e) => setShift(e.target.value));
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
    const updateSpread = (val) => {
      centerSpreadPct = parseFloat(val);
      sRead.textContent = centerSpreadPct.toFixed(1);
      const aw = (Math.acos((1 / (1 + centerSpreadPct / 100)) * Math.cos((20 * Math.PI) / 180)) * 180) / Math.PI;
      aRead.textContent = aw.toFixed(1);
    };
    slider.addEventListener('input', (e) => updateSpread(e.target.value));
    slider.addEventListener('change', (e) => updateSpread(e.target.value));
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
      <span class="hint-chip">Drag to orbit &bull; True Orthographic Solid</span>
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
  const gear = getActiveGear();
  selectedId = id;
  const part = id && gear ? gear.parts.find((p) => p.id === id) : null;
  const is3D = Boolean(part && part.mode === '3d');
  const isStackedLayout = window.innerWidth <= 1080;

  if (!part || part.id !== 'pressureAngle') activeAlphaDeg = 20;

  canvas2d.classList.toggle('is-hidden', is3D);
  canvas3d.classList.toggle('is-hidden', !is3D);

  sidebarBtns.forEach((btn, key) => {
    const active = key === id;
    btn.classList.toggle('active', active);
    if (active && !isStackedLayout) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (!part) {
    const defCam = (gear && gear.overview && gear.overview.defaultCam) || { x: 0, y: -64, z: 0.90 };
    targetCam.x = defCam.x;
    targetCam.y = defCam.y;
    targetCam.z = defCam.z;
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

  renderFormulaPane(part, true);
  renderContextBar(part);

  if (isStackedLayout) {
    if (document.activeElement === searchInput) searchInput.blur();
    const rect = canvasStage.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      canvasStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

// 3D Drag-to-Orbit Pointer Handlers (Touch & WebView Safe)
let orbitPointerId = null;

canvas3d.addEventListener('contextmenu', (e) => e.preventDefault());
canvas3d.addEventListener('touchmove', (e) => {
  if (isOrbiting3D) e.preventDefault();
}, { passive: false });

canvas3d.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  if (orbitPointerId !== null) return;
  e.preventDefault();
  orbitPointerId = e.pointerId;
  isOrbiting3D = true;
  activePreset3D = '';
  contextBar.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('active'));
  canvas3d.classList.add('is-orbiting');
  try { canvas3d.setPointerCapture(e.pointerId); } catch (_) {}
  orbitStart = { x: e.clientX, y: e.clientY, yaw: targetYaw3D, pitch: targetPitch3D };
});

canvas3d.addEventListener('pointermove', (e) => {
  if (!isOrbiting3D || e.pointerId !== orbitPointerId) return;
  const dx = e.clientX - orbitStart.x;
  const dy = e.clientY - orbitStart.y;
  targetYaw3D = orbitStart.yaw + dx * 0.009;
  targetPitch3D = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, orbitStart.pitch + dy * 0.009));
});

function endOrbit(e) {
  if (e && orbitPointerId !== null && typeof e.pointerId === 'number' && e.pointerId !== orbitPointerId) return;
  orbitPointerId = null;
  isOrbiting3D = false;
  canvas3d.classList.remove('is-orbiting');
}
canvas3d.addEventListener('pointerup', endOrbit);
canvas3d.addEventListener('pointercancel', endOrbit);
canvas3d.addEventListener('lostpointercapture', () => endOrbit());
window.addEventListener('blur', () => endOrbit());
// =============================================================================
// 4. MAIN 60 FPS RENDER LOOP
// =============================================================================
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

  const gear = getActiveGear();
  const part = selectedId && gear ? gear.parts.find((p) => p.id === selectedId) : null;

  if (gear) {
    if (part && part.mode === '3d') {
      ctx3d.save();
      ctx3d.scale(dpr, dpr);
      ctx3d.fillStyle = '#FFFFFF';
      ctx3d.fillRect(0, 0, viewW, viewH);
      gear.render3D(part);
      ctx3d.restore();
    } else {
      ctx2d.save();
      ctx2d.scale(dpr, dpr);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, viewW, viewH);
      gear.render2D(part);
      ctx2d.restore();
    }
  }

  requestAnimationFrame(tick);
}

// Initialize Application
const appVersionEl = document.getElementById('appVersion');
if (appVersionEl && window.APP_VERSION) {
  appVersionEl.textContent = window.APP_VERSION;
}
buildGearSwitcher();
buildSidebar();
renderFormulaPane(null, false);
updatePlayButton();
updateScrubberUI();
requestAnimationFrame(tick);
