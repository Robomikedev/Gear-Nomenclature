'use strict';

// =============================================================================
// SHARED APPLICATION STATE & VIEWPORT REFERENCES
// =============================================================================
const canvasStage = document.getElementById('canvasStage');
const canvasViewport = document.getElementById('canvasViewport') || canvasStage;
const canvas2d = document.getElementById('canvas2d');
const ctx2d = canvas2d.getContext('2d');
const canvas3d = document.getElementById('canvas3d');
const ctx3d = canvas3d.getContext('2d');
const contextBar = document.getElementById('contextBar');
const playbackBar = document.getElementById('playbackBar');
const btnSpeedCycle = document.getElementById('btnSpeedCycle');
const formulaPane = document.getElementById('formulaPane');
const gearTypeGroup = document.getElementById('gearTypeGroup');
const sidebarList = document.getElementById('sidebarList');
const emptySearch = document.getElementById('emptySearch');
const searchInput = document.getElementById('searchInput');
const btnOverview = document.getElementById('btnOverview');
const btnPlayPause = document.getElementById('btnPlayPause');
const speedGroup = document.getElementById('speedGroup');
const btnStepBack = document.getElementById('btnStepBack');
const btnStepFwd = document.getElementById('btnStepFwd');
const phaseSlider = document.getElementById('phaseSlider');
const angleReadout = document.getElementById('angleReadout');
const btnToggleNames = document.getElementById('btnToggleNames');
const btnFormulaTable = document.getElementById('btnFormulaTable');
const sidebarFilterBar = document.getElementById('sidebarFilterBar');
const btnScopeCore = document.getElementById('btnScopeCore');
const btnScopeAll = document.getElementById('btnScopeAll');
const formulaModal = document.getElementById('formulaModal');
const formulaModalTitle = document.getElementById('formulaModalTitle');
const formulaModalBody = document.getElementById('formulaModalBody');
const btnModalCore = document.getElementById('btnModalCore');
const btnModalAll = document.getElementById('btnModalAll');
const btnCloseModal = document.getElementById('btnCloseModal');
const modalStdGroup = document.getElementById('modalStdGroup');
const btnModalStd20 = document.getElementById('btnModalStd20');
const btnModalStd145 = document.getElementById('btnModalStd145');

let activeGearId = 'spur';
let selectedId = null;
let sidebarScope = 'core';
let modalScope = 'core';
let formulaStd = '20_25';
let isPlaying = true;
let speedMult = 0.5;
let animPhase = 0;        // 0..360 degrees
let showLabels = true;
let lastTs = 0;

// 2D Camera
const cam = { x: 0, y: -64, z: 0.90 };
const targetCam = { x: 0, y: -64, z: 0.90 };

// Universal Diagram Zoom & Pan (2D + 3D)
const VIEW_ZOOM_MIN = 0.6;
const VIEW_ZOOM_MAX = 3.0;
let viewZoom = 1.0;
let targetZoom = 1.0;
let viewPanX = 0;
let viewPanY = 0;
let targetPanX = 0;
let targetPanY = 0;

// Contextual Part Controls State
let activeAlphaDeg = 14.5;
let backlashAutoRock = true;
let showFrictionRollers = true;
let profileShiftX = 0.25;   // -0.4 to +0.6
let centerSpreadPct = 2.0;  // 0% to +4%

// 3D Strict Orthographic Camera Presets
const PRESETS_3D = {
  threeQuarter: { yaw: -0.66,        pitch: 0.42 },
  front:        { yaw: 0,            pitch: 0 },
  side:         { yaw: -Math.PI / 2, pitch: 0 },
  top:          { yaw: 0,            pitch: Math.PI / 2 },
};
let yaw3D = PRESETS_3D.threeQuarter.yaw;
let pitch3D = PRESETS_3D.threeQuarter.pitch;
let targetYaw3D = PRESETS_3D.threeQuarter.yaw;
let targetPitch3D = PRESETS_3D.threeQuarter.pitch;
let activePreset3D = 'threeQuarter';
let isOrbiting3D = false;
let orbitStart = { x: 0, y: 0, yaw: 0, pitch: 0 };

const sidebarBtns = new Map();
const navHistory = [];
const whereBackStack = [];

// =============================================================================
// HIGH-DPI RESPONSIVE CANVAS SIZING
// =============================================================================
let viewW = 800;
let viewH = 500;
let dpr = 1;

function resizeCanvases() {
  const rect = canvasViewport.getBoundingClientRect();
  dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
  viewW = Math.max(120, Math.round(rect.width));
  viewH = Math.max(120, Math.round(rect.height));
  canvas2d.width = Math.floor(viewW * dpr);
  canvas2d.height = Math.floor(viewH * dpr);
  canvas3d.width = Math.floor(viewW * dpr);
  canvas3d.height = Math.floor(viewH * dpr);
}

if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(resizeCanvases).observe(canvasViewport);
}
window.addEventListener('resize', resizeCanvases);
window.addEventListener('orientationchange', () => setTimeout(resizeCanvases, 120));
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', resizeCanvases);
}
resizeCanvases();

const msqrt = (inner) => `<span class="msqrt"><span class="msqrt-rad" aria-hidden="true">&radic;</span><span class="msqrt-body">${inner}</span></span>`;
