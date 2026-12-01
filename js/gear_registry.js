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
