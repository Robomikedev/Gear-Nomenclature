'use strict';

// =============================================================================
// 1. PLAYBACK, SCRUBBER, KEYBOARD & GEAR SWITCHER CONTROLS
// =============================================================================
let viewModeOverride = null;
const dimModeToggle = document.getElementById('dimModeToggle');

function isPart3D(gear, part) {
  if (!part) {
    if (viewModeOverride) return viewModeOverride === '3d';
    if (gear && typeof gear.isPart3D === 'function') return Boolean(gear.isPart3D(null));
    return Boolean(gear && gear.overview && gear.overview.default3d);
  }
  if (part.dualView && viewModeOverride) return viewModeOverride === '3d';
  if (part.mode === '2d') return false;
  if (gear && typeof gear.isPart3D === 'function') return Boolean(gear.isPart3D(part));
  return part.mode === '3d';
}

function syncPlaybackBar(gear, part) {
  if (!playbackBar) return;
  const is3D = isPart3D(gear, part);
  const showPlayback = is3D
    ? Boolean((!part && gear && gear.overview && gear.overview.spin3d) || (part && part.spin))
    : (!part ? (!gear || !gear.overview || gear.overview.spin2d !== false) : part.spin !== false);
  playbackBar.classList.toggle('is-hidden', !showPlayback);
}

function syncPartViewport(part, resetPreset = false) {
  const gear = getActiveGear();
  const is3D = isPart3D(gear, part);
  canvas2d.classList.toggle('is-hidden', is3D);
  canvas3d.classList.toggle('is-hidden', !is3D);
  if (is3D && resetPreset) {
    const preset = (part && part.preset3d) || (gear && gear.overview && gear.overview.preset3d) || 'threeQuarter';
    activePreset3D = preset;
    targetYaw3D = PRESETS_3D[preset].yaw;
    targetPitch3D = PRESETS_3D[preset].pitch;
  } else if (!is3D) {
    const nextCam = (part && part.cam) || (gear && gear.overview && gear.overview.defaultCam) || { x: 0, y: -64, z: 0.90 };
    targetCam.x = nextCam.x;
    targetCam.y = nextCam.y;
    targetCam.z = nextCam.z;
  }
  renderFormulaPane(part, false);
  renderContextBar(part);
  syncPlaybackBar(gear, part);

  if (typeof updateDimModeToggle === 'function') updateDimModeToggle(part);
}

function getActiveGear() {
  return window.GEAR_REGISTRY.get(activeGearId);
}

const APP_STATE_STORAGE_KEY = 'gear_nomenclature_state_v1';
const MAX_NAV_HISTORY = 50;

