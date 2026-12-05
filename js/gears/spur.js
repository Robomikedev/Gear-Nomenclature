'use strict';

(() => {
  // ===========================================================================
  // 1. SPUR GEAR CATEGORIES & 53 NOMENCLATURE TERMS (T = NUMBER OF TEETH)
  // ===========================================================================
  const SPUR_CATEGORIES = [
    { id: 'circles', title: '1. Circles & Diameters', color: COL.blue },
    { id: 'depths',  title: '2. Radial Depths & Clearance', color: COL.orange },
    { id: 'pitch',   title: '3. Pitch, Sizing & Inspection', color: COL.emerald },
    { id: 'profile', title: '4. Tooth Profile & Modifications', color: COL.violet },
    { id: 'mesh',    title: '5. Meshing & Contact Geometry', color: COL.amber },
    { id: 'trains',  title: '6. Kinematics & Gear Trains', color: COL.blue },
    { id: 'spur3d',  title: '7. 3D Geometry & Flank Modifications', color: COL.violet },
    { id: 'forces',  title: '8. Tooth Forces (3D)', color: COL.orange },
    { id: 'failures', title: '9. Gear Failure Modes (3D)', color: COL.red },
  ];

  const SPUR_OVERVIEW = {
    badge: 'OVERVIEW · SPUR GEAR',
    title: 'Spur Gear Mesh Ratio',
    formula: `${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}`,
    takeaway: 'Two meshing spur gears roll against each other along their pitch circles without slipping. Because their rims move at the same speed, the smaller gear spins faster in direct proportion to the ratio of their diameters or tooth counts.',
    terms: [ { sym: '&omega;<sub>1</sub>, &omega;<sub>2</sub>', def: 'Angular speeds of driving and driven gears', ref: 'speedRatio' }, { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch circle diameters of driving and driven gears', ref: 'pitchDia' }, { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on driving and driven gears', ref: 'numTeeth' } ],
    defaultCam: { x: 0, y: -64, z: 0.90 },
    preset3d: 'threeQuarter',
    spin3d: true,
  };

  const SPUR_PARTS = [
    // -------------------------------------------------------------------------
    // 1. CIRCLES & DIAMETERS
    // -------------------------------------------------------------------------
    {
      id: 'tipCircle', cat: 'circles', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'r<sub>a</sub>', name: 'Tip Circle',
      takeaway: 'The outermost circle that touches the top edge of every gear tooth. It is also called the addendum circle.',
      terms: [ { sym: 'r<sub>a</sub>', def: 'Tip circle (addendum) radius' }, { sym: 'r', def: 'Pitch circle radius', ref: 'pitchCircle' }, { sym: 'a', def: 'Addendum', ref: 'addendum' } ],
      formula: `${mv('r<sub>a</sub>')}${mop('=')}${mv('r')}${mop('+')}${mv('a')}`,
      cam: { x: 0, y: -22, z: 1.02 },
    },
    {
      id: 'outsideDia', cat: 'circles', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'd<sub>a</sub>', name: 'Outside Diameter',
      takeaway: 'The full outer tip-to-tip diameter of the gear blank measured across the tooth crests. Standard full-depth gears use the same outside diameter proportion for both 14.5&deg; and 20&deg; pressure angles.',
      terms: [ { sym: 'd<sub>a</sub>', def: 'Outside (tip) diameter' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' }, { sym: 'a', def: 'Addendum', ref: 'addendum' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('d<sub>a</sub>')}${mop('=')}${mv('d')}${mop('+')}${mu('2')}${mv('a')}${mop('=')}${frac(`${mv('T')}${mop('+')}${mu('2')}`, mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: -22, z: 1.02 },
    },
    {
      id: 'pitchCircle', cat: 'circles', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'r', name: 'Pitch Circle',
      takeaway: 'The main reference circle used to size a gear. When two gears mesh, their pitch circles roll against each other like two smooth wheels without slipping.',
      terms: [ { sym: 'r', def: 'Pitch circle radius' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('r')}${mop('=')}${frac(mv('d'), mu('2'))}${mop('=')}${frac(mv('T'), `${mu('2')}${mv('P<sub>d</sub>')}`)}`,
      cam: { x: 0, y: -22, z: 1.05 },
    },
    {
      id: 'pitchDia', cat: 'circles', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'd', name: 'Pitch Circle Diameter',
      takeaway: 'The reference rolling diameter of the pitch circle, often shortened to PCD. It is the primary sizing dimension of a gear and is measured in inches when working with diametral pitch.',
      terms: [ { sym: 'd', def: 'Pitch circle diameter (in inches for P<sub>d</sub>)' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('d')}${mop('=')}${frac(mv('T'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: -22, z: 1.05 },
    },
    {
      id: 'intermeshingPitch', cat: 'circles', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'd<sub>w</sub>', name: 'Intermeshing Pitch Circle',
      takeaway: 'The actual rolling pitch circles of two gears while they are running together. If the shafts are moved slightly apart, these operating circles grow to stay touching at the pitch point.',
      terms: [ { sym: 'd<sub>w1</sub>', def: 'Operating pitch diameter of gear 1' }, { sym: 'a<sub>w</sub>', def: 'Operating center distance', ref: 'centerDistance' }, { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on mating gears', ref: 'numTeeth' } ],
      formula: `${mv('d<sub>w1</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('a<sub>w</sub>')}${mop('&middot;')}${mv('T<sub>1</sub>')}`, `${mv('T<sub>1</sub>')}${mop('+')}${mv('T<sub>2</sub>')}`)}`,
      cam: { x: 0, y: -128, z: 0.72 },
    },
    {
      id: 'baseCircle', cat: 'circles', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'r<sub>b</sub>', name: 'Base Circle',
      takeaway: 'The hidden construction circle inside the gear used to shape the curved sides of the teeth. Imagine unwinding a tight string from this circle to trace the tooth curve.',
      terms: [ { sym: 'r<sub>b</sub>', def: 'Base circle radius' }, { sym: 'r', def: 'Pitch circle radius', ref: 'pitchCircle' }, { sym: '&theta;<sub>p</sub>', def: 'Pressure angle', ref: 'pressureAngle' } ],
      formula: `${mv('r<sub>b</sub>')}${mop('=')}${mv('r')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`,
      cam: { x: 18, y: -96, z: 2.0 },
    },
    {
      id: 'baseDia', cat: 'circles', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'd<sub>b</sub>', name: 'Base Diameter',
      takeaway: 'The diameter of the smaller base circle from which the involute tooth curves are generated. It is always smaller than the pitch diameter and shrinks as the pressure angle increases.',
      terms: [ { sym: 'd<sub>b</sub>', def: 'Base circle diameter' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' }, { sym: '&theta;<sub>p</sub>', def: 'Pressure angle', ref: 'pressureAngle' } ],
      formula: `${mv('d<sub>b</sub>')}${mop('=')}${mv('d')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`,
      cam: { x: 0, y: -22, z: 1.05 },
    },
    {
      id: 'rootCircle', cat: 'circles', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'r<sub>f</sub>', name: 'Root Circle',
      takeaway: 'The innermost circle that runs along the bottom floor of all the spaces between teeth. It is also called the dedendum circle.',
      terms: [ { sym: 'r<sub>f</sub>', def: 'Root circle radius' }, { sym: 'r', def: 'Pitch circle radius', ref: 'pitchCircle' }, { sym: 'b', def: 'Dedendum', ref: 'dedendum' } ],
      formula: `${mv('r<sub>f</sub>')}${mop('=')}${mv('r')}${mop('&minus;')}${mv('b')}`,
      cam: { x: 0, y: -22, z: 1.05 },
    },
    {
      id: 'rootDia', cat: 'circles', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'd<sub>f</sub>', name: 'Root Diameter',
      takeaway: 'The inner diameter measured across the bottoms of opposite tooth spaces at the root circle. It defines the solid rim left beneath the gear teeth.',
      terms: [ { sym: 'd<sub>f</sub>', def: 'Root circle diameter' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' }, { sym: 'b', def: 'Dedendum', ref: 'dedendum' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('d<sub>f</sub>')}${mop('=')}${mv('d')}${mop('&minus;')}${mu('2')}${mv('b')}${mop('=')}${frac(`${mv('T')}${mop('&minus;')}${mu('2.5')}`, mv('P<sub>d</sub>'))}`,
      formula145: `${mv('d<sub>f</sub>')}${mop('=')}${mv('d')}${mop('&minus;')}${mu('2')}${mv('b')}${mop('=')}${frac(`${mv('T')}${mop('&minus;')}${mu('2.314')}`, mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: -22, z: 1.05 },
    },

    // -------------------------------------------------------------------------
    // 2. RADIAL DEPTHS & CLEARANCE
    // -------------------------------------------------------------------------
    {
      id: 'addendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'a', name: 'Addendum',
      takeaway: 'The radial height of a tooth extending outward above the pitch circle to the tip circle. Standard full-depth involute gears use the same addendum proportion for both 14.5&deg; and 20&deg; pressure angles.',
      terms: [ { sym: 'a', def: 'Addendum (tooth height above pitch circle)' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('a')}${mop('=')}${frac(mu('1'), mv('P<sub>d</sub>'))}`,
      cam: { x: 10, y: -136, z: 3.15 },
    },
    {
      id: 'dedendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'b', name: 'Dedendum',
      takeaway: 'The radial depth of the tooth space cut inward below the pitch circle to the root circle. Standard full-depth gears cut a deeper dedendum at 20&deg; than at 14.5&deg; to provide extra root clearance and fillet room.',
      takeaway145: 'The radial depth of the tooth space cut inward below the pitch circle to the root circle. Standard 14.5&deg; full-depth gears use a slightly shallower dedendum than 20&deg; gears.',
      terms: [ { sym: 'b', def: 'Dedendum (depth below pitch circle)' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('b')}${mop('=')}${frac(mu('1.25'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('b')}${mop('=')}${frac(mu('1.157'), mv('P<sub>d</sub>'))}`,
      cam: { x: 10, y: -118, z: 3.15 },
    },
    {
      id: 'wholeDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'h', name: 'Whole Depth',
      takeaway: 'The total radial height of a tooth measured from the root circle to the tip circle. Standard 20&deg; full-depth teeth are slightly taller overall than 14.5&deg; teeth because of their larger root clearance.',
      takeaway145: 'The total radial height of a tooth measured from the root circle to the tip circle. Standard 14.5&deg; full-depth teeth are slightly shorter overall than 20&deg; teeth because of their smaller root clearance.',
      terms: [ { sym: 'h', def: 'Whole depth (total tooth height)' }, { sym: 'a', def: 'Addendum', ref: 'addendum' }, { sym: 'b', def: 'Dedendum', ref: 'dedendum' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('h')}${mop('=')}${mv('a')}${mop('+')}${mv('b')}${mop('=')}${frac(mu('2.25'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('h')}${mop('=')}${mv('a')}${mop('+')}${mv('b')}${mop('=')}${frac(mu('2.157'), mv('P<sub>d</sub>'))}`,
      cam: { x: 10, y: -126, z: 2.9 },
    },
    {
      id: 'workingDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: Math.PI / 16, color: COL.blue, tint: COL.blueTint,
      sym: 'h<sub>w</sub>', name: 'Working Depth',
      takeaway: 'The radial depth a mating tooth extends into the tooth space during mesh. Standard full-depth gears use the same working depth for both 14.5&deg; and 20&deg; pressure angles.',
      terms: [ { sym: 'h<sub>w</sub>', def: 'Working depth (depth of engagement)' }, { sym: 'a<sub>1</sub>, a<sub>2</sub>', def: 'Addendums of the mating gears', ref: 'addendum' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('h<sub>w</sub>')}${mop('=')}${mu('2')}${mv('a')}${mop('=')}${frac(mu('2'), mv('P<sub>d</sub>'))}`,
      cam: { x: 12, y: -128, z: 3.0 },
    },
    {
      id: 'rootClearance', cat: 'depths', mode: '2d', spin: false, fixedPhase: Math.PI / 16, color: COL.orange, tint: COL.orangeTint,
      sym: 'c', name: 'Root Clearance',
      takeaway: 'The radial bottom gap left between the tip of a mating tooth and the root floor of the tooth space. Standard 20&deg; gears provide a wider clearance gap than 14.5&deg; gears to allow lubrication and a stronger root fillet.',
      takeaway145: 'The radial bottom gap left between the tip of a mating tooth and the root floor of the tooth space. Standard 14.5&deg; gears use a narrower clearance gap than 20&deg; gears.',
      terms: [ { sym: 'c', def: 'Root clearance (bottom gap)' }, { sym: 'b', def: 'Dedendum', ref: 'dedendum' }, { sym: 'a', def: 'Addendum', ref: 'addendum' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('c')}${mop('=')}${mv('b')}${mop('&minus;')}${mv('a')}${mop('=')}${frac(mu('0.25'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('c')}${mop('=')}${mv('b')}${mop('&minus;')}${mv('a')}${mop('=')}${frac(mu('0.157'), mv('P<sub>d</sub>'))}`,
      cam: { x: 8, y: -112, z: 4.2 },
    },

    // -------------------------------------------------------------------------
    // 3. PITCH, SIZING & INSPECTION
    // -------------------------------------------------------------------------
    {
      id: 'module', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'm', name: 'Module',
      takeaway: 'The metric measure of tooth size, found by dividing the pitch diameter in millimeters by the number of teeth. Two metric gears must have the exact same module to mesh.',
      terms: [ { sym: 'm', def: 'Module (mm of pitch diameter per tooth)' }, { sym: 'd', def: 'Pitch circle diameter in mm', ref: 'pitchDia' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' } ],
      formula: `${mv('m')}${mop('=')}${frac(mv('d'), mv('T'))}`,
      cam: { x: 0, y: -40, z: 1.28 },
    },
    {
      id: 'diametralPitch', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'P<sub>d</sub>', name: 'Diametral Pitch',
      takeaway: 'The primary US customary measure of tooth size, counting how many teeth fit per inch of pitch diameter. A larger P<sub>d</sub> means smaller, finer teeth, and mating gears must share the exact same diametral pitch.',
      terms: [ { sym: 'P<sub>d</sub>', def: 'Diametral pitch (teeth per inch)' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' }, { sym: 'd', def: 'Pitch circle diameter in inches', ref: 'pitchDia' }, { sym: 'P<sub>c</sub>', def: 'Circular pitch', ref: 'circularPitch' } ],
      formula: fstack([
        { tag: 'Definition', expr: `${mv('P<sub>d</sub>')}${mop('=')}${frac(mv('T'), mv('d'))}` },
        { tag: 'Pitch Relation', expr: `${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('P<sub>c</sub>')}${mop('=')}${mu('&pi;')}` },
      ]),
      cam: { x: 0, y: -40, z: 1.28 },
    },
    {
      id: 'equalPitch', cat: 'pitch', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'P<sub>d1</sub>=P<sub>d2</sub>', name: 'Equal Pitch Condition',
      takeaway: 'Two meshing spur gears must have identical tooth spacing on their pitch circles, meaning equal diametral pitch, equal module, equal circular pitch, and matching pressure angle so teeth roll smoothly without binding.',
      terms: [
        { sym: 'P<sub>d1</sub>, P<sub>d2</sub>', def: 'Diametral pitch of pinion and mating gear', ref: 'diametralPitch' },
        { sym: 'm<sub>1</sub>, m<sub>2</sub>', def: 'Metric module of pinion and mating gear', ref: 'module' },
        { sym: 'P<sub>c1</sub>, P<sub>c2</sub>', def: 'Circular pitch measured along each pitch circle', ref: 'circularPitch' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch diameters proportional to tooth counts', ref: 'pitchDia' },
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on pinion and mating gear' },
        { sym: '&theta;<sub>p1</sub>, &theta;<sub>p2</sub>', def: 'Matching tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'Pitch Match', expr: `${mv('P<sub>d1</sub>')}${mop('=')}${mv('P<sub>d2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('m<sub>1</sub>')}${mop('=')}${mv('m<sub>2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('P<sub>c1</sub>')}${mop('=')}${mv('P<sub>c2</sub>')}` },
        { tag: 'Diameter-Tooth Ratio', expr: `${frac(mv('d<sub>1</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('T<sub>2</sub>'))}${mop('=')}${mv('m')}${mop('=')}${frac(mu('1'), mv('P<sub>d</sub>'))}` },
      ]),
      cam: { x: 0, y: -40, z: 1.28 },
    },
    {
      id: 'matingRelations', cat: 'pitch', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'T<sub>2</sub>/T<sub>1</sub>', name: 'Mating Gear Relations',
      takeaway: 'Two meshing spur gears must share identical pitch and pressure angle, making their pitch diameters, pitch radii, and ideal torques scale directly with tooth count while rotational speeds scale inversely.',
      terms: [
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on driving pinion and driven gear', ref: 'numTeeth' },
        { sym: 'P<sub>d</sub>, m, P<sub>c</sub>', def: 'Shared diametral pitch, metric module, and circular pitch', ref: 'equalPitch' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch diameters proportional to tooth counts', ref: 'pitchDia' },
        { sym: 'N<sub>1</sub>, N<sub>2</sub>', def: 'Rotational speeds sharing equal pitch-line velocity', ref: 'pitchLineVelocity' },
        { sym: 'C', def: 'Standard center distance between parallel shafts', ref: 'centerDistance' },
        { sym: '&tau;<sub>1</sub>, &tau;<sub>2</sub>', def: 'Shaft torques produced by shared tangential load', ref: 'tangentialForce' },
        { sym: 'VR', def: 'Gear velocity ratio (tooth and speed ratio)', ref: 'speedRatio' },
        { sym: '&theta;<sub>p</sub>', def: 'Matching tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'Shared Pitch', expr: `${mv('P<sub>d1</sub>')}${mop('=')}${mv('P<sub>d2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('m<sub>1</sub>')}${mop('=')}${mv('m<sub>2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('P<sub>c1</sub>')}${mop('=')}${mv('P<sub>c2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('&theta;<sub>p1</sub>')}${mop('=')}${mv('&theta;<sub>p2</sub>')}` },
        { tag: 'Teeth, Size & Speed', expr: `${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${frac(mv('r<sub>2</sub>'), mv('r<sub>1</sub>'))}${mop('=')}${frac(mv('N<sub>1</sub>'), mv('N<sub>2</sub>'))}${mop('=')}${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${mv('VR')}` },
        { tag: 'Center Distance', expr: `${mv('C')}${mop('=')}${frac(`${mv('d<sub>1</sub>')}${mop('+')}${mv('d<sub>2</sub>')}`, mu('2'))}${mop('=')}${frac(`${mv('m')}${mu('(')}${mv('T<sub>1</sub>')}${mop('+')}${mv('T<sub>2</sub>')}${mu(')')}`, mu('2'))}${mop('=')}${frac(`${mv('T<sub>1</sub>')}${mop('+')}${mv('T<sub>2</sub>')}`, `${mu('2')}${mv('P<sub>d</sub>')}`)}` },
        { tag: 'Force & Ideal Torque', expr: `${mv('W<sub>t1</sub>')}${mop('=')}${mv('W<sub>t2</sub>')}${mu(',&nbsp;&nbsp;')}${frac(mv('&tau;<sub>2</sub>'), mv('&tau;<sub>1</sub>'))}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${mv('VR')}` },
      ]),
      cam: { x: 0, y: -40, z: 1.28 },
    },
    {
      id: 'numTeeth', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T', name: 'Number of Teeth',
      takeaway: 'The total whole count of teeth cut around the circumference of a gear. Combined with diametral pitch, it sets the pitch diameter and gear ratio.',
      terms: [ { sym: 'T', def: 'Number of teeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' } ],
      formula: `${mv('T')}${mop('=')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('d')}`,
      cam: { x: 0, y: -16, z: 1.05 },
    },
    {
      id: 'circularPitch', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'P<sub>c</sub>', name: 'Circular Pitch',
      takeaway: 'The curved arc distance measured along the pitch circle from a point on one tooth to the matching point on the next tooth. Coarser teeth have a larger circular pitch and a smaller diametral pitch.',
      terms: [ { sym: 'P<sub>c</sub>', def: 'Circular pitch' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('P<sub>c</sub>')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('d')}`, mv('T'))}${mop('=')}${frac(mu('&pi;'), mv('P<sub>d</sub>'))}`,
      cam: { x: 24, y: -124, z: 2.8 },
    },
    {
      id: 'basePitch', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'p<sub>b</sub>', name: 'Base Pitch',
      takeaway: 'The curved distance along the base circle between matching sides of neighboring teeth. It is also the constant spacing between contact points along the line of action.',
      terms: [ { sym: 'p<sub>b</sub>', def: 'Base pitch' }, { sym: 'P<sub>c</sub>', def: 'Circular pitch', ref: 'circularPitch' }, { sym: '&theta;<sub>p</sub>', def: 'Pressure angle', ref: 'pressureAngle' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('p<sub>b</sub>')}${mop('=')}${mv('P<sub>c</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`, mv('P<sub>d</sub>'))}`,
      cam: { x: 22, y: -116, z: 2.55 },
    },
    {
      id: 'circularThickness', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 's', name: 'Circular Thickness',
      takeaway: 'The curved arc thickness of a single tooth measured along the pitch circle. For theoretical zero-backlash gears, the tooth thickness and space width each occupy exactly half of one circular pitch.',
      terms: [ { sym: 's', def: 'Circular tooth thickness' }, { sym: 'P<sub>c</sub>', def: 'Circular pitch', ref: 'circularPitch' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('s')}${mop('=')}${frac(mv('P<sub>c</sub>'), mu('2'))}${mop('=')}${frac(mu('&pi;'), `${mu('2')}${mv('P<sub>d</sub>')}`)}${mop('&approx;')}${frac(mu('1.5708'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: -128, z: 3.65 },
    },
    {
      id: 'chordalThickness', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 't<sub>c</sub>', name: 'Chordal Thickness',
      takeaway: 'The straight-line width across a tooth at the pitch circle instead of along the curve. This is the exact width measured with a gear-tooth caliper during inspection.',
      terms: [ { sym: 't<sub>c</sub>', def: 'Chordal tooth thickness' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' } ],
      formula: `${mv('t<sub>c</sub>')}${mop('=')}${mv('d')}${mop('&middot;')}${mfn('sin')}${mu('(')}${frac(mu('90&deg;'), mv('T'))}${mu(')')}`,
      cam: { x: 0, y: -130, z: 4.05 },
    },
    {
      id: 'chordalAddendum', cat: 'pitch', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'a<sub>c</sub>', name: 'Chordal Addendum',
      takeaway: 'The straight vertical height from the pitch-circle chord of a tooth up to the tooth tip. It is slightly taller than the regular addendum because the pitch circle curves downward, and it sets the depth stop on a gear-tooth caliper.',
      terms: [ { sym: 'a<sub>c</sub>', def: 'Chordal addendum (caliper depth setting)' }, { sym: 'a', def: 'Addendum', ref: 'addendum' }, { sym: 's', def: 'Circular tooth thickness', ref: 'circularThickness' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' } ],
      formula: `${mv('a<sub>c</sub>')}${mop('=')}${mv('a')}${mop('+')}${frac(`${mv('s')}<sup>2</sup>`, `${mu('4')}${mv('d')}`)}`,
      cam: { x: 0, y: -132, z: 4.1 },
    },
    {
      id: 'spaceWidth', cat: 'pitch', mode: '2d', spin: false, fixedPhase: Math.PI / 16, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'e', name: 'Space Width',
      takeaway: 'The curved width of the empty gap between two neighboring teeth measured along the pitch circle.',
      terms: [ { sym: 'e', def: 'Tooth space width' }, { sym: 'P<sub>c</sub>', def: 'Circular pitch', ref: 'circularPitch' }, { sym: 's', def: 'Circular tooth thickness', ref: 'circularThickness' } ],
      formula: `${mv('e')}${mop('=')}${mv('P<sub>c</sub>')}${mop('&minus;')}${mv('s')}`,
      cam: { x: 0, y: -128, z: 3.6 },
    },
    {
      id: 'overPin', cat: 'pitch', mode: '2d', spin: false, fixedPhase: Math.PI / 16, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'M', name: 'Over Pin Measurement',
      takeaway: 'A shop inspection check where two precision round pins are placed in opposite tooth spaces and measured across their outer edges. The formula shown applies to gears with an even number of teeth.',
      terms: [ { sym: 'M', def: 'Measurement over pins (even T)' }, { sym: 'd<sub>b</sub>', def: 'Base circle diameter', ref: 'baseDia' }, { sym: '&theta;<sub>pp</sub>', def: 'Pressure angle at pin center' }, { sym: 'd<sub>p</sub>', def: 'Gauge pin diameter' } ],
      formula: `${mv('M')}${mop('=')}${frac(mv('d<sub>b</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>pp</sub>')}${mu(')')}`)}${mop('+')}${mv('d<sub>p</sub>')}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },

    // -------------------------------------------------------------------------
    // 4. TOOTH PROFILE & MODIFICATIONS
    // -------------------------------------------------------------------------
    {
      id: 'involuteCurve', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'inv', name: 'Involute Curve',
      takeaway: 'The smooth curve traced by the end of a tight string as it unwinds from the base circle. Gear teeth use this curve so mating gears turn at a steady, smooth speed.',
      terms: [ { sym: 'inv(&theta;<sub>p</sub>)', def: 'Involute function (in radians)' }, { sym: '&theta;<sub>p</sub>', def: 'Pressure angle (in radians)', ref: 'pressureAngle' } ],
      formula: `${mfn('inv')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('&minus;')}${mv('&theta;<sub>p</sub>')}`,
      cam: { x: 20, y: -102, z: 2.35 },
    },
    {
      id: 'involuteProfile', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'r(&theta;)', name: 'Involute Tooth Profile',
      takeaway: 'The full side-view shape of one spur gear tooth. It combines two curved involute sides, a flat top edge, and rounded corners at the root.',
      terms: [ { sym: 'r(&theta;)', def: 'Radial distance to a point on the profile' }, { sym: 'r<sub>b</sub>', def: 'Base circle radius', ref: 'baseCircle' }, { sym: '&theta;', def: 'Involute roll angle (in radians)' } ],
      formula: `${mv('r')}${mu('(')}${mv('&theta;')}${mu(')')}${mop('=')}${mv('r<sub>b</sub>')}${mop('&middot;')}${mu('&radic;(1 + ')}${mv('&theta;')}${mu('<sup>2</sup>)')}`,
      cam: { x: 0, y: -126, z: 3.35 },
    },
    {
      id: 'toothFace', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'Face', name: 'Tooth Face',
      takeaway: 'The upper half of the side of a tooth located above the pitch circle, running outward toward the tooth tip.',
      terms: [ { sym: 'r<sub>p</sub>', def: 'Pitch circle radius', ref: 'pitchCircle' }, { sym: 'r', def: 'Radial position along the tooth face' }, { sym: 'r<sub>a</sub>', def: 'Tip circle radius', ref: 'tipCircle' } ],
      formula: `${mv('r<sub>p</sub>')}${mop('&le;')}${mv('r')}${mop('&le;')}${mv('r<sub>a</sub>')}`,
      cam: { x: 10, y: -136, z: 3.65 },
    },
    {
      id: 'toothFlank', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'Flank', name: 'Tooth Flank',
      takeaway: 'The lower half of the side of a tooth located below the pitch circle, running inward toward the root circle.',
      terms: [ { sym: 'r<sub>f</sub>', def: 'Root circle radius', ref: 'rootCircle' }, { sym: 'r', def: 'Radial position along the tooth flank' }, { sym: 'r<sub>p</sub>', def: 'Pitch circle radius', ref: 'pitchCircle' } ],
      formula: `${mv('r<sub>f</sub>')}${mop('&le;')}${mv('r')}${mop('&le;')}${mv('r<sub>p</sub>')}`,
      cam: { x: 10, y: -118, z: 3.65 },
    },
    {
      id: 'filletRadius', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&rho;<sub>f</sub>', name: 'Fillet Radius',
      takeaway: 'The concave curve radius at the base of the tooth flank where it blends smoothly into the root circle. A generous fillet radius lowers stress concentration and prevents fatigue cracking at the root.',
      terms: [ { sym: '&rho;<sub>f</sub>', def: 'Root fillet radius' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('&rho;<sub>f</sub>')}${mop('=')}${frac(mu('0.3'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('&rho;<sub>f</sub>')}${mop('&approx;')}${frac(mu('0.209'), mv('P<sub>d</sub>'))}`,
      cam: { x: 17, y: -112, z: 4.6 },
    },
    {
      id: 'profileShift', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'x', name: 'Profile Shift Coefficient',
      takeaway: 'Shifting the gear-cutting tool radially outward or inward relative to the gear blank. Multiplying that radial shift by the diametral pitch gives x, and a positive shift makes small-gear teeth thicker and stronger.',
      terms: [ { sym: 'x', def: 'Profile shift coefficient' }, { sym: '&Delta;r', def: 'Radial shift of cutting tool' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('x')}${mop('=')}${mu('&Delta;')}${mv('r')}${mop('&middot;')}${mv('P<sub>d</sub>')}`,
      cam: { x: 0, y: -126, z: 3.25 },
    },
    {
      id: 'undercut', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'T<sub>min</sub>', name: 'Undercut',
      takeaway: 'An unwanted notch accidentally cut out of the base of a tooth when a small pinion has fewer teeth than T<sub>min</sub>. This narrows and weakens the tooth root.',
      terms: [ { sym: 'T<sub>min</sub>', def: 'Minimum teeth to avoid undercutting' }, { sym: '&theta;<sub>p</sub>', def: 'Pressure angle', ref: 'pressureAngle' } ],
      formula: `${mv('T<sub>min</sub>')}${mop('=')}${frac(mu('2'), `${mfn('sin')}<sup>2</sup>${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: -118, z: 3.55 },
    },
    {
      id: 'stubTeeth', cat: 'profile', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'Stub', name: 'Stub Teeth',
      takeaway: 'Shorter, stockier gear teeth made with reduced addendum and dedendum heights. Because the teeth are shorter and wider at the base, they resist bending better under heavy shock loads.',
      terms: [ { sym: 'a', def: 'Stub tooth addendum', ref: 'addendum' }, { sym: 'b', def: 'Stub tooth dedendum', ref: 'dedendum' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: fstack([
        { tag: 'Stub Addendum', expr: `${mv('a')}${mop('=')}${frac(mu('0.8'), mv('P<sub>d</sub>'))}` },
        { tag: 'Stub Dedendum', expr: `${mv('b')}${mop('=')}${frac(mu('1.0'), mv('P<sub>d</sub>'))}` },
      ]),
      cam: { x: 0, y: -126, z: 3.35 },
    },

    // -------------------------------------------------------------------------
    // 5. MESHING & CONTACT GEOMETRY
    // -------------------------------------------------------------------------
    {
      id: 'backlash', cat: 'mesh', mode: '2d', spin: false, fixedPhase: Math.PI / 16, color: COL.orange, tint: COL.orangeTint,
      sym: 'j<sub>t</sub>', name: 'Circumferential Backlash',
      takeaway: 'The small circumferential play or gap between the non-driving flank of a tooth and the mating tooth space along the pitch circle. It prevents jamming from thermal expansion and allows a lubricant film, with tighter standard allowances on 20&deg; gears than on 14.5&deg; gears.',
      takeaway145: 'The small circumferential play or gap between the non-driving flank of a tooth and the mating tooth space along the pitch circle. Standard 14.5&deg; proportion tables specify a wider nominal backlash allowance than 20&deg; tables.',
      formula145: `${mv('B')}${mop('=')}${frac(mu('0.141'), mv('P<sub>d</sub>'))}`,
      terms: [ { sym: 'j<sub>t</sub>', def: 'Circumferential backlash' }, { sym: 'e<sub>2</sub>', def: 'Space width of mating gear', ref: 'spaceWidth' }, { sym: 's<sub>1</sub>', def: 'Circular thickness of mating tooth', ref: 'circularThickness' } ],
      formula: `${mv('B')}${mop('=')}${frac(mu('0.035'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: -126, z: 4.1 },
    },
    {
      id: 'centerDistance', cat: 'mesh', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'C', name: 'Center Distance',
      takeaway: 'The straight distance between the shaft centers of two meshing gears. For standard gears, it equals half the sum of both pitch diameters.',
      terms: [ { sym: 'C', def: 'Standard center distance' }, { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch circle diameters', ref: 'pitchDia' }, { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on mating gears', ref: 'numTeeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('C')}${mop('=')}${frac(`${mv('d<sub>1</sub>')}${mop('+')}${mv('d<sub>2</sub>')}`, mu('2'))}${mop('=')}${frac(`${mv('m')}${mu('(')}${mv('T<sub>1</sub>')}${mop('+')}${mv('T<sub>2</sub>')}${mu(')')}`, mu('2'))}${mop('=')}${frac(`${mv('T<sub>1</sub>')}${mop('+')}${mv('T<sub>2</sub>')}`, `${mu('2')}${mv('P<sub>d</sub>')}`)}`,
      cam: { x: 0, y: -128, z: 0.72 },
    },
    {
      id: 'pitchPoint', cat: 'mesh', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'P', name: 'Pitch Point',
      takeaway: 'The single fixed spot between the two gear centers where their pitch circles touch. Right at this point, both teeth move at the exact same speed with pure rolling and no sliding.',
      terms: [ { sym: 'v<sub>1</sub>, v<sub>2</sub>', def: 'Pitch-line (tangential) velocity at P' }, { sym: '&omega;<sub>1</sub>, &omega;<sub>2</sub>', def: 'Angular speeds of mating gears', ref: 'speedRatio' }, { sym: 'r<sub>1</sub>, r<sub>2</sub>', def: 'Pitch circle radii', ref: 'pitchCircle' } ],
      formula: `${mv('v<sub>1</sub>')}${mop('=')}${mv('v<sub>2</sub>')}${mop('=')}${mv('&omega;<sub>1</sub>')}${mop('&middot;')}${mv('r<sub>1</sub>')}${mop('=')}${mv('&omega;<sub>2</sub>')}${mop('&middot;')}${mv('r<sub>2</sub>')}`,
      cam: { x: 0, y: -128, z: 1.52 },
    },
    {
      id: 'contactPoint', cat: 'mesh', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'K', name: 'Contact Point',
      takeaway: 'The moving spot where the two mating tooth surfaces actually touch at any instant. As the gears spin, this point travels straight along the line of action.',
      terms: [ { sym: 'K', def: 'Instantaneous point of tooth contact' }, { sym: 'LoA', def: 'Line of action', ref: 'lineOfAction' } ],
      formula: `${mv('K')}${mop('&isin;')}${mu('Line of Action')}`,
      cam: { x: 0, y: -128, z: 2.05 },
    },
    {
      id: 'lineOfAction', cat: 'mesh', mode: '2d', spin: true, color: COL.amber, tint: COL.amberTint,
      sym: 'LoA', name: 'Line of Action',
      takeaway: 'The straight line passing through the pitch point and touching both base circles. All pushing force between mating teeth travels along this line.',
      terms: [ { sym: 'd<sub>b1</sub>, d<sub>b2</sub>', def: 'Base circle diameters of both gears', ref: 'baseDia' }, { sym: 'P', def: 'Pitch point', ref: 'pitchPoint' } ],
      formula: `${mu('Tangent to ')}${mv('d<sub>b1</sub>')}${mu(' &amp; ')}${mv('d<sub>b2</sub>')}${mu(' through ')}${mv('P')}`,
      cam: { x: 0, y: -128, z: 1.28 },
    },
    {
      id: 'pathOfContact', cat: 'mesh', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'g<sub>&theta;<sub>p</sub></sub>', name: 'Length of Path of Contact',
      takeaway: 'The active portion of the line of action where two teeth stay touching from first contact until they separate. It is bounded by the tip circles of both gears.',
      terms: [ { sym: 'g<sub>&theta;<sub>p</sub></sub>', def: 'Length of path of contact' }, { sym: 'r<sub>a1</sub>, r<sub>a2</sub>', def: 'Tip circle radii', ref: 'tipCircle' }, { sym: 'r<sub>b1</sub>, r<sub>b2</sub>', def: 'Base circle radii', ref: 'baseCircle' }, { sym: 'C', def: 'Center distance', ref: 'centerDistance' }, { sym: '&theta;<sub>p</sub>', def: 'Pressure angle', ref: 'pressureAngle' } ],
      formula: `${mv('g<sub>&theta;<sub>p</sub></sub>')}${mop('=')}${msqrt(`${mv('r<sub>a1</sub>')}<sup>2</sup>${mop('&minus;')}${mv('r<sub>b1</sub>')}<sup>2</sup>`)}${mop('+')}${msqrt(`${mv('r<sub>a2</sub>')}<sup>2</sup>${mop('&minus;')}${mv('r<sub>b2</sub>')}<sup>2</sup>`)}${mop('&minus;')}${mv('C')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`,
      cam: { x: 0, y: -128, z: 1.9 },
    },
    {
      id: 'contactRatio', cat: 'mesh', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: '&epsilon;<sub>&alpha;</sub>', name: 'Contact Ratio',
      takeaway: 'The average number of tooth pairs touching at the same time during rotation. Keeping this above 1.2 ensures the next pair engages before the previous pair lets go, giving smooth motion.',
      terms: [ { sym: '&epsilon;<sub>&alpha;</sub>', def: 'Transverse contact ratio' }, { sym: 'g<sub>&theta;<sub>p</sub></sub>', def: 'Length of path of contact', ref: 'pathOfContact' }, { sym: 'p<sub>b</sub>', def: 'Base pitch', ref: 'basePitch' } ],
      formula: `${mv('&epsilon;<sub>&alpha;</sub>')}${mop('=')}${frac(mv('g<sub>&theta;<sub>p</sub></sub>'), mv('p<sub>b</sub>'))}`,
      cam: { x: 0, y: -128, z: 1.95 },
    },
    {
      id: 'pressureAngle', preset3d: 'threeQuarter', dualView: true, cat: 'mesh', mode: '3d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>p</sub>', name: 'Pressure Angle',
      takeaway: 'The angle between the line of action and the pitch-circle tangent at the pitch point, showing how steeply the teeth push against each other. On the pitch-point force right triangle, it sets the split between useful turning force and inward separating force, with common board exam values of 14.5&deg;, 20&deg;, and 25&deg;.',
      terms: [
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle along the line of action' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted load (adjacent leg)', ref: 'tangentialForce' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating load (opposite leg)', ref: 'radialForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load (hypotenuse)', ref: 'normalForce' },
        { sym: 'd<sub>b</sub>, d', def: 'Base diameter and pitch diameter', ref: 'baseDia' },
      ],
      formula: fstack([
        { tag: 'Tangent', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>t</sub>'))}` },
        { tag: 'Cosine',  expr: `${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>t</sub>'), mv('W<sub>n</sub>'))}${mop('=')}${frac(mv('d<sub>b</sub>'), mv('d'))}` },
        { tag: 'Sine',    expr: `${mfn('sin')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>n</sub>'))}` },
      ]),
      cam: { x: 0, y: -128, z: 2.15 },
    },
    {
      id: 'operatingPressureAngle', preset3d: 'threeQuarter', dualView: true, cat: 'mesh', mode: '3d', spin: true, color: COL.amber, tint: COL.amberTint,
      sym: '&theta;<sub>op</sub>', name: 'Operating Pressure Angle',
      takeaway: 'The new working pressure angle created when two gears are mounted slightly farther apart than their standard center distance. Involute teeth still run smoothly even when this angle increases.',
      terms: [ { sym: '&theta;<sub>op</sub>', def: 'Operating pressure angle' }, { sym: 'C', def: 'Standard center distance', ref: 'centerDistance' }, { sym: 'C<sub>w</sub>', def: 'Operating (mounted) center distance', ref: 'centerDistance' }, { sym: '&theta;<sub>p</sub>', def: 'Standard pressure angle', ref: 'pressureAngle' } ],
      formula: `${mfn('cos')}${mu('(')}${mv('&theta;<sub>op</sub>')}${mu(')')}${mop('=')}${frac(mv('C'), mv('C<sub>w</sub>'))}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`,
      cam: { x: 0, y: -128, z: 1.85 },
    },

    // -------------------------------------------------------------------------
    // 6. KINEMATICS & GEAR TRAINS
    // -------------------------------------------------------------------------
    {
      id: 'drivingGear', cat: 'trains', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: '&tau;<sub>1</sub>', name: 'Driving Gear',
      takeaway: 'The input gear powered by the motor or engine. It pushes against the mating gear and supplies torque into the gear pair.',
      terms: [ { sym: '&tau;<sub>1</sub>', def: 'Input (driving) shaft torque' }, { sym: 'W<sub>t</sub>', def: 'Tangential tooth force', ref: 'tangentialForce' }, { sym: 'd<sub>1</sub>', def: 'Driving gear pitch diameter', ref: 'pitchDia' } ],
      formula: `${mv('&tau;<sub>1</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${frac(mv('d<sub>1</sub>'), mu('2'))}`,
      cam: { x: 0, y: -88, z: 0.78 },
    },
    {
      id: 'drivenGear', cat: 'trains', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&tau;<sub>2</sub>', name: 'Driven Gear',
      takeaway: 'The output gear pushed by the driving gear. It receives torque from the mesh and delivers power to the load.',
      terms: [ { sym: '&tau;<sub>2</sub>', def: 'Output (driven) shaft torque' }, { sym: 'W<sub>t</sub>', def: 'Tangential tooth force', ref: 'tangentialForce' }, { sym: 'd<sub>2</sub>', def: 'Driven gear pitch diameter', ref: 'pitchDia' } ],
      formula: `${mv('&tau;<sub>2</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${frac(mv('d<sub>2</sub>'), mu('2'))}`,
      cam: { x: 0, y: -168, z: 0.78 },
    },
    {
      id: 'dirRotation', cat: 'trains', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: '&omega;', name: 'Direction of Rotation',
      takeaway: 'External spur gears always turn in opposite directions. When one gear spins clockwise, the gear meshing with it must spin counter-clockwise.',
      terms: [ { sym: '&omega;<sub>1</sub>', def: 'Angular velocity of driving gear', ref: 'drivingGear' }, { sym: '&omega;<sub>2</sub>', def: 'Angular velocity of driven gear', ref: 'drivenGear' } ],
      formula: `${mfn('sgn')}${mu('(')}${mv('&omega;<sub>2</sub>')}${mu(')')}${mop('=')}${mop('&minus;')}${mfn('sgn')}${mu('(')}${mv('&omega;<sub>1</sub>')}${mu(')')}`,
      cam: { x: 0, y: -128, z: 0.74 },
    },
    {
      id: 'idlerGear', cat: 'trains', mode: '2d', spin: true, color: COL.amber, tint: COL.amberTint,
      sym: 'Idler', name: 'Idler Gear',
      takeaway: 'A middle gear placed between the driving and driven gears so both end gears spin in the same direction. Its tooth count cancels out and does not change the overall speed ratio.',
      terms: [ { sym: 'VR', def: 'Overall gear train speed ratio', ref: 'speedRatio' }, { sym: 'T<sub>1</sub>', def: 'Teeth on driving gear', ref: 'drivingGear' }, { sym: 'T<sub>2</sub>', def: 'Teeth on idler gear (cancels out)' }, { sym: 'T<sub>3</sub>', def: 'Teeth on driven gear', ref: 'drivenGear' } ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('&middot;')}${frac(mv('T<sub>3</sub>'), mv('T<sub>2</sub>'))}${mop('=')}${frac(mv('T<sub>3</sub>'), mv('T<sub>1</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.78 },
    },
    {
      id: 'speedRatio', cat: 'trains', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'VR', name: 'Velocity & Gear Ratio',
      takeaway: 'Velocity ratio (VR) is the input-to-output speed ratio of two meshing gears, while gear ratio (GR) is specifically the larger-gear to smaller-pinion tooth ratio (always at least 1). For a standard speed reducer where the pinion drives the gear, VR and GR are identical.',
      terms: [
        { sym: 'VR', def: 'Velocity ratio (driver speed to driven speed)' },
        { sym: 'GR', def: 'Gear ratio (larger gear teeth to smaller pinion teeth, always at least 1)' },
        { sym: 'N<sub>1</sub>, N<sub>2</sub>', def: 'Rotational speeds of driving and driven gears' },
        { sym: '&omega;<sub>1</sub>, &omega;<sub>2</sub>', def: 'Angular velocities of driving and driven gears' },
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Tooth counts of driving and driven gears', ref: 'numTeeth' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>, r<sub>1</sub>, r<sub>2</sub>', def: 'Pitch diameters and pitch radii of mating gears', ref: 'pitchDia' },
        { sym: '&tau;<sub>1</sub>, &tau;<sub>2</sub>', def: 'Input and ideal output shaft torques' },
      ],
      formula: fstack([
        { tag: 'Velocity Ratio', expr: `${mv('VR')}${mop('=')}${frac(mv('N<sub>1</sub>'), mv('N<sub>2</sub>'))}${mop('=')}${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${frac(mv('r<sub>2</sub>'), mv('r<sub>1</sub>'))}` },
        { tag: 'Gear Ratio (&ge; 1)', expr: `${mv('GR')}${mop('=')}${frac(mv('T<sub>G</sub>'), mv('T<sub>P</sub>'))}${mop('=')}${frac(mv('d<sub>G</sub>'), mv('d<sub>P</sub>'))}${mu('&nbsp;&nbsp;(reducer: ')}${mv('GR')}${mop('=')}${mv('VR')}${mu(')')}` },
        { tag: 'Ideal Torque', expr: `${mv('VR')}${mop('=')}${frac(mv('&tau;<sub>2</sub>'), mv('&tau;<sub>1</sub>'))}${mu('&nbsp;&nbsp;(')}${mv('v<sub>1</sub>')}${mop('=')}${mv('v<sub>2</sub>')}${mu(')')}` },
      ]),
      cam: { x: 0, y: -10, z: 0.85 },
    },
    {
      id: 'pitchLineVelocity', cat: 'trains', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'v', name: 'Pitch Line Velocity',
      takeaway: 'The tangential linear speed of a point moving along the pitch circle. Because meshing spur gears roll without slip at the pitch point, both gears share the exact same pitch line velocity.',
      terms: [
        { sym: 'v', def: 'Pitch line (tangential) velocity along the pitch circle' },
        { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' },
        { sym: 'r', def: 'Pitch circle radius', ref: 'pitchCircle' },
        { sym: 'N', def: 'Rotational speed (revolutions per unit time)' },
        { sym: '&omega;', def: 'Angular velocity (radians per unit time)' },
      ],
      formula: `${mv('v')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('d')}${mop('&middot;')}${mv('N')}${mop('=')}${mv('&omega;')}${mop('&middot;')}${mv('r')}${mop('=')}${frac(`${mv('&omega;')}${mop('&middot;')}${mv('d')}`, mu('2'))}`,
      cam: { x: 0, y: -128, z: 1.52 },
    },

    // -------------------------------------------------------------------------
    // 7. 3D GEOMETRY & FLANK MODIFICATIONS
    // -------------------------------------------------------------------------
    {
      id: 'faceWidth', cat: 'spur3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'F', name: 'Face Width',
      takeaway: 'The thickness of the gear teeth measured straight along the shaft direction. A wider face spreads the load over more metal so the gear can carry more power.',
      terms: [ { sym: 'F', def: 'Face width (axial tooth length)' } ],
      formula: `${mv('F')}${mop('=')}${mu('Axial Tooth Width')}`,
    },
    {
      id: 'pitchCylinder', cat: 'spur3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'D<sub>cyl</sub>', name: 'Pitch Cylinder',
      takeaway: 'The 3D cylindrical surface formed by extending the 2D pitch circle straight across the full face width of the gear.',
      terms: [ { sym: 'D<sub>cyl</sub>', def: 'Pitch cylinder diameter' }, { sym: 'd', def: 'Pitch circle diameter', ref: 'pitchDia' }, { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' }, { sym: 'P<sub>d</sub>', def: 'Diametral pitch', ref: 'diametralPitch' } ],
      formula: `${mv('D<sub>cyl</sub>')}${mop('=')}${mv('d')}${mop('=')}${frac(mv('T'), mv('P<sub>d</sub>'))}`,
    },
    {
      id: 'toothSurface', cat: 'spur3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'Surf', name: 'Tooth Surface',
      takeaway: 'The full 3D working side of a spur tooth where contact happens, formed by extending the curved involute profile straight across the face width.',
      terms: [ { sym: 'Involute', def: '2D involute tooth profile', ref: 'involuteProfile' }, { sym: 'F', def: 'Face width', ref: 'faceWidth' } ],
      formula: `${mu('Involute')}${mop('&times;')}${mu('Face Width ')}${mv('F')}`,
    },
    {
      id: 'crowning', cat: 'spur3d', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: '&Delta;<sub>c</sub>', name: 'Crowning',
      takeaway: 'A very slight barrel-shaped curve given to the tooth surface across its width. It keeps contact safely near the middle of the tooth even if the shafts tilt slightly.',
      terms: [ { sym: '&Delta;<sub>c</sub>', def: 'Crowning amount (mid-face convexity)' }, { sym: 'F', def: 'Face width along which crowning is applied', ref: 'faceWidth' } ],
      formula: `${mv('&Delta;<sub>c</sub>')}${mop('=')}${mu('Mid-Face Convexity')}`,
      preset3d: 'top',
    },
    {
      id: 'endRelief', cat: 'spur3d', mode: '3d', spin: false, color: COL.amber, tint: COL.amberTint,
      sym: 'L<sub>e</sub>', name: 'End Relief',
      takeaway: 'A slight taper shaved off both outer ends of a tooth across its width. This keeps the sharp ends from digging in and chipping when shafts bend under heavy load.',
      terms: [ { sym: 'L<sub>e</sub>', def: 'End relief taper length at each tooth end' }, { sym: 'F', def: 'Face width containing the relieved ends', ref: 'faceWidth' } ],
      formula: `${mv('L<sub>e</sub>')}${mop('=')}${mu('End Taper Length')}`,
      preset3d: 'top',
    },

    // -------------------------------------------------------------------------
    // 8. TOOTH FORCES (3D)
    // -------------------------------------------------------------------------
    {
      id: 'normalForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'W<sub>n</sub>', name: 'Total Normal Force',
      takeaway: 'The total pushing force acting straight into the tooth surface along the line of action. Because spur gear teeth are straight, there is zero sideways force along the shaft.',
      terms: [
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load along the line of action' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted load', ref: 'tangentialForce' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating load', ref: 'radialForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'Orthogonal Components', expr: `${mv('W<sub>n</sub>')}${mop('=')}${msqrt(`${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`)}` },
        { tag: 'Force Triangle (&theta;<sub>p</sub>)', expr: `${mv('W<sub>n</sub>')}${mop('=')}${frac(mv('W<sub>t</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('W<sub>r</sub>'), `${mfn('sin')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`)}` },
      ]),
    },
    {
      id: 'tangentialForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>t</sub>', name: 'Tangential Force',
      takeaway: 'The useful turning force acting along the pitch circle rim. This is the component that actually creates shaft torque and transmits mechanical power.',
      terms: [
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted tooth load' },
        { sym: '&tau;', def: 'Transmitted shaft torque' },
        { sym: 'd, r', def: 'Pitch diameter and pitch radius', ref: 'pitchDia' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load along the line of action', ref: 'normalForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'From Torque', expr: `${mv('W<sub>t</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;')}`, mv('d'))}${mop('=')}${frac(mv('&tau;'), mv('r'))}` },
        { tag: 'Force Triangle (&theta;<sub>p</sub>)', expr: `${mv('W<sub>t</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}` },
      ]),
    },
    {
      id: 'radialForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>r</sub>', name: 'Radial Force',
      takeaway: 'The inward pushing force aimed toward the center of the shaft. It tries to push the two meshing gears apart without doing any useful turning work.',
      terms: [
        { sym: 'W<sub>r</sub>', def: 'Radial separating load pushing shafts apart' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted load', ref: 'tangentialForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load along the line of action', ref: 'normalForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'Force Triangle (&theta;<sub>p</sub>)', expr: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}` },
      ]),
    },
    // -------------------------------------------------------------------------
    // 9. GEAR FAILURE MODES (3D)
    // -------------------------------------------------------------------------
    {
      id: 'pitting', cat: 'failures', mode: '3d', spin: true, preset3d: 'threeQuarter', color: COL.red, tint: COL.orangeTint,
      sym: 'Pit', name: 'Pitting (Contact Fatigue)',
      takeaway: 'Surface contact fatigue caused by repeated high Hertzian compressive stress between mating flanks. Subsurface shear cracks propagate to the surface and pop tiny flakes of steel out of the tooth face, leaving rough craters clustered right along the pitch line and upper dedendum. Switch severity above (Early / Moderate / Severe) to watch initial micro-pits grow into destructive spalling.',
      terms: [
        { sym: '&sigma;<sub>c</sub>', def: 'Hertzian contact (surface) compressive stress along the pitch line' },
        { sym: 'C<sub>p</sub>', def: 'Elastic coefficient based on gear and pinion modulus and Poisson ratio' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted tooth load', ref: 'tangentialForce' },
        { sym: 'F', def: 'Active tooth face width sharing the contact line', ref: 'faceWidth' },
        { sym: 'd', def: 'Pinion pitch circle diameter', ref: 'pitchDia' },
        { sym: 'I', def: 'AGMA pitting resistance geometry factor' },
      ],
      formula: fstack([
        { tag: 'AGMA Contact Stress', expr: `${mv('&sigma;<sub>c</sub>')}${mop('=')}${mv('C<sub>p</sub>')}${msqrt(frac(mv('W<sub>t</sub>'), `${mv('F')}${mop('&middot;')}${mv('d')}${mop('&middot;')}${mv('I')}`))}` },
        { tag: 'Critical Zone', expr: `${mu('Pitch Line &amp; Upper Dedendum (Max Hertzian Stress)')}` },
      ]),
    },
    {
      id: 'scoringScuffing', cat: 'failures', mode: '3d', spin: true, preset3d: 'threeQuarter', color: COL.orange, tint: COL.orangeTint,
      sym: 'Scf', name: 'Scoring / Scuffing (Adhesive Wear)',
      takeaway: 'Severe adhesive welding and tearing when high load and fast tooth sliding collapse the lubricant film, raising flash temperature above the oil breakdown limit. Notice in 3D that radial tear marks slash up and down the addendum (tip) and dedendum (root) where sliding velocity $v_s$ peaks, while a smooth zero-sliding band remains untouched right along the pitch line ($v_s = 0$).',
      terms: [
        { sym: 'T<sub>f</sub>', def: 'Total contact flash temperature triggering oil-film breakdown' },
        { sym: 'T<sub>b</sub>', def: 'Bulk gear tooth temperature prior to mesh entry' },
        { sym: '&Delta;T<sub>flash</sub>', def: 'Instantaneous frictional temperature rise from high-speed sliding' },
        { sym: 'v<sub>s</sub>', def: 'Sliding velocity between flanks ($v_s = 0$ at pitch point, maximum at tip and root)', ref: 'pitchPoint' },
        { sym: 'Surf', def: 'Active involute tooth surface where welding and radial tearing occur', ref: 'toothSurface' },
      ],
      formula: fstack([
        { tag: 'Flash Temperature', expr: `${mv('T<sub>f</sub>')}${mop('=')}${mv('T<sub>b</sub>')}${mop('+')}${mv('&Delta;T<sub>flash</sub>')}${mop('&ge;')}${mv('T<sub>crit</sub>')}` },
        { tag: 'Sliding Velocity', expr: `${mv('v<sub>s</sub>')}${mop('=')}${mu('|')}${mv('&omega;<sub>1</sub>')}${mop('+')}${mv('&omega;<sub>2</sub>')}${mu('|')}${mop('&middot;')}${mv('s<sub>p</sub>')}` },
      ]),
    },
    {
      id: 'abrasiveWear', cat: 'failures', mode: '3d', spin: true, preset3d: 'threeQuarter', color: COL.amber, tint: COL.orangeTint,
      sym: 'Abr', name: 'Abrasive Wear (Profile Erosion)',
      takeaway: 'Progressive metal removal caused by hard grit, rust, or wear debris trapped in the lubricant scratching across the mating flanks. Because sliding is fastest above and below the pitch line, abrasive wear scoops out a double-hollowed step in the 3D involute profile while leaving a narrow raised ridge along the pitch line (compare the eroded tooth against the dashed original involute outline).',
      terms: [
        { sym: 'V<sub>w</sub>', def: 'Total volume of tooth metal removed by abrasive sliding' },
        { sym: 'K', def: 'Dimensionless abrasive wear coefficient (rises sharply with contaminated oil)' },
        { sym: 'W<sub>n</sub>', def: 'Normal contact load pressing abrasive particles into the flank', ref: 'normalForce' },
        { sym: 'L<sub>s</sub>', def: 'Cumulative sliding distance across the addendum and dedendum' },
        { sym: 'H', def: 'Surface hardness of the gear tooth flank' },
      ],
      formula: fstack([
        { tag: 'Archard Wear Law', expr: `${mv('V<sub>w</sub>')}${mop('=')}${mv('K')}${mop('&middot;')}${frac(`${mv('W<sub>n</sub>')}${mop('&middot;')}${mv('L<sub>s</sub>')}`, mv('H'))}` },
        { tag: 'Profile Signature', expr: `${mu('Scooped Addendum/Dedendum + Pitch-Line Ridge')}` },
      ]),
    },
    {
      id: 'bendingFatigue', cat: 'failures', mode: '3d', spin: true, preset3d: 'threeQuarter', color: COL.red, tint: COL.orangeTint,
      sym: 'Fat', name: 'Bending Fatigue (Root Fracture)',
      takeaway: 'Catastrophic tooth breakage caused by cyclic cantilever bending loads pushing on the tooth flank every revolution. A fatigue crack initiates at the high-stress tension root fillet ($\\rho_f$), propagates stepwise across the tooth base leaving curved progression striations (beach marks), and finally snaps off the remaining cross-section.',
      terms: [
        { sym: '&sigma;<sub>b</sub>', def: 'Root fillet tensile bending stress (Lewis equation)' },
        { sym: 'W<sub>t</sub>', def: 'Tangential cyclic load acting near the tooth tip', ref: 'tangentialForce' },
        { sym: 'P<sub>d</sub>', def: 'Diametral pitch (smaller teeth carry higher bending stress)', ref: 'diametralPitch' },
        { sym: 'F', def: 'Tooth face width resisting cantilever bending', ref: 'faceWidth' },
        { sym: 'Y', def: 'Lewis form factor governed by tooth count and root fillet radius', ref: 'filletRadius' },
      ],
      formula: fstack([
        { tag: 'Lewis Bending Stress', expr: `${mv('&sigma;<sub>b</sub>')}${mop('=')}${frac(`${mv('W<sub>t</sub>')}${mop('&middot;')}${mv('P<sub>d</sub>')}`, `${mv('F')}${mop('&middot;')}${mv('Y')}`)}` },
        { tag: 'Fracture Origin', expr: `${mu('Tension Root Fillet (')}${mv('&rho;<sub>f</sub>')}${mu(') &rarr; Cross-Root Crack')}` },
      ]),
    },
    {
      id: 'plasticDeformation', cat: 'failures', mode: '3d', spin: true, preset3d: 'threeQuarter', color: COL.violet, tint: COL.violetTint,
      sym: 'Plf', name: 'Plastic Deformation (Cold Flow / Rippling)',
      takeaway: 'Permanent non-elastic smearing of ductile gear steel when heavy shock overloads or low-speed high-torque rolling push subsurface shear stress past yield strength $S_y$. Material cold-flows radially toward the tooth tip, rolling a sharp overhanging burr (fin) past the dashed original tip profile and forming wavy fish-scale ripples across the active flank.',
      terms: [
        { sym: '&sigma;<sub>eq</sub>', def: 'Equivalent von Mises combined contact and shear stress' },
        { sym: 'S<sub>y</sub>', def: 'Material tensile yield strength (exceeded under heavy shock loads)' },
        { sym: 'a', def: 'Addendum tip zone where cold-flow metal mushrooms into a rolled burr', ref: 'addendum' },
        { sym: 'b', def: 'Dedendum flank where wavy rippling ridges form perpendicular to sliding', ref: 'dedendum' },
      ],
      formula: fstack([
        { tag: 'Yield Onset Criterion', expr: `${mv('&sigma;<sub>eq</sub>')}${mop('&ge;')}${mv('S<sub>y</sub>')}` },
        { tag: '3D Deformation', expr: `${mu('Rolled Tip Burr (Fin) + Wavy Flank Rippling')}` },
      ]),
    },
  ];

  // ===========================================================================
  // 2. PARAMETRIC INVOLUTE SPUR GEAR GEOMETRY (T = 16, m = 16px)
  // ===========================================================================
  const Z1 = 16;
  const Z2 = 16;
  const MOD = 16;
  const RP1 = (MOD * Z1) / 2;    // 128
  const RA1 = RP1 + MOD;         // 144
  const RF1 = RP1 - 1.25 * MOD;  // 108
  const RP2 = (MOD * Z2) / 2;    // 128
  const RA2 = RP2 + MOD;         // 144
  const RF2 = RP2 - 1.25 * MOD;  // 108
  const CENTER_DIST = RP1 + RP2; // 256
  const RFILLET = 5.4;

  function computeGearMetrics(alphaDeg, z = Z1, mod = MOD, xShift = 0, stub = false) {
    const alpha = (alphaDeg * Math.PI) / 180;
    const rp = (mod * z) / 2;
    const ha = (stub ? 0.8 : 1.0) * mod + xShift * mod;
    const hf = (stub ? 1.0 : 1.25) * mod - xShift * mod;
    const ra = rp + ha;
    const rf = Math.max(rp * 0.55, rp - hf);
    const rb = rp * Math.cos(alpha);
    const invAlpha = Math.tan(alpha) - alpha;
    const halfToothP = Math.PI / (2 * z) + (2 * xShift * Math.tan(alpha)) / z;
    const halfToothB = halfToothP + invAlpha;
    const tMax = Math.sqrt(Math.max(0.01, (ra / rb) * (ra / rb) - 1));
    const tPitch = Math.tan(alpha);
    const rFil = Math.min(RFILLET, (rp - rf) * 0.36);
    const deltaFillet = Math.asin(Math.min(0.9, rFil / (rf + rFil)));
    const rFlankT = Math.sqrt((rf + rFil) * (rf + rFil) - rFil * rFil);
    return { alphaDeg, alpha, rp, ra, rf, rb, ha, hf, invAlpha, halfToothP, halfToothB, tMax, tPitch, rFil, deltaFillet, rFlankT };
  }

  // ===========================================================================
  // 3. 2D SPUR GEAR DRAWING PRIMITIVES
  // ===========================================================================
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
    let ry = sy - h / 2;
    rx = Math.max(8, Math.min(viewW - w - 8, rx));
    const topPad = 8;
    ry = Math.max(topPad, Math.min(viewH - h - 8, ry));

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

  // ===========================================================================
  function drawRightAngleMark(ctx, vx, vy, u1x, u1y, u2x, u2y, size = 11, color = COL.ink) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(vx + u1x * size, vy + u1y * size);
    ctx.lineTo(vx + (u1x + u2x) * size, vy + (u1y + u2y) * size);
    ctx.lineTo(vx + u2x * size, vy + u2y * size);
    ctx.stroke();
    ctx.restore();
  }

  // ===========================================================================  // 4. 2D INTERACTIVE SPUR GEAR RENDERER
  // ===========================================================================
  function renderSpur2D(part) {
    /* SPUR_MATING_2D */
    if (part && part.id === 'matingRelations' && window.DRAW_2D_TECH && window.DRAW_2D_TECH.drawMatingRelations2D) {
      window.DRAW_2D_TECH.drawMatingRelations2D(ctx2d, viewW, viewH);
      return;
    }
    /* EQUAL_PITCH_2D */
    if (part && part.id === 'equalPitch' && window.DRAW_2D_TECH && window.DRAW_2D_TECH.drawEqualPitch2D) {
      window.DRAW_2D_TECH.drawEqualPitch2D(ctx2d, viewW, viewH, 'spur');
      return;
    }
    /* SPUR_DUAL_2D */
    if (part && window.DRAW_2D_TECH && (part.id === 'tangentialForce' || part.id === 'radialForce' || part.id === 'normalForce')) {
      const aDeg = typeof activeAlphaDeg === 'number' ? activeAlphaDeg : 20;
      const hi = part.id === 'tangentialForce' ? 'adj' : part.id === 'radialForce' ? 'opp' : 'hyp';
      window.DRAW_2D_TECH.drawSpur2DForceGeom(ctx2d, viewW, viewH, { alphaDeg: aDeg, hi });
      return;
    }
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'pitchPoint' });
    const sc = getScale2D();
    const phaseRad = (animPhase * Math.PI) / 180;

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

    // Pitch Point Friction Rollers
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
        ctx2d.strokeStyle = 'rgba(29, 78, 216, 0.42)';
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
      drawRoller(0, RP1, rot1, 'rgba(29, 78, 216, 0.06)', COL.blue);
      drawRoller(-spreadDist, RP2, rot2, 'rgba(185, 28, 28, 0.06)', COL.orange);
    }

    // Mating Top Ghost Gear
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
    ctx2d.fillStyle = part && part.id === 'drivenGear' ? COL.emeraldTint : isBacklash ? COL.gray100 : '#FAFAFB';
    ctx2d.fill();
    ctx2d.strokeStyle = part && (part.id === 'drivenGear' || part.id === 'dirRotation' || isBacklash) ? COL.ink : COL.gray600;
    ctx2d.lineWidth = (isBacklash || (part && part.id === 'drivenGear') ? 1.4 : 1.0) / sc;
    if (!isBacklash && (!part || (part.id !== 'drivenGear' && part.id !== 'dirRotation'))) {
      ctx2d.setLineDash([5 / sc, 3.5 / sc]);
    }
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.beginPath();
    ctx2d.arc(0, -spreadDist, RP2, 0, Math.PI * 2);
    ctx2d.strokeStyle = part && (isPitchPt || part.id === 'intermeshingPitch') ? COL.blue : COL.gray500;
    ctx2d.lineWidth = (part && (isPitchPt || part.id === 'intermeshingPitch') ? 1.6 : 0.85) / sc;
    ctx2d.setLineDash([8 / sc, 4 / sc, 2 / sc, 4 / sc]);
    ctx2d.stroke();
    ctx2d.restore();

    // Bottom Main Spur Gear
    ctx2d.save();
    ctx2d.globalAlpha = fadeBase;
    traceInvoluteGear(ctx2d, 0, 0, Z1, G, rot1, mainScale, false);
    ctx2d.fillStyle = part && part.id === 'drivingGear' ? COL.blueTint : '#FAFAFB';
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

    // Profile Shift / Stub Teeth / Undercut Overlays
    if (isProfileShift) {
      const Gshift = computeGearMetrics(20, Z1, MOD, profileShiftX, false);
      ctx2d.save();
      traceInvoluteGear(ctx2d, 0, 0, Z1, Gshift, 0, 1.0, false);
      ctx2d.fillStyle = 'rgba(67, 56, 202, 0.14)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.violet;
      ctx2d.lineWidth = 2.0 / sc;
      ctx2d.stroke();
      ctx2d.restore();
    } else if (isStub) {
      const Gstub = computeGearMetrics(20, Z1, MOD, 0, true);
      ctx2d.save();
      traceInvoluteGear(ctx2d, 0, 0, Z1, Gstub, 0, 1.0, false);
      ctx2d.fillStyle = 'rgba(67, 56, 202, 0.15)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.violet;
      ctx2d.lineWidth = 2.0 / sc;
      ctx2d.stroke();
      ctx2d.restore();
    } else if (isUndercut) {
      ctx2d.save();
      traceInvoluteGear(ctx2d, 0, 0, Z1, G, 0, 1.0, true);
      ctx2d.fillStyle = 'rgba(185, 28, 28, 0.12)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.9 / sc;
      ctx2d.stroke();
      ctx2d.restore();
    }

    // Four Reference Diameter Circles
    const circles = [
      { ids: ['tipCircle', 'outsideDia'], r: RA1,  dash: [10, 5],       color: COL.gray600 },
      { ids: ['pitchCircle', 'pitchDia', 'intermeshingPitch'], r: RP1, dash: [12, 4, 2, 4], color: COL.blue },
      { ids: ['baseCircle', 'baseDia', 'basePitch', 'involuteCurve'], r: G.rb, dash: [2.5, 4], color: COL.gray600 },
      { ids: ['rootCircle', 'rootDia'], r: RF1, dash: [5, 4], color: COL.gray600 },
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

    if (!part) return;
    renderSpur2DOverlay(part, G, sc, phaseRad, rot1, rockPhase, mainScale, ghostScale, spreadDist);
  }

  function renderIdlerTrain2D(sc, phaseRad) {
    const G1 = computeGearMetrics(20, 12, 14);
    const G2 = computeGearMetrics(20, 10, 14);
    const G3 = computeGearMetrics(20, 12, 14);
    const d12 = G1.rp + G2.rp;
    const d23 = G2.rp + G3.rp;
    const x1 = -d12, x2 = 0, x3 = d23;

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

  function renderSpeedRatio2D(sc, phaseRad) {
    const G1 = computeGearMetrics(20, 10, 14);
    const G2 = computeGearMetrics(20, 20, 14);
    const x1 = -140;
    const x2 = x1 + G1.rp + G2.rp;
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
    drawLabelPill(ctx2d, s1.x, s1.y + (G1.ra + 28) * sc, 'Pinion (T\u2081 \u00B7 \u03C9\u2081)', COL.blue, 'center', COL.blueTint);
    drawLabelPill(ctx2d, s2.x, s2.y + (G2.ra + 28) * sc, 'Gear (T\u2082 \u00B7 \u03C9\u2082)', COL.emerald, 'center', COL.emeraldTint);
  }

  function renderSpur2DOverlay(part, G, sc, phaseRad, rot1, rockPhase, mainScale, ghostScale, spreadDist) {
    const col = part.color;

    switch (part.id) {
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
        const lbl = part.id === 'outsideDia' ? 'da \u00B7 Outside Diameter' : part.id === 'pitchDia' ? 'd \u00B7 Pitch Circle Diameter' : part.id === 'baseDia' ? 'db \u00B7 Base Diameter' : 'df \u00B7 Root Diameter';
        drawLabelPill(ctx2d, (p1.x + p2.x) / 2, (p1.y + p2.y) / 2 + (part.id === 'baseDia' ? 22 : -16), lbl, col, 'center', part.tint);

        if (part.id === 'baseDia') {
          // Exact Right Triangle O -> T (rb, Adjacent) -> P (Pitch Point, Hypotenuse = r)
          const o = w2s(0, 0);
          const pP = w2s(0, -RP1);
          const pT = w2s(-G.rb * Math.sin(G.alpha), -G.rb * Math.cos(G.alpha));
          ctx2d.save();
          ctx2d.beginPath();
          ctx2d.moveTo(o.x, o.y); ctx2d.lineTo(pT.x, pT.y); ctx2d.lineTo(pP.x, pP.y);
          ctx2d.closePath();
          ctx2d.fillStyle = 'rgba(15, 118, 110, 0.14)';
          ctx2d.fill();
          ctx2d.beginPath();
          ctx2d.moveTo(o.x, o.y);
          ctx2d.arc(o.x, o.y, 40 * sc, -Math.PI / 2 - G.alpha, -Math.PI / 2, false);
          ctx2d.closePath();
          ctx2d.fillStyle = 'rgba(185, 28, 28, 0.22)';
          ctx2d.fill();
          ctx2d.strokeStyle = COL.orange;
          ctx2d.lineWidth = 1.6;
          ctx2d.stroke();
          ctx2d.restore();

          const u1x = (o.x - pT.x) / Math.hypot(o.x - pT.x, o.y - pT.y);
          const u1y = (o.y - pT.y) / Math.hypot(o.x - pT.x, o.y - pT.y);
          const u2x = (pP.x - pT.x) / Math.hypot(pP.x - pT.x, pP.y - pT.y);
          const u2y = (pP.y - pT.y) / Math.hypot(pP.x - pT.x, pP.y - pT.y);
          drawRightAngleMark(ctx2d, pT.x, pT.y, u1x, u1y, u2x, u2y, 10, COL.ink);

          drawVector(ctx2d, o.x, o.y, pP.x, pP.y, COL.blue, 2.0);
          drawVector(ctx2d, o.x, o.y, pT.x, pT.y, COL.emerald, 2.4);
          drawVector(ctx2d, pT.x, pT.y, pP.x, pP.y, COL.gray600, 1.5, false, true);
          drawDot(ctx2d, pT.x, pT.y, COL.emerald, 4.4);
          drawDot(ctx2d, pP.x, pP.y, COL.blue, 4.4);
          drawLabelPill(ctx2d, pT.x - 10, pT.y - 8, 'rb \u00B7 Base Radius', COL.emerald, 'right', COL.emeraldTint);
          
        }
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
        ctx2d.fillStyle = 'rgba(185, 28, 28, 0.16)';
        ctx2d.fillRect(pTip.x - 44, pTip.y, 88, pRoot.y - pTip.y);
        ctx2d.restore();
        drawVector(ctx2d, pTip.x, pTip.y, pRoot.x, pRoot.y, COL.orange, 2.2, true);
        drawLabelPill(ctx2d, pRoot.x + 22, (pTip.y + pRoot.y) / 2, 'c · Root Clearance', COL.orange, 'left', COL.orangeTint);
        break;
      }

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
        const mainLbl = part.id === 'module' ? 'm \u00B7 Module' : 'Pd \u00B7 Diametral Pitch';
        const haLbl = part.id === 'module' ? 'ha = m' : 'a = 1 / Pd';
        drawLabelPill(ctx2d, (pL.x + pR.x) / 2, pL.y + 22, mainLbl, col, 'center', part.tint);
        drawLabelPill(ctx2d, pA2.x + 14, (pA1.y + pA2.y) / 2, haLbl, COL.orange, 'left', COL.orangeTint);
        break;
      }

      case 'numTeeth': {
        const activeTooth = ((Math.floor((animPhase / 360) * Z1) % Z1) + Z1) % Z1;
        for (let i = 0; i < Z1; i++) {
          const a = -Math.PI / 2 + (i * Math.PI * 2) / Z1;
          const pt = w2s((RA1 + 14) * Math.cos(a), (RA1 + 14) * Math.sin(a));
          drawDot(ctx2d, pt.x, pt.y, i === activeTooth ? COL.orange : COL.emerald, i === activeTooth ? 5.5 : 3.2);
        }
        const o = w2s(0, 0);
        drawLabelPill(ctx2d, o.x, o.y, 'T \u00B7 Number of Teeth', COL.emerald, 'center', COL.emeraldTint);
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
        drawLabelPill(ctx2d, (p1.x + p2.x) / 2 + 12, (p1.y + p2.y) / 2 - 20, 'Pc \u00B7 Circular Pitch', col, 'center', part.tint);
        break;
      }

      case 'basePitch': {
        const a1 = -Math.PI / 2 - G.halfToothB;
        const a2 = a1 + (2 * Math.PI) / Z1;
        const invA = Math.tan(G.alpha) - G.alpha;
        const aP1 = a1 + invA;
        const aP2 = a2 + invA;
        const aT1 = a1 + Math.tan(G.alpha);
        const aT2 = a2 + Math.tan(G.alpha);

        // Highlight Base Pitch arc along Base Circle & both consecutive involute flanks
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(w2s(0, 0).x, w2s(0, 0).y, G.rb * sc, a1, a2, false);
        ctx2d.strokeStyle = COL.emerald;
        ctx2d.lineWidth = 3.2;
        ctx2d.stroke();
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

        // Faded tangent Line of Action rays originating from Base Circle (T1 -> P1 and T2 -> P2)
        const pP1 = w2s(RP1 * Math.cos(aP1), RP1 * Math.sin(aP1));
        const pP2 = w2s(RP1 * Math.cos(aP2), RP1 * Math.sin(aP2));
        const pT1 = w2s(G.rb * Math.cos(aT1), G.rb * Math.sin(aT1));
        const pT2 = w2s(G.rb * Math.cos(aT2), G.rb * Math.sin(aT2));

        ctx2d.strokeStyle = 'rgba(15, 118, 110, 0.38)';
        ctx2d.lineWidth = 1.4;
        ctx2d.setLineDash([5, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(pT1.x, pT1.y); ctx2d.lineTo(pP1.x, pP1.y);
        ctx2d.moveTo(pT2.x, pT2.y); ctx2d.lineTo(pP2.x, pP2.y);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        // Exact Right Triangle anchored directly at Pitch Points P1 -> P2 (Hyp = Pc) -> Foot F (Adj = pb)
        const loaDx = pT1.x - pP1.x;
        const loaDy = pT1.y - pP1.y;
        const loaLen = Math.hypot(loaDx, loaDy) || 1;
        const uLx = loaDx / loaLen;
        const uLy = loaDy / loaLen;
        const pcDx = pP2.x - pP1.x;
        const pcDy = pP2.y - pP1.y;
        const projLen = pcDx * uLx + pcDy * uLy;
        const pF = { x: pP1.x + uLx * projLen, y: pP1.y + uLy * projLen };

        ctx2d.beginPath();
        ctx2d.moveTo(pP1.x, pP1.y);
        ctx2d.lineTo(pP2.x, pP2.y);
        ctx2d.lineTo(pF.x, pF.y);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(15, 118, 110, 0.18)';
        ctx2d.fill();

        const angPc = Math.atan2(pcDy, pcDx);
        const angLoa = Math.atan2(uLy, uLx);
        ctx2d.beginPath();
        ctx2d.moveTo(pP1.x, pP1.y);
        ctx2d.arc(pP1.x, pP1.y, Math.min(34, Math.abs(projLen) * 0.48), angPc, angLoa, false);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(185, 28, 28, 0.24)';
        ctx2d.fill();
        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 1.7;
        ctx2d.stroke();

        ctx2d.strokeStyle = COL.gray600;
        ctx2d.lineWidth = 1.35;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath(); ctx2d.moveTo(pF.x, pF.y); ctx2d.lineTo(pP2.x, pP2.y); ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.restore();

        const nFx = (pP2.x - pF.x) / (Math.hypot(pP2.x - pF.x, pP2.y - pF.y) || 1);
        const nFy = (pP2.y - pF.y) / (Math.hypot(pP2.x - pF.x, pP2.y - pF.y) || 1);
        drawRightAngleMark(ctx2d, pF.x, pF.y, -uLx, -uLy, nFx, nFy, 9, COL.ink);

        drawVector(ctx2d, pP1.x, pP1.y, pP2.x, pP2.y, COL.blue, 2.2, true);
        drawVector(ctx2d, pP1.x, pP1.y, pF.x, pF.y, COL.emerald, 2.7, true);

        const pB1 = w2s(G.rb * Math.cos(a1), G.rb * Math.sin(a1));
        const pB2 = w2s(G.rb * Math.cos(a2), G.rb * Math.sin(a2));
        drawDot(ctx2d, pB1.x, pB1.y, COL.emerald, 4.4);
        drawDot(ctx2d, pB2.x, pB2.y, COL.emerald, 4.4);
        drawDot(ctx2d, pP1.x, pP1.y, COL.ink, 4.4);
        drawDot(ctx2d, pP2.x, pP2.y, COL.blue, 4.4);
        drawDot(ctx2d, pF.x, pF.y, COL.emerald, 4.4);

        
        drawLabelPill(ctx2d, pF.x + 14, pF.y + 12, 'pb \u00B7 Base Pitch', COL.emerald, 'left', COL.emeraldTint);
        drawLabelPill(ctx2d, (pB1.x + pB2.x) * 0.5 - 12, (pB1.y + pB2.y) * 0.5 + 22, 'pb \u00B7 Base Arc', COL.emerald, 'right', COL.emeraldTint);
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
        const pMid = { x: (pL.x + pR.x) * 0.5, y: pL.y };
        const pCenterRayEnd = { x: pMid.x, y: Math.min(viewH - 36, pMid.y + 92) };
        const pRightRayEnd = { x: pR.x - (pR.x - pMid.x) * 0.55, y: pCenterRayEnd.y };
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

        ctx2d.fillStyle = 'rgba(29, 78, 216, 0.10)';
        ctx2d.beginPath();
        ctx2d.moveTo(pMid.x, pMid.y); ctx2d.lineTo(pR.x, pR.y); ctx2d.lineTo(pRightRayEnd.x, pRightRayEnd.y); ctx2d.lineTo(pCenterRayEnd.x, pCenterRayEnd.y);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.strokeStyle = COL.blue;
        ctx2d.lineWidth = 1.4;
        ctx2d.setLineDash([5, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(pMid.x, pTip.y - 6); ctx2d.lineTo(pCenterRayEnd.x, pCenterRayEnd.y);
        ctx2d.moveTo(pR.x, pR.y); ctx2d.lineTo(pRightRayEnd.x, pRightRayEnd.y);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        // Faded Whole-Gear Origin Inset (bottom-left) showing full O -> M -> R triangle from gear center
        const boxSize = viewW < 460 ? 96 : 122;
        const bx = 12;
        const by = viewH - boxSize - 12;
        const icx = bx + boxSize * 0.5;
        const icy = by + boxSize * 0.56;
        const ir = boxSize * 0.34;
        const halfAng = Math.max(0.24, Math.PI / Z1 * 1.45); // Slight exaggeration in mini-map for crystal readability
        const iMx = icx;
        const iMy = icy - ir * Math.cos(halfAng);
        const iRx = icx + ir * Math.sin(halfAng);
        const iRy = iMy;

        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.94)';
        ctx2d.strokeStyle = COL.gray300;
        ctx2d.lineWidth = 1.1;
        ctx2d.fillRect(bx, by, boxSize, boxSize);
        ctx2d.strokeRect(bx, by, boxSize, boxSize);

        // Faded pitch circle & root circle in inset
        ctx2d.beginPath();
        ctx2d.arc(icx, icy, ir, 0, Math.PI * 2);
        ctx2d.fillStyle = 'rgba(242, 242, 244, 0.7)';
        ctx2d.fill();
        ctx2d.strokeStyle = 'rgba(29, 78, 216, 0.45)';
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([3, 2]);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        // Highlighted Right Triangle O -> M -> R inside whole gear
        ctx2d.beginPath();
        ctx2d.moveTo(icx, icy); ctx2d.lineTo(iMx, iMy); ctx2d.lineTo(iRx, iRy);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(185, 28, 28, 0.16)';
        ctx2d.fill();

        ctx2d.strokeStyle = COL.blue;
        ctx2d.lineWidth = 1.6;
        ctx2d.beginPath(); ctx2d.moveTo(icx, icy); ctx2d.lineTo(iRx, iRy); ctx2d.stroke();
        ctx2d.strokeStyle = COL.ink;
        ctx2d.lineWidth = 1.2;
        ctx2d.beginPath(); ctx2d.moveTo(icx, icy); ctx2d.lineTo(iMx, iMy); ctx2d.stroke();
        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 2.0;
        ctx2d.beginPath(); ctx2d.moveTo(iMx, iMy); ctx2d.lineTo(iRx, iRy); ctx2d.stroke();

        ctx2d.fillStyle = COL.gray600;
        ctx2d.font = '600 9.5px "JetBrains Mono", monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'top';
        ctx2d.fillText('Origin (Center O)', icx, by + 4);
        ctx2d.restore();

        drawRightAngleMark(ctx2d, iMx, iMy, 1, 0, 0, 1, 6, COL.ink);
        drawDot(ctx2d, icx, icy, COL.ink, 3.0);
        drawDot(ctx2d, iRx, iRy, COL.orange, 3.0);

        drawRightAngleMark(ctx2d, pMid.x, pMid.y, 1, 0, 0, 1, 10, COL.ink);
        drawVector(ctx2d, pL.x, pL.y, pR.x, pR.y, COL.orange, 2.5, true);
        drawDot(ctx2d, pL.x, pL.y, COL.orange, 4.4);
        drawDot(ctx2d, pR.x, pR.y, COL.orange, 4.4);
        drawLabelPill(ctx2d, pMid.x, pMid.y - 24, 'tc \u00B7 Chordal Thickness', COL.orange, 'center', COL.orangeTint);
        drawLabelPill(ctx2d, pR.x + 18, pMid.y + 38, 'Half-Tooth Angle', COL.blue, 'left', COL.blueTint);
        
        break;
      }

      case 'chordalAddendum': {
        const cA = -Math.PI / 2;
        const aL = cA - G.halfToothP;
        const aR = cA + G.halfToothP;
        const pL = w2s(RP1 * Math.cos(aL), RP1 * Math.sin(aL));
        const pR = w2s(RP1 * Math.cos(aR), RP1 * Math.sin(aR));
        const pChordMid = { x: (pL.x + pR.x) / 2, y: pL.y };
        const pPitch = w2s(0, -RP1);
        const pTip = w2s(0, -RA1);

        ctx2d.save();
        ctx2d.strokeStyle = COL.blue;
        ctx2d.lineWidth = 1.6;
        ctx2d.beginPath();
        ctx2d.moveTo(pL.x, pL.y);
        ctx2d.lineTo(pR.x, pR.y);
        ctx2d.stroke();

        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(pL.x - 14, pTip.y);
        ctx2d.lineTo(pR.x + 14, pTip.y);
        ctx2d.stroke();
        ctx2d.restore();

        drawVector(ctx2d, pChordMid.x, pChordMid.y, pTip.x, pTip.y, COL.orange, 2.4, true);
        drawDot(ctx2d, pL.x, pL.y, COL.blue, 3.8);
        drawDot(ctx2d, pR.x, pR.y, COL.blue, 3.8);
        drawDot(ctx2d, pPitch.x, pPitch.y, COL.blue, 3.4);
        drawDot(ctx2d, pTip.x, pTip.y, COL.orange, 4.4);
        drawLabelPill(ctx2d, pR.x + 16, (pChordMid.y + pTip.y) / 2, 'ac \u00B7 Chordal Addendum', COL.orange, 'left', COL.orangeTint);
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
          ctx2d.fillStyle = 'rgba(185, 28, 28, 0.16)';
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

      case 'involuteProfile': {
        const cA = -Math.PI / 2;
        const aBaseL = cA - G.halfToothB;
        const aBaseR = cA + G.halfToothB;
        const steps = 14;
        ctx2d.save();
        ctx2d.beginPath();
        const pRootL = w2s(G.rf * Math.cos(aBaseL - G.deltaFillet), G.rf * Math.sin(aBaseL - G.deltaFillet));
        ctx2d.moveTo(pRootL.x, pRootL.y);
        for (let s = 0; s <= steps; s++) {
          const pt = involutePt(G.rb, (s / steps) * G.tMax, aBaseL, 1);
          const sp = w2s(pt.x, pt.y);
          ctx2d.lineTo(sp.x, sp.y);
        }
        for (let s = steps; s >= 0; s--) {
          const pt = involutePt(G.rb, (s / steps) * G.tMax, aBaseR, -1);
          const sp = w2s(pt.x, pt.y);
          ctx2d.lineTo(sp.x, sp.y);
        }
        const pRootR = w2s(G.rf * Math.cos(aBaseR + G.deltaFillet), G.rf * Math.sin(aBaseR + G.deltaFillet));
        ctx2d.lineTo(pRootR.x, pRootR.y);
        ctx2d.strokeStyle = COL.violet;
        ctx2d.lineWidth = 3.0;
        ctx2d.stroke();
        ctx2d.restore();

        const pTip = w2s(0, -RA1);
        const pMid = w2s(0, -RP1);
        drawDot(ctx2d, pTip.x, pTip.y, COL.violet, 4.6);
        drawLabelPill(ctx2d, pMid.x + 30, pMid.y - 16, 'Involute Tooth Profile', COL.violet, 'left', COL.violetTint);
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
        drawLabelPill(ctx2d, pStub.x + 24, pStub.y, 'Stub Teeth (Shortened a)', COL.violet, 'left', COL.violetTint);
        break;
      }

      case 'centerDistance': {
        const o1 = w2s(0, 0);
        const o2 = w2s(0, -CENTER_DIST);
        drawVector(ctx2d, o1.x, o1.y, o2.x, o2.y, col, 2.2, true, true, -animPhase * 0.4);
        drawDot(ctx2d, o1.x, o1.y, col, 4.4);
        drawDot(ctx2d, o2.x, o2.y, col, 4.4);
        drawLabelPill(ctx2d, o1.x + 14, (o1.y + o2.y) / 2, 'C · Center Distance', col, 'left', part.tint);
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
        drawLabelPill(ctx2d, cPt.x - 12, cPt.y - 18, 'K · Contact Point', COL.orange, 'right', COL.orangeTint);
        break;
      }

      case 'lineOfAction': {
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
              drawLabelPill(ctx2d, cp.x, cp.y - 20, 'In Mesh', COL.orange, 'center', COL.orangeTint);
            }
          }
        }

        drawLabelPill(
          ctx2d,
          pEnd.x + 12,
          pEnd.y - 10,
          part.id === 'pathOfContact' ? 'g\u03B1 \u00B7 Length of Path of Contact' : '\u03B5\u03B8p \u00B7 Contact Ratio',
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

        // Shaded force right triangle (Adj = Wt, Opp = Wr, Hyp = Wn)
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.moveTo(pPt.x, pPt.y);
        ctx2d.lineTo(wnX, pPt.y);
        ctx2d.lineTo(wnX, wnY);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(15, 118, 110, 0.10)';
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(pPt.x, pPt.y);
        ctx2d.arc(pPt.x, pPt.y, 58, 0, -G.alpha, true);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(185, 28, 28, 0.18)';
        ctx2d.fill();
        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 2.0;
        ctx2d.stroke();
        ctx2d.restore();

        drawRightAngleMark(ctx2d, wnX, pPt.y, -1, 0, 0, -1, Math.min(12, wrPx * 0.45), COL.ink);
        drawVector(ctx2d, pPt.x, pPt.y, wnX, pPt.y, COL.blue, 2.5);
        drawVector(ctx2d, wnX, pPt.y, wnX, wnY, COL.orange, 2.3);
        drawVector(ctx2d, pPt.x, pPt.y, wnX, wnY, COL.emerald, 2.7);
        drawDot(ctx2d, pPt.x, pPt.y, COL.ink, 4.6);

        drawLabelPill(ctx2d, pPt.x + wtPx * 0.5, pPt.y + 20, 'Wt \u00B7 Tangential', COL.blue, 'center', COL.blueTint);
        drawLabelPill(ctx2d, wnX + 12, pPt.y - wrPx * 0.5, 'Wr \u00B7 Radial', COL.orange, 'left', COL.orangeTint);
        drawLabelPill(ctx2d, wnX + 10, wnY - 18, 'Wn \u00B7 Normal Force', COL.emerald, 'left', COL.emeraldTint);
        drawLabelPill(ctx2d, pPt.x - 16, pPt.y - 30, `\u03B8p = ${activeAlphaDeg.toFixed(1)}\u00B0`, COL.orange, 'right', COL.orangeTint);
        break;
      }

      case 'operatingPressureAngle': {
        const pPt = w2s(0, -spreadDist / 2);
        const o1 = w2s(0, 0);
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

        const t1 = w2s(-G.rb * Math.sin(alphaW), -G.rb * Math.cos(alphaW));
        const t2 = w2s(G.rb * Math.sin(alphaW), -spreadDist + G.rb * Math.cos(alphaW));

        // Right triangle O1 -> T1 (Adj = rb) -> Pw (Hyp = aw/2)
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.moveTo(o1.x, o1.y); ctx2d.lineTo(t1.x, t1.y); ctx2d.lineTo(pPt.x, pPt.y);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(154, 52, 18, 0.12)';
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(pPt.x, pPt.y);
        ctx2d.arc(pPt.x, pPt.y, 58, 0, -alphaW, true);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(154, 52, 18, 0.20)';
        ctx2d.fill();
        ctx2d.strokeStyle = COL.amber;
        ctx2d.lineWidth = 2.0;
        ctx2d.stroke();
        ctx2d.restore();

        const u1x = (o1.x - t1.x) / Math.hypot(o1.x - t1.x, o1.y - t1.y);
        const u1y = (o1.y - t1.y) / Math.hypot(o1.x - t1.x, o1.y - t1.y);
        const u2x = (pPt.x - t1.x) / Math.hypot(pPt.x - t1.x, pPt.y - t1.y);
        const u2y = (pPt.y - t1.y) / Math.hypot(pPt.x - t1.x, pPt.y - t1.y);
        drawRightAngleMark(ctx2d, t1.x, t1.y, u1x, u1y, u2x, u2y, 10, COL.ink);

        drawVector(ctx2d, o1.x, o1.y, t1.x, t1.y, COL.emerald, 2.0);
        drawVector(ctx2d, o1.x, o1.y, pPt.x, pPt.y, COL.blue, 1.8, false, true);
        drawVector(ctx2d, t1.x, t1.y, t2.x, t2.y, COL.amber, 2.4, true);
        drawDot(ctx2d, t1.x, t1.y, COL.emerald, 4.4);
        drawDot(ctx2d, pPt.x, pPt.y, COL.ink, 4.6);
        drawLabelPill(ctx2d, t1.x - 10, t1.y + 12, 'rb \u00B7 Base Radius', COL.emerald, 'right', COL.emeraldTint);
        drawLabelPill(ctx2d, pPt.x + 18, pPt.y + 24, `\u03B8op = ${((alphaW * 180) / Math.PI).toFixed(1)}\u00B0`, COL.amber, 'left', COL.amberTint);
        break;
      }

      case 'drivingGear': {
        const o1 = w2s(0, 0);
        drawCurvedDirArrow(ctx2d, o1.x, o1.y, 62 * sc, -2.3, -0.7, false, COL.blue, 2.6);
        drawLabelPill(ctx2d, o1.x, o1.y, 'Driving Gear (τ₁)', COL.blue, 'center', COL.blueTint);
        break;
      }

      case 'drivenGear': {
        const o2 = w2s(0, -CENTER_DIST);
        drawCurvedDirArrow(ctx2d, o2.x, o2.y, 62 * sc, 2.3, 0.7, true, COL.emerald, 2.6);
        drawLabelPill(ctx2d, o2.x, o2.y, 'Driven Gear (τ₂)', COL.emerald, 'center', COL.emeraldTint);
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

  // ===========================================================================
  // 5. TRUE ORTHOGRAPHIC SOLID 3D SPUR GEAR ENGINE
  // ===========================================================================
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
  const LE_3D = 20;
  const RELIEF_ANG_3D = 0.025;
  const R_HUB_3D = 76;
  const Y_SHIFT_3D = -110;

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

    const zTrans = Z_HALF_3D - LE_3D;
    const zSlices =
      modType === 'crowning'
        ? [-48, -36, -24, -12, 0, 12, 24, 36, 48]
        /* === SPUR_FAILURE_ZSLICES === */ : (modType === 'worn' || modType === 'plastic') ? [-48, -36, -24, -12, 0, 12, 24, 36, 48]
        : modType === 'endRelief'
        ? [-Z_HALF_3D, -zTrans, zTrans, Z_HALF_3D]
        : [-Z_HALF_3D, Z_HALF_3D];

    const flankAdjust = (ptObj, z) => {
      if (ptObj.r <= RF1 + 2) return ptObj.alpha;
      const cA = Math.PI / 2 + ptObj.toothIdx * pitchAng;
      if (Math.abs(ptObj.alpha - cA) < 1e-6) return ptObj.alpha;
      const sign = ptObj.alpha < cA ? 1 : -1;
      const u = Math.abs(z) / Z_HALF_3D;
      if (modType === 'crowning') return ptObj.alpha + sign * 0.036 * u * u;
      /* === SPUR_FAILURE_FLANKADJ_START === */
      if (modType === 'worn' && ptObj.toothIdx === 0) {
        const distP = Math.abs(ptObj.r - RP1) / 16;
        const scoop = Math.min(1, distP * distP) * 0.022;
        return ptObj.alpha + sign * scoop;
      }
      if (modType === 'plastic' && ptObj.toothIdx === 0) {
        const tipU = Math.max(0, (ptObj.r - (RA1 - 6)) / 6);
        const burrOut = -0.022 * tipU * tipU;
        const ripple = Math.sin((ptObj.r - RF1) * 0.65) * 0.0045 * (1 - tipU * 0.5);
        return ptObj.alpha + sign * (burrOut + ripple);
      }
      /* === SPUR_FAILURE_FLANKADJ_END === */
      if (modType === 'endRelief') {
        const endU = Math.max(0, (Math.abs(z) - zTrans) / LE_3D);
        return ptObj.alpha + sign * RELIEF_ANG_3D * endU;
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

    [
      { z: Z_HALF_3D, out: { x: 0, y: 0, z: 1 } },
      { z: -Z_HALF_3D, out: { x: 0, y: 0, z: -1 } },
    ].forEach(({ z, out }) => {
      for (let i = 0; i < N - 1; i++) {
        const h0 = clean[i].alpha, h1 = clean[i + 1].alpha;
        const a0 = flankAdjust(clean[i], z), a1 = flankAdjust(clean[i + 1], z);
        const r0 = clean[i].r, r1 = clean[i + 1].r;
        addQuad(pt(h0, R_HUB_3D, z), pt(h1, R_HUB_3D, z), pt(a1, r1, z), pt(a0, r0, z), out, [true, i === N - 2, true, i === 0]);
      }
    });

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
        const isToothQuad = pA.r > RF1 + 2 || pB.r > RF1 + 2;
        const c0 = s === 0 || (modType === 'endRelief' && s >= 1 && isToothQuad);
        const c2 = s === zSlices.length - 2 || (modType === 'endRelief' && s <= zSlices.length - 3 && isToothQuad);
        addQuad(q0, q1, q2, q3, out, [c0, pB.isCrease, c2, pA.isCrease], tag);
      }
    }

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

  /* === SPUR_FAILURE_HELPERS_START === */
  const MESH_WORN = buildSpur3DMesh('worn');
  const MESH_PLASTIC = buildSpur3DMesh('plastic');
  const FAILURE_3D_IDS = ['pitting', 'scoringScuffing', 'abrasiveWear', 'bendingFatigue', 'plasticDeformation'];
  let failureSeverity = 'moderate'; // 'early' | 'moderate' | 'severe'
  let failureShowInset = true;

  function renderSpurContextBar(part, bar, refreshView) {
    /* === SPUR_OV3D_CTX_START === */
    if (!part && typeof isPart3D === 'function' && isPart3D(getActiveGear(), null)) {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Orthographic 3D Views">
            <button type="button" class="seg-btn ${activePreset3D === 'threeQuarter' ? 'active' : ''}" data-preset="threeQuarter">3/4 View</button>
            <button type="button" class="seg-btn ${activePreset3D === 'front' ? 'active' : ''}" data-preset="front">Front</button>
            <button type="button" class="seg-btn ${activePreset3D === 'side' ? 'active' : ''}" data-preset="side">Side</button>
            <button type="button" class="seg-btn ${activePreset3D === 'top' ? 'active' : ''}" data-preset="top">Top</button>
          </div>
          <div class="seg-group" role="group" aria-label="Assembly layout">
            <button type="button" class="seg-btn ${!spurOvExploded ? 'active' : ''}" data-spur-exp="0">Assembled</button>
            <button type="button" class="seg-btn ${spurOvExploded ? 'active' : ''}" data-spur-exp="1">Exploded</button>
          </div>
        </div>
        <span class="hint-chip">Drag to orbit &bull; Scroll/Pinch to zoom</span>
      `;
      bar.querySelectorAll('[data-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          const key = b.dataset.preset;
          if (!PRESETS_3D[key]) return;
          activePreset3D = key;
          targetYaw3D = PRESETS_3D[key].yaw;
          targetPitch3D = PRESETS_3D[key].pitch;
          if (typeof refreshView === 'function') refreshView(part, false);
          else renderSpurContextBar(part, bar, refreshView);
        });
      });
      bar.querySelectorAll('[data-spur-exp]').forEach((b) => {
        b.addEventListener('click', () => {
          spurOvExploded = b.dataset.spurExp === '1';
          if (typeof refreshView === 'function') refreshView(part, false);
          else renderSpurContextBar(part, bar, refreshView);
        });
      });
      return true;
    }
    /* === SPUR_OV3D_CTX_END === */
    if (!part || !FAILURE_3D_IDS.includes(part.id)) return false;
    bar.classList.remove('is-hidden');
    bar.innerHTML = `
      <div class="ctx-cluster">
        <div class="seg-group" role="group" aria-label="Orthographic 3D Views">
          <button type="button" class="seg-btn ${activePreset3D === 'threeQuarter' ? 'active' : ''}" data-preset="threeQuarter">3/4 View</button>
          <button type="button" class="seg-btn ${activePreset3D === 'front' ? 'active' : ''}" data-preset="front">Front</button>
          <button type="button" class="seg-btn ${activePreset3D === 'side' ? 'active' : ''}" data-preset="side">Side</button>
          <button type="button" class="seg-btn ${activePreset3D === 'top' ? 'active' : ''}" data-preset="top">Top</button>
        </div>
        <div class="seg-group" role="group" aria-label="Damage severity">
          <button type="button" class="seg-btn ${failureSeverity === 'early' ? 'active' : ''}" data-fsev="early">Early</button>
          <button type="button" class="seg-btn ${failureSeverity === 'moderate' ? 'active' : ''}" data-fsev="moderate">Moderate</button>
          <button type="button" class="seg-btn ${failureSeverity === 'severe' ? 'active' : ''}" data-fsev="severe">Severe</button>
        </div>
        <button type="button" class="flat-btn ${failureShowInset ? 'is-active' : ''}" data-finset="1" title="Toggle engineering cross-section inset">Inset: ${failureShowInset ? 'ON' : 'OFF'}</button>
      </div>
      <span class="hint-chip">Drag to orbit &bull; Scroll/Pinch to zoom</span>
    `;
    bar.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const key = b.dataset.preset;
        if (!PRESETS_3D[key]) return;
        activePreset3D = key;
        targetYaw3D = PRESETS_3D[key].yaw;
        targetPitch3D = PRESETS_3D[key].pitch;
        if (typeof refreshView === 'function') refreshView(part, false);
        else renderSpurContextBar(part, bar, refreshView);
      });
    });
    bar.querySelectorAll('[data-fsev]').forEach((b) => {
      b.addEventListener('click', () => {
        failureSeverity = b.dataset.fsev || 'moderate';
        if (typeof refreshView === 'function') refreshView(part, false);
        else renderSpurContextBar(part, bar, refreshView);
      });
    });
    bar.querySelectorAll('[data-finset]').forEach((b) => {
      b.addEventListener('click', () => {
        failureShowInset = !failureShowInset;
        if (typeof refreshView === 'function') refreshView(part, false);
        else renderSpurContextBar(part, bar, refreshView);
      });
    });
    return true;
  }

  function flankRPt3D(uRad, zPos, outOffset = 0.45) {
    const r = RF1 + (RA1 - RF1) * Math.max(0, Math.min(1, uRad));
    const aFlankR = Math.PI / 2 - G3D.halfToothB;
    let a;
    if (r <= G3D.rb) {
      const frac = Math.max(0, (G3D.rb - r) / Math.max(1, G3D.rb - RF1));
      a = aFlankR - 0.028 * frac;
    } else {
      const t = Math.sqrt(Math.max(0, (r / G3D.rb) * (r / G3D.rb) - 1));
      a = aFlankR + (t - Math.atan(t));
    }
    return {
      x: r * Math.cos(a) + outOffset * 0.94,
      y: r * Math.sin(a) + Y_SHIFT_3D + outOffset * 0.34,
      z: zPos,
    };
  }

  function flankLPt3D(uRad, zPos, outOffset = 0.45) {
    const p = flankRPt3D(uRad, zPos, outOffset);
    return { x: -p.x, y: p.y, z: p.z };
  }

  function drawFlankRLine3D(u0, z0, u1, z1, strokeCol, lw, dash) {
    const segs = 8;
    ctx3d.save();
    ctx3d.strokeStyle = strokeCol;
    ctx3d.lineWidth = lw;
    ctx3d.lineCap = 'round';
    ctx3d.setLineDash(dash || []);
    ctx3d.beginPath();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const pt = projectOrtho(flankRPt3D(u0 + (u1 - u0) * t, z0 + (z1 - z0) * t, 0.55));
      if (i === 0) ctx3d.moveTo(pt.x, pt.y);
      else ctx3d.lineTo(pt.x, pt.y);
    }
    ctx3d.stroke();
    ctx3d.restore();
  }

  function drawFlankRPatch3D(uMid, zMid, du, dz, fillCol, strokeCol, lw = 0.9, irregularity = 0.18, seed = 1) {
    const segs = 12;
    ctx3d.save();
    ctx3d.beginPath();
    for (let i = 0; i < segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      const wob = 1 + irregularity * Math.sin(ang * 3 + seed * 2.1) * Math.cos(ang * 2 - seed);
      const u = Math.max(0.06, Math.min(0.95, uMid + Math.cos(ang) * du * wob));
      const z = Math.max(-Z_HALF_3D + 3, Math.min(Z_HALF_3D - 3, zMid + Math.sin(ang) * dz * wob));
      const s = projectOrtho(flankRPt3D(u, z, 0.6));
      if (i === 0) ctx3d.moveTo(s.x, s.y);
      else ctx3d.lineTo(s.x, s.y);
    }
    ctx3d.closePath();
    ctx3d.fillStyle = fillCol;
    ctx3d.fill();
    if (strokeCol) {
      ctx3d.strokeStyle = strokeCol;
      ctx3d.lineWidth = lw;
      ctx3d.stroke();
    }
    ctx3d.restore();
  }

  function drawFlankRCallout3D(anchor3, labelX, labelY, text, color, align, bg) {
    if (typeof showLabels !== 'undefined' && !showLabels) return;
    const sA = projectOrtho(anchor3);
    ctx3d.save();
    ctx3d.strokeStyle = color;
    ctx3d.lineWidth = 1.15;
    ctx3d.globalAlpha = 0.72;
    ctx3d.beginPath();
    ctx3d.moveTo(sA.x, sA.y);
    ctx3d.lineTo(labelX, labelY);
    ctx3d.stroke();
    ctx3d.restore();
    drawDot(ctx3d, sA.x, sA.y, color, 3.6);
    drawLabelPill(ctx3d, labelX, labelY, text, color, align, bg);
  }

  /* === SPUR_FAILURE_INSET_HELPERS_START === */
  function flankRPtTooth3D(uRad, zPos, toothIdx = 0, outOffset = 0.45) {
    const pitchAng = (Math.PI * 2) / Z1;
    const r = RF1 + (RA1 - RF1) * Math.max(0, Math.min(1, uRad));
    const rot = toothIdx * pitchAng;
    const cA = Math.PI / 2 + rot;
    const aFlankR = cA - G3D.halfToothB;
    let a;
    if (r <= G3D.rb) {
      const frac = Math.max(0, (G3D.rb - r) / Math.max(1, G3D.rb - RF1));
      a = aFlankR - 0.028 * frac;
    } else {
      const t = Math.sqrt(Math.max(0, (r / G3D.rb) * (r / G3D.rb) - 1));
      a = aFlankR + (t - Math.atan(t));
    }
    const nx = 0.94 * Math.cos(rot) - 0.34 * Math.sin(rot);
    const ny = 0.94 * Math.sin(rot) + 0.34 * Math.cos(rot);
    return {
      x: r * Math.cos(a) + outOffset * nx,
      y: r * Math.sin(a) + Y_SHIFT_3D + outOffset * ny,
      z: zPos,
    };
  }

  function isToothFlankRVisible(toothIdx = 0) {
    const rot = toothIdx * ((Math.PI * 2) / Z1);
    const nx = 0.94 * Math.cos(rot) - 0.34 * Math.sin(rot);
    const ny = 0.94 * Math.sin(rot) + 0.34 * Math.cos(rot);
    return rotateOrtho({ x: nx, y: ny, z: 0 }, yaw3D, pitch3D).z > -0.04;
  }

  function drawFlankToothLine3D(toothIdx, u0, z0, u1, z1, strokeCol, lw, dash) {
    const segs = 8;
    ctx3d.save();
    ctx3d.strokeStyle = strokeCol;
    ctx3d.lineWidth = lw;
    ctx3d.lineCap = 'round';
    ctx3d.setLineDash(dash || []);
    ctx3d.beginPath();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const pt = projectOrtho(flankRPtTooth3D(u0 + (u1 - u0) * t, z0 + (z1 - z0) * t, toothIdx, 0.55));
      if (i === 0) ctx3d.moveTo(pt.x, pt.y);
      else ctx3d.lineTo(pt.x, pt.y);
    }
    ctx3d.stroke();
    ctx3d.restore();
  }

  function drawFlankToothPatch3D(toothIdx, uMid, zMid, du, dz, fillCol, strokeCol, lw = 0.9, irregularity = 0.2, seed = 1) {
    const segs = 12;
    ctx3d.save();
    ctx3d.beginPath();
    for (let i = 0; i < segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      const wob = 1 + irregularity * Math.sin(ang * 3 + seed * 2.1) * Math.cos(ang * 2 - seed);
      const u = Math.max(0.06, Math.min(0.95, uMid + Math.cos(ang) * du * wob));
      const z = Math.max(-Z_HALF_3D + 3, Math.min(Z_HALF_3D - 3, zMid + Math.sin(ang) * dz * wob));
      const s = projectOrtho(flankRPtTooth3D(u, z, toothIdx, 0.62));
      if (i === 0) ctx3d.moveTo(s.x, s.y);
      else ctx3d.lineTo(s.x, s.y);
    }
    ctx3d.closePath();
    ctx3d.fillStyle = fillCol;
    ctx3d.fill();
    if (strokeCol) {
      ctx3d.strokeStyle = strokeCol;
      ctx3d.lineWidth = lw;
      ctx3d.stroke();
    }
    ctx3d.restore();
  }

  function drawFailureInsetCard(title, borderCol, drawContent) {
    if (!failureShowInset) return;
    const compact = viewW < 520;
    const w = compact ? 168 : 226;
    const h = compact ? 100 : 132;
    const x = 10;
    const y = viewH - h - 10;
    if (y < 42) return;

    ctx3d.save();
    ctx3d.fillStyle = '#FAFAFA';
    ctx3d.strokeStyle = borderCol;
    ctx3d.lineWidth = 1.35;
    ctx3d.beginPath();
    ctx3d.rect(x, y, w, h);
    ctx3d.fill();
    ctx3d.stroke();

    // Header strip
    const headH = compact ? 17 : 20;
    ctx3d.fillStyle = '#F1F5F9';
    ctx3d.fillRect(x + 0.7, y + 0.7, w - 1.4, headH);
    ctx3d.strokeStyle = borderCol;
    ctx3d.lineWidth = 0.85;
    ctx3d.beginPath();
    ctx3d.moveTo(x, y + headH);
    ctx3d.lineTo(x + w, y + headH);
    ctx3d.stroke();

    ctx3d.fillStyle = COL.ink;
    ctx3d.font = `700 ${compact ? 8.5 : 9.5}px "JetBrains Mono", monospace`;
    ctx3d.textAlign = 'left';
    ctx3d.textBaseline = 'middle';
    ctx3d.fillText(title, x + 6, y + headH * 0.5 + 0.5);

    // Clip to inner body
    ctx3d.beginPath();
    ctx3d.rect(x + 1, y + headH + 1, w - 2, h - headH - 2);
    ctx3d.clip();
    drawContent({ x: x + 4, y: y + headH + 3, w: w - 8, h: h - headH - 6, compact });
    ctx3d.restore();
  }

  function drawPittingInset(sevIdx, pulse) {
    drawFailureInsetCard('SUBSURFACE HERTZIAN FATIGUE', COL.red, ({ x, y, w, h, compact }) => {
      const surfY = y + h * 0.36;
      const cx = x + w * 0.44;
      const bHalf = w * 0.16;

      // Steel tooth subsurface body below surfY
      ctx3d.fillStyle = '#E4E4E7';
      ctx3d.fillRect(x, surfY, w, y + h - surfY);

      // Mating curved tooth pressing down at pitch contact (width 2b)
      ctx3d.fillStyle = 'rgba(29, 78, 216, 0.14)';
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.3;
      ctx3d.beginPath();
      ctx3d.moveTo(cx - bHalf * 2.1, y + 3);
      ctx3d.quadraticCurveTo(cx, surfY + 5, cx + bHalf * 2.1, y + 3);
      ctx3d.closePath();
      ctx3d.fill();
      ctx3d.stroke();

      // Normal compressive load arrow Wn pressing into contact patch
      const loadY0 = y + 4;
      const loadY1 = surfY - 2;
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.8;
      ctx3d.beginPath();
      ctx3d.moveTo(cx, loadY0);
      ctx3d.lineTo(cx, loadY1);
      ctx3d.stroke();
      drawArrowHead(ctx3d, cx, loadY1, Math.PI * 0.5, COL.blue, 6);

      // Surface line (with spalled crater depression in Moderate/Severe)
      ctx3d.strokeStyle = COL.ink;
      ctx3d.lineWidth = 1.4;
      ctx3d.beginPath();
      ctx3d.moveTo(x, surfY);
      if (sevIdx === 2) {
        ctx3d.lineTo(cx - bHalf * 0.95, surfY);
        ctx3d.lineTo(cx - bHalf * 0.55, surfY + h * 0.25);
        ctx3d.lineTo(cx + bHalf * 0.35, surfY + h * 0.27);
        ctx3d.lineTo(cx + bHalf * 0.85, surfY + h * 0.12);
        ctx3d.lineTo(cx + bHalf * 1.15, surfY);
        ctx3d.lineTo(x + w, surfY);
      } else {
        ctx3d.lineTo(x + w, surfY);
      }
      ctx3d.stroke();

      // Subsurface Hertzian shear stress contours peaking at z0 = 0.78b below surface
      const zPeak = surfY + h * 0.27;
      for (let r = 3; r >= 1; r--) {
        ctx3d.fillStyle = r === 1 ? 'rgba(220, 38, 38, 0.34)' : r === 2 ? 'rgba(234, 88, 12, 0.20)' : 'rgba(217, 119, 6, 0.12)';
        ctx3d.strokeStyle = r === 1 ? COL.red : COL.orange;
        ctx3d.lineWidth = 0.8;
        ctx3d.beginPath();
        ctx3d.ellipse(cx, zPeak, bHalf * (0.42 * r + 0.1 * pulse), h * (0.075 * r), 0, 0, Math.PI * 2);
        ctx3d.fill();
        ctx3d.stroke();
      }

      // Severity-driven subsurface crack -> surface break -> detached spalling flake
      ctx3d.strokeStyle = '#DC2626';
      ctx3d.lineWidth = 1.7;
      ctx3d.beginPath();
      if (sevIdx === 0) {
        // Early: subsurface crack nucleating right at tau_max (0.78b)
        ctx3d.moveTo(cx - bHalf * 0.45, zPeak + 1);
        ctx3d.lineTo(cx + bHalf * 0.1, zPeak - 2);
        ctx3d.lineTo(cx + bHalf * 0.5, zPeak + 2);
        ctx3d.stroke();
      } else if (sevIdx === 1) {
        // Moderate: crack propagates diagonally up to surface, opening first pit
        ctx3d.moveTo(cx - bHalf * 0.65, zPeak + 2);
        ctx3d.lineTo(cx - bHalf * 0.1, zPeak - 1);
        ctx3d.lineTo(cx + bHalf * 0.35, surfY + 4);
        ctx3d.lineTo(cx + bHalf * 0.55, surfY);
        ctx3d.stroke();
      } else {
        // Severe: jagged empty pit floor + popped metal flake lifting away
        ctx3d.fillStyle = '#27272A';
        ctx3d.beginPath();
        ctx3d.moveTo(cx - bHalf * 0.95, surfY);
        ctx3d.lineTo(cx - bHalf * 0.55, surfY + h * 0.25);
        ctx3d.lineTo(cx + bHalf * 0.35, surfY + h * 0.27);
        ctx3d.lineTo(cx + bHalf * 0.85, surfY + h * 0.12);
        ctx3d.lineTo(cx + bHalf * 1.15, surfY);
        ctx3d.closePath();
        ctx3d.fill();

        const lift = 6 + pulse * 4;
        ctx3d.fillStyle = '#D4D4D8';
        ctx3d.strokeStyle = COL.red;
        ctx3d.lineWidth = 1.1;
        ctx3d.beginPath();
        ctx3d.moveTo(cx - bHalf * 0.7, surfY - lift);
        ctx3d.lineTo(cx + bHalf * 0.85, surfY - lift - 2);
        ctx3d.lineTo(cx + bHalf * 0.45, surfY - lift + 6);
        ctx3d.lineTo(cx - bHalf * 0.4, surfY - lift + 5);
        ctx3d.closePath();
        ctx3d.fill();
        ctx3d.stroke();
      }

      // Clean micro-annotations on right side of inset
      ctx3d.fillStyle = COL.ink;
      ctx3d.font = `600 ${compact ? 7.5 : 8.5}px "JetBrains Mono", monospace`;
      ctx3d.textAlign = 'left';
      ctx3d.textBaseline = 'middle';
      const tx = cx + bHalf * 1.35;
      ctx3d.fillStyle = COL.blue;
      ctx3d.fillText('Wn (Contact)', tx, y + h * 0.17);
      ctx3d.fillStyle = COL.red;
      ctx3d.fillText('\u03C4max @ 0.78b', tx, zPeak);
      ctx3d.fillStyle = COL.gray600;
      const stageTxt = sevIdx === 0 ? '1. Crack forms' : sevIdx === 1 ? '2. Breaks skin' : '3. Flake pops';
      ctx3d.fillText(stageTxt, tx, y + h * 0.86);
    });
  }

  function drawScuffingInset(sevIdx, pulse) {
    drawFailureInsetCard('SLIDING & OIL FILM BREAKDOWN', COL.orange, ({ x, y, w, h, compact }) => {
      const yTop = y + 7;
      const yBot = y + h - 9;
      const yMid = (yTop + yBot) * 0.5;

      // Left panel: V-shaped Sliding Velocity |vs| profile (0 at pitch line, peak at tip & root)
      const xAxis = x + w * 0.28;
      const maxSpan = w * 0.22;

      ctx3d.strokeStyle = COL.gray400;
      ctx3d.lineWidth = 1.0;
      ctx3d.beginPath();
      ctx3d.moveTo(xAxis, yTop);
      ctx3d.lineTo(xAxis, yBot);
      ctx3d.stroke();

      // Pitch line horizontal dashed divider across full inset
      ctx3d.strokeStyle = COL.emerald;
      ctx3d.lineWidth = 1.1;
      ctx3d.setLineDash([3, 2]);
      ctx3d.beginPath();
      ctx3d.moveTo(x, yMid);
      ctx3d.lineTo(x + w, yMid);
      ctx3d.stroke();
      ctx3d.setLineDash([]);

      // Filled V-profile of |vs|
      ctx3d.fillStyle = 'rgba(234, 88, 12, 0.22)';
      ctx3d.strokeStyle = COL.orange;
      ctx3d.lineWidth = 1.6;
      ctx3d.beginPath();
      ctx3d.moveTo(xAxis, yTop);
      ctx3d.lineTo(xAxis + maxSpan, yTop);
      ctx3d.lineTo(xAxis, yMid);
      ctx3d.lineTo(xAxis + maxSpan * 0.92, yBot);
      ctx3d.lineTo(xAxis, yBot);
      ctx3d.closePath();
      ctx3d.fill();
      ctx3d.stroke();

      // Right panel: EHL Oil Film (blue) intact at pitch line, breaking down to metal-to-metal red welds at tip & root
      const filmX = x + w * 0.62;
      const filmW = w * 0.14;
      const tearFrac = sevIdx === 0 ? 0.22 : sevIdx === 1 ? 0.34 : 0.42;

      // Intact blue oil film band in center
      const oilTop = yTop + (yBot - yTop) * tearFrac;
      const oilBot = yBot - (yBot - yTop) * tearFrac;
      ctx3d.fillStyle = 'rgba(37, 99, 235, 0.32)';
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.1;
      ctx3d.fillRect(filmX, oilTop, filmW, oilBot - oilTop);
      ctx3d.strokeRect(filmX, oilTop, filmW, oilBot - oilTop);

      // Broken film / hot micro-weld zones at top (tip) & bottom (root)
      ctx3d.fillStyle = `rgba(220, 38, 38, ${(0.34 + pulse * 0.16).toFixed(2)})`;
      ctx3d.strokeStyle = COL.red;
      ctx3d.lineWidth = 1.1;
      ctx3d.fillRect(filmX, yTop, filmW, oilTop - yTop);
      ctx3d.strokeRect(filmX, yTop, filmW, oilTop - yTop);
      ctx3d.fillRect(filmX, oilBot, filmW, yBot - oilBot);
      ctx3d.strokeRect(filmX, oilBot, filmW, yBot - oilBot);

      // Labels
      ctx3d.font = `600 ${compact ? 7.5 : 8.5}px "JetBrains Mono", monospace`;
      ctx3d.textBaseline = 'middle';
      ctx3d.textAlign = 'left';
      ctx3d.fillStyle = COL.gray600;
      ctx3d.fillText('Tip', x + 1, yTop + 3);
      ctx3d.fillStyle = COL.emerald;
      ctx3d.fillText('Pitch', x + 1, yMid);
      ctx3d.fillStyle = COL.gray600;
      ctx3d.fillText('Root', x + 1, yBot - 3);

      const lx = filmX + filmW + 5;
      ctx3d.fillStyle = COL.red;
      ctx3d.fillText('Weld', lx, (yTop + oilTop) * 0.5);
      ctx3d.fillStyle = COL.blue;
      ctx3d.fillText('Oil', lx, yMid);
      ctx3d.fillStyle = COL.red;
      ctx3d.fillText('Weld', lx, (oilBot + yBot) * 0.5);
    });
  }
  /* === SPUR_FAILURE_INSET_PART2_START === */
  function flankWornPt3D(uRad, zPos, side = 1, wearScale = 1.0) {
    const r = RF1 + (RA1 - RF1) * Math.max(0, Math.min(1, uRad));
    const aBase = Math.PI / 2 - side * G3D.halfToothB;
    let a;
    if (r <= G3D.rb) {
      const frac = Math.max(0, (G3D.rb - r) / Math.max(1, G3D.rb - RF1));
      a = aBase - side * 0.028 * frac;
    } else {
      const t = Math.sqrt(Math.max(0, (r / G3D.rb) * (r / G3D.rb) - 1));
      a = aBase + side * (t - Math.atan(t));
    }
    if (wearScale > 0 && r > RF1 + 2) {
      const distP = Math.abs(r - RP1) / 16;
      const scoop = Math.min(1, distP * distP) * 0.022 * wearScale;
      a += side * scoop;
    }
    return { x: r * Math.cos(a), y: r * Math.sin(a) + Y_SHIFT_3D, z: zPos };
  }

  function drawAbrasiveWearInset(sevIdx, pulse) {
    drawFailureInsetCard('ABRASIVE WEAR PROFILE', COL.amber, ({ x, y, w, h, compact }) => {
      const yTop = y + 8;
      const yBot = y + h - 8;
      const yPitch = yTop + (yBot - yTop) * 0.45;
      const cx = x + w * 0.30;
      const baseHalf = w * 0.19;
      const tipHalf = w * 0.085;
      const wearDepth = (sevIdx === 0 ? 0.20 : sevIdx === 1 ? 0.38 : 0.56) * baseHalf;

      const origHalfAt = (t) => baseHalf + (tipHalf - baseHalf) * Math.pow(t, 1.12);
      const wearAt = (t) => {
        const dp = Math.abs(t - 0.55) / 0.45;
        return wearDepth * Math.min(1, dp * dp);
      };

      // 1. Pitch-line dashed reference across inset
      ctx3d.strokeStyle = COL.amber;
      ctx3d.lineWidth = 1.0;
      ctx3d.setLineDash([3, 2]);
      ctx3d.beginPath();
      ctx3d.moveTo(x, yPitch);
      ctx3d.lineTo(x + w * 0.62, yPitch);
      ctx3d.stroke();
      ctx3d.setLineDash([]);

      // 2. Shaded "Lost Metal" region between original & worn involute
      ctx3d.fillStyle = 'rgba(217, 119, 6, 0.28)';
      ctx3d.beginPath();
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const yy = yBot - (yBot - yTop) * t;
        const xx = cx + origHalfAt(t);
        if (i === 0) ctx3d.moveTo(xx, yy);
        else ctx3d.lineTo(xx, yy);
      }
      for (let i = 14; i >= 0; i--) {
        const t = i / 14;
        const yy = yBot - (yBot - yTop) * t;
        const xx = cx + Math.max(2, origHalfAt(t) - wearAt(t));
        ctx3d.lineTo(xx, yy);
      }
      ctx3d.closePath();
      ctx3d.fill();

      // 3. Solid remaining worn tooth core (double-hollowed flanks + proud pitch ridge)
      ctx3d.fillStyle = '#D4D4D8';
      ctx3d.strokeStyle = COL.ink;
      ctx3d.lineWidth = 1.3;
      ctx3d.beginPath();
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const yy = yBot - (yBot - yTop) * t;
        const xx = cx - Math.max(2, origHalfAt(t) - wearAt(t) * 0.65);
        if (i === 0) ctx3d.moveTo(xx, yy);
        else ctx3d.lineTo(xx, yy);
      }
      for (let i = 14; i >= 0; i--) {
        const t = i / 14;
        const yy = yBot - (yBot - yTop) * t;
        const xx = cx + Math.max(2, origHalfAt(t) - wearAt(t));
        ctx3d.lineTo(xx, yy);
      }
      ctx3d.closePath();
      ctx3d.fill();
      ctx3d.stroke();

      // 4. Dashed blue Original Unworn Involute outline
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.35;
      ctx3d.setLineDash([3, 2]);
      ctx3d.beginPath();
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const yy = yBot - (yBot - yTop) * t;
        const xx = cx + origHalfAt(t);
        if (i === 0) ctx3d.moveTo(xx, yy);
        else ctx3d.lineTo(xx, yy);
      }
      ctx3d.stroke();
      ctx3d.setLineDash([]);

      // Moving trapped abrasive grit speck along upper worn hollow
      const gT = 0.68 + 0.20 * pulse;
      const gX = cx + origHalfAt(gT) - wearAt(gT) * 0.45;
      const gY = yBot - (yBot - yTop) * gT;
      drawDot(ctx3d, gX, gY, COL.red, 2.3);

      // Proud pitch-line ridge marker
      drawDot(ctx3d, cx + origHalfAt(0.55), yPitch, COL.amber, 2.6);

      // Right-hand wear-loss depth gauge & stage legend
      const rx = x + w * 0.56;
      ctx3d.font = `600 ${compact ? 7.5 : 8.5}px "JetBrains Mono", monospace`;
      ctx3d.textAlign = 'left';
      ctx3d.textBaseline = 'middle';
      ctx3d.fillStyle = COL.blue;
      ctx3d.fillText('Orig. Profile', rx, y + h * 0.16);
      ctx3d.fillStyle = COL.amber;
      ctx3d.fillText('Pitch Ridge', rx, yPitch);
      ctx3d.fillStyle = COL.red;
      const lossPct = sevIdx === 0 ? '8%' : sevIdx === 1 ? '18%' : '32%';
      ctx3d.fillText(`Loss \u0394t: ${lossPct}`, rx, y + h * 0.68);

      // Compact Archard wear progress bar
      const barW = x + w - rx - 4;
      const barY = y + h * 0.82;
      ctx3d.fillStyle = '#E4E4E7';
      ctx3d.fillRect(rx, barY, barW, 5);
      ctx3d.fillStyle = sevIdx === 2 ? COL.red : COL.amber;
      ctx3d.fillRect(rx, barY, barW * (sevIdx === 0 ? 0.28 : sevIdx === 1 ? 0.60 : 0.94), 5);
    });
  }

  function drawBendingFatigueInset(sevIdx, pulse) {
    drawFailureInsetCard('CANTILEVER BENDING & FRACTURE', COL.red, ({ x, y, w, h, compact }) => {
      // LEFT HALF: Lewis Cantilever Tooth Cross-Section (Wt, Lewis Parabola, Tension vs Compression Roots)
      const lx = x + w * 0.26;
      const yTop = y + 8;
      const yBot = y + h - 10;
      const baseH = w * 0.155;
      const tipH  = w * 0.072;

      // Tooth silhouette
      ctx3d.fillStyle = '#D4D4D8';
      ctx3d.strokeStyle = COL.ink;
      ctx3d.lineWidth = 1.25;
      ctx3d.beginPath();
      ctx3d.moveTo(lx - baseH * 1.25, yBot);
      ctx3d.quadraticCurveTo(lx - baseH * 0.92, yBot - 6, lx - baseH * 0.88, yBot - 12);
      ctx3d.lineTo(lx - tipH, yTop);
      ctx3d.lineTo(lx + tipH, yTop);
      ctx3d.lineTo(lx + baseH * 0.88, yBot - 12);
      ctx3d.quadraticCurveTo(lx + baseH * 0.92, yBot - 6, lx + baseH * 1.25, yBot);
      ctx3d.closePath();
      ctx3d.fill();
      ctx3d.stroke();

      // Dashed Lewis Inscribed Constant-Strength Parabola (tangent at critical root fillets)
      ctx3d.strokeStyle = COL.gray500;
      ctx3d.lineWidth = 1.0;
      ctx3d.setLineDash([2.5, 2]);
      ctx3d.beginPath();
      ctx3d.moveTo(lx - baseH * 0.92, yBot - 7);
      ctx3d.quadraticCurveTo(lx, yTop - 6, lx + baseH * 0.92, yBot - 7);
      ctx3d.stroke();
      ctx3d.setLineDash([]);

      // Cyclic tip load arrow Wt pushing left
      const ax0 = lx + tipH + 17 + pulse * 3;
      const ax1 = lx + tipH + 2;
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.7;
      ctx3d.beginPath();
      ctx3d.moveTo(ax0, yTop + 4);
      ctx3d.lineTo(ax1, yTop + 4);
      ctx3d.stroke();
      drawArrowHead(ctx3d, ax1, yTop + 4, Math.PI, COL.blue, 5.5);

      // Tension (+sigma_t, red) on right root vs Compression (-sigma_c, blue) on left root
      ctx3d.fillStyle = 'rgba(220, 38, 38, 0.34)';
      ctx3d.beginPath();
      ctx3d.arc(lx + baseH * 0.92, yBot - 8, 6.5 + pulse * 1.5, 0, Math.PI * 2);
      ctx3d.fill();

      ctx3d.fillStyle = 'rgba(29, 78, 216, 0.28)';
      ctx3d.beginPath();
      ctx3d.arc(lx - baseH * 0.92, yBot - 8, 5.5, 0, Math.PI * 2);
      ctx3d.fill();

      // Growing cantilever crack from tension fillet across root
      const cDepth = sevIdx === 0 ? 0.32 : sevIdx === 1 ? 0.65 : 0.98;
      ctx3d.strokeStyle = '#DC2626';
      ctx3d.lineWidth = 1.8;
      ctx3d.beginPath();
      const cX0 = lx + baseH * 0.92;
      const cX1 = cX0 - (baseH * 1.82) * cDepth;
      ctx3d.moveTo(cX0, yBot - 8);
      ctx3d.quadraticCurveTo((cX0 + cX1) * 0.5, yBot - 2, cX1, yBot - 7);
      ctx3d.stroke();

      // Tiny labels on left diagram
      ctx3d.font = `700 ${compact ? 7 : 8}px "JetBrains Mono", monospace`;
      ctx3d.textBaseline = 'middle';
      ctx3d.textAlign = 'center';
      ctx3d.fillStyle = COL.blue;
      ctx3d.fillText('Wt', ax0 - 5, yTop - 1);
      ctx3d.fillStyle = COL.red;
      ctx3d.fillText('+\u03C3t', lx + baseH * 1.05, yBot + 4);
      ctx3d.fillStyle = COL.blue;
      ctx3d.fillText('-\u03C3c', lx - baseH * 1.05, yBot + 4);

      // Vertical divider
      const divX = x + w * 0.52;
      ctx3d.strokeStyle = COL.gray400;
      ctx3d.lineWidth = 0.8;
      ctx3d.beginPath();
      ctx3d.moveTo(divX, y + 2);
      ctx3d.lineTo(divX, y + h - 2);
      ctx3d.stroke();

      // RIGHT HALF: Root Fracture Cross-Section (Origin -> Beach Marks -> Fast Fracture Snap Zone)
      const rx = divX + 6;
      const rw = x + w - rx - 3;
      const ry = y + 14;
      const rh = h - 30;

      ctx3d.fillStyle = '#E4E4E7';
      ctx3d.strokeStyle = COL.ink;
      ctx3d.lineWidth = 1.1;
      ctx3d.fillRect(rx, ry, rw, rh);
      ctx3d.strokeRect(rx, ry, rw, rh);

      // Rough brittle final-fracture band on opposite side (left edge of cross-section)
      const snapW = rw * (sevIdx === 2 ? 0.24 : 0.16);
      ctx3d.fillStyle = sevIdx === 2 ? 'rgba(220, 38, 38, 0.32)' : 'rgba(113, 113, 122, 0.25)';
      ctx3d.fillRect(rx + 0.6, ry + 0.6, snapW, rh - 1.2);

      // Concentric beach-mark progression arcs radiating from tension origin (right-center edge)
      const origX = rx + rw;
      const origY = ry + rh * 0.5;
      ctx3d.save();
      ctx3d.beginPath();
      ctx3d.rect(rx + 1, ry + 1, rw - 2, rh - 2);
      ctx3d.clip();
      const rings = sevIdx === 0 ? 2 : sevIdx === 1 ? 4 : 6;
      for (let r = 1; r <= rings; r++) {
        const rad = (r / 6.5) * rw * 0.92;
        ctx3d.strokeStyle = r === rings ? COL.red : COL.amber;
        ctx3d.lineWidth = r === rings ? 1.45 : 1.0;
        ctx3d.beginPath();
        ctx3d.arc(origX, origY, rad, Math.PI * 0.55, Math.PI * 1.45);
        ctx3d.stroke();
      }
      ctx3d.restore();
      drawDot(ctx3d, origX - 1.5, origY, COL.red, 2.6);

      ctx3d.font = `600 ${compact ? 7 : 8}px "JetBrains Mono", monospace`;
      ctx3d.textAlign = 'left';
      ctx3d.fillStyle = COL.ink;
      ctx3d.fillText('Root Fracture Map', rx, y + 6);
      ctx3d.fillStyle = COL.amber;
      ctx3d.fillText('Beach Marks', rx, y + h - 6);
    });
  }
  /* === SPUR_FAILURE_INSET_PART2_END === */
  /* === SPUR_FAILURE_INSET_PART3_START === */
  function flankPlasticPt3D(uRad, zPos, side = 1, sevScale = 1.0) {
    const r = RF1 + (RA1 - RF1) * Math.max(0, Math.min(1, uRad));
    const aBase = Math.PI / 2 - side * G3D.halfToothB;
    let a;
    if (r <= G3D.rb) {
      const frac = Math.max(0, (G3D.rb - r) / Math.max(1, G3D.rb - RF1));
      a = aBase - side * 0.028 * frac;
    } else {
      const t = Math.sqrt(Math.max(0, (r / G3D.rb) * (r / G3D.rb) - 1));
      a = aBase + side * (t - Math.atan(t));
    }
    if (sevScale > 0 && r > RF1 + 2) {
      const tipU = Math.max(0, (r - (RA1 - 6)) / 6);
      const burrOut = -0.022 * tipU * tipU * sevScale;
      const ripple = Math.sin((r - RF1) * 0.65) * 0.0045 * (1 - tipU * 0.5) * sevScale;
      a += side * (burrOut + ripple);
    }
    return { x: r * Math.cos(a), y: r * Math.sin(a) + Y_SHIFT_3D, z: zPos };
  }

  function drawPlasticDeformationInset(sevIdx, pulse) {
    drawFailureInsetCard('COLD FLOW & YIELD (\u03C3eq \u2265 Sy)', COL.violet, ({ x, y, w, h, compact }) => {
      // LEFT HALF: Magnified Tooth Tip & Flank Cross-Section (Original dashed vs. Rolled Tip Burr + Flank Ripples)
      const lx = x + w * 0.27;
      const yTop = y + 11;
      const yBot = y + h - 7;
      const baseH = w * 0.165;
      const tipH  = w * 0.075;
      const burrExt = (sevIdx === 0 ? 4.2 : sevIdx === 1 ? 7.2 : 10.4) * (compact ? 0.8 : 1.0);
      const ripAmp  = (sevIdx === 0 ? 1.0 : sevIdx === 1 ? 1.8 : 2.6) * (compact ? 0.82 : 1.0);

      const origXAt = (t) => lx + (baseH + (tipH - baseH) * Math.pow(t, 1.08));
      const defXAt = (t) => {
        const base = origXAt(t);
        const tipOver = t > 0.78 ? burrExt * Math.pow((t - 0.78) / 0.22, 1.55) : 0;
        const rip = Math.sin(t * Math.PI * 8.5) * ripAmp * (1 - Math.max(0, t - 0.8) * 3);
        return base + tipOver + rip;
      };

      // 1. Deformed tooth core with wavy rippled flank + mushroomed rolled tip burr
      ctx3d.fillStyle = '#D4D4D8';
      ctx3d.strokeStyle = COL.ink;
      ctx3d.lineWidth = 1.25;
      ctx3d.beginPath();
      ctx3d.moveTo(lx - baseH * 0.9, yBot);
      ctx3d.lineTo(lx - tipH, yTop);
      ctx3d.lineTo(lx + tipH + burrExt * 0.85, yTop - 1.5);
      ctx3d.quadraticCurveTo(lx + tipH + burrExt * 1.18, yTop + 3.5, defXAt(0.90), yBot - (yBot - yTop) * 0.90);
      for (let i = 15; i >= 0; i--) {
        const t = (i / 15) * 0.90;
        ctx3d.lineTo(defXAt(t), yBot - (yBot - yTop) * t);
      }
      ctx3d.closePath();
      ctx3d.fill();
      ctx3d.stroke();

      // 2. Highlighted violet extruded tip-burr overhang region past original contour
      ctx3d.fillStyle = 'rgba(124, 58, 237, 0.36)';
      ctx3d.strokeStyle = COL.violet;
      ctx3d.lineWidth = 1.15;
      ctx3d.beginPath();
      ctx3d.moveTo(origXAt(0.78), yBot - (yBot - yTop) * 0.78);
      ctx3d.lineTo(origXAt(1.0), yTop);
      ctx3d.lineTo(lx + tipH + burrExt * 0.85, yTop - 1.5);
      ctx3d.quadraticCurveTo(lx + tipH + burrExt * 1.18, yTop + 3.5, defXAt(0.90), yBot - (yBot - yTop) * 0.90);
      ctx3d.lineTo(defXAt(0.78), yBot - (yBot - yTop) * 0.78);
      ctx3d.closePath();
      ctx3d.fill();
      ctx3d.stroke();

      // 3. Dashed blue original involute reference profile
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.25;
      ctx3d.setLineDash([3, 2]);
      ctx3d.beginPath();
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const xx = origXAt(t);
        const yy = yBot - (yBot - yTop) * t;
        if (i === 0) ctx3d.moveTo(xx, yy);
        else ctx3d.lineTo(xx, yy);
      }
      ctx3d.stroke();
      ctx3d.setLineDash([]);

      // 4. Curved subsurface cold-flow shear streamline sweeping upward into tip burr
      ctx3d.strokeStyle = COL.violet;
      ctx3d.lineWidth = 1.25;
      ctx3d.beginPath();
      ctx3d.moveTo(lx + baseH * 0.35, yBot - 10);
      ctx3d.quadraticCurveTo(lx + baseH * 0.58, (yTop + yBot) * 0.45, lx + tipH + burrExt * 0.55, yTop + 2);
      ctx3d.stroke();
      drawArrowHead(ctx3d, lx + tipH + burrExt * 0.55, yTop + 2, -Math.PI * 0.32, COL.violet, 4.8);

      // Vertical divider
      const divX = x + w * 0.54;
      ctx3d.strokeStyle = COL.gray400;
      ctx3d.lineWidth = 0.8;
      ctx3d.beginPath();
      ctx3d.moveTo(divX, y + 2);
      ctx3d.lineTo(divX, y + h - 2);
      ctx3d.stroke();

      // RIGHT HALF: von Mises Stress vs. Yield Limit (sigma_eq >= Sy) Gauge
      const rx = divX + 6;
      const rw = x + w - rx - 3;
      const barX = rx + 2;
      const barW = Math.max(12, Math.min(18, rw * 0.24));
      const gTop = y + 14;
      const gBot = y + h - 14;
      const gH = gBot - gTop;
      const yYield = gBot - gH * 0.58; // Sy threshold line

      // Background gauge track
      ctx3d.fillStyle = '#E4E4E7';
      ctx3d.strokeStyle = COL.gray500;
      ctx3d.lineWidth = 0.9;
      ctx3d.fillRect(barX, gTop, barW, gH);
      ctx3d.strokeRect(barX, gTop, barW, gH);

      // Active stress fill rising above Sy yield threshold
      const stressFrac = sevIdx === 0 ? 0.65 : sevIdx === 1 ? 0.80 : 0.95;
      const activeH = gH * Math.min(0.98, stressFrac + pulse * 0.03);
      ctx3d.fillStyle = sevIdx === 2 ? COL.red : COL.violet;
      ctx3d.fillRect(barX + 0.8, gBot - activeH, barW - 1.6, activeH - 0.8);

      // Dashed Yield Strength (Sy) horizontal limit line
      ctx3d.strokeStyle = COL.red;
      ctx3d.lineWidth = 1.25;
      ctx3d.setLineDash([2.5, 2]);
      ctx3d.beginPath();
      ctx3d.moveTo(barX - 3, yYield);
      ctx3d.lineTo(barX + barW + 4, yYield);
      ctx3d.stroke();
      ctx3d.setLineDash([]);

      // Labels on right of gauge
      const tx = barX + barW + 6;
      ctx3d.font = `600 ${compact ? 7 : 8}px "JetBrains Mono", monospace`;
      ctx3d.textAlign = 'left';
      ctx3d.textBaseline = 'middle';
      ctx3d.fillStyle = COL.ink;
      ctx3d.fillText('Yield Gauge', rx, y + 6);
      const ratioTxt = sevIdx === 0 ? '1.06\u00D7Sy' : sevIdx === 1 ? '1.24\u00D7Sy' : '1.48\u00D7Sy';
      ctx3d.fillStyle = sevIdx === 2 ? COL.red : COL.violet;
      ctx3d.fillText(ratioTxt, tx, gTop + 6);
      ctx3d.fillStyle = COL.red;
      ctx3d.fillText('Sy Limit', tx, yYield);
      ctx3d.fillStyle = COL.gray600;
      ctx3d.fillText(sevIdx === 0 ? 'Peening' : sevIdx === 1 ? 'Rippling' : 'Tip Fin', tx, gBot - 5);
    });
  }
  /* === SPUR_FAILURE_INSET_PART3_END === */
  /* === SPUR_FAILURE_INSET_HELPERS_END === */

  function renderSpurFailure3D(part) {
    const sevIdx = failureSeverity === 'early' ? 0 : failureSeverity === 'severe' ? 2 : 1;
    const sevLabel = failureSeverity === 'early' ? 'Early' : failureSeverity === 'severe' ? 'Severe' : 'Moderate';
    const isNarrow = viewW < 460;
    const flankVisible = rotateOrtho({ x: 0.94, y: 0.34, z: 0 }, yaw3D, pitch3D).z > -0.04;
    const frontVisible = rotateOrtho({ x: 0, y: 0, z: 1 }, yaw3D, pitch3D).z > -0.04;
    const uPitch = (RP1 - RF1) / (RA1 - RF1); // ~0.556
    const pulse = 0.5 + 0.5 * Math.sin((animPhase * Math.PI) / 90);

    // -------------------------------------------------------------------------
    // 1. PITTING (Hertzian Contact Fatigue along Pitch Line)
    // -------------------------------------------------------------------------
    if (part.id === 'pitting') {
      if (flankVisible) {
        // 1. Highlighted Hertzian contact fatigue band along pitch line & upper dedendum
        const bandHalfU = sevIdx === 0 ? 0.07 : sevIdx === 1 ? 0.12 : 0.18;
        const pBL = projectOrtho(flankRPtTooth3D(uPitch - bandHalfU, -Z_HALF_3D + 1.5, 0, 0.45));
        const pBR = projectOrtho(flankRPtTooth3D(uPitch - bandHalfU,  Z_HALF_3D - 1.5, 0, 0.45));
        const pTR = projectOrtho(flankRPtTooth3D(uPitch + bandHalfU * 0.58,  Z_HALF_3D - 1.5, 0, 0.45));
        const pTL = projectOrtho(flankRPtTooth3D(uPitch + bandHalfU * 0.58, -Z_HALF_3D + 1.5, 0, 0.45));

        ctx3d.save();
        ctx3d.fillStyle = sevIdx === 2 ? 'rgba(220, 38, 38, 0.22)' : 'rgba(234, 88, 12, 0.15)';
        ctx3d.beginPath();
        ctx3d.moveTo(pBL.x, pBL.y); ctx3d.lineTo(pBR.x, pBR.y);
        ctx3d.lineTo(pTR.x, pTR.y); ctx3d.lineTo(pTL.x, pTL.y);
        ctx3d.closePath();
        ctx3d.fill();
        ctx3d.restore();

        // Dashed Pitch Line reference along r = RP1
        drawFlankToothLine3D(0, uPitch, -Z_HALF_3D + 1, uPitch, Z_HALF_3D - 1, COL.blue, 1.55, [5, 3]);

        // Rolling Hertzian line-of-contact pulse sweeping smoothly across the pitch band
        const zSweep = -Z_HALF_3D + 12 + (Z_HALF_3D * 2 - 24) * pulse;
        const loadTip = flankRPtTooth3D(uPitch - 0.01, zSweep, 0, 1.5);
        const loadTail = { x: loadTip.x + 28, y: loadTip.y + 11, z: zSweep };
        draw3DArrow(loadTail, loadTip, COL.blue, 2.3);

        // 2. Multi-stage 3D craters + jagged rims + micro-crack ticks on center tooth (idx=0)
        const pitSpecs = [
          // [u, z, du, dz, minSev, seed]
          [uPitch - 0.02, -22, 0.044, 3.9, 0, 1.1],
          [uPitch - 0.04,  -2, 0.050, 4.5, 0, 2.3],
          [uPitch + 0.01,  18, 0.040, 3.6, 0, 3.7],
          [uPitch - 0.05,  32, 0.036, 3.2, 0, 4.9],
          [uPitch - 0.06, -34, 0.055, 5.0, 1, 4.2],
          [uPitch - 0.01, -11, 0.060, 5.4, 1, 5.5],
          [uPitch - 0.06,   9, 0.058, 5.1, 1, 6.1],
          [uPitch + 0.03,  27, 0.046, 4.2, 1, 7.4],
          [uPitch - 0.09, -18, 0.058, 5.2, 1, 8.2],
          [uPitch - 0.03, -40, 0.066, 5.8, 2, 9.1],
          [uPitch - 0.09,   1, 0.084, 8.2, 2, 10.4],
          [uPitch - 0.02,  21, 0.078, 7.2, 2, 11.7],
          [uPitch - 0.12, -26, 0.072, 6.8, 2, 12.2],
          [uPitch + 0.05,  -6, 0.064, 6.2, 2, 13.5],
          [uPitch - 0.08,  37, 0.068, 6.0, 2, 14.8],
        ];

        const scaleK = sevIdx === 0 ? 0.78 : sevIdx === 1 ? 1.02 : 1.28;
        for (let i = 0; i < pitSpecs.length; i++) {
          const [u, z, du, dz, minS, sd] = pitSpecs[i];
          if (sevIdx < minS) continue;
          // Bright torn rim halo
          drawFlankToothPatch3D(0, u, z, du * scaleK * 1.22, dz * scaleK * 1.22, 'rgba(194, 65, 12, 0.48)', '#B45309', 0.85, 0.26, sd);
          // Stepped fractured crater wall
          drawFlankToothPatch3D(0, u - 0.008, z + 0.5, du * scaleK * 0.85, dz * scaleK * 0.85, '#27272A', '#18181B', 0.9, 0.28, sd + 0.5);
          // Deep shadowed cavity floor
          drawFlankToothPatch3D(0, u - 0.013, z + 0.9, du * scaleK * 0.44, dz * scaleK * 0.44, '#09090B', null, 0, 0.22, sd + 1.2);
          // Micro-crack lines radiating from crater edges in Moderate/Severe
          if (sevIdx >= 1 && i % 2 === 0) {
            drawFlankToothLine3D(0, u, z, u - 0.055 * scaleK, z + (i % 4 === 0 ? 4.2 : -4.2), '#DC2626', 0.95);
          }
        }

        // Detached spalled steel flakes popping off the flank in Severe mode
        if (sevIdx === 2) {
          for (const [fu, fz, ph] of [[uPitch - 0.06, -4, 0], [uPitch - 0.03, 20, 1.8]]) {
            const lift = 4.5 + 3.5 * Math.sin(pulse * Math.PI + ph);
            const c3 = flankRPtTooth3D(fu, fz, 0, lift);
            const f1 = projectOrtho({ x: c3.x, y: c3.y + 1.8, z: c3.z - 2.2 });
            const f2 = projectOrtho({ x: c3.x + 1.2, y: c3.y - 1.5, z: c3.z + 2.5 });
            const f3 = projectOrtho({ x: c3.x - 0.8, y: c3.y - 2.2, z: c3.z - 1.2 });
            ctx3d.save();
            ctx3d.fillStyle = '#D4D4D8';
            ctx3d.strokeStyle = COL.red;
            ctx3d.lineWidth = 1.0;
            ctx3d.beginPath();
            ctx3d.moveTo(f1.x, f1.y); ctx3d.lineTo(f2.x, f2.y); ctx3d.lineTo(f3.x, f3.y);
            ctx3d.closePath();
            ctx3d.fill();
            ctx3d.stroke();
            ctx3d.restore();
          }
        }
      }

      // 3. Secondary pitting progression on neighboring tooth (idx = -1) in Moderate/Severe
      if (sevIdx >= 1 && isToothFlankRVisible(-1)) {
        drawFlankToothLine3D(-1, uPitch, -Z_HALF_3D + 2, uPitch, Z_HALF_3D - 2, COL.blue, 1.15, [4, 3]);
        const nPits = sevIdx === 1 ? [[-18, 0.04], [8, 0.045]] : [[-26, 0.055], [-4, 0.065], [16, 0.058], [32, 0.048]];
        for (let k = 0; k < nPits.length; k++) {
          const [nz, ndu] = nPits[k];
          drawFlankToothPatch3D(-1, uPitch - 0.03, nz, ndu, ndu * 85, 'rgba(194, 65, 12, 0.42)', '#B45309', 0.7, 0.25, 20 + k);
          drawFlankToothPatch3D(-1, uPitch - 0.035, nz + 0.4, ndu * 0.65, ndu * 58, '#27272A', '#18181B', 0.75, 0.25, 25 + k);
        }
      }

      // 4. Top HUD, 3D callouts & Subsurface Hertzian Fatigue cross-section inset
      drawLabelPill(ctx3d, 12, 18, isNarrow ? `Pitting (${sevLabel})` : `3D Pitting (${sevLabel}) \u00B7 Pitch-Line Hertzian Fatigue Craters`, COL.red, 'left', COL.orangeTint);
      const pPitchLbl = projectOrtho(flankRPtTooth3D(uPitch, Z_HALF_3D - 4, 0, 0.6));
      const pPitLbl = projectOrtho(flankRPtTooth3D(uPitch - 0.05, -10, 0, 0.6));
      drawFlankRCallout3D(flankRPtTooth3D(uPitch, Z_HALF_3D - 4, 0, 0.6), Math.min(viewW - 14, pPitchLbl.x + 36), pPitchLbl.y - 20, 'Pitch Line (Max \u03C3c)', COL.blue, 'left', COL.blueTint);
      drawFlankRCallout3D(flankRPtTooth3D(uPitch - 0.05, -10, 0, 0.6), Math.min(viewW - 14, pPitLbl.x + 42), pPitLbl.y + 24, sevIdx === 2 ? 'Coalesced Spalling & Flakes' : 'Surface Fatigue Pits', COL.red, 'left', COL.orangeTint);
      drawPittingInset(sevIdx, pulse);
      return;
    }

    // -------------------------------------------------------------------------
    // 2. SCORING / SCUFFING (Radial Adhesive Tear Streaks + Zero-Sliding Pitch Strip)
    // -------------------------------------------------------------------------
    if (part.id === 'scoringScuffing') {
      if (flankVisible) {
        const drawZone = (toothIdx, uLo, uHi, fillRgba) => {
          const a = projectOrtho(flankRPtTooth3D(uLo, -Z_HALF_3D + 1.5, toothIdx, 0.45));
          const b = projectOrtho(flankRPtTooth3D(uLo,  Z_HALF_3D - 1.5, toothIdx, 0.45));
          const c = projectOrtho(flankRPtTooth3D(uHi,  Z_HALF_3D - 1.5, toothIdx, 0.45));
          const d = projectOrtho(flankRPtTooth3D(uHi, -Z_HALF_3D + 1.5, toothIdx, 0.45));
          ctx3d.save();
          ctx3d.fillStyle = fillRgba;
          ctx3d.beginPath();
          ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y);
          ctx3d.lineTo(c.x, c.y); ctx3d.lineTo(d.x, d.y);
          ctx3d.closePath();
          ctx3d.fill();
          ctx3d.restore();
        };

        // 1. Hot thermal-flash oxidation zones in addendum & dedendum + cool untouched pitch strip
        const heatA = sevIdx === 0 ? 0.14 : sevIdx === 1 ? 0.24 : 0.34;
        const safeHalf = sevIdx === 0 ? 0.12 : sevIdx === 1 ? 0.095 : 0.075;
        drawZone(0, uPitch + safeHalf, 0.98, `rgba(220, 38, 38, ${heatA.toFixed(2)})`);
        drawZone(0, 0.09, uPitch - safeHalf, `rgba(234, 88, 12, ${(heatA * 0.92).toFixed(2)})`);
        // Clean unscarred pure-rolling strip along pitch line (vs = 0)
        drawZone(0, uPitch - safeHalf, uPitch + safeHalf, 'rgba(15, 118, 110, 0.14)');
        drawFlankToothLine3D(0, uPitch, -Z_HALF_3D + 1, uPitch, Z_HALF_3D - 1, COL.emerald, 2.0, [5, 3]);

        // 2. Deep radial adhesive weld-and-tear grooves oriented strictly along sliding direction
        const streakCount = sevIdx === 0 ? 8 : sevIdx === 1 ? 15 : 23;
        for (let i = 0; i < streakCount; i++) {
          const z = -Z_HALF_3D + 5 + ((Z_HALF_3D * 2 - 10) * i) / Math.max(1, streakCount - 1);
          const jit = Math.sin(i * 4.7) * 0.035;
          const lw = (sevIdx === 2 ? 1.9 : 1.3) + (i % 3) * 0.35;
          const col = i % 3 === 0 ? '#7C2D12' : i % 2 === 0 ? '#9A3412' : '#DC2626';
          // Upper addendum tear streak
          drawFlankToothLine3D(0, uPitch + safeHalf + 0.02 + Math.abs(jit), z, 0.97 - Math.abs(jit) * 0.3, z + Math.sin(i) * 0.8, col, lw);
          // Lower dedendum tear streak
          drawFlankToothLine3D(0, 0.11 + Math.abs(jit), z + 0.5, uPitch - safeHalf - 0.02 - Math.abs(jit) * 0.4, z, col, lw * 0.92);
          // Torn micro-weld smear patches near extreme tip/root in Moderate & Severe
          if (sevIdx >= 1 && i % 3 === 0) {
            drawFlankToothPatch3D(0, 0.88 - Math.abs(jit), z, 0.035, 2.2, 'rgba(185, 28, 28, 0.45)', '#9A3412', 0.65, 0.3, i + 1);
          }
        }

        // 3. Animated opposing sliding velocity vectors (pointing AWAY from zero-sliding pitch line)
        const slideOff = 0.045 * pulse;
        draw3DArrow(flankRPtTooth3D(uPitch + safeHalf, 18, 0, 1.5), flankRPtTooth3D(0.94 + slideOff * 0.4, 18, 0, 1.5), COL.red, 2.4);
        draw3DArrow(flankRPtTooth3D(uPitch - safeHalf, 18, 0, 1.5), flankRPtTooth3D(0.13 - slideOff * 0.4, 18, 0, 1.5), COL.orange, 2.4);
        if (sevIdx >= 1) {
          draw3DArrow(flankRPtTooth3D(uPitch + safeHalf, -20, 0, 1.5), flankRPtTooth3D(0.92 + slideOff * 0.4, -20, 0, 1.5), COL.red, 2.0);
          draw3DArrow(flankRPtTooth3D(uPitch - safeHalf, -20, 0, 1.5), flankRPtTooth3D(0.15 - slideOff * 0.4, -20, 0, 1.5), COL.orange, 2.0);
        }
      }

      // 4. Secondary scuffing streaks on neighbor tooth (idx = -1) in Moderate/Severe
      if (sevIdx >= 1 && isToothFlankRVisible(-1)) {
        drawFlankToothLine3D(-1, uPitch, -Z_HALF_3D + 2, uPitch, Z_HALF_3D - 2, COL.emerald, 1.15, [4, 3]);
        const nStr = sevIdx === 1 ? 6 : 11;
        for (let k = 0; k < nStr; k++) {
          const nz = -Z_HALF_3D + 7 + ((Z_HALF_3D * 2 - 14) * k) / Math.max(1, nStr - 1);
          drawFlankToothLine3D(-1, uPitch + 0.11, nz, 0.94, nz, '#C2410C', 1.05);
          drawFlankToothLine3D(-1, 0.14, nz, uPitch - 0.11, nz, '#C2410C', 0.95);
        }
      }

      // 5. Top HUD, 3D callouts & Sliding Velocity / Oil Film Breakdown inset
      drawLabelPill(ctx3d, 12, 18, isNarrow ? `Scuffing (${sevLabel})` : `3D Scoring / Scuffing (${sevLabel}) \u00B7 High-Sliding Adhesive Tears`, COL.orange, 'left', COL.orangeTint);
      const pTopS = projectOrtho(flankRPtTooth3D(0.84, -12, 0, 0.6));
      const pMidS = projectOrtho(flankRPtTooth3D(uPitch, Z_HALF_3D - 4, 0, 0.6));
      const pBotS = projectOrtho(flankRPtTooth3D(0.24, -14, 0, 0.6));
      drawFlankRCallout3D(flankRPtTooth3D(0.84, -12, 0, 0.6), Math.min(viewW - 14, pTopS.x + 38), pTopS.y - 16, 'Addendum Tear Streaks (Max vs)', COL.red, 'left', COL.orangeTint);
      drawFlankRCallout3D(flankRPtTooth3D(uPitch, Z_HALF_3D - 4, 0, 0.6), Math.min(viewW - 14, pMidS.x + 34), pMidS.y + 4, 'Untouched Pitch Strip (vs = 0)', COL.emerald, 'left', COL.emeraldTint);
      if (!isNarrow) {
        drawFlankRCallout3D(flankRPtTooth3D(0.24, -14, 0, 0.6), Math.min(viewW - 14, pBotS.x + 38), pBotS.y + 22, 'Dedendum Welding / Tearing', COL.orange, 'left', COL.orangeTint);
      }
      drawScuffingInset(sevIdx, pulse);
      return;
    }

    // -------------------------------------------------------------------------
    // 3. ABRASIVE WEAR (Physically Scooped Tooth Mesh + Original Involute Ghost)
    // -------------------------------------------------------------------------
    if (part.id === 'abrasiveWear') {
      const wearK = sevIdx === 0 ? 0.55 : sevIdx === 1 ? 0.95 : 1.35;

      // 1. Shaded "Lost Metal" crescent + dashed blue Original Involute contour on Front (+Z) & Back (-Z) end faces
      const drawWearEndFace = (zEnd, fillCrescent) => {
        for (const side of [1, -1]) {
          if (fillCrescent) {
            ctx3d.save();
            ctx3d.fillStyle = 'rgba(217, 119, 6, 0.30)';
            ctx3d.beginPath();
            for (let i = 0; i <= 16; i++) {
              const p = projectOrtho(flankWornPt3D(i / 16, zEnd, side, 0));
              if (i === 0) ctx3d.moveTo(p.x, p.y);
              else ctx3d.lineTo(p.x, p.y);
            }
            for (let i = 16; i >= 0; i--) {
              const p = projectOrtho(flankWornPt3D(i / 16, zEnd, side, wearK));
              ctx3d.lineTo(p.x, p.y);
            }
            ctx3d.closePath();
            ctx3d.fill();
            ctx3d.restore();
          }

          ctx3d.save();
          ctx3d.strokeStyle = COL.blue;
          ctx3d.lineWidth = fillCrescent ? 1.9 : 1.35;
          ctx3d.setLineDash([4, 3]);
          ctx3d.beginPath();
          for (let i = 0; i <= 16; i++) {
            const p = projectOrtho(flankWornPt3D(i / 16, zEnd, side, 0));
            if (i === 0) ctx3d.moveTo(p.x, p.y);
            else ctx3d.lineTo(p.x, p.y);
          }
          ctx3d.stroke();
          ctx3d.restore();
        }
      };

      drawWearEndFace(Z_HALF_3D + 0.35, frontVisible);
      drawWearEndFace(-Z_HALF_3D - 0.35, false);

      // 2. Scooped flank hollow shading, proud Pitch-Line Ridge & 3-body abrasive grit scratches
      if (flankVisible) {
        const drawHollow = (uLo, uHi, alpha) => {
          const a = projectOrtho(flankRPtTooth3D(uLo, -Z_HALF_3D + 1.5, 0, 0.4));
          const b = projectOrtho(flankRPtTooth3D(uLo,  Z_HALF_3D - 1.5, 0, 0.4));
          const c = projectOrtho(flankRPtTooth3D(uHi,  Z_HALF_3D - 1.5, 0, 0.4));
          const d = projectOrtho(flankRPtTooth3D(uHi, -Z_HALF_3D + 1.5, 0, 0.4));
          ctx3d.save();
          ctx3d.fillStyle = `rgba(180, 83, 9, ${alpha.toFixed(2)})`;
          ctx3d.beginPath();
          ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y);
          ctx3d.lineTo(c.x, c.y); ctx3d.lineTo(d.x, d.y);
          ctx3d.closePath();
          ctx3d.fill();
          ctx3d.restore();
        };
        const hAlpha = sevIdx === 0 ? 0.10 : sevIdx === 1 ? 0.17 : 0.25;
        drawHollow(uPitch + 0.08, 0.96, hAlpha);
        drawHollow(0.10, uPitch - 0.08, hAlpha);

        // Proud unworn ridge right along pitch line (vs = 0)
        drawFlankToothLine3D(0, uPitch, -Z_HALF_3D + 1, uPitch, Z_HALF_3D - 1, COL.amber, 2.4);

        // Radial & slightly-skewed abrasive scratch grooves across face width
        const gritLines = sevIdx === 0 ? 10 : sevIdx === 1 ? 18 : 28;
        for (let i = 0; i < gritLines; i++) {
          const z = -Z_HALF_3D + 4 + ((Z_HALF_3D * 2 - 8) * i) / Math.max(1, gritLines - 1);
          const col = i % 3 === 0 ? '#78350F' : i % 2 === 0 ? '#92400E' : '#B45309';
          const skew = Math.sin(i * 2.3) * 1.4;
          drawFlankToothLine3D(0, 0.12, z, uPitch - 0.07, z + skew * 0.6, col, sevIdx === 2 ? 1.35 : 0.95);
          drawFlankToothLine3D(0, uPitch + 0.07, z + skew * 0.5, 0.95, z + skew, col, sevIdx === 2 ? 1.35 : 0.95);
        }

        // Trapped hard grit / silica particles actively plowing across hollows
        const particleCount = sevIdx === 0 ? 4 : sevIdx === 1 ? 7 : 10;
        for (let g = 0; g < particleCount; g++) {
          const gz = -Z_HALF_3D + 8 + ((Z_HALF_3D * 2 - 16) * g) / Math.max(1, particleCount - 1);
          const inUpper = g % 2 === 0;
          const gu = inUpper
            ? (uPitch + 0.12 + ((g * 0.19 + pulse * 0.24) % 0.28))
            : (0.14 + ((g * 0.17 + (1 - pulse) * 0.24) % 0.30));
          const pGrit = projectOrtho(flankRPtTooth3D(gu, gz, 0, 0.85));
          ctx3d.save();
          ctx3d.fillStyle = '#451A03';
          ctx3d.strokeStyle = COL.amber;
          ctx3d.lineWidth = 0.8;
          ctx3d.beginPath();
          ctx3d.moveTo(pGrit.x, pGrit.y - 2.4);
          ctx3d.lineTo(pGrit.x + 2.3, pGrit.y + 0.6);
          ctx3d.lineTo(pGrit.x - 0.5, pGrit.y + 2.4);
          ctx3d.lineTo(pGrit.x - 2.3, pGrit.y - 0.4);
          ctx3d.closePath();
          ctx3d.fill();
          ctx3d.stroke();
          ctx3d.restore();
        }
      }

      // 3. Neighbor tooth (idx = -1) abrasive wear scratches & ridge in Moderate/Severe
      if (sevIdx >= 1 && isToothFlankRVisible(-1)) {
        drawFlankToothLine3D(-1, uPitch, -Z_HALF_3D + 2, uPitch, Z_HALF_3D - 2, COL.amber, 1.4);
        const nGr = sevIdx === 1 ? 6 : 11;
        for (let k = 0; k < nGr; k++) {
          const nz = -Z_HALF_3D + 7 + ((Z_HALF_3D * 2 - 14) * k) / Math.max(1, nGr - 1);
          drawFlankToothLine3D(-1, 0.15, nz, 0.93, nz, '#92400E', 0.9, [3, 2]);
        }
      }

      // 4. Top HUD, 3D callouts & Abrasive Wear Profile cross-section inset
      drawLabelPill(ctx3d, 12, 18, isNarrow ? `Abrasive Wear (${sevLabel})` : `3D Abrasive Wear (${sevLabel}) \u00B7 Scooped Profile vs. Original Involute`, COL.amber, 'left', COL.orangeTint);
      const pGhost = projectOrtho(flankWornPt3D(0.86, Z_HALF_3D + 0.4, 1, 0));
      const pRidge = projectOrtho(flankRPtTooth3D(uPitch, -6, 0, 0.6));
      drawFlankRCallout3D(flankWornPt3D(0.86, Z_HALF_3D + 0.4, 1, 0), Math.min(viewW - 14, pGhost.x + 36), pGhost.y - 18, 'Original Involute (Lost Metal)', COL.blue, 'left', COL.blueTint);
      drawFlankRCallout3D(flankRPtTooth3D(uPitch, -6, 0, 0.6), Math.min(viewW - 14, pRidge.x + 42), pRidge.y + 20, 'Raised Pitch-Line Ridge', COL.amber, 'left', COL.orangeTint);
      drawAbrasiveWearInset(sevIdx, pulse);
      return;
    }

    // -------------------------------------------------------------------------
    // 4. BENDING FATIGUE (Cantilever Tension/Compression Root + Propagating Fracture)
    // -------------------------------------------------------------------------
    if (part.id === 'bendingFatigue') {
      // 1. Animated cyclic cantilever tangential load arrow Wt near HPSTC / tooth tip
      const tipLoadA = flankRPtTooth3D(0.92, 0, 0, 2.0);
      const tipLoadStart = { x: tipLoadA.x + 42 + pulse * 6, y: tipLoadA.y + 4, z: 0 };
      draw3DArrow(tipLoadStart, tipLoadA, COL.blue, 2.8);

      // 2. Root Fillet Tension (red, right root) vs. Compression (blue, left root) stress concentration halos
      const rootGlowR = projectOrtho(flankRPt3D(0.05, Z_HALF_3D, 0.8));
      const rootGlowL = projectOrtho(flankLPt3D(0.06, Z_HALF_3D, 0.8));
      ctx3d.save();
      ctx3d.fillStyle = `rgba(220, 38, 38, ${(0.24 + pulse * 0.24).toFixed(2)})`;
      ctx3d.beginPath();
      ctx3d.arc(rootGlowR.x, rootGlowR.y, 11 + sevIdx * 3 + pulse * 3, 0, Math.PI * 2);
      ctx3d.fill();

      ctx3d.fillStyle = 'rgba(29, 78, 216, 0.22)';
      ctx3d.beginPath();
      ctx3d.arc(rootGlowL.x, rootGlowL.y, 9 + pulse * 1.5, 0, Math.PI * 2);
      ctx3d.fill();
      ctx3d.restore();

      // 3. 3D Propagating Cantilever Fatigue Crack across Front (+Z) & Back (-Z) faces
      const crackDepth = sevIdx === 0 ? 0.35 : sevIdx === 1 ? 0.68 : 1.00;
      const rootR = flankRPt3D(0.04, Z_HALF_3D + 0.45, 0);
      const rootL = flankLPt3D(0.06, Z_HALF_3D + 0.45, 0);
      const drawCrackFace = (zFace, lw) => {
        const pStart = flankRPt3D(0.04, zFace, 0);
        const pEnd = flankLPt3D(0.06, zFace, 0);
        const steps = 12;
        ctx3d.save();
        ctx3d.strokeStyle = '#DC2626';
        ctx3d.lineWidth = lw;
        ctx3d.lineJoin = 'round';
        ctx3d.lineCap = 'round';
        ctx3d.beginPath();
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * crackDepth;
          const jagY = -Math.sin(t * Math.PI) * 5.6 + Math.sin(i * 4.3) * 1.15;
          const s = projectOrtho({
            x: pStart.x + (pEnd.x - pStart.x) * t,
            y: pStart.y + (pEnd.y - pStart.y) * t + jagY,
            z: zFace,
          });
          if (i === 0) ctx3d.moveTo(s.x, s.y);
          else ctx3d.lineTo(s.x, s.y);
        }
        ctx3d.stroke();

        if (sevIdx >= 1) {
          ctx3d.strokeStyle = '#18181B';
          ctx3d.lineWidth = Math.max(1.2, lw * 0.48);
          ctx3d.stroke();
        }
        ctx3d.restore();
      };

      if (frontVisible) drawCrackFace(Z_HALF_3D + 0.5, sevIdx === 2 ? 3.4 : 2.4);
      drawCrackFace(-Z_HALF_3D - 0.5, 1.7);

      // 4. Longitudinal dark fatigue cleft running along the tension root fillet across face width Z
      if (flankVisible) {
        const zCrackSpan = sevIdx === 0 ? 0.50 : sevIdx === 1 ? 0.80 : 1.00;
        const z0 = Z_HALF_3D - 1;
        const z1 = Z_HALF_3D - (Z_HALF_3D * 2 - 2) * zCrackSpan;
        drawFlankToothLine3D(0, 0.04, z0, 0.05, z1, '#DC2626', sevIdx === 2 ? 3.2 : 2.3);
        drawFlankToothLine3D(0, 0.04, z0, 0.05, z1, '#18181B', 1.25);
      }

      // 5. Curved fatigue beach-mark striations on front face (Moderate/Severe) + Severe tooth break-off ghost!
      if (frontVisible && sevIdx >= 1) {
        ctx3d.save();
        ctx3d.strokeStyle = COL.amber;
        ctx3d.lineWidth = 1.2;
        ctx3d.setLineDash([2.5, 2]);
        for (let b = 1; b <= sevIdx + 2; b++) {
          const frac = (b / (sevIdx + 3)) * Math.min(0.84, crackDepth);
          const sB = projectOrtho({
            x: rootR.x + (rootL.x - rootR.x) * frac,
            y: rootR.y - Math.sin(frac * Math.PI) * 5.6,
            z: Z_HALF_3D + 0.6,
          });
          ctx3d.beginPath();
          ctx3d.arc(sB.x, sB.y, 4 + b * 2.4, Math.PI * 0.62, Math.PI * 1.38);
          ctx3d.stroke();
        }
        ctx3d.restore();

        // Severe mode: dashed sheared-off tooth deflection outline showing final tooth snap-off!
        if (sevIdx === 2) {
          const tilt = (0.08 + pulse * 0.05);
          const pivot = rootL;
          const rotPt = (p3) => {
            const dx = p3.x - pivot.x, dy = p3.y - pivot.y;
            return {
              x: pivot.x + dx * Math.cos(tilt) - dy * Math.sin(tilt) - 1.5 * pulse,
              y: pivot.y + dx * Math.sin(tilt) + dy * Math.cos(tilt) + 1.2 * pulse,
              z: p3.z,
            };
          };
          ctx3d.save();
          ctx3d.strokeStyle = COL.red;
          ctx3d.lineWidth = 1.55;
          ctx3d.setLineDash([4, 3]);
          ctx3d.globalAlpha = 0.78;
          ctx3d.beginPath();
          const outline = [
            flankRPt3D(0.05, Z_HALF_3D + 0.5, 0),
            flankRPt3D(0.55, Z_HALF_3D + 0.5, 0),
            flankRPt3D(1.00, Z_HALF_3D + 0.5, 0),
            flankLPt3D(1.00, Z_HALF_3D + 0.5, 0),
            flankLPt3D(0.55, Z_HALF_3D + 0.5, 0),
            flankLPt3D(0.06, Z_HALF_3D + 0.5, 0),
          ];
          for (let i = 0; i < outline.length; i++) {
            const s = projectOrtho(rotPt(outline[i]));
            if (i === 0) ctx3d.moveTo(s.x, s.y);
            else ctx3d.lineTo(s.x, s.y);
          }
          ctx3d.closePath();
          ctx3d.stroke();
          ctx3d.restore();
        }
      }

      // 6. Top HUD, 3D callouts & Lewis Cantilever + Root Fracture Map inset
      drawLabelPill(ctx3d, 12, 18, isNarrow ? `Bending Fatigue (${sevLabel})` : `3D Bending Fatigue (${sevLabel}) \u00B7 Tension Root Fillet Fracture`, COL.red, 'left', COL.orangeTint);
      const sLoad = projectOrtho(tipLoadStart);
      drawLabelPill(ctx3d, sLoad.x + 8, sLoad.y - 10, 'Cyclic Load (Wt)', COL.blue, 'left', COL.blueTint);
      const pFillet = projectOrtho(flankRPt3D(0.04, Z_HALF_3D, 0.5));
      drawFlankRCallout3D(flankRPt3D(0.04, Z_HALF_3D, 0.5), Math.min(viewW - 14, pFillet.x + 36), pFillet.y + 18, sevIdx === 2 ? 'Through-Root Fracture' : 'Tension Fillet Crack (+\u03C3t)', COL.red, 'left', COL.orangeTint);
      if (!isNarrow) {
        drawFlankRCallout3D(flankLPt3D(0.06, Z_HALF_3D, 0.5), Math.max(14, rootGlowL.x - 42), rootGlowL.y - 26, 'Compression Root (-\u03C3c)', COL.blue, 'right', COL.blueTint);
      }
      drawBendingFatigueInset(sevIdx, pulse);
      return;
    }

    // -------------------------------------------------------------------------
    // 5. PLASTIC DEFORMATION (Rolled Tip Burr + Wavy Cold-Flow Rippling)
    // -------------------------------------------------------------------------
    if (part.id === 'plasticDeformation') {
      const sevScale = sevIdx === 0 ? 0.65 : sevIdx === 1 ? 1.0 : 1.42;

      // 1. Front (+Z) end-face extruded tip-burr overhang shading + dashed blue Original Involute contour
      const drawPlasticEndFace = (zEnd, fillOverhang) => {
        for (const side of [1, -1]) {
          if (fillOverhang) {
            ctx3d.save();
            ctx3d.fillStyle = 'rgba(124, 58, 237, 0.34)';
            ctx3d.beginPath();
            for (let i = 0; i <= 16; i++) {
              const p = projectOrtho(flankPlasticPt3D(i / 16, zEnd, side, 0));
              if (i === 0) ctx3d.moveTo(p.x, p.y);
              else ctx3d.lineTo(p.x, p.y);
            }
            for (let i = 16; i >= 0; i--) {
              const p = projectOrtho(flankPlasticPt3D(i / 16, zEnd, side, sevScale));
              ctx3d.lineTo(p.x, p.y);
            }
            ctx3d.closePath();
            ctx3d.fill();
            ctx3d.restore();
          }

          ctx3d.save();
          ctx3d.strokeStyle = COL.blue;
          ctx3d.lineWidth = fillOverhang ? 1.8 : 1.25;
          ctx3d.setLineDash([4, 3]);
          ctx3d.beginPath();
          for (let i = 0; i <= 16; i++) {
            const p = projectOrtho(flankPlasticPt3D(i / 16, zEnd, side, 0));
            if (i === 0) ctx3d.moveTo(p.x, p.y);
            else ctx3d.lineTo(p.x, p.y);
          }
          ctx3d.stroke();
          ctx3d.restore();
        }
      };

      drawPlasticEndFace(Z_HALF_3D + 0.35, frontVisible);
      drawPlasticEndFace(-Z_HALF_3D - 0.35, false);

      // Dashed blue original tooth tip reference line along face width Z
      ctx3d.save();
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.6;
      ctx3d.setLineDash([4, 3]);
      ctx3d.beginPath();
      const sTipB = projectOrtho(flankRPtTooth3D(1.0, -Z_HALF_3D, 0, 0));
      const sTipF = projectOrtho(flankRPtTooth3D(1.0,  Z_HALF_3D, 0, 0));
      ctx3d.moveTo(sTipB.x, sTipB.y);
      ctx3d.lineTo(sTipF.x, sTipF.y);
      ctx3d.stroke();
      ctx3d.restore();

      if (flankVisible) {
        // 2. Peened / cold-worked contact band around pitch line where heavy shock load yields steel
        const pP1 = projectOrtho(flankRPtTooth3D(uPitch - 0.14, -Z_HALF_3D + 2, 0, 0.45));
        const pP2 = projectOrtho(flankRPtTooth3D(uPitch - 0.14,  Z_HALF_3D - 2, 0, 0.45));
        const pP3 = projectOrtho(flankRPtTooth3D(uPitch + 0.14,  Z_HALF_3D - 2, 0, 0.45));
        const pP4 = projectOrtho(flankRPtTooth3D(uPitch + 0.14, -Z_HALF_3D + 2, 0, 0.45));
        ctx3d.save();
        ctx3d.fillStyle = `rgba(109, 40, 217, ${(0.10 + sevIdx * 0.06).toFixed(2)})`;
        ctx3d.beginPath();
        ctx3d.moveTo(pP1.x, pP1.y); ctx3d.lineTo(pP2.x, pP2.y);
        ctx3d.lineTo(pP3.x, pP3.y); ctx3d.lineTo(pP4.x, pP4.y);
        ctx3d.closePath();
        ctx3d.fill();
        ctx3d.restore();

        // 3. Extruded 3D rolled metal burr / sharp fin running across the entire tip edge
        const burrOut = sevIdx === 0 ? 2.2 : sevIdx === 1 ? 3.8 : 5.6;
        const b1 = projectOrtho(flankRPtTooth3D(0.95, -Z_HALF_3D + 1.5, 0, 0.45));
        const b2 = projectOrtho(flankRPtTooth3D(0.95,  Z_HALF_3D - 1.5, 0, 0.45));
        const b3 = projectOrtho(flankRPtTooth3D(1.02,  Z_HALF_3D - 1.5, 0, burrOut));
        const b4 = projectOrtho(flankRPtTooth3D(1.02, -Z_HALF_3D + 1.5, 0, burrOut));

        ctx3d.save();
        ctx3d.fillStyle = 'rgba(124, 58, 237, 0.40)';
        ctx3d.strokeStyle = COL.violet;
        ctx3d.lineWidth = 1.8;
        ctx3d.beginPath();
        ctx3d.moveTo(b1.x, b1.y); ctx3d.lineTo(b2.x, b2.y);
        ctx3d.lineTo(b3.x, b3.y); ctx3d.lineTo(b4.x, b4.y);
        ctx3d.closePath();
        ctx3d.fill();
        ctx3d.stroke();
        ctx3d.restore();

        // 4. Shaded wavy fish-scale rippling ridges perpendicular to sliding direction
        const rippleRows = sevIdx === 0 ? 4 : sevIdx === 1 ? 6 : 8;
        for (let r = 0; r < rippleRows; r++) {
          const uBase = 0.20 + (r / Math.max(1, rippleRows - 1)) * 0.62;
          // Subtle shadow band under each ripple crest
          ctx3d.save();
          ctx3d.strokeStyle = r % 2 === 0 ? 'rgba(109, 40, 217, 0.28)' : 'rgba(124, 58, 237, 0.22)';
          ctx3d.lineWidth = sevIdx === 2 ? 3.8 : 2.8;
          ctx3d.beginPath();
          for (let s = 0; s <= 18; s++) {
            const z = -Z_HALF_3D + 3 + ((Z_HALF_3D * 2 - 6) * s) / 18;
            const waveU = uBase - 0.012 + Math.sin(s * 0.92 + r * 1.45) * (0.016 + sevIdx * 0.008);
            const pt = projectOrtho(flankRPtTooth3D(waveU, z, 0, 0.55));
            if (s === 0) ctx3d.moveTo(pt.x, pt.y);
            else ctx3d.lineTo(pt.x, pt.y);
          }
          ctx3d.stroke();

          // Crisp highlighted ripple crest line
          ctx3d.strokeStyle = r % 2 === 0 ? COL.violet : '#6D28D9';
          ctx3d.lineWidth = sevIdx === 2 ? 2.0 : 1.45;
          ctx3d.beginPath();
          for (let s = 0; s <= 18; s++) {
            const z = -Z_HALF_3D + 3 + ((Z_HALF_3D * 2 - 6) * s) / 18;
            const waveU = uBase + Math.sin(s * 0.92 + r * 1.45) * (0.016 + sevIdx * 0.008);
            const pt = projectOrtho(flankRPtTooth3D(waveU, z, 0, 0.72));
            if (s === 0) ctx3d.moveTo(pt.x, pt.y);
            else ctx3d.lineTo(pt.x, pt.y);
          }
          ctx3d.stroke();
          ctx3d.restore();
        }

        // 5. Animated cold-flow material-smear vectors pushing metal radially toward tip burr
        const flowShift = 0.045 * pulse;
        draw3DArrow(flankRPtTooth3D(0.56, -20, 0, 1.5), flankRPtTooth3D(0.95 + flowShift, -20, 0, 2.0), COL.violet, 2.3);
        draw3DArrow(flankRPtTooth3D(0.56,   0, 0, 1.5), flankRPtTooth3D(0.95 + flowShift,   0, 0, 2.0), COL.violet, 2.3);
        draw3DArrow(flankRPtTooth3D(0.56,  20, 0, 1.5), flankRPtTooth3D(0.95 + flowShift,  20, 0, 2.0), COL.violet, 2.3);
      }

      // 6. Neighboring tooth (idx = -1) plastic rippling & tip burr in Moderate/Severe
      if (sevIdx >= 1 && isToothFlankRVisible(-1)) {
        const nRip = sevIdx === 1 ? 3 : 5;
        for (let r = 0; r < nRip; r++) {
          const uB = 0.28 + (r / Math.max(1, nRip - 1)) * 0.54;
          drawFlankToothLine3D(-1, uB, -Z_HALF_3D + 4, uB + 0.018, Z_HALF_3D - 4, COL.violet, 1.15);
        }
        drawFlankToothLine3D(-1, 0.99, -Z_HALF_3D + 2, 0.99, Z_HALF_3D - 2, COL.violet, sevIdx === 2 ? 2.4 : 1.7);
      }

      // 7. Left-aligned Top HUD, 3D callouts & Cold Flow & Yield cross-section inset
      drawLabelPill(ctx3d, 12, 18, isNarrow ? `Plastic Flow (${sevLabel})` : `3D Plastic Deformation (${sevLabel}) \u00B7 Rolled Tip Burr & Flank Rippling`, COL.violet, 'left', COL.violetTint);
      const pBurr = projectOrtho(flankRPtTooth3D(1.0, 20, 0, 2.6));
      const pRip  = projectOrtho(flankRPtTooth3D(0.50, -4, 0, 0.65));
      drawFlankRCallout3D(flankRPtTooth3D(1.0, 20, 0, 2.6), Math.min(viewW - 14, pBurr.x + 36), pBurr.y - 18, 'Rolled Tip Burr / Fin', COL.violet, 'left', COL.violetTint);
      drawFlankRCallout3D(flankRPtTooth3D(0.50, -4, 0, 0.65), Math.min(viewW - 14, pRip.x + 42), pRip.y + 22, 'Wavy Rippling Ridges', COL.violet, 'left', COL.violetTint);
      drawPlasticDeformationInset(sevIdx, pulse);
    }
  }
  /* === SPUR_FAILURE_HELPERS_END === */
  const G3D = computeGearMetrics(20, Z1, MOD);

  /* === SPUR_OV3D_ENGINE_START === */
  const SPUR_OV_T1 = 14;
  const SPUR_OV_T2 = 22;
  const SPUR_OV_M  = 5.4;
  const SPUR_OV_RP1 = (SPUR_OV_T1 * SPUR_OV_M) / 2;
  const SPUR_OV_RA1 = SPUR_OV_RP1 + SPUR_OV_M;
  const SPUR_OV_RF1 = SPUR_OV_RP1 - 1.22 * SPUR_OV_M;
  const SPUR_OV_RP2 = (SPUR_OV_T2 * SPUR_OV_M) / 2;
  const SPUR_OV_RA2 = SPUR_OV_RP2 + SPUR_OV_M;
  const SPUR_OV_RF2 = SPUR_OV_RP2 - 1.22 * SPUR_OV_M;
  const SPUR_OV_CD  = SPUR_OV_RP1 + SPUR_OV_RP2;
  const SPUR_OV_X1  = -(SPUR_OV_CD + SPUR_OV_RA2 - SPUR_OV_RA1) * 0.5;
  const SPUR_OV_X2  = SPUR_OV_X1 + SPUR_OV_CD;
  const SPUR_OV_FW  = 24;
  let spurOvExploded = false;

  function attachSpurOvEdges(faces, creaseCos = 0.88) {
    const vKey = (v) => `${Math.round(v.x * 100)},${Math.round(v.y * 100)},${Math.round(v.z * 100)}`;
    const edgeMap = new Map();
    for (let fi = 0; fi < faces.length; fi++) {
      const vs = faces[fi].verts;
      const k = vs.length;
      faces[fi].adj = new Array(k).fill(-1);
      faces[fi].creases = new Array(k).fill(false);
      for (let e = 0; e < k; e++) {
        const ka = vKey(vs[e]);
        const kb = vKey(vs[(e + 1) % k]);
        if (ka === kb) continue;
        const ek = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
        let lst = edgeMap.get(ek);
        if (!lst) { lst = []; edgeMap.set(ek, lst); }
        lst.push({ fi, e });
      }
    }
    edgeMap.forEach((lst) => {
      if (lst.length === 2) {
        const a = lst[0], b = lst[1];
        faces[a.fi].adj[a.e] = b.fi;
        faces[b.fi].adj[b.e] = a.fi;
        const isCrease = vDot(faces[a.fi].normal, faces[b.fi].normal) < creaseCos;
        faces[a.fi].creases[a.e] = isCrease;
        faces[b.fi].creases[b.e] = isCrease;
      } else if (lst.length === 1) {
        faces[lst[0].fi].creases[lst[0].e] = true;
      }
    });
    return faces;
  }

  function buildSpurOvGearMesh(z, rA, rF, rBore, z0, z1, tintRgb) {
    const faces = [];
    const step = (Math.PI * 2) / z;
    const hBase = step * 0.30;
    const hTip  = step * 0.16;
    const pt = (r, a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });
    const addPoly = (verts) => {
      const n = vNorm(vCross(vSub(verts[1], verts[0]), vSub(verts[2], verts[0])));
      faces.push({ verts, normal: n, tintRgb });
    };

    for (let i = 0; i < z; i++) {
      const a = i * step;
      const a0 = a - step * 0.5;
      const a1 = a - hBase;
      const a2 = a - hTip;
      const a3 = a + hTip;
      const a4 = a + hBase;
      const a5 = a + step * 0.5;

      const spans = [[a0, a1], [a1, a4], [a4, a5]];
      for (let s = 0; s < spans.length; s++) {
        const [sa, sb] = spans[s];
        addPoly([pt(rBore, sa, z1), pt(rF, sa, z1), pt(rF, sb, z1), pt(rBore, sb, z1)]);
        addPoly([pt(rBore, sb, z0), pt(rF, sb, z0), pt(rF, sa, z0), pt(rBore, sa, z0)]);
        addPoly([pt(rBore, sb, z0), pt(rBore, sa, z0), pt(rBore, sa, z1), pt(rBore, sb, z1)]);
      }

      addPoly([pt(rF, a1, z1), pt(rA, a2, z1), pt(rA, a3, z1), pt(rF, a4, z1)]);
      addPoly([pt(rF, a4, z0), pt(rA, a3, z0), pt(rA, a2, z0), pt(rF, a1, z0)]);

      const ringPts = [[rF, a0], [rF, a1], [rA, a2], [rA, a3], [rF, a4], [rF, a5]];
      for (let k = 0; k < ringPts.length - 1; k++) {
        const [ra, aa] = ringPts[k];
        const [rb, ab] = ringPts[k + 1];
        addPoly([pt(ra, aa, z0), pt(rb, ab, z0), pt(rb, ab, z1), pt(ra, aa, z1)]);
      }
    }
    return attachSpurOvEdges(faces);
  }

  function buildSpurOvShaftMesh(r, z0, z1, segs, tintRgb) {
    const faces = [];
    const pt = (a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });
    const cTop = { x: 0, y: 0, z: z1 };
    const cBot = { x: 0, y: 0, z: z0 };
    const addPoly = (verts) => {
      const n = vNorm(vCross(vSub(verts[1], verts[0]), vSub(verts[2], verts[0])));
      faces.push({ verts, normal: n, tintRgb });
    };
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      addPoly([pt(a0, z0), pt(a1, z0), pt(a1, z1), pt(a0, z1)]);
      addPoly([cTop, pt(a0, z1), pt(a1, z1)]);
      addPoly([cBot, pt(a1, z0), pt(a0, z0)]);
    }
    return attachSpurOvEdges(faces);
  }

  const SPUR_OV_PIN_MESH    = buildSpurOvGearMesh(SPUR_OV_T1, SPUR_OV_RA1, SPUR_OV_RF1, 10.5, -SPUR_OV_FW / 2, SPUR_OV_FW / 2, [178, 214, 255]);
  const SPUR_OV_GEAR_MESH   = buildSpurOvGearMesh(SPUR_OV_T2, SPUR_OV_RA2, SPUR_OV_RF2, 15.0, -SPUR_OV_FW / 2, SPUR_OV_FW / 2, [174, 234, 210]);
  const SPUR_OV_SHAFT1_MESH = buildSpurOvShaftMesh(10.1, -34, 34, 24, [212, 198, 246]);
  const SPUR_OV_SHAFT2_MESH = buildSpurOvShaftMesh(14.5, -34, 34, 24, [212, 198, 246]);

  function renderSpurOverview3D() {
    const isNarrow = viewW < 460;
    const div = (spurOvExploded ? 316 : 254) + (isNarrow ? 24 : 0);
    const sc = Math.min(viewW, viewH) / div;
    const proj = (p) => {
      const r = rotateOrtho(p, yaw3D, pitch3D);
      return { x: viewW * 0.5 + r.x * sc, y: viewH * 0.5 + 8 - r.y * sc, z: r.z };
    };

    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const phaseRad = (animPhase * Math.PI) / 180;
    const th1 = -phaseRad;
    const th2 = Math.PI + Math.PI / SPUR_OV_T2 - th1 * (SPUR_OV_T1 / SPUR_OV_T2);

    const expX = spurOvExploded ? 14 : 0;
    const expShaftZ = spurOvExploded ? -22 : 0;
    const x1 = SPUR_OV_X1 - expX;
    const x2 = SPUR_OV_X2 + expX;

    const visible = [];
    const pushMesh = (mesh, rotZ, tx, ty, tz) => {
      const c = Math.cos(rotZ), s = Math.sin(rotZ);
      const n = mesh.length;
      const isFront = new Uint8Array(n);
      const nCams = new Array(n);
      for (let i = 0; i < n; i++) {
        const f = mesh[i];
        const nrLoc = { x: f.normal.x * c - f.normal.y * s, y: f.normal.x * s + f.normal.y * c, z: f.normal.z };
        const nrCam = rotateOrtho(nrLoc, yaw3D, pitch3D);
        nCams[i] = nrCam;
        if (nrCam.z > 1e-4) isFront[i] = 1;
      }
      for (let i = 0; i < n; i++) {
        if (!isFront[i]) continue;
        const f = mesh[i];
        const kLen = f.verts.length;
        const pArr = new Array(kLen);
        let avgZ = 0;
        for (let k = 0; k < kLen; k++) {
          const v = f.verts[k];
          const p = proj({ x: v.x * c - v.y * s + tx, y: v.x * s + v.y * c + ty, z: v.z + tz });
          pArr[k] = p;
          avgZ += p.z;
        }
        const edges = new Array(kLen);
        for (let e = 0; e < kLen; e++) {
          const opp = f.adj[e];
          edges[e] = f.creases[e] || opp < 0 || !isFront[opp];
        }
        const ndl = Math.max(0, vDot(nCams[i], keyLight));
        const shade = 0.62 + 0.38 * ndl;
        const rgb = f.tintRgb;
        visible.push({
          proj: pArr,
          avgZ: avgZ / kLen,
          fill: `rgb(${Math.min(255, Math.round(rgb[0] * shade))},${Math.min(255, Math.round(rgb[1] * shade))},${Math.min(255, Math.round(rgb[2] * shade))})`,
          edges,
        });
      }
    };

    pushMesh(SPUR_OV_SHAFT1_MESH, th1, x1, 0, expShaftZ);
    pushMesh(SPUR_OV_SHAFT2_MESH, th2, x2, 0, expShaftZ);
    pushMesh(SPUR_OV_PIN_MESH,    th1, x1, 0, 0);
    pushMesh(SPUR_OV_GEAR_MESH,   th2, x2, 0, 0);

    visible.sort((a, b) => a.avgZ - b.avgZ);

    // Parallel shaft centerlines
    const drawAxis3D = (xPos, col) => {
      const a0 = proj({ x: xPos, y: 0, z: -56 + expShaftZ });
      const a1 = proj({ x: xPos, y: 0, z:  52 });
      ctx3d.save();
      ctx3d.strokeStyle = col;
      ctx3d.globalAlpha = 0.48;
      ctx3d.lineWidth = 1.2;
      ctx3d.setLineDash([7, 4, 2, 4]);
      ctx3d.beginPath();
      ctx3d.moveTo(a0.x, a0.y);
      ctx3d.lineTo(a1.x, a1.y);
      ctx3d.stroke();
      ctx3d.restore();
    };
    drawAxis3D(x1, COL.blue);
    drawAxis3D(x2, COL.emerald);

    // Render depth-sorted solid faces + clean silhouette/crease lines
    for (let i = 0; i < visible.length; i++) {
      const f = visible[i];
      const pts = f.proj;
      ctx3d.save();
      ctx3d.beginPath();
      ctx3d.moveTo(pts[0].x, pts[0].y);
      for (let k = 1; k < pts.length; k++) ctx3d.lineTo(pts[k].x, pts[k].y);
      ctx3d.closePath();
      ctx3d.fillStyle = f.fill;
      ctx3d.fill();
      ctx3d.strokeStyle = f.fill;
      ctx3d.lineWidth = 0.55;
      ctx3d.stroke();

      ctx3d.strokeStyle = COL.inkSoft;
      ctx3d.lineWidth = 0.85;
      for (let e = 0; e < pts.length; e++) {
        if (!f.edges[e]) continue;
        const pA = pts[e], pB = pts[(e + 1) % pts.length];
        ctx3d.beginPath();
        ctx3d.moveTo(pA.x, pA.y);
        ctx3d.lineTo(pB.x, pB.y);
        ctx3d.stroke();
      }
      ctx3d.restore();
    }

    // Dashed pitch circles on front faces so tangent pitch-cylinder rolling is crystal clear
    const drawPitchRing = (xPos, rP, col) => {
      const segs = 40;
      const zF = SPUR_OV_FW * 0.5 + 0.6;
      ctx3d.save();
      ctx3d.strokeStyle = col;
      ctx3d.lineWidth = 1.4;
      ctx3d.setLineDash([5, 3]);
      ctx3d.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const s = proj({ x: xPos + rP * Math.cos(a), y: rP * Math.sin(a), z: zF });
        if (i === 0) ctx3d.moveTo(s.x, s.y);
        else ctx3d.lineTo(s.x, s.y);
      }
      ctx3d.stroke();
      ctx3d.restore();
    };
    drawPitchRing(x1, SPUR_OV_RP1, COL.blue);
    drawPitchRing(x2, SPUR_OV_RP2, COL.emerald);

    // Pitch point highlight dot (when assembled)
    const pMesh = proj({ x: x1 + SPUR_OV_RP1, y: 0, z: SPUR_OV_FW * 0.5 + 0.8 });
    if (!spurOvExploded) {
      drawDot(ctx3d, pMesh.x, pMesh.y, COL.orange, 4.4);
    }

    // Clean top banner & callouts
    const ratioStr = (SPUR_OV_T2 / SPUR_OV_T1).toFixed(2);
    const hud = viewW < 640
      ? `3D Spur \u00B7 ${SPUR_OV_T1}T:${SPUR_OV_T2}T (VR ${ratioStr})`
      : `3D Spur Pair \u00B7 ${SPUR_OV_T1}T : ${SPUR_OV_T2}T \u00B7 VR = ${ratioStr}:1`;
    drawLabelPill(ctx3d, 12, 18, hud, COL.ink, 'left', '#FFFFFF');

    if (typeof showLabels !== 'undefined' && !showLabels) return;

    const pPinTop = proj({ x: x1, y: SPUR_OV_RA1 + 6, z: 0 });
    const pGearTop = proj({ x: x2, y: SPUR_OV_RA2 + 6, z: 0 });
    drawLabelPill(ctx3d, pPinTop.x - 8, Math.max(42, pPinTop.y - 16), `Pinion (T1 = ${SPUR_OV_T1})`, COL.blue, 'right', COL.blueTint);
    drawLabelPill(ctx3d, pGearTop.x + 8, Math.max(42, pGearTop.y - 16), `Gear (T2 = ${SPUR_OV_T2})`, COL.emerald, 'left', COL.emeraldTint);
    if (!spurOvExploded) {
      const pMeshBot = proj({ x: x1 + SPUR_OV_RP1, y: -SPUR_OV_RP1 * 0.72, z: SPUR_OV_FW * 0.5 });
      ctx3d.save();
      ctx3d.strokeStyle = COL.orange;
      ctx3d.lineWidth = 1.1;
      ctx3d.globalAlpha = 0.7;
      ctx3d.beginPath();
      ctx3d.moveTo(pMesh.x, pMesh.y);
      ctx3d.lineTo(pMeshBot.x, pMeshBot.y + 18);
      ctx3d.stroke();
      ctx3d.restore();
      drawLabelPill(ctx3d, pMeshBot.x, Math.min(viewH - 22, pMeshBot.y + 22), 'Pitch Point (P)', COL.orange, 'center', COL.orangeTint);
    }
  }
  /* === SPUR_OV3D_ENGINE_END === */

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

  function renderSpur3D(part) {
    /* === SPUR_OV3D_DISPATCH === */ if (!part) { renderSpurOverview3D(); return; }
    /* SPUR_OVERVIEW_3D */ const isOverview3D = !part; if (!part) part = { id: '__overview3d__', color: COL.blue };
    /* SPUR_ANGLE_3D */ if (part && (part.id === 'pressureAngle' || part.id === 'operatingPressureAngle')) part = Object.assign({}, part, { id: 'normalForce' });
    const quads = part.id === 'crowning' ? MESH_CROWN : part.id === 'endRelief' ? MESH_RELIEF : MESH_STD;
    /* === SPUR_FAILURE_QUAD_START === */
    const activeQuads = part.id === 'abrasiveWear' ? MESH_WORN : part.id === 'plasticDeformation' ? MESH_PLASTIC : quads;
    /* === SPUR_FAILURE_QUAD_END === */
    const keyLight = vNorm({ x: -0.4, y: 0.7, z: 0.65 });
    const visible = [];

    for (let i = 0; i < activeQuads.length; i++) {
      const q = activeQuads[i];
      const nRot = rotateOrtho(q.normal, yaw3D, pitch3D);
      if (nRot.z <= 1e-4) continue;

      const proj = q.verts.map(projectOrtho);
      const avgZ = (proj[0].z + proj[1].z + proj[2].z + proj[3].z) * 0.25;
      const ndl = Math.max(0, vDot(nRot, keyLight));
      const gray = Math.round(214 + (252 - 214) * (0.35 + 0.65 * ndl));

      let fill = `rgb(${gray}, ${gray}, ${gray})`;
      if (part.id === 'faceWidth' && q.tag === 'top') fill = '#E4ECFA';
      else if (part.id === 'toothSurface' && q.tag === 'flankR') fill = '#E0F2F0';
      else if (part.id === 'crowning' && (q.tag === 'flankR' || q.tag === 'flankL')) fill = '#E6E6FA';
      else if (part.id === 'endRelief' && q.tag === 'endRelief') fill = '#F7EAD9';
      /* === SPUR_FAILURE_FILL_START === */
      else if (part.id === 'pitting' && q.tag === 'flankR') fill = '#F7ECE6';
      else if (part.id === 'scoringScuffing' && q.tag === 'flankR') fill = '#FAEEE3';
      else if (part.id === 'abrasiveWear' && (q.tag === 'flankR' || q.tag === 'flankL')) fill = '#F6F1E2';
      else if (part.id === 'bendingFatigue' && q.tag === 'flankR') fill = '#F9EAEA';
      else if (part.id === 'plasticDeformation' && (q.tag === 'flankR' || q.tag === 'top')) fill = '#EFEAF9';
      /* === SPUR_FAILURE_FILL_END === */

      visible.push({ proj, avgZ, fill, creases: q.creases, isCyl: false });
    }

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
          visible.push({ proj, avgZ, fill: 'rgba(29, 78, 216, 0.16)', creases, isCyl: true });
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
      drawLabelPill(ctx3d, (dB.x + dF.x) / 2, (dB.y + dF.y) / 2 - 16, 'F · Face Width', COL.blue, 'center', COL.blueTint);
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
      const zTrans = Z_HALF_3D - LE_3D;
      const flankPt = (a, z) => projectOrtho({ x: RP1 * Math.cos(a), y: RP1 * Math.sin(a) + Y_SHIFT_3D, z });
      const flanks = [
        { aNom: Math.PI / 2 - G3D.halfToothP, aRel: Math.PI / 2 - G3D.halfToothP + RELIEF_ANG_3D, norm: { x: 0.94, y: 0.34, z: 0 } },
        { aNom: Math.PI / 2 + G3D.halfToothP, aRel: Math.PI / 2 + G3D.halfToothP - RELIEF_ANG_3D, norm: { x: -0.94, y: 0.34, z: 0 } },
      ];

      flanks.forEach((fl) => {
        if (rotateOrtho(fl.norm, yaw3D, pitch3D).z <= 0.02) return;

        const rB = flankPt(fl.aNom, -Z_HALF_3D);
        const rF = flankPt(fl.aNom, Z_HALF_3D);
        const pB0 = flankPt(fl.aRel, -Z_HALF_3D);
        const pB1 = flankPt(fl.aNom, -zTrans);
        const pF0 = flankPt(fl.aNom, zTrans);
        const pF1 = flankPt(fl.aRel, Z_HALF_3D);

        ctx3d.save();
        ctx3d.fillStyle = 'rgba(154, 52, 18, 0.22)';
        ctx3d.beginPath();
        ctx3d.moveTo(rB.x, rB.y); ctx3d.lineTo(pB1.x, pB1.y); ctx3d.lineTo(pB0.x, pB0.y); ctx3d.closePath();
        ctx3d.moveTo(rF.x, rF.y); ctx3d.lineTo(pF0.x, pF0.y); ctx3d.lineTo(pF1.x, pF1.y); ctx3d.closePath();
        ctx3d.fill();

        ctx3d.strokeStyle = COL.gray500;
        ctx3d.lineWidth = 1.25;
        ctx3d.setLineDash([5, 4]);
        ctx3d.beginPath();
        ctx3d.moveTo(rB.x, rB.y); ctx3d.lineTo(rF.x, rF.y);
        ctx3d.stroke();

        ctx3d.setLineDash([]);
        ctx3d.strokeStyle = COL.amber;
        ctx3d.lineWidth = 2.4;
        ctx3d.beginPath();
        ctx3d.moveTo(pB0.x, pB0.y); ctx3d.lineTo(pB1.x, pB1.y);
        ctx3d.lineTo(pF0.x, pF0.y); ctx3d.lineTo(pF1.x, pF1.y);
        ctx3d.stroke();
        ctx3d.restore();
      });

      const yTop = RA1 + Y_SHIFT_3D;
      const pB1 = projectOrtho({ x: 0, y: yTop, z: -Z_HALF_3D });
      const pB2 = projectOrtho({ x: 0, y: yTop, z: -zTrans });
      const pF1 = projectOrtho({ x: 0, y: yTop, z: zTrans });
      const pF2 = projectOrtho({ x: 0, y: yTop, z: Z_HALF_3D });

      const dB1 = projectOrtho({ x: 0, y: yTop + 26, z: -Z_HALF_3D });
      const dB2 = projectOrtho({ x: 0, y: yTop + 26, z: -zTrans });
      const dF1 = projectOrtho({ x: 0, y: yTop + 26, z: zTrans });
      const dF2 = projectOrtho({ x: 0, y: yTop + 26, z: Z_HALF_3D });

      const dx = dF2.x - dF1.x;
      const dy = dF2.y - dF1.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 6) {
        const pMid = projectOrtho({ x: 0, y: yTop, z: Z_HALF_3D });
        ctx3d.save();
        ctx3d.strokeStyle = COL.amber;
        ctx3d.lineWidth = 1.6;
        ctx3d.beginPath();
        ctx3d.moveTo(pMid.x, pMid.y); ctx3d.lineTo(pMid.x, pMid.y - 26);
        ctx3d.stroke();
        ctx3d.restore();
        drawDot(ctx3d, pMid.x, pMid.y, COL.amber, 4.4);
        drawLabelPill(ctx3d, pMid.x, pMid.y - 36, 'Le \u00B7 End Relief', COL.amber, 'center', COL.amberTint);
        return;
      }

      ctx3d.save();
      ctx3d.strokeStyle = COL.amber;
      ctx3d.lineWidth = 1.2;
      ctx3d.setLineDash([4, 3]);
      ctx3d.beginPath();
      ctx3d.moveTo(pB1.x, pB1.y); ctx3d.lineTo(dB1.x, dB1.y);
      ctx3d.moveTo(pB2.x, pB2.y); ctx3d.lineTo(dB2.x, dB2.y);
      ctx3d.moveTo(pF1.x, pF1.y); ctx3d.lineTo(dF1.x, dF1.y);
      ctx3d.moveTo(pF2.x, pF2.y); ctx3d.lineTo(dF2.x, dF2.y);
      ctx3d.stroke();
      ctx3d.restore();

      const ux = dx / dist, uy = dy / dist;
      const nx = -uy, ny = ux;
      const drawSpan = (q1, q2) => {
        const ang = Math.atan2(q2.y - q1.y, q2.x - q1.x);
        ctx3d.save();
        ctx3d.strokeStyle = COL.amber;
        ctx3d.lineWidth = 1.6;
        ctx3d.beginPath();
        ctx3d.moveTo(q1.x - nx * 5, q1.y - ny * 5); ctx3d.lineTo(q1.x + nx * 5, q1.y + ny * 5);
        ctx3d.moveTo(q2.x - nx * 5, q2.y - ny * 5); ctx3d.lineTo(q2.x + nx * 5, q2.y + ny * 5);
        ctx3d.stroke();
        ctx3d.restore();
        if (dist >= 22) {
          drawVector(ctx3d, q1.x, q1.y, q2.x, q2.y, COL.amber, 2.1, true);
        } else {
          ctx3d.save();
          ctx3d.strokeStyle = COL.amber;
          ctx3d.lineWidth = 2.0;
          ctx3d.beginPath();
          ctx3d.moveTo(q1.x - ux * 12, q1.y - uy * 12);
          ctx3d.lineTo(q2.x + ux * 12, q2.y + uy * 12);
          ctx3d.stroke();
          ctx3d.restore();
          drawArrowHead(ctx3d, q1.x, q1.y, ang, COL.amber, 6.8);
          drawArrowHead(ctx3d, q2.x, q2.y, ang + Math.PI, COL.amber, 6.8);
        }
      };

      drawSpan(dB1, dB2);
      drawSpan(dF1, dF2);

      const midF = { x: (dF1.x + dF2.x) * 0.5, y: (dF1.y + dF2.y) * 0.5 };
      drawLabelPill(ctx3d, midF.x, midF.y - 18, 'Le \u00B7 End Relief', COL.amber, 'center', COL.amberTint);
      return;
    }
    if (isOverview3D) {
      const nArc = 26;
      ctx3d.save();
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.6;
      ctx3d.setLineDash([5, 4]);
      for (const zf of [-Z_HALF_3D, Z_HALF_3D]) {
        ctx3d.beginPath();
        for (let i = 0; i <= nArc; i++) {
          const a = -0.34 + (0.68 * i) / nArc;
          const pt = projectOrtho({ x: RP1 * Math.sin(a), y: RP1 * Math.cos(a) + Y_SHIFT_3D, z: zf });
          if (i === 0) ctx3d.moveTo(pt.x, pt.y);
          else ctx3d.lineTo(pt.x, pt.y);
        }
        ctx3d.stroke();
      }
      ctx3d.restore();

      if (typeof showLabels === 'undefined' || showLabels) {
        const pTop = projectOrtho({ x: 0, y: RA1 + Y_SHIFT_3D, z: 0 });
        const pPitch = projectOrtho({ x: RP1 * Math.sin(0.24), y: RP1 * Math.cos(0.24) + Y_SHIFT_3D, z: Z_HALF_3D });
        const pFace = projectOrtho({ x: -RP1 * Math.sin(0.22), y: RA1 + Y_SHIFT_3D, z: 0 });
        drawLabelPill(ctx3d, pTop.x, Math.max(20, pTop.y - 26), 'Spur Gear 3D Solid', COL.ink, 'center', '#FFFFFF');
        drawLabelPill(ctx3d, pPitch.x + 12, pPitch.y + 10, 'Pitch Cylinder (d)', COL.blue, 'left', COL.blueTint, pPitch);
        drawLabelPill(ctx3d, pFace.x - 10, pFace.y - 12, 'Face Width (F)', COL.emerald, 'right', COL.emeraldTint, pFace);
      }
      return;
    }
        /* === SPUR_FAILURE_RENDER_START === */
    if (FAILURE_3D_IDS.includes(part.id)) {
      renderSpurFailure3D(part);
      return;
    }
    /* === SPUR_FAILURE_RENDER_END === */
        // 3D Spur Gear Forces (NormalForce, TangentialForce, RadialForce)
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
    ctx3d.fillStyle = 'rgba(29, 78, 216, 0.07)';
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
    drawLabelPill(ctx3d, sN.x + 10, sN.y + 12, 'Wn · Normal Force (θp = 20°)', COL.emerald, 'left', COL.emeraldTint);
    ctx3d.restore();

    drawDot(ctx3d, sO.x, sO.y, COL.ink, 4.8);
  }

  const SPUR_CORE_IDS = [
    'addendum',
    'dedendum',
    'pitchDia',
    'outsideDia',
    'rootDia',
    'numTeeth',
    'circularThickness',
    'wholeDepth',
    'rootClearance',
    'centerDistance',
    'workingDepth',
    'chordalThickness',
    'chordalAddendum',
    'diametralPitch', 'equalPitch', 'matingRelations',
    'circularPitch',
    'speedRatio', 'pitchLineVelocity',
    'pitting', 'scoringScuffing', 'abrasiveWear', 'bendingFatigue', 'plasticDeformation',
  ];

  // Register Spur Gear into Multi-Gear Catalog
  window.GEAR_REGISTRY.register({
    id: 'spur',
    name: 'Spur Gear',
    categories: SPUR_CATEGORIES,
    parts: SPUR_PARTS,
    coreIds: SPUR_CORE_IDS,
    tableSubtitles: { '20_25': 'Pressure Angle &theta;<sub>p</sub> = 20&deg; / 25&deg; Full-Depth', '14_5': 'Pressure Angle &theta;<sub>p</sub> = 14.5&deg; Full-Depth' },
    overview: SPUR_OVERVIEW,
    render2D: renderSpur2D,
    render3D: renderSpur3D,
    renderContextBar: renderSpurContextBar,
  });
})();
