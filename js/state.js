'use strict';

// 4. APPLICATION STATE (ZERO KEYBOARD SHORTCUTS, PURE MOUSE/TOUCH)
// =======================================================================
const canvasStage = document.getElementById('canvasStage');
const canvas2d = document.getElementById('canvas2d');
const ctx2d = canvas2d.getContext('2d');
const canvas3d = document.getElementById('canvas3d');
const ctx3d = canvas3d.getContext('2d');
const contextBar = document.getElementById('contextBar');
const canvasFormulaCard = document.getElementById('canvasFormulaCard');
const formulaDock = document.getElementById('formulaDock');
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
const btnToggleFormula = document.getElementById('btnToggleFormula');
const btnToggleNames = document.getElementById('btnToggleNames');

let selectedId = null;
let isPlaying = true;
let speedMult = 0.5;
let animPhase = 0;        // 0..360 degrees
let showFormulaCard = true;
let showLabels = true;
let lastTs = 0;

// 2D Camera
const cam = { x: 0, y: -64, z: 0.90 };
const targetCam = { x: 0, y: -64, z: 0.90 };

// Contextual Part Controls State
let activeAlphaDeg = 20;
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

// =======================================================================
// 5. HIGH-DPI RESPONSIVE CANVAS SIZING
// =======================================================================
let viewW = 800;
let viewH = 500;
let dpr = 1;

function resizeCanvases() {
  const rect = canvasStage.getBoundingClientRect();
  dpr = Math.max(window.devicePixelRatio || 1, 1);
  viewW = Math.max(120, rect.width);
  viewH = Math.max(120, rect.height);
  canvas2d.width = Math.floor(viewW * dpr);
  canvas2d.height = Math.floor(viewH * dpr);
  canvas3d.width = Math.floor(viewW * dpr);
  canvas3d.height = Math.floor(viewH * dpr);
}

if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(resizeCanvases).observe(canvasStage);
}
window.addEventListener('resize', resizeCanvases);
resizeCanvases();

// =======================================================================