function _saveAppStateRaw() {
  const payload = {
    gearId: activeGearId,
    partId: selectedId,
    formulaStd,
    sidebarScope,
  };
  try {
    window.localStorage.setItem(APP_STATE_STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {}

  const nextHash = selectedId
    ? `#${encodeURIComponent(activeGearId)}/${encodeURIComponent(selectedId)}`
    : `#${encodeURIComponent(activeGearId)}`;
  if (window.location.hash !== nextHash) {
    try {
      window.history.replaceState(null, '', nextHash);
    } catch (_) {
      try {
        window.location.replace(nextHash);
      } catch (__) {}
    }
  }
}

function _loadSavedAppStateRaw() {
  let gearId = null;
  let partId = null;
  let savedStd = null;
  let savedScope = null;

  try {
    const raw = window.localStorage.getItem(APP_STATE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (typeof parsed.gearId === 'string') gearId = parsed.gearId;
        if (typeof parsed.partId === 'string') partId = parsed.partId;
        if (parsed.formulaStd === '14_5' || parsed.formulaStd === '20_25') savedStd = parsed.formulaStd;
        if (parsed.sidebarScope === 'all' || parsed.sidebarScope === 'core') savedScope = parsed.sidebarScope;
      }
    }
  } catch (_) {}

  const rawHash = (window.location.hash || '').replace(/^#/, '').trim();
  if (rawHash) {
    const segs = rawHash.split('/').map((s) => {
      try { return decodeURIComponent(s); } catch (_) { return s; }
    });
    const hashGear = window.GEAR_REGISTRY.list().find((g) => g.id === segs[0]);
    if (hashGear) {
      gearId = hashGear.id;
      partId = segs[1] && hashGear.parts.some((p) => p.id === segs[1]) ? segs[1] : null;
    }
  }

  const allGears = window.GEAR_REGISTRY.list();
  const validGear = gearId ? allGears.find((g) => g.id === gearId) : null;
  if (!validGear) {
    return { gearId: activeGearId, partId: null, formulaStd: savedStd, sidebarScope: savedScope };
  }
  const validPart = partId && validGear.parts.some((p) => p.id === partId) ? partId : null;
  return { gearId: validGear.id, partId: validPart, formulaStd: savedStd, sidebarScope: savedScope };
}

/* === MODE_PERSIST_START === */
let isRestoringSavedModes = false;

function getCurrentCtxStateKey(gear, part) {
  const gId = (gear && gear.id) || activeGearId || '';
  const pId = (part && part.id) || selectedId || 'overview';
  const dim = isPart3D(gear, part) ? '3d' : '2d';
  return `${gId}:${pId}:${dim}`;
}

function captureContextModeState(gear, part) {
  if (typeof contextBar === 'undefined' || !contextBar || contextBar.classList.contains('is-hidden')) return null;
  const segs = [];
  const toggles = [];
  const ranges = [];

  if (contextBar.querySelectorAll) {
    contextBar.querySelectorAll('.seg-btn.active').forEach((btn) => {
      const attrs = btn.attributes ? Array.from(btn.attributes) : [];
      const dataAttr = attrs.find((a) => /^data-[a-z0-9-]+$/i.test(a.name));
      if (dataAttr) segs.push({ attr: dataAttr.name, val: dataAttr.value });
    });

    contextBar.querySelectorAll('.flat-btn').forEach((btn) => {
      if (btn.classList.contains('ctx-more-btn')) return;
      const attrs = btn.attributes ? Array.from(btn.attributes) : [];
      const dataAttr = attrs.find((a) => /^data-[a-z0-9-]+$/i.test(a.name));
      if (dataAttr) toggles.push({ attr: dataAttr.name, active: btn.classList.contains('is-active') });
    });

    contextBar.querySelectorAll('input[type="range"]').forEach((inp) => {
      if (inp.id && inp.value !== '') ranges.push({ id: inp.id, val: inp.value });
    });
  }

  if (!segs.length && !toggles.length && !ranges.length) return null;
  return { key: getCurrentCtxStateKey(gear, part), segs, toggles, ranges };
}

function restoreContextModeState(savedCtx, gear, part) {
  if (!savedCtx || typeof contextBar === 'undefined' || !contextBar || contextBar.classList.contains('is-hidden')) return;
  if (savedCtx.key !== getCurrentCtxStateKey(gear, part)) return;

  isRestoringSavedModes = true;
  try {
    (savedCtx.segs || []).forEach(({ attr, val }) => {
      if (!/^data-[a-z0-9-]+$/i.test(attr)) return;
      const safeVal = String(val).replace(/"/g, '');
      const btn = contextBar.querySelector ? contextBar.querySelector(`button[${attr}="${safeVal}"]`) : null;
      if (btn && !btn.classList.contains('active')) btn.click();
    });

    (savedCtx.toggles || []).forEach(({ attr, active }) => {
      if (!/^data-[a-z0-9-]+$/i.test(attr)) return;
      const btn = contextBar.querySelector ? contextBar.querySelector(`button[${attr}]`) : null;
      if (btn && btn.classList.contains('is-active') !== Boolean(active)) btn.click();
    });

    (savedCtx.ranges || []).forEach(({ id, val }) => {
      const inp = id ? document.getElementById(id) : null;
      if (inp && String(inp.value) !== String(val)) {
        inp.value = String(val);
        const ev = typeof Event === 'function' ? new Event('input', { bubbles: true }) : { type: 'input', target: inp };
        inp.dispatchEvent(ev);
      }
    });

    if (typeof yaw3D === 'number' && typeof targetYaw3D === 'number') {
      yaw3D = targetYaw3D;
      pitch3D = targetPitch3D;
    }
  } finally {
    isRestoringSavedModes = false;
  }
}

function saveAppState() {
  if (isRestoringSavedModes) return;
  _saveAppStateRaw();
  try {
    const gear = typeof getActiveGear === 'function' ? getActiveGear() : null;
    const part = selectedId && gear ? gear.parts.find((p) => p.id === selectedId) : null;
    const dimMode = (!part || part.dualView)
      ? (isPart3D(gear, part) ? '3d' : '2d')
      : (viewModeOverride === '2d' || viewModeOverride === '3d' ? viewModeOverride : null);
    const raw = window.localStorage.getItem(APP_STATE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : { gearId: activeGearId, partId: selectedId, formulaStd, sidebarScope };
    parsed.dimMode = dimMode;
    parsed.showLabels = typeof showLabels === 'boolean' ? showLabels : true;
    parsed.ctxState = captureContextModeState(gear, part);
    window.localStorage.setItem(APP_STATE_STORAGE_KEY, JSON.stringify(parsed));
  } catch (_) {}
}

function loadSavedAppState() {
  const base = _loadSavedAppStateRaw();
  let savedDimMode = null;
  let savedShowLabels = null;
  let savedCtxState = null;
  try {
    const raw = window.localStorage.getItem(APP_STATE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const sameGear = !base.gearId || !parsed.gearId || base.gearId === parsed.gearId;
        const samePart = (base.partId || null) === (parsed.partId || null);
        if (sameGear && samePart) {
          if (parsed.dimMode === '2d' || parsed.dimMode === '3d') savedDimMode = parsed.dimMode;
          if (parsed.ctxState && typeof parsed.ctxState === 'object') savedCtxState = parsed.ctxState;
        }
        if (typeof parsed.showLabels === 'boolean') savedShowLabels = parsed.showLabels;
      }
    }
  } catch (_) {}
  return Object.assign({}, base, { dimMode: savedDimMode, showLabels: savedShowLabels, ctxState: savedCtxState });
}

if (typeof contextBar !== 'undefined' && contextBar && typeof contextBar.addEventListener === 'function') {
  const scheduleCtxSave = (e) => {
    if (isRestoringSavedModes) return;
    if (e && e.target && e.target.closest && e.target.closest('.ctx-more-btn')) return;
    setTimeout(() => { if (!isRestoringSavedModes) saveAppState(); }, 0);
  };
  contextBar.addEventListener('click', scheduleCtxSave);
  contextBar.addEventListener('input', scheduleCtxSave);
  contextBar.addEventListener('change', scheduleCtxSave);
}
/* === MODE_PERSIST_END === */

function pushNavHistory(gearId, partId) {
  const prev = navHistory.length ? navHistory[navHistory.length - 1] : null;
  if (prev && prev.gearId === gearId && prev.partId === partId) return;
  navHistory.push({ gearId, partId: partId || null });
  if (navHistory.length > MAX_NAV_HISTORY) navHistory.shift();
}

function pushWhereBack(gearId, partId) {
  const prev = whereBackStack.length ? whereBackStack[whereBackStack.length - 1] : null;
  if (prev && prev.gearId === gearId && prev.partId === partId) return;
  whereBackStack.push({ gearId, partId: partId || null });
  if (whereBackStack.length > MAX_NAV_HISTORY) whereBackStack.shift();
}

function clearWhereBack() {
  whereBackStack.length = 0;
}

function getHistoryLabel(entry) {
  if (!entry) return 'Previous';
  const g = window.GEAR_REGISTRY.list().find((item) => item.id === entry.gearId);
  if (!g) return 'Previous';
  if (!entry.partId) {
    return entry.gearId !== activeGearId ? `${g.name} Overview` : 'Overview';
  }
  const p = g.parts.find((item) => item.id === entry.partId);
  if (!p) return 'Previous';
  return entry.gearId !== activeGearId ? `${g.name} \u00B7 ${p.name}` : p.name;
}

function goBackWhere() {
  if (!whereBackStack.length) return;
  const prev = whereBackStack.pop();
  const topNav = navHistory.length ? navHistory[navHistory.length - 1] : null;
  if (topNav && topNav.gearId === prev.gearId && topNav.partId === prev.partId) {
    navHistory.pop();
  }
  const targetGear = window.GEAR_REGISTRY.list().find((g) => g.id === prev.gearId);
  if (targetGear && targetGear.id !== activeGearId) {
    activeGearId = targetGear.id;
    sidebarScope = 'core';
    modalScope = 'core';
    buildGearSwitcher();
    buildSidebar();
  }
  selectPart(prev.partId || null, { recordHistory: false, preserveWhere: true });
}

function goBackHistory() {
  if (!navHistory.length) return;
  const prev = navHistory.pop();
  const topWhere = whereBackStack.length ? whereBackStack[whereBackStack.length - 1] : null;
  let keepWhere = false;
  if (topWhere && topWhere.gearId === prev.gearId && topWhere.partId === prev.partId) {
    whereBackStack.pop();
    keepWhere = true;
  } else {
    clearWhereBack();
  }
  const targetGear = window.GEAR_REGISTRY.list().find((g) => g.id === prev.gearId);
  if (targetGear && targetGear.id !== activeGearId) {
    activeGearId = targetGear.id;
    sidebarScope = 'core';
    modalScope = 'core';
    buildGearSwitcher();
    buildSidebar();
  }
  selectPart(prev.partId || null, { recordHistory: false, preserveWhere: keepWhere });
}

function updatePlayButton() {
  btnPlayPause.innerHTML = isPlaying ? '&#10074;&#10074;' : '&#9654;';
  btnPlayPause.title = isPlaying ? 'Pause motion (Space)' : 'Play motion (Space)';
  btnPlayPause.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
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
    const baseTurn = Math.floor(animPhase / 360) * 360;
    animPhase = baseTurn + (((parsed % 360) + 360) % 360);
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
  animPhase += deltaDeg;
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
  if (formulaModal && !formulaModal.classList.contains('is-hidden')) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeFormulaModal();
    }
    return;
  }
  const active = document.activeElement;
  if (active === searchInput) return;
  if (active && (active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')) return;

  if (
    ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'z') ||
    (e.altKey && !e.ctrlKey && !e.metaKey && e.key === 'ArrowLeft')
  ) {
    if (active && active.tagName === 'INPUT' && active.type !== 'range') return;
    if (navHistory.length > 0) {
      e.preventDefault();
      goBackHistory();
    }
    return;
  }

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

function syncLabelsButton() {
  if (!btnToggleNames) return;
  btnToggleNames.textContent = 'Labels';
  btnToggleNames.classList.toggle('is-active', showLabels);
  btnToggleNames.title = showLabels ? 'Hide diagram callout labels' : 'Show diagram callout labels';
}
syncLabelsButton();
btnToggleNames.addEventListener('click', () => {
  showLabels = !showLabels;
  if (typeof saveAppState === 'function') saveAppState(); // MODE_PERSIST
  syncLabelsButton();
});

btnOverview.addEventListener('click', () => selectPart(null));

function buildGearSwitcher() {
  const allGears = window.GEAR_REGISTRY.list();
  gearTypeGroup.innerHTML = '';
  allGears.forEach((g) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `seg-btn ${g.id === activeGearId ? 'active' : ''}`;
    const shortName = g.name.replace(/\s+Gear$/i, '');
    btn.dataset.fullName = g.name;
    btn.dataset.shortName = shortName;
    btn.textContent = window.innerWidth <= 720 ? shortName : g.name;
    btn.addEventListener('click', () => {
      if (activeGearId === g.id) return;
      const prevGear = getActiveGear();
      const prevPart = selectedId && prevGear ? prevGear.parts.find((p) => p.id === selectedId) : null;
      const keep3D = isPart3D(prevGear, prevPart);
      clearWhereBack();
      pushNavHistory(activeGearId, selectedId);
      activeGearId = g.id;
      sidebarScope = 'core';
      modalScope = 'core';
      buildGearSwitcher();
      buildSidebar();
      selectPart(null, { recordHistory: false, initialDimMode: keep3D ? '3d' : null });
    });
    gearTypeGroup.appendChild(btn);
  });
}

// =============================================================================
// 2. SIDEBAR & SIDE-BY-SIDE FORMULA PANEL
// =============================================================================
function getCoreParts(gear) {
  if (!gear || !Array.isArray(gear.coreIds) || !gear.coreIds.length) return [];
  const byId = new Map(gear.parts.map((p) => [p.id, p]));
  return gear.coreIds.map((id) => byId.get(id)).filter(Boolean);
}

function gearHas145(gear) {
  return Boolean(gear && gear.parts.some((p) => Boolean(p.formula145)));
}

function getPartFormula(part) {
  if (!part) return '';
  const gear = getActiveGear();
  if (gear && typeof gear.getFormula === 'function') {
    const dyn = gear.getFormula(part);
    if (dyn) return dyn;
  }
  if (formulaStd === '14_5' && part.formula145) return part.formula145;
  return part.formula;
}

function getPartTakeaway(part) {
  if (!part) return '';
  const gear = getActiveGear();
  if (gear && typeof gear.getTakeaway === 'function') {
    const dyn = gear.getTakeaway(part);
    if (dyn) return dyn;
  }
  if (formulaStd === '14_5' && part.takeaway145) return part.takeaway145;
  return part.takeaway;
}

function setFormulaStd(nextStd, triggerPulse = false) {
  formulaStd = nextStd === '14_5' ? '14_5' : '20_25';
  const gear = getActiveGear();
  const part = selectedId && gear ? gear.parts.find((p) => p.id === selectedId) : null;
  if (!part || part.id !== 'pressureAngle') {
    activeAlphaDeg = formulaStd === '14_5' ? 14.5 : 20;
  }
  updateScopeButtons();
  saveAppState();
  renderFormulaPane(part, triggerPulse);
  if (formulaModal && !formulaModal.classList.contains('is-hidden')) {
    renderFormulaModal();
  }
}

function updateScopeButtons() {
  const gear = getActiveGear();
  const coreCount = getCoreParts(gear).length;
  const totalCount = gear ? gear.parts.length : 0;
  const has145 = gearHas145(gear);

  if (sidebarFilterBar) {
    sidebarFilterBar.classList.toggle('is-hidden', coreCount === 0);
  }
  if (btnScopeCore && btnScopeAll) {
    btnScopeCore.textContent = `Core (${coreCount})`;
    btnScopeAll.textContent = `All (${totalCount})`;
    btnScopeCore.classList.toggle('active', sidebarScope === 'core');
    btnScopeAll.classList.toggle('active', sidebarScope === 'all');
  }
  if (btnModalCore && btnModalAll) {
    btnModalCore.textContent = `Core (${coreCount})`;
    btnModalAll.textContent = `All (${totalCount})`;
    btnModalCore.classList.toggle('active', modalScope === 'core');
    btnModalAll.classList.toggle('active', modalScope === 'all');
    btnModalCore.classList.toggle('is-hidden', coreCount === 0);
  }
  if (modalStdGroup) {
    modalStdGroup.classList.toggle('is-hidden', !has145);
  }
  if (btnModalStd20 && btnModalStd145) {
    btnModalStd20.classList.toggle('active', formulaStd === '20_25');
    btnModalStd145.classList.toggle('active', formulaStd === '14_5');
  }
}

function createPartButton(part) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'part-btn';
  btn.dataset.search = `${part.name} ${part.sym.replace(/<[^>]+>/g, '')}`.toLowerCase();
  btn.style.setProperty('--active-tint', part.tint);
  if (part.id === selectedId) btn.classList.add('active');
  btn.innerHTML = `
    <span class="part-sym">${part.sym}</span>
    <span class="part-name">${part.name}</span>
  `;
  btn.addEventListener('click', () => selectPart(selectedId === part.id ? null : part.id));
  sidebarBtns.set(part.id, btn);
  return btn;
}

function buildSidebar() {
  const gear = getActiveGear();
  sidebarBtns.clear();
  sidebarList.innerHTML = '';
  if (!gear) return;

  const coreParts = getCoreParts(gear);
  const query = searchInput.value.trim().toLowerCase();
  const showCoreOnly = sidebarScope === 'core' && coreParts.length > 0 && !query;
  updateScopeButtons();

  if (showCoreOnly) {
    const items = document.createElement('div');
    items.className = 'core-items';
    coreParts.forEach((part) => items.appendChild(createPartButton(part)));
    sidebarList.appendChild(items);
    emptySearch.classList.remove('is-visible');
    return;
  }

  let totalVisible = 0;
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
    let catVisible = 0;

    gear.parts
      .filter((p) => p.cat === cat.id)
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((part) => {
        const btn = createPartButton(part);
        const match = !query || btn.dataset.search.includes(query);
        btn.classList.toggle('is-hidden', !match);
        if (match) catVisible++;
        items.appendChild(btn);
      });

    block.classList.toggle('is-hidden', catVisible === 0);
    totalVisible += catVisible;
    block.appendChild(items);
    sidebarList.appendChild(block);
  });

  emptySearch.classList.toggle('is-visible', totalVisible === 0);

  if (searchInput && searchInput.value.trim() && typeof Event === 'function') searchInput.dispatchEvent(new Event('input'));
}

if (btnScopeCore) {
  btnScopeCore.addEventListener('click', () => {
    if (sidebarScope === 'core' && !searchInput.value.trim()) return;
    sidebarScope = 'core';
    searchInput.value = '';
    buildSidebar();
    saveAppState();
  });
}

if (btnScopeAll) {
  btnScopeAll.addEventListener('click', () => {
    if (sidebarScope === 'all') return;
    sidebarScope = 'all';
    buildSidebar();
    saveAppState();
  });
}

searchInput.addEventListener('input', () => {
  buildSidebar();
});

function renderFormulaModal() {
  const gear = getActiveGear();
  if (!gear || !formulaModalBody) return;

  const coreParts = getCoreParts(gear);
  if (modalScope === 'core' && coreParts.length === 0) modalScope = 'all';
  updateScopeButtons();

  if (formulaModalTitle) {
    formulaModalTitle.textContent = `${gear.name} Formulas`;
  }

  const subText =
    gear.tableSubtitles && gear.tableSubtitles[formulaStd]
      ? gear.tableSubtitles[formulaStd]
      : gear.tableSubtitle || '';
  const colHeader = subText
    ? `Formula <span class="ft-sub">(${subText})</span>`
    : 'Formula';

  const makeRow = (part) => {
    const isDiff145 = formulaStd !== '14_5' && Boolean(part.formula145);
    const badge = isDiff145 ? '<span class="ft-diff-badge">&theta;<sub>p</sub> = 20&deg;/25&deg;</span>' : '';
    return `
      <tr class="ft-row ${part.id === selectedId ? 'is-current' : ''} ${isDiff145 ? 'is-diff' : ''}" data-part-id="${part.id}" tabindex="0" role="button" title="Inspect ${part.name}">
        <td class="ft-name-cell">
          <span class="ft-name">${part.name}</span>
          <span class="ft-sym">${part.sym}</span>
          ${badge}
        </td>
        <td class="ft-formula-cell">
          <span class="math-expr">${getPartFormula(part)}</span>
        </td>
      </tr>
    `;
  };

  let bodyRows = '';
  if (modalScope === 'core') {
    bodyRows = coreParts.filter((p) => Boolean(p.formula && String(p.formula).trim())).map(makeRow).join('');
  } else {
    gear.categories.forEach((cat) => {
      const catParts = gear.parts
        .filter((p) => (p.cat === cat.id) && Boolean(p.formula && String(p.formula).trim()))
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name));
      if (!catParts.length) return;
      bodyRows += `<tr class="ft-cat-row"><td colspan="2"><span class="cat-dot" style="background:${cat.color}"></span>${cat.title}</td></tr>`;
      bodyRows += catParts.map(makeRow).join('');
    });
  }

  formulaModalBody.innerHTML = `
    <table class="formula-table">
      <thead>
        <tr>
          <th>To Find</th>
          <th>${colHeader}</th>
        </tr>
      </thead>
      <tbody>${bodyRows}</tbody>
    </table>
  `;

  layoutModalFormulas();

  formulaModalBody.querySelectorAll('.ft-row').forEach((row) => {
    const pick = () => {
      const pid = row.dataset.partId;
      closeFormulaModal();
      if (pid) selectPart(pid);
    };
    row.addEventListener('click', pick);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pick();
      }
    });
  });
}

function openFormulaModal() {
  if (!formulaModal) return;
  modalScope = sidebarScope;
  renderFormulaModal();
  formulaModal.classList.remove('is-hidden');
  if (typeof layoutModalFormulas === 'function') requestAnimationFrame(layoutModalFormulas);
  if (btnFormulaTable) btnFormulaTable.classList.add('is-active');
}

function closeFormulaModal() {
  if (!formulaModal) return;
  formulaModal.classList.add('is-hidden');
  if (btnFormulaTable) btnFormulaTable.classList.remove('is-active');
}

if (btnFormulaTable) {
  btnFormulaTable.addEventListener('click', () => {
    if (formulaModal && !formulaModal.classList.contains('is-hidden')) closeFormulaModal();
    else openFormulaModal();
  });
}
if (btnCloseModal) btnCloseModal.addEventListener('click', closeFormulaModal);
if (formulaModal) {
  formulaModal.addEventListener('click', (e) => {
    if (e.target === formulaModal) closeFormulaModal();
  });
}
if (btnModalCore) {
  btnModalCore.addEventListener('click', () => {
    modalScope = 'core';
    renderFormulaModal();
  });
}
if (btnModalAll) {
  btnModalAll.addEventListener('click', () => {
    modalScope = 'all';
    renderFormulaModal();
  });
}
if (btnModalStd20) {
  btnModalStd20.addEventListener('click', () => setFormulaStd('20_25', false));
}
if (btnModalStd145) {
  btnModalStd145.addEventListener('click', () => setFormulaStd('14_5', false));
}

function splitFormulaClauses(topNodes) {
  const clauses = [];
  let current = [];
  let pendingConn = null;
  let parenDepth = 0;

  for (let i = 0; i < topNodes.length; i++) {
    const n = topNodes[i];
    const txt = (n.textContent || '').trim();
    const isMu = Boolean(n.classList && n.classList.contains('mu'));
    const isMop = Boolean(n.classList && n.classList.contains('mop'));

    if (parenDepth === 0) {
      if (isMu && /^,[\s\u00A0]*$/.test(txt)) {
        if (current.length) {
          clauses.push({ conn: pendingConn, nodes: current });
          current = [];
          pendingConn = null;
        }
        continue;
      }
      if (isMop && (txt === '\u21D4' || txt === '\u21D2')) {
        if (current.length) {
          clauses.push({ conn: pendingConn, nodes: current });
          current = [];
        }
        pendingConn = txt;
        continue;
      }
    }

    current.push(n);

    if (isMu || n.nodeType === 3) {
      for (let k = 0; k < txt.length; k++) {
        if (txt[k] === '(' || txt[k] === '[' || txt[k] === '{') parenDepth++;
        else if (txt[k] === ')' || txt[k] === ']' || txt[k] === '}') parenDepth = Math.max(0, parenDepth - 1);
      }
    }
  }

  if (current.length) {
    clauses.push({ conn: pendingConn, nodes: current });
  }
  return clauses;
}

function splitAlignedChain(nodes) {
  const segments = [];
  const ops = [];
  let current = [];
  let parenDepth = 0;

  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    const txt = (n.textContent || '').trim();
    const isMu = Boolean(n.classList && n.classList.contains('mu'));
    const isMop = Boolean(n.classList && n.classList.contains('mop'));

    if (parenDepth === 0 && isMop && (txt === '=' || txt === '\u2264' || txt === '\u2265' || txt === '<' || txt === '>')) {
      segments.push(current);
      ops.push(n);
      current = [];
      continue;
    }

    current.push(n);
    if (isMu || n.nodeType === 3) {
      for (let k = 0; k < txt.length; k++) {
        if (txt[k] === '(' || txt[k] === '[' || txt[k] === '{') parenDepth++;
        else if (txt[k] === ')' || txt[k] === ']' || txt[k] === '}') parenDepth = Math.max(0, parenDepth - 1);
      }
    }
  }
  segments.push(current);

  if (ops.length < 2) return null;
  if (segments.some((s) => s.length === 0)) return null;

  const lhs = segments[0];
  const rows = [];
  for (let r = 0; r < ops.length; r++) {
    rows.push({ op: ops[r], rhs: segments[r + 1] });
  }
  return { lhs, rows };
}

function renderNodesHtml(nodes) {
  return nodes.map((n) => (n.nodeType === 1 ? n.outerHTML : n.textContent)).join('');
}

function buildAlignedHtml(chain) {
  let html = '<span class="formula-align">';
  for (let i = 0; i < chain.rows.length; i++) {
    const lhsHtml = i === 0 ? renderNodesHtml(chain.lhs) : '';
    const opHtml = chain.rows[i].op.outerHTML;
    const rhsHtml = renderNodesHtml(chain.rows[i].rhs);
    html += `<span class="fa-lhs">${lhsHtml}</span><span class="fa-op">${opHtml}</span><span class="fa-rhs">${rhsHtml}</span>`;
  }
  html += '</span>';
  return html;
}

function layoutFormulaExpr(expr, avail, opts = {}) {
  if (!expr) return;
  const isModal = Boolean(opts.isModal);

  if (!expr.dataset.rawFormula) {
    expr.dataset.rawFormula = expr.innerHTML;
  }
  const rawHtml = expr.dataset.rawFormula;
  expr.style.fontSize = '';
  expr.innerHTML = rawHtml;

  const basePx = parseFloat(window.getComputedStyle(expr).fontSize) || (isModal ? 19 : 26);

  // Helper to scale a single nowrap container down cleanly if wider than available width
  const fitBlock = (el, maxW) => {
    if (!el) return;
    el.style.fontSize = '';
    const actual = el.scrollWidth;
    if (actual > maxW && maxW > 80) {
      const scaled = Math.max(12.5, Math.floor(((basePx * maxW) / actual) * 10) / 10);
      el.style.fontSize = scaled + 'px';
    }
  };

  // Case A: Explicit fstack() formula -- keep its labeled rows, auto-align any overflowing row, and fit cleanly
  if (expr.querySelector && expr.querySelector('.formula-stack')) {
    const rowEqs = expr.querySelectorAll ? Array.from(expr.querySelectorAll('.formula-row-eq')) : [];
    rowEqs.forEach((row) => {
      const nodes = Array.from(row.childNodes || []).filter((n) => !(n.nodeType === 3 && !n.textContent.trim()));
      const clauses = splitFormulaClauses(nodes);
      if (clauses.length > 1 && row.scrollWidth > avail) {
        row.innerHTML = clauses
          .map((c) => `<span class="formula-row-eq">${renderNodesHtml(c.nodes)}</span>`)
          .join('<span class="mu">,&nbsp;</span>');
      } else if (row.scrollWidth > avail * 1.06) {
        const chain = splitAlignedChain(nodes);
        if (chain) row.innerHTML = buildAlignedHtml(chain);
      }
      fitBlock(row, avail);
    });
    return;
  }

  // Case B: Standard formula across any gear -- split independent clauses & auto-align overflowing '=' chains
  const topNodes = Array.from(expr.childNodes || []).filter((n) => !(n.nodeType === 3 && !n.textContent.trim()));
  if (!topNodes.length) return;

  const clauses = splitFormulaClauses(topNodes);

  if (clauses.length > 1) {
    expr.innerHTML = `<span class="formula-stack">${clauses
      .map((c) => {
        const connHtml = c.conn ? `<span class="formula-conn" aria-hidden="true">${c.conn}</span>` : '';
        return `<span class="formula-row">${connHtml}<span class="formula-row-eq">${renderNodesHtml(c.nodes)}</span></span>`;
      })
      .join('')}</span>`;

    const rowEqs = expr.querySelectorAll ? Array.from(expr.querySelectorAll('.formula-row-eq')) : [];
    rowEqs.forEach((row) => {
      if (row.scrollWidth > avail * 1.06) {
        const subNodes = Array.from(row.childNodes || []).filter((n) => !(n.nodeType === 3 && !n.textContent.trim()));
        const chain = splitAlignedChain(subNodes);
        if (chain) row.innerHTML = buildAlignedHtml(chain);
      }
      fitBlock(row, avail);
    });
    return;
  }

  // Single clause: keep on 1 crisp unbroken line if it fits comfortably; otherwise stack into aligned '=' grid
  const chain = splitAlignedChain(topNodes);
  if (chain && !isModal && expr.scrollWidth > avail * 1.04) {
    expr.innerHTML = buildAlignedHtml(chain);
    fitBlock(expr.querySelector('.formula-align') || expr, avail);
    return;
  }
  if (chain && isModal && expr.scrollWidth > avail * 1.15) {
    expr.innerHTML = buildAlignedHtml(chain);
    fitBlock(expr.querySelector('.formula-align') || expr, avail);
    return;
  }

  fitBlock(expr, avail);
}

function fitFormulaExpr() {
  const card = formulaPane ? formulaPane.querySelector('.formula-card') : null;
  const expr = card ? card.querySelector('.math-expr') : null;
  if (!card || !expr) return;
  const avail = Math.max(140, card.clientWidth - 28);
  layoutFormulaExpr(expr, avail, { isModal: false });
}

function layoutModalFormulas() {
  if (!formulaModalBody) return;
  const cells = formulaModalBody.querySelectorAll ? Array.from(formulaModalBody.querySelectorAll('.ft-formula-cell')) : [];
  cells.forEach((cell) => {
    const expr = cell.querySelector ? cell.querySelector('.math-expr') : null;
    if (!expr) return;
    const avail = Math.max(180, (cell.clientWidth || 360) - 24);
    layoutFormulaExpr(expr, avail, { isModal: true });
  });
}

// === INLINE_MATH_RENDERER_START ===
const INLINE_MATH_CMDS = {
  propto: ['op', '&propto;'],
  cdot: ['op', '&middot;'],
  times: ['op', '&times;'],
  pm: ['op', '&plusmn;'],
  mp: ['op', '&#x2213;'],
  le: ['op', '&le;'],
  leq: ['op', '&le;'],
  ge: ['op', '&ge;'],
  geq: ['op', '&ge;'],
  ne: ['op', '&ne;'],
  neq: ['op', '&ne;'],
  approx: ['op', '&approx;'],
  to: ['op', '&rarr;'],
  rightarrow: ['op', '&rarr;'],
  theta: ['sym', '&theta;'],
  omega: ['sym', '&omega;'],
  alpha: ['sym', '&alpha;'],
  beta: ['sym', '&beta;'],
  gamma: ['sym', '&gamma;'],
  delta: ['sym', '&delta;'],
  epsilon: ['sym', '&epsilon;'],
  phi: ['sym', '&phi;'],
  psi: ['sym', '&psi;'],
  lambda: ['sym', '&lambda;'],
  mu: ['sym', '&mu;'],
  rho: ['sym', '&rho;'],
  tau: ['sym', '&tau;'],
  pi: ['sym', '&pi;'],
  sigma: ['sym', '&sigma;'],
  Sigma: ['sym', '&Sigma;'],
  Delta: ['sym', '&Delta;'],
  Omega: ['sym', '&Omega;'],
  deg: ['raw', '&deg;'],
  circ: ['raw', '&deg;'],
  infty: ['raw', '&infin;'],
};

const INLINE_MATH_FUNCS = new Set([
  'sin', 'cos', 'tan', 'cot', 'sec', 'csc',
  'arcsin', 'arccos', 'arctan', 'log', 'ln', 'max', 'min', 'inv',
]);

function _readMathBraceGroup(s, pos) {
  if (pos >= s.length || s[pos] !== '{') return ['', pos];
  let depth = 0;
  const start = pos + 1;
  for (let i = pos; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') {
      depth--;
      if (depth === 0) return [s.slice(start, i), i + 1];
    }
  }
  return [s.slice(start), s.length];
}

function _readMathScriptArg(s, pos) {
  if (pos >= s.length) return ['', pos];
  if (s[pos] === '{') return _readMathBraceGroup(s, pos);
  if (s[pos] === '\\') {
    const m = s.slice(pos).match(/^\\([A-Za-z]+)/);
    if (m) {
      const cmd = INLINE_MATH_CMDS[m[1]];
      return [cmd ? cmd[1] : m[1], pos + m[0].length];
    }
  }
  const m = s.slice(pos).match(/^[A-Za-z0-9]+/);
  if (m) return [m[0], pos + m[0].length];
  return [s[pos], pos + 1];
}

function _renderInlineMathExpr(expr) {
  const s = String(expr || '').trim();
  const out = [];
  let i = 0;
  const n = s.length;

  while (i < n) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }

    if (ch === '\\') {
      const m = s.slice(i).match(/^\\([A-Za-z]+)/);
      if (m) {
        const cmd = m[1];
        i += m[0].length;
        if (cmd === 'frac') {
          let num, den;
          [num, i] = _readMathBraceGroup(s, i);
          [den, i] = _readMathBraceGroup(s, i);
          out.push(`<span class="mi-frac"><span>${_renderInlineMathExpr(num)}</span><span>${_renderInlineMathExpr(den)}</span></span>`);
          continue;
        }
        if (cmd === 'sqrt') {
          let inner;
          [inner, i] = _readMathBraceGroup(s, i);
          out.push(`<span class="mi-sqrt">&radic;<span>${_renderInlineMathExpr(inner)}</span></span>`);
          continue;
        }
        if (cmd === 'text') {
          let inner;
          [inner, i] = _readMathBraceGroup(s, i);
          out.push(`<span class="mi-text">${inner}</span>`);
          continue;
        }
        if (Object.prototype.hasOwnProperty.call(INLINE_MATH_CMDS, cmd)) {
          const [kind, ent] = INLINE_MATH_CMDS[cmd];
          if (kind === 'op') out.push(`<span class="mi-op">${ent}</span>`);
          else if (kind === 'sym') out.push(`<span class="mi-sym">${ent}</span>`);
          else out.push(ent);
          continue;
        }
        if (INLINE_MATH_FUNCS.has(cmd)) {
          out.push(`<span class="mi-fn">${cmd}</span>`);
          continue;
        }
        out.push(cmd);
        continue;
      }
      i++;
      continue;
    }

    if (ch === '_' || ch === '^') {
      const tag = ch === '_' ? 'sub' : 'sup';
      let arg;
      [arg, i] = _readMathScriptArg(s, i + 1);
      const argHtml = arg.replace(/\\([A-Za-z]+)/g, (_, c) => (INLINE_MATH_CMDS[c] ? INLINE_MATH_CMDS[c][1] : c));
      out.push(`<${tag}>${argHtml}</${tag}>`);
      continue;
    }

    if (/[0-9]/.test(ch)) {
      const m = s.slice(i).match(/^\d+(?:\.\d+)?/);
      out.push(`<span class="mi-num">${m[0]}</span>`);
      i += m[0].length;
      continue;
    }

    if ('=+-?\u2212?\u221D?\u00D7?\u00B7<>????'.includes(ch)) {
      const opMap = {
        '-': '&minus;', '?': '&minus;', '\u2212': '&minus;',
        '?': '&propto;', '\u221D': '&propto;',
        '?': '&times;', '\u00D7': '&times;',
        '?': '&middot;', '\u00B7': '&middot;',
        '<': '&lt;', '>': '&gt;',
        '?': '&le;', '?': '&ge;', '?': '&approx;', '?': '&rarr;',
      };
      out.push(`<span class="mi-op">${opMap[ch] || ch}</span>`);
      i++;
      continue;
    }

    if (ch === '&') {
      const m = s.slice(i).match(/^&[A-Za-z0-9#]+;/);
      if (m) {
        const ent = m[0];
        if (/^&(?:propto|middot|times|plusmn|minus|le|ge|ne|approx|rarr);$/.test(ent)) {
          out.push(`<span class="mi-op">${ent}</span>`);
        } else {
          out.push(`<span class="mi-sym">${ent}</span>`);
        }
        i += ent.length;
        continue;
      }
    }

    if (/[A-Za-z]/.test(ch)) {
      const mw = s.slice(i).match(/^[A-Za-z]+/);
      const word = mw[0];
      if (INLINE_MATH_FUNCS.has(word) && (i + word.length >= n || (s[i + word.length] !== '_' && s[i + word.length] !== '^'))) {
        out.push(`<span class="mi-fn">${word}</span>`);
        i += word.length;
      } else {
        out.push(`<var class="mi-v">${ch}</var>`);
        i++;
      }
      continue;
    }

    out.push(ch === ',' ? ',&thinsp;' : ch);
    i++;
  }

  return out.join('');
}

function formatInlineMath(text) {
  if (!text || typeof text !== 'string') return text || '';

  // 1. Block display math: $$...$$
  let out = text.replace(/\$\$([^$]+?)\$\$/g, (_, expr) =>
    `<span class="math-block">${_renderInlineMathExpr(expr)}</span>`
  );

  // 2. Inline math: $...$
  out = out.replace(/\$([^$\n]+?)\$/g, (_, expr) =>
    `<span class="math-inline">${_renderInlineMathExpr(expr)}</span>`
  );

  // 3. Automatic safety net outside HTML tags for raw X_sub / X_{sub} (e.g., T_ring -> T<sub>ring</sub>)
  const parts = out.split(/(<[^>]+>)/);
  let mathDepth = 0;
  for (let idx = 0; idx < parts.length; idx++) {
    let tok = parts[idx];
    if (idx % 2 === 1) {
      if (/^<span\s+class="math-(?:inline|block)"/.test(tok)) mathDepth++;
      else if (tok === '</span>' && mathDepth > 0) mathDepth--;
      continue;
    }
    if (mathDepth > 0) continue;
    if (tok.includes('_')) {
      tok = tok.replace(
        /\b([A-Za-z])_(?:\{([^{}]+)\}|([A-Za-z0-9]+))\b/g,
        (_, base, braced, plain) => `<span class="math-inline"><var class="mi-v">${base}</var><sub>${braced || plain}</sub></span>`
      );
    }
    parts[idx] = tok;
  }
  return parts.join('');
}

window.formatInlineMath = formatInlineMath;
// === INLINE_MATH_RENDERER_END ===

function renderFormulaPane(part, triggerPulse = false) {

  const gear = getActiveGear();
  const overview = gear ? gear.overview : { badge: 'OVERVIEW', title: 'Gear Ratio', formula: '', takeaway: '', terms: [] };
  const catObj = part && gear ? gear.categories.find((c) => c.id === part.cat) : null;
  const accent = catObj ? catObj.color : COL.blue;

  const titleText = part ? part.name : overview.title;
  const formulaHtml = part ? getPartFormula(part) : overview.formula;
  const descText = part ? getPartTakeaway(part) : overview.takeaway;
  const terms = part ? (part.terms || []) : (overview.terms || []);
  const currentId = part ? part.id : null;
  const hasStdVariant = Boolean(part && part.formula145);

  const stdToggleHtml = hasStdVariant
    ? `<div class="seg-group fp-std-toggle" role="group" aria-label="Pressure angle standard">
        <span class="pa-toggle-label" title="Tooth Pressure Angle">PRESSURE ANGLE (<span class="sym-keep">&theta;<sub>p</sub></span>)</span><button type="button" class="seg-btn ${formulaStd === '14_5' ? 'active' : ''}" data-fp-std="14_5">14.5&deg;</button>
        <button type="button" class="seg-btn ${formulaStd === '20_25' ? 'active' : ''}" data-fp-std="20_25">20&deg;/25&deg;</button>
      </div>`
    : '';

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
                  <span class="term-def">${formatInlineMath(t.def)}</span>
                  <span class="term-arrow" aria-hidden="true">&rarr;</span>
                </button>`;
              }
              return `<div class="term-row is-static">
                <span class="term-sym">${t.sym}</span>
                <span class="term-def">${formatInlineMath(t.def)}</span>
              </div>`;
            })
            .join('')}
        </div>
      </div>`
    : '';

  const prevEntry = whereBackStack.length ? whereBackStack[whereBackStack.length - 1] : null;
  const backBtnHtml = prevEntry
    ? `<button type="button" class="fp-back-btn" id="btnFormulaBack" title="Back to ${getHistoryLabel(prevEntry)}">
        <span class="fp-back-arrow" aria-hidden="true">&larr;</span>
        <span class="fp-back-text">Back to ${getHistoryLabel(prevEntry)}</span>
      </button>`
    : '';

  const hasFormula = Boolean(typeof formulaHtml === 'string' && formulaHtml.trim());
  const isConcept = Boolean(part && (part.badge === 'CONCEPT' || !hasFormula));
  const badgeText = (part && part.badge) ? part.badge : (isConcept ? 'CONCEPT' : 'FORMULA');
  const formulaCardHtml = hasFormula
    ? `<div class="formula-card" id="formulaCard" style="--accent:${accent}">
        <span class="math-expr">${formulaHtml}</span>
      </div>`
    : '';

  formulaPane.innerHTML = `
    ${backBtnHtml}
    <div class="fp-header">
      <div class="fp-header-top">
        <span class="fp-tag" style="background:${accent}">${badgeText}</span>
        ${stdToggleHtml}
      </div>
      <h2 class="fp-title">${titleText}</h2>
    </div>
    ${formulaCardHtml}
    <p class="fp-desc">${formatInlineMath(descText)}</p>
    ${termsHtml}
  `;

  const backBtn = document.getElementById('btnFormulaBack');
  if (backBtn) {
    backBtn.addEventListener('click', goBackWhere);
  }

  formulaPane.querySelectorAll('[data-fp-std]').forEach((btn) => {
    btn.addEventListener('click', () => setFormulaStd(btn.dataset.fpStd, true));
  });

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
      selectPart(targetId, { fromWhere: true });
    });
  });

  if (formulaPane) formulaPane.scrollTop = 0;
  fitFormulaExpr();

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
/* === SANITIZE_2D_CTX_START === */
function sanitize2DContextBar(gear, part) {
  if (!contextBar || isPart3D(gear, part)) return;
  const html = contextBar.innerHTML || '';
  if (!/data-preset=|data-wang-preset=|3\/4 View/i.test(html)) return;

  const pBtns = contextBar.querySelectorAll ? contextBar.querySelectorAll('[data-preset], [data-wang-preset]') : [];
  if (pBtns && pBtns.length) {
    const groups = new Set();
    pBtns.forEach((b) => {
      const grp = b.closest ? b.closest('.seg-group') : b.parentElement;
      if (grp) groups.add(grp);
    });
    groups.forEach((g) => {
      if (g.parentElement && typeof g.parentElement.removeChild === 'function') g.parentElement.removeChild(g);
      else g.style.display = 'none';
    });
    const remaining = contextBar.querySelectorAll('button, input, select');
    if (!remaining || !remaining.length) {
      contextBar.innerHTML = '';
      contextBar.classList.add('is-hidden');
    }
    return;
  }

  let cleaned = html.replace(
    /<div\b[^>]*class="[^"]*\bseg-group\b[^"]*"[^>]*>(?:(?!<\/div>|<div\b)[\s\S])*?(?:data-preset=|data-wang-preset=|3\/4 View)(?:(?!<\/div>)[\s\S])*?<\/div>/gi,
    ''
  );
  cleaned = cleaned.replace(/<button\b[^>]*?(?:data-preset=|data-wang-preset=)[^>]*>[\s\S]*?<\/button>/gi, '');
  if (!/<(?:button|input|select)\b/i.test(cleaned)) {
    contextBar.innerHTML = '';
    contextBar.classList.add('is-hidden');
  } else {
    contextBar.innerHTML = cleaned;
  }
}
/* === SANITIZE_2D_CTX_END === */

/* === MULTI_DEVICE_UI_JS_START === */
let mobileCtxExpanded = false;
let lastCtxScopeKey = '';
let isEnhancingCtxBar = false;

function syncGearTabLabels() {
  if (typeof gearTypeGroup === 'undefined' || !gearTypeGroup) return;
  const compact = window.innerWidth <= 720;
  Array.from(gearTypeGroup.children || []).forEach((btn) => {
    if (!btn || !btn.dataset) return;
    if (compact && btn.dataset.shortName) btn.textContent = btn.dataset.shortName;
    else if (!compact && btn.dataset.fullName) btn.textContent = btn.dataset.fullName;
  });
}

function inferCtxFieldLabel(el) {
  if (!el || !el.classList) return '';
  if (el.classList.contains('ctx-slider-panel')) return 'ADJUST';
  if (el.classList.contains('flat-btn')) {
    return el.dataset && el.dataset.finset ? 'DETAIL' : 'OPTION';
  }
  if (el.querySelector && el.querySelector('.pa-toggle-label')) return '';
  const has = (sel) => Boolean(el.querySelector && el.querySelector(sel));
  if (has('[data-preset], [data-wang-preset]')) return 'VIEW';
  if (has('[data-bfade], [data-psmode], [data-wt], [data-pd-mode], [data-pd-view], [data-wview]')) return 'STYLE';
  if (has('[data-bsigma], [data-bphi], [data-pa], [data-alpha]')) return 'ANGLE';
  if (has('[data-spur-exp], [data-hel-exp], [data-worm-exp], [data-pexp], [data-bexp]')) return 'LAYOUT';
  if (has('[data-pmode], [data-mode]')) return 'MODE';
  if (has('[data-pcount]')) return 'PLANETS';
  if (has('[data-worm-ov-nw], [data-wstarts]')) return 'STARTS';
  if (has('[data-fsev]')) return 'STAGE';
  if (has('[data-step], [data-orb]')) return 'STEP';
  const aria = el.getAttribute ? (el.getAttribute('aria-label') || '').trim() : '';
  if (aria) {
    const first = aria.split(/\s+/)[0].replace(/[^A-Za-z0-9]/g, '');
    if (first && first.length <= 9) return first.toUpperCase();
  }
  return 'CONTROLS';
}

function enhanceContextBarUI(gear, part) {
  if (typeof contextBar === 'undefined' || !contextBar || isEnhancingCtxBar) return;
  if (contextBar.classList.contains('is-hidden')) {
    contextBar.classList.remove('ctx-expanded');
    return;
  }

  const gId = (gear && gear.id) || (typeof activeGearId !== 'undefined' ? activeGearId : '');
  const pId = (part && part.id) || (typeof selectedId !== 'undefined' ? (selectedId || '') : '');
  const scopeKey = `${gId}:${pId}`;
  if (scopeKey !== lastCtxScopeKey) {
    lastCtxScopeKey = scopeKey;
    mobileCtxExpanded = false;
  }

  if (contextBar.querySelector && contextBar.querySelector('.ctx-field')) {
    contextBar.classList.toggle('ctx-expanded', mobileCtxExpanded);
    return;
  }

  isEnhancingCtxBar = true;
  try {
    let cluster = contextBar.querySelector ? contextBar.querySelector('.ctx-cluster') : null;
    if (!cluster) {
      const direct = Array.from(contextBar.children || []).filter(
        (el) => el && el.classList && (el.classList.contains('seg-group') || el.classList.contains('ctx-slider-panel') || el.classList.contains('flat-btn'))
      );
      if (!direct.length) return;
      cluster = document.createElement('div');
      cluster.className = 'ctx-cluster';
      direct.forEach((el) => cluster.appendChild(el));
      contextBar.appendChild(cluster);
    }

    const controls = Array.from(cluster.children || []).filter(
      (el) => el && el.classList && (el.classList.contains('seg-group') || el.classList.contains('ctx-slider-panel') || el.classList.contains('flat-btn'))
    );
    if (!controls.length) return;

    const extraCount = Math.max(0, controls.length - 1);
    const createdFields = [];

    controls.forEach((ctrl, idx) => {
      const field = document.createElement('div');
      field.className = idx === 0 ? 'ctx-field ctx-primary' : 'ctx-field ctx-secondary';
      const labelText = inferCtxFieldLabel(ctrl);

      if (labelText || (idx === 0 && extraCount > 0)) {
        const head = document.createElement('div');
        head.className = 'ctx-field-head';

        const lbl = document.createElement('span');
        lbl.className = 'ctx-field-label';
        lbl.textContent = labelText;
        head.appendChild(lbl);

        if (idx === 0 && extraCount > 0) {
          const moreBtn = document.createElement('button');
          moreBtn.type = 'button';
          moreBtn.className = `ctx-more-btn${mobileCtxExpanded ? ' is-open' : ''}`;
          const syncBtn = () => {
            moreBtn.classList.toggle('is-open', mobileCtxExpanded);
            moreBtn.setAttribute('aria-expanded', mobileCtxExpanded ? 'true' : 'false');
            moreBtn.textContent = mobileCtxExpanded ? 'Less \u25B4' : `More (${extraCount}) \u25BE`;
          };
          syncBtn();
          moreBtn.addEventListener('click', () => {
            mobileCtxExpanded = !mobileCtxExpanded;
            contextBar.classList.toggle('ctx-expanded', mobileCtxExpanded);
            syncBtn();
          });
          head.appendChild(moreBtn);
        }

        field.appendChild(head);
      }

      cluster.insertBefore(field, ctrl);
      field.appendChild(ctrl);
      createdFields.push(field);
    });

    contextBar.classList.toggle('ctx-expanded', mobileCtxExpanded && createdFields.length > 1);
  } finally {
    isEnhancingCtxBar = false;
  }
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('resize', syncGearTabLabels);
}

if (typeof MutationObserver !== 'undefined' && typeof contextBar !== 'undefined' && contextBar) {
  const ctxUiObserver = new MutationObserver(() => {
    if (isEnhancingCtxBar || contextBar.classList.contains('is-hidden')) return;
    if (contextBar.querySelector && contextBar.querySelector('.ctx-field')) return;
    const g = typeof getActiveGear === 'function' ? getActiveGear() : null;
    const p = g && typeof selectedId !== 'undefined' && selectedId ? g.parts.find((x) => x.id === selectedId) : null;
    if (typeof sanitize2DContextBar === 'function') sanitize2DContextBar(g, p);
    enhanceContextBarUI(g, p);
  });
  ctxUiObserver.observe(contextBar, { childList: true });
}
/* === MULTI_DEVICE_UI_JS_END === */

function _renderContextBarRaw(part) {
  contextBar.innerHTML = '';
  const activeGear = getActiveGear();
  if (activeGear && typeof activeGear.renderContextBar === 'function') {
    if (activeGear.renderContextBar(part, contextBar, syncPartViewport)) return;
  }
  if (!part && !isPart3D(activeGear, null)) {
    contextBar.classList.add('is-hidden');
    return;
  }

  if (part && part.id === 'backlash') {
    contextBar.classList.remove('is-hidden');
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <div class="seg-group">
          <button type="button" class="seg-btn ${backlashAutoRock ? 'active' : ''}" id="btnRockAuto">Auto Rock</button>
          <button type="button" class="seg-btn ${!backlashAutoRock ? 'active' : ''}" id="btnRockFreeze">Freeze Gap</button>
        </div>
      </div>
    `;
    document.getElementById('btnRockAuto').addEventListener('click', () => { backlashAutoRock = true; renderContextBar(part); });
    document.getElementById('btnRockFreeze').addEventListener('click', () => { backlashAutoRock = false; renderContextBar(part); });
    return;
  }

  if (part && part.id === 'pitchPoint') {
    contextBar.classList.remove('is-hidden');
    contextBar.innerHTML = `
      <div class="ctx-cluster">
        <button type="button" class="flat-btn ${showFrictionRollers ? 'is-active' : ''}" id="btnRollers">
          Friction Rollers: ${showFrictionRollers ? 'ON' : 'OFF'}
        </button>
      </div>
    `;
    document.getElementById('btnRollers').addEventListener('click', () => { showFrictionRollers = !showFrictionRollers; renderContextBar(part); });
    return;
  }

  if (part && part.id === 'pressureAngle') {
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

  if (part && part.id === 'profileShift') {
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

  if (part && part.id === 'operatingPressureAngle') {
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

  if (isPart3D(activeGear, part)) {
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

/* === WRAP_RCB_START === */
function renderContextBar(part) {
  _renderContextBarRaw(part);
  const g = typeof getActiveGear === 'function' ? getActiveGear() : null;
  sanitize2DContextBar(g, part);
  if (typeof enhanceContextBarUI === 'function') enhanceContextBarUI(g, part);
}
/* === WRAP_RCB_END === */

function selectPart(id, opts = {}) {
  const { recordHistory = true, fromWhere = false, preserveWhere = false, skipScroll = false, instantCam = false, initialDimMode = null } = opts;
  viewModeOverride = initialDimMode === '2d' || initialDimMode === '3d' ? initialDimMode : null;
  const gear = getActiveGear();
  const nextId = id || null;

  if (fromWhere && nextId !== selectedId) {
    pushWhereBack(activeGearId, selectedId);
  } else if (!preserveWhere) {
    clearWhereBack();
  }

  if (recordHistory && nextId !== selectedId) {
    pushNavHistory(activeGearId, selectedId);
  }

  selectedId = nextId;
  const part = selectedId && gear ? gear.parts.find((p) => p.id === selectedId) : null;
  const is3D = isPart3D(gear, part);
  const isStackedLayout = window.innerWidth <= 1080;

  if (selectedId && !sidebarBtns.has(selectedId)) {
    sidebarScope = 'all';
    searchInput.value = '';
    buildSidebar();
  }

  if (!part || part.id !== 'pressureAngle') activeAlphaDeg = formulaStd === '14_5' ? 14.5 : 20;

  canvas2d.classList.toggle('is-hidden', is3D);
  canvas3d.classList.toggle('is-hidden', !is3D);

  sidebarBtns.forEach((btn, key) => {
    const active = key === selectedId;
    btn.classList.toggle('active', active);
    if (active && !isStackedLayout && !skipScroll) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (!is3D) {
    const nextCam = (part && part.cam) || (gear && gear.overview && gear.overview.defaultCam) || { x: 0, y: -64, z: 0.90 };
    targetCam.x = nextCam.x;
    targetCam.y = nextCam.y;
    targetCam.z = nextCam.z;
  } else {
    const preset = (part && part.preset3d) || (gear && gear.overview && gear.overview.preset3d) || 'threeQuarter';
    activePreset3D = preset;
    targetYaw3D = PRESETS_3D[preset].yaw;
    targetPitch3D = PRESETS_3D[preset].pitch;
  }

  if (typeof resetDiagramZoom === 'function') resetDiagramZoom(instantCam);

  if (instantCam) {
    cam.x = targetCam.x;
    cam.y = targetCam.y;
    cam.z = targetCam.z;
    yaw3D = targetYaw3D;
    pitch3D = targetPitch3D;
  }

  renderFormulaPane(part, !instantCam);
  renderContextBar(part);
  syncPlaybackBar(gear, part);
  saveAppState();

  if (isStackedLayout && !skipScroll) {
    if (document.activeElement === searchInput) searchInput.blur();
    const rect = canvasStage.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      canvasStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (typeof updateDimModeToggle === 'function') updateDimModeToggle();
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
    animPhase += 48 * speedMult * dt;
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

  if (typeof viewZoom !== 'undefined') {
    viewZoom += (targetZoom - viewZoom) * k;
    if (Math.abs(targetZoom - viewZoom) < 0.001) viewZoom = targetZoom;
    viewPanX += (targetPanX - viewPanX) * k;
    viewPanY += (targetPanY - viewPanY) * k;
    if (Math.abs(targetPanX - viewPanX) < 0.1) viewPanX = targetPanX;
    if (Math.abs(targetPanY - viewPanY) < 0.1) viewPanY = targetPanY;
  }

  if (gear) {
    const use3D = isPart3D(gear, part);
    const activeCtx = use3D ? ctx3d : ctx2d;
    const zoomed = typeof viewZoom !== 'undefined' && (Math.abs(viewZoom - 1) > 0.001 || Math.abs(viewPanX) > 0.5 || Math.abs(viewPanY) > 0.5);
    activeCtx.save();
    activeCtx.scale(dpr, dpr);
    activeCtx.fillStyle = '#FFFFFF';
    activeCtx.fillRect(0, 0, viewW, viewH);
    if (zoomed) {
      activeCtx.translate(viewW * 0.5 + viewPanX, viewH * 0.5 + viewPanY);
      activeCtx.scale(viewZoom, viewZoom);
      activeCtx.translate(-viewW * 0.5, -viewH * 0.5);
    }
    const prevClearRect = activeCtx.clearRect;
    if (zoomed) activeCtx.clearRect = () => {};
    try {
      if (use3D) gear.render3D(part);
      else gear.render2D(part);
    } finally {
      if (zoomed) activeCtx.clearRect = prevClearRect;
      activeCtx.restore();
    }
  }

  requestAnimationFrame(tick);
}

// Mobile single-pill speed cycler synced with desktop speedGroup
function syncSpeedCycleLabel() {
  if (!btnSpeedCycle || !speedGroup) return;
  const active = speedGroup.querySelector('.seg-btn.active');
  if (active) btnSpeedCycle.textContent = active.textContent.trim();
}
if (speedGroup) {
  speedGroup.addEventListener('click', () => setTimeout(syncSpeedCycleLabel, 0));
}
if (btnSpeedCycle && speedGroup) {
  btnSpeedCycle.addEventListener('click', () => {
    const btns = Array.from(speedGroup.querySelectorAll('.seg-btn'));
    if (!btns.length) return;
    const idx = btns.findIndex((b) => b.classList.contains('active'));
    const next = btns[(idx + 1) % btns.length];
    if (next) {
      next.click();
      syncSpeedCycleLabel();
    }
  });
  syncSpeedCycleLabel();
}

// Initialize Application
const appVersionEl = document.getElementById('appVersion');
if (appVersionEl && window.APP_VERSION) {
  appVersionEl.textContent = window.APP_VERSION;
}

const restored = loadSavedAppState();
if (restored.gearId) activeGearId = restored.gearId;
if (restored.formulaStd) formulaStd = restored.formulaStd;
if (restored.sidebarScope) sidebarScope = restored.sidebarScope;

buildGearSwitcher();
buildSidebar();
/* === MODE_PERSIST_BOOT_START === */
if (typeof restored.showLabels === 'boolean' && typeof showLabels !== 'undefined') {
  showLabels = restored.showLabels;
  if (typeof syncLabelsButton === 'function') syncLabelsButton();
}
selectPart(restored.partId, {
  recordHistory: false,
  skipScroll: true,
  instantCam: true,
  initialDimMode: restored.dimMode || null,
});
if (restored.ctxState) {
  const _bootGear = getActiveGear();
  const _bootPart = selectedId && _bootGear ? _bootGear.parts.find((p) => p.id === selectedId) : null;
  restoreContextModeState(restored.ctxState, _bootGear, _bootPart);
  saveAppState();
}
/* === MODE_PERSIST_BOOT_END === */
updatePlayButton();
updateScrubberUI();
requestAnimationFrame(tick);

window.addEventListener('resize', fitFormulaExpr);

if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => { if (typeof fitFormulaExpr === 'function') fitFormulaExpr(); });
}

function updateDimModeToggle(explicitPart) {
  const el = document.getElementById('dimModeToggle');
  if (!el) return;
  const gear = typeof getActiveGear === 'function' ? getActiveGear() : null;
  const part = explicitPart !== undefined ? explicitPart : (gear && typeof selectedId !== 'undefined' && selectedId ? gear.parts.find((p) => p.id === selectedId) : null);
  const isOverviewDual = Boolean(!part && gear && typeof gear.render3D === 'function' && typeof gear.render2D === 'function');
  const show = Boolean(isOverviewDual || (part && part.dualView));
  el.classList.toggle('is-hidden', !show);
  if (show) {
    const mode = isPart3D(gear, part) ? '3d' : '2d';
    el.querySelectorAll('[data-dim-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.dimMode === mode);
    });
  }
}

(function bindDimModeToggle() {
  const el = document.getElementById('dimModeToggle');
  if (!el) return;
  el.querySelectorAll('[data-dim-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.dimMode;
      if (m !== '2d' && m !== '3d') return;
      viewModeOverride = m;
      const gear = typeof getActiveGear === 'function' ? getActiveGear() : null;
      const part = (gear && typeof selectedId !== 'undefined' && selectedId ? gear.parts.find((p) => p.id === selectedId) : null);
      if (typeof resetDiagramZoom === 'function') resetDiagramZoom(false);
      if (typeof syncPartViewport === 'function') syncPartViewport(part, m === '3d');
      if (typeof sanitize2DContextBar === 'function') sanitize2DContextBar(gear, part);
      if (typeof enhanceContextBarUI === 'function') enhanceContextBarUI(gear, part);
      updateDimModeToggle(part);
      if (typeof saveAppState === 'function') saveAppState(); // MODE_PERSIST
    });
  });
})();

// === DIAGRAM_ZOOM_CTRL_START ===
function clampDiagramPan(px, py, z) {
  const maxX = Math.max(0, (z - 1) * viewW * 0.55 + (z > 1.02 ? 48 : 0));
  const maxY = Math.max(0, (z - 1) * viewH * 0.55 + (z > 1.02 ? 48 : 0));
  return {
    x: Math.max(-maxX, Math.min(maxX, px)),
    y: Math.max(-maxY, Math.min(maxY, py)),
  };
}

function syncZoomUI() {
  const btnReset = document.getElementById('btnZoomReset');
  const btnIn = document.getElementById('btnZoomIn');
  const btnOut = document.getElementById('btnZoomOut');
  if (btnReset) btnReset.textContent = `${Math.round(targetZoom * 100)}%`;
  if (btnIn) btnIn.disabled = targetZoom >= VIEW_ZOOM_MAX - 0.01;
  if (btnOut) btnOut.disabled = targetZoom <= VIEW_ZOOM_MIN + 0.01;
  if (typeof canvas2d !== 'undefined' && canvas2d && canvas2d.classList) {
    canvas2d.classList.toggle('is-zoomed', targetZoom > 1.02);
  }
}

function setDiagramZoom(nextZoom, anchorClientX, anchorClientY, targetCanvas) {
  const clamped = Math.max(VIEW_ZOOM_MIN, Math.min(VIEW_ZOOM_MAX, Math.round(nextZoom * 100) / 100));
  const prev = targetZoom || 1;
  if (clamped <= 1.01) {
    targetZoom = clamped;
    targetPanX = 0;
    targetPanY = 0;
    syncZoomUI();
    return;
  }

  let nx = targetPanX;
  let ny = targetPanY;
  if (typeof anchorClientX === 'number' && typeof anchorClientY === 'number' && targetCanvas) {
    const rect = targetCanvas.getBoundingClientRect();
    const ox = anchorClientX - rect.left - rect.width * 0.5;
    const oy = anchorClientY - rect.top - rect.height * 0.5;
    const ratio = clamped / prev;
    nx = ox - (ox - targetPanX) * ratio;
    ny = oy - (oy - targetPanY) * ratio;
  } else {
    const ratio = clamped / prev;
    nx = targetPanX * ratio;
    ny = targetPanY * ratio;
  }
  targetZoom = clamped;
  const c = clampDiagramPan(nx, ny, clamped);
  targetPanX = c.x;
  targetPanY = c.y;
  syncZoomUI();
}

function resetDiagramZoom(instant = false) {
  targetZoom = 1.0;
  targetPanX = 0;
  targetPanY = 0;
  if (instant) {
    viewZoom = 1.0;
    viewPanX = 0;
    viewPanY = 0;
  }
  syncZoomUI();
}

function resetActive3DPreset() {
  const gear = typeof getActiveGear === 'function' ? getActiveGear() : null;
  const part = gear && typeof selectedId !== 'undefined' && selectedId
    ? gear.parts.find((p) => p.id === selectedId)
    : null;
  const preset = (part && part.preset3d) || (gear && gear.overview && gear.overview.preset3d) || 'threeQuarter';
  if (typeof PRESETS_3D !== 'undefined' && PRESETS_3D[preset]) {
    activePreset3D = preset;
    targetYaw3D = PRESETS_3D[preset].yaw;
    targetPitch3D = PRESETS_3D[preset].pitch;
  }
}

(function initDiagramZoom() {
  const btnIn = document.getElementById('btnZoomIn');
  const btnOut = document.getElementById('btnZoomOut');
  const btnReset = document.getElementById('btnZoomReset');

  if (btnIn) btnIn.addEventListener('click', () => setDiagramZoom(targetZoom + 0.25));
  if (btnOut) btnOut.addEventListener('click', () => setDiagramZoom(targetZoom - 0.25));
  if (btnReset) btnReset.addEventListener('click', () => resetDiagramZoom(false));

  // Mouse wheel zoom on both 2D & 3D canvases (anchored at cursor)
  [canvas2d, canvas3d].forEach((cvs) => {
    if (!cvs) return;
    cvs.addEventListener('wheel', (e) => {
      e.preventDefault();
      const step = e.deltaY < 0 ? 1.14 : (1 / 1.14);
      setDiagramZoom(targetZoom * step, e.clientX, e.clientY, cvs);
    }, { passive: false });

    cvs.addEventListener('dblclick', (e) => {
      e.preventDefault();
      if (Math.abs(targetZoom - 1) > 0.02 || Math.abs(targetPanX) > 2 || Math.abs(targetPanY) > 2) {
        resetDiagramZoom(false);
      } else if (cvs === canvas3d) {
        resetActive3DPreset();
      }
    });
  });

  // 2D Drag-to-Pan when zoomed in (> 102%)
  if (canvas2d) {
    let panPointerId = null;
    let panStartX = 0;
    let panStartY = 0;
    let panOriginX = 0;
    let panOriginY = 0;

    canvas2d.addEventListener('pointerdown', (e) => {
      if (targetZoom <= 1.02) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (panPointerId !== null) return;
      panPointerId = e.pointerId;
      panStartX = e.clientX;
      panStartY = e.clientY;
      panOriginX = targetPanX;
      panOriginY = targetPanY;
      canvas2d.classList.add('is-panning');
      try { canvas2d.setPointerCapture(e.pointerId); } catch (_) {}
    });

    canvas2d.addEventListener('pointermove', (e) => {
      if (panPointerId === null || e.pointerId !== panPointerId) return;
      const c = clampDiagramPan(panOriginX + (e.clientX - panStartX), panOriginY + (e.clientY - panStartY), targetZoom);
      targetPanX = c.x;
      targetPanY = c.y;
    });

    const stopPan = (e) => {
      if (e && panPointerId !== null && typeof e.pointerId === 'number' && e.pointerId !== panPointerId) return;
      panPointerId = null;
      canvas2d.classList.remove('is-panning');
    };
    canvas2d.addEventListener('pointerup', stopPan);
    canvas2d.addEventListener('pointercancel', stopPan);
    canvas2d.addEventListener('lostpointercapture', () => stopPan());
  }

  // Unified 2-finger pinch-to-zoom + double-tap reset on both 2D & 3D touch canvases
  [canvas2d, canvas3d].forEach((cvs) => {
    if (!cvs) return;
    let pinchStartDist = 0;
    let pinchStartZ = 1;
    let pinchStartPanX = 0;
    let pinchStartPanY = 0;
    let pinchStartMidX = 0;
    let pinchStartMidY = 0;
    let lastTapMs = 0;

    const getDist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

    cvs.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        if (cvs === canvas3d && typeof endOrbit === 'function') endOrbit();
        pinchStartDist = getDist(e.touches) || 1;
        pinchStartZ = targetZoom;
        pinchStartPanX = targetPanX;
        pinchStartPanY = targetPanY;
        pinchStartMidX = (e.touches[0].clientX + e.touches[1].clientX) * 0.5;
        pinchStartMidY = (e.touches[0].clientY + e.touches[1].clientY) * 0.5;
        lastTapMs = 0;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapMs < 300) {
          if (Math.abs(targetZoom - 1) > 0.02 || Math.abs(targetPanX) > 2 || Math.abs(targetPanY) > 2) {
            resetDiagramZoom(false);
          } else if (cvs === canvas3d) {
            resetActive3DPreset();
          }
          lastTapMs = 0;
        } else {
          lastTapMs = now;
        }
      }
    }, { passive: true });

    cvs.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dist = getDist(e.touches);
        const midX = (e.touches[0].clientX + e.touches[1].clientX) * 0.5;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) * 0.5;
        const nextZ = Math.max(VIEW_ZOOM_MIN, Math.min(VIEW_ZOOM_MAX, Math.round((pinchStartZ * (dist / pinchStartDist)) * 100) / 100));
        targetZoom = nextZ;
        if (nextZ <= 1.01) {
          targetPanX = 0;
          targetPanY = 0;
        } else {
          const rect = cvs.getBoundingClientRect();
          const ox = pinchStartMidX - rect.left - rect.width * 0.5;
          const oy = pinchStartMidY - rect.top - rect.height * 0.5;
          const ratio = nextZ / pinchStartZ;
          const nx = ox - (ox - pinchStartPanX) * ratio + (midX - pinchStartMidX);
          const ny = oy - (oy - pinchStartPanY) * ratio + (midY - pinchStartMidY);
          const c = clampDiagramPan(nx, ny, nextZ);
          targetPanX = c.x;
          targetPanY = c.y;
        }
        syncZoomUI();
      }
    }, { passive: false });

    cvs.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) pinchStartDist = 0;
    }, { passive: true });
  });

  // Keyboard shortcuts (+ / - / 0) when not focused inside an input
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (formulaModal && !formulaModal.classList.contains('is-hidden')) return;
    if (e.key === '+' || e.key === '=') { e.preventDefault(); setDiagramZoom(targetZoom + 0.25); }
    else if (e.key === '-') { e.preventDefault(); setDiagramZoom(targetZoom - 0.25); }
    else if (e.key === '0') { e.preventDefault(); resetDiagramZoom(false); }
  });

  syncZoomUI();
})();
// === DIAGRAM_ZOOM_CTRL_END ===
