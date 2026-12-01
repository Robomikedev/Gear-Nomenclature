'use strict';

(() => {
  // ===========================================================================
  // 1. WORM GEAR CATEGORIES & 35 NOMENCLATURE TERMS
  // ===========================================================================
  const WORM_CATEGORIES = [
    { id: 'wormGeom', title: '1. Worm Geometry', color: COL.blue },
    { id: 'gearGeom', title: '2. Worm Gear Geometry', color: COL.emerald },
    { id: 'depths',   title: '3. Depths, Pitch & Angles', color: COL.orange },
    { id: 'mesh',     title: '4. Mesh, Ratio & Efficiency', color: COL.amber },
    { id: 'worm3d',   title: '5. 3D Geometry & Shafts', color: COL.violet },
    { id: 'forces3d', title: '6. Tooth Forces (3D)', color: COL.orange },
  ];

  const WORM_OVERVIEW = {
    badge: 'OVERVIEW \u00B7 WORM GEAR',
    title: 'Worm Gear Velocity Ratio',
    formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>w</sub>'), mv('&omega;<sub>g</sub>'))}${mop('=')}${frac(mv('N<sub>g</sub>'), mv('N<sub>w</sub>'))}`,
    takeaway: 'A worm acts like a continuous screw that pushes the mating worm gear teeth across a 90 degree non-intersecting shaft layout. This gives high speed reduction in a single compact stage.',
    terms: [
      { sym: 'VR', def: 'Velocity (speed) ratio', ref: 'velocityRatio' },
      { sym: '&omega;<sub>w</sub>, &omega;<sub>g</sub>', def: 'Angular speeds of worm and worm gear' },
      { sym: 'N<sub>g</sub>', def: 'Number of teeth on the worm gear', ref: 'gearTeeth' },
      { sym: 'N<sub>w</sub>', def: 'Number of threads (starts) on the worm', ref: 'numStarts' },
    ],
    defaultCam: { x: 0, y: -62, z: 0.90 },
  };

  const WORM_PARTS = [
    // -------------------------------------------------------------------------
    // 1. WORM GEOMETRY
    // -------------------------------------------------------------------------
    {
      id: 'wormPitchDia', cat: 'wormGeom', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'D<sub>w</sub>', name: 'Worm Pitch Diameter',
      takeaway: 'The reference diameter of the worm measured across its pitch cylinder where the thread thickness equals the space width. It is always in inches when using diametral pitch.',
      terms: [
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter (in inches)' },
        { sym: 'C', def: 'Center distance between shafts', ref: 'centerDistance' },
        { sym: 'D<sub>g</sub>', def: 'Worm gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'L', def: 'Lead of the worm', ref: 'lead' },
        { sym: '&lambda;', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('D<sub>w</sub>')}${mop('=')}${mu('2')}${mv('C')}${mop('&minus;')}${mv('D<sub>g</sub>')}${mop('=')}${frac(mv('L'), `${mu('&pi;')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&lambda;')}${mu(')')}`)}`,
      cam: { x: 0, y: -158, z: 1.45 },
    },
    {
      id: 'wormOutsideDia', cat: 'wormGeom', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'D<sub>ow</sub>', name: 'Worm Outside Diameter',
      takeaway: 'The full outer diameter measured across the top crests of the worm threads. It equals the worm pitch diameter plus two addendums.',
      terms: [
        { sym: 'D<sub>ow</sub>', def: 'Worm outside diameter' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
      ],
      formula: `${mv('D<sub>ow</sub>')}${mop('=')}${mv('D<sub>w</sub>')}${mop('+')}${mu('2')}${mv('a')}`,
      cam: { x: 0, y: -158, z: 1.45 },
    },
    {
      id: 'wormRootDia', cat: 'wormGeom', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'D<sub>rw</sub>', name: 'Worm Root Diameter',
      takeaway: 'The inner core diameter measured across the bottom floors of the worm thread grooves. It equals the worm pitch diameter minus two dedendums.',
      terms: [
        { sym: 'D<sub>rw</sub>', def: 'Worm root diameter' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'b', def: 'Dedendum', ref: 'wormDedendum' },
      ],
      formula: `${mv('D<sub>rw</sub>')}${mop('=')}${mv('D<sub>w</sub>')}${mop('&minus;')}${mu('2')}${mv('b')}`,
      cam: { x: 0, y: -158, z: 1.45 },
    },
    {
      id: 'numStarts', cat: 'wormGeom', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'N<sub>w</sub>', name: 'Number of Worm Threads',
      takeaway: 'The count of separate helical threads spiraling around the worm, also called the number of starts. More starts move the mating gear faster per worm revolution and raise efficiency.',
      terms: [
        { sym: 'N<sub>w</sub>', def: 'Number of worm threads (starts)' },
        { sym: 'L', def: 'Lead of the worm', ref: 'lead' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch of the worm', ref: 'axialPitch' },
      ],
      formula: `${mv('N<sub>w</sub>')}${mop('=')}${frac(mv('L'), mv('P<sub>x</sub>'))}`,
      cam: { x: 0, y: -146, z: 1.35 },
    },
    {
      id: 'axialPitch', cat: 'wormGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'P<sub>x</sub>', name: 'Axial Pitch',
      takeaway: 'The straight-line distance measured parallel to the worm axis from a point on one thread to the matching point on the next thread. It must equal the circular pitch of the mating worm gear.',
      terms: [
        { sym: 'P<sub>x</sub>', def: 'Axial pitch of the worm' },
        { sym: 'P<sub>cg</sub>', def: 'Circular pitch of the worm gear', ref: 'gearCircularPitch' },
        { sym: 'L', def: 'Lead of the worm', ref: 'lead' },
        { sym: 'N<sub>w</sub>', def: 'Number of worm threads', ref: 'numStarts' },
      ],
      formula: `${mv('P<sub>x</sub>')}${mop('=')}${mv('P<sub>cg</sub>')}${mop('=')}${frac(mv('L'), mv('N<sub>w</sub>'))}`,
      cam: { x: 0, y: -162, z: 2.05 },
    },
    {
      id: 'lead', cat: 'wormGeom', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'L', name: 'Lead',
      takeaway: 'The axial distance a single thread advances along the worm shaft during one complete revolution. It equals the number of starts multiplied by the axial pitch.',
      terms: [
        { sym: 'L', def: 'Axial lead per revolution' },
        { sym: 'N<sub>w</sub>', def: 'Number of worm threads (starts)', ref: 'numStarts' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: '&lambda;', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('L')}${mop('=')}${mv('N<sub>w</sub>')}${mop('&middot;')}${mv('P<sub>x</sub>')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('D<sub>w</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&lambda;')}${mu(')')}`,
      cam: { x: 0, y: -158, z: 1.55 },
    },
    {
      id: 'leadAngle', cat: 'wormGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&lambda;', name: 'Lead Angle',
      takeaway: 'The slant angle between the worm thread helix and a plane perpendicular to the worm shaft. A small lead angle favors self-locking while a larger lead angle improves efficiency.',
      terms: [
        { sym: '&lambda;', def: 'Worm lead angle' },
        { sym: 'L', def: 'Lead of the worm', ref: 'lead' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&lambda;')}${mu(')')}${mop('=')}${frac(mv('L'), `${mu('&pi;')}${mop('&middot;')}${mv('D<sub>w</sub>')}`)}`,
      cam: { x: 0, y: -135, z: 1.25 },
    },
    {
      id: 'wormFaceLength', cat: 'wormGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'F<sub>w</sub>', name: 'Worm Face Length',
      takeaway: 'The total threaded axial length of the worm. It must be long enough to span the full engagement arc of the mating worm gear teeth without running off the thread ends.',
      terms: [
        { sym: 'F<sub>w</sub>', def: 'Threaded axial length of the worm' },
        { sym: 'D<sub>g</sub>', def: 'Worm gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
      ],
      formula: `${mv('F<sub>w</sub>')}${mop('&ge;')}${mu('2&radic;(2')}${mop('&middot;')}${mv('D<sub>g</sub>')}${mop('&middot;')}${mv('a')}${mu(')')}`,
      cam: { x: 0, y: -158, z: 1.15 },
    },

    // -------------------------------------------------------------------------
    // 2. WORM GEAR GEOMETRY
    // -------------------------------------------------------------------------
    {
      id: 'gearPitchDia', cat: 'gearGeom', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'D<sub>g</sub>', name: 'Gear Pitch Diameter',
      takeaway: 'The reference rolling diameter of the worm wheel measured in its central plane. It equals the number of gear teeth divided by the diametral pitch and is in inches when using Pd.',
      terms: [
        { sym: 'D<sub>g</sub>', def: 'Worm gear pitch diameter (in inches for Pd)' },
        { sym: 'N<sub>g</sub>', def: 'Number of gear teeth', ref: 'gearTeeth' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
        { sym: 'P<sub>cg</sub>', def: 'Gear circular pitch', ref: 'gearCircularPitch' },
      ],
      formula: `${mv('D<sub>g</sub>')}${mop('=')}${frac(mv('N<sub>g</sub>'), mv('P<sub>d</sub>'))}${mop('=')}${frac(`${mv('N<sub>g</sub>')}${mop('&middot;')}${mv('P<sub>cg</sub>')}`, mu('&pi;'))}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'gearTeeth', cat: 'gearGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'N<sub>g</sub>', name: 'Number of Gear Teeth',
      takeaway: 'The total whole number of teeth cut around the circumference of the worm gear wheel. Dividing this tooth count by the worm starts gives the velocity ratio.',
      terms: [
        { sym: 'N<sub>g</sub>', def: 'Number of teeth on the worm gear' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
        { sym: 'D<sub>g</sub>', def: 'Gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'P<sub>cg</sub>', def: 'Gear circular pitch', ref: 'gearCircularPitch' },
      ],
      formula: `${mv('N<sub>g</sub>')}${mop('=')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('D<sub>g</sub>')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('D<sub>g</sub>')}`, mv('P<sub>cg</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.02 },
    },
    {
      id: 'gearCircularPitch', cat: 'gearGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'P<sub>cg</sub>', name: 'Gear Circular Pitch',
      takeaway: 'The curved arc distance along the worm gear pitch circle between matching points on adjacent teeth. It must exactly match the axial pitch of the worm for proper meshing.',
      terms: [
        { sym: 'P<sub>cg</sub>', def: 'Circular pitch of the worm gear' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch of the worm', ref: 'axialPitch' },
        { sym: 'D<sub>g</sub>', def: 'Gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'N<sub>g</sub>', def: 'Number of gear teeth', ref: 'gearTeeth' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
      ],
      formula: `${mv('P<sub>cg</sub>')}${mop('=')}${mv('P<sub>x</sub>')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('D<sub>g</sub>')}`, mv('N<sub>g</sub>'))}${mop('=')}${frac(mu('&pi;'), mv('P<sub>d</sub>'))}`,
      cam: { x: 18, y: -120, z: 2.55 },
    },
    {
      id: 'gearDiametralPitch', cat: 'gearGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'P<sub>d</sub>', name: 'Gear Diametral Pitch',
      takeaway: 'The tooth size measure of the worm gear wheel, counting how many teeth fit per inch of gear pitch diameter. Multiplying diametral pitch by circular pitch always equals pi.',
      terms: [
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch (teeth per inch)' },
        { sym: 'N<sub>g</sub>', def: 'Number of gear teeth', ref: 'gearTeeth' },
        { sym: 'D<sub>g</sub>', def: 'Gear pitch diameter in inches', ref: 'gearPitchDia' },
        { sym: 'P<sub>cg</sub>', def: 'Gear circular pitch', ref: 'gearCircularPitch' },
      ],
      formula: `${mv('P<sub>d</sub>')}${mop('=')}${frac(mv('N<sub>g</sub>'), mv('D<sub>g</sub>'))}${mop('=')}${frac(mu('&pi;'), mv('P<sub>cg</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'throatDia', cat: 'gearGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'D<sub>t</sub>', name: 'Throat Diameter',
      takeaway: 'The diameter of the worm gear measured at the lowest center dip of its concave curved face. It equals the gear pitch diameter plus two addendums.',
      terms: [
        { sym: 'D<sub>t</sub>', def: 'Throat diameter at center plane' },
        { sym: 'D<sub>g</sub>', def: 'Gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
      ],
      formula: `${mv('D<sub>t</sub>')}${mop('=')}${mv('D<sub>g</sub>')}${mop('+')}${mu('2')}${mv('a')}`,
      cam: { x: 0, y: -42, z: 0.94 },
    },
    {
      id: 'gearOutsideDia', cat: 'gearGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.amber, tint: COL.amberTint,
      sym: 'D<sub>og</sub>', name: 'Gear Outside Diameter',
      takeaway: 'The largest overall diameter of a throated worm gear measured across the flared outer rim edges. Because the face curves upward around the worm, it is larger than the throat diameter.',
      terms: [
        { sym: 'D<sub>og</sub>', def: 'Outer rim diameter of the worm gear' },
        { sym: 'D<sub>t</sub>', def: 'Throat diameter', ref: 'throatDia' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
      ],
      formula: `${mv('D<sub>og</sub>')}${mop('=')}${mv('D<sub>t</sub>')}${mop('+')}${mv('a')}`,
      cam: { x: 0, y: -42, z: 0.94 },
    },
    {
      id: 'gearRootDia', cat: 'gearGeom', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'D<sub>rg</sub>', name: 'Gear Root Diameter',
      takeaway: 'The inner diameter of the worm gear measured across the bottom of the tooth spaces at the central plane. It equals the gear pitch diameter minus two dedendums.',
      terms: [
        { sym: 'D<sub>rg</sub>', def: 'Worm gear root diameter' },
        { sym: 'D<sub>g</sub>', def: 'Gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'b', def: 'Dedendum', ref: 'wormDedendum' },
      ],
      formula: `${mv('D<sub>rg</sub>')}${mop('=')}${mv('D<sub>g</sub>')}${mop('&minus;')}${mu('2')}${mv('b')}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'throatRadius', cat: 'gearGeom', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'R<sub>t</sub>', name: 'Throat Radius',
      takeaway: 'The concave arc radius cut across the outer rim of the worm gear so it wraps snugly around the worm cylinder. It equals half the worm pitch diameter minus one addendum.',
      terms: [
        { sym: 'R<sub>t</sub>', def: 'Concave throat arc radius' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
      ],
      formula: `${mv('R<sub>t</sub>')}${mop('=')}${frac(mv('D<sub>w</sub>'), mu('2'))}${mop('&minus;')}${mv('a')}`,
      cam: { x: 0, y: -136, z: 1.85 },
    },

    // -------------------------------------------------------------------------
    // 3. DEPTHS, PITCH & ANGLES
    // -------------------------------------------------------------------------
    {
      id: 'wormAddendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'a', name: 'Addendum',
      takeaway: 'The radial height of a worm thread or gear tooth sticking outward above its pitch circle. For standard full-depth worm gears it equals 1 divided by Pd, or 0.3183 times the axial pitch.',
      terms: [
        { sym: 'a', def: 'Addendum height' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mv('a')}${mop('=')}${frac(mu('1'), mv('P<sub>d</sub>'))}${mop('=')}${mu('0.3183')}${mop('&middot;')}${mv('P<sub>x</sub>')}`,
      cam: { x: 0, y: -132, z: 3.3 },
    },
    {
      id: 'wormDedendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'b', name: 'Dedendum',
      takeaway: 'The radial depth of the thread groove or tooth space cut below the pitch circle down to the root. For standard full-depth worm gears it equals 1.157 divided by Pd, or 0.3683 times the axial pitch.',
      terms: [
        { sym: 'b', def: 'Dedendum depth' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mv('b')}${mop('=')}${frac(mu('1.157'), mv('P<sub>d</sub>'))}${mop('=')}${mu('0.3683')}${mop('&middot;')}${mv('P<sub>x</sub>')}`,
      cam: { x: 0, y: -120, z: 3.3 },
    },
    {
      id: 'wormWholeDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'h<sub>t</sub>', name: 'Whole Depth',
      takeaway: 'The total radial height of a worm thread or gear tooth from root to tip. It is the sum of the addendum and the dedendum.',
      terms: [
        { sym: 'h<sub>t</sub>', def: 'Whole depth of thread or tooth' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
        { sym: 'b', def: 'Dedendum', ref: 'wormDedendum' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mv('h<sub>t</sub>')}${mop('=')}${mv('a')}${mop('+')}${mv('b')}${mop('=')}${frac(mu('2.157'), mv('P<sub>d</sub>'))}${mop('=')}${mu('0.6866')}${mop('&middot;')}${mv('P<sub>x</sub>')}`,
      cam: { x: 0, y: -126, z: 3.1 },
    },
    {
      id: 'wormWorkingDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, fixedShiftPitch: 0.5, color: COL.blue, tint: COL.blueTint,
      sym: 'h<sub>k</sub>', name: 'Working Depth',
      takeaway: 'How deeply the worm threads extend into the mating worm gear tooth spaces during engagement. It equals twice the addendum.',
      terms: [
        { sym: 'h<sub>k</sub>', def: 'Working depth of engagement' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mv('h<sub>k</sub>')}${mop('=')}${mu('2')}${mv('a')}${mop('=')}${frac(mu('2'), mv('P<sub>d</sub>'))}${mop('=')}${mu('0.6366')}${mop('&middot;')}${mv('P<sub>x</sub>')}`,
      cam: { x: 0, y: -128, z: 3.2 },
    },
    {
      id: 'wormClearance', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, fixedShiftPitch: 0.5, color: COL.orange, tint: COL.orangeTint,
      sym: 'c', name: 'Root Clearance',
      takeaway: 'The small radial gap left between the tip of the worm thread and the bottom of the worm gear tooth space. It prevents bottoming out and keeps room for lubricating oil.',
      terms: [
        { sym: 'c', def: 'Root clearance gap' },
        { sym: 'b', def: 'Dedendum', ref: 'wormDedendum' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
        { sym: 'P<sub>d</sub>', def: 'Gear diametral pitch', ref: 'gearDiametralPitch' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mv('c')}${mop('=')}${mv('b')}${mop('&minus;')}${mv('a')}${mop('=')}${frac(mu('0.157'), mv('P<sub>d</sub>'))}${mop('=')}${mu('0.05')}${mop('&middot;')}${mv('P<sub>x</sub>')}`,
      cam: { x: 0, y: -116, z: 4.1 },
    },
    {
      id: 'normalPitch', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'P<sub>cn</sub>', name: 'Normal Circular Pitch',
      takeaway: 'The shortest distance between adjacent worm threads measured straight across perpendicular to the slanted thread line. It equals the axial pitch multiplied by the cosine of the lead angle.',
      terms: [
        { sym: 'P<sub>cn</sub>', def: 'Normal circular pitch' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: '&lambda;', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('P<sub>cn</sub>')}${mop('=')}${mv('P<sub>x</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&lambda;')}${mu(')')}`,
      cam: { x: 0, y: -162, z: 2.0 },
    },
    {
      id: 'normalPressureAngle', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&phi;<sub>n</sub>', name: 'Normal Pressure Angle',
      takeaway: 'The flank slope angle of the worm thread measured perpendicular to the thread helix. Larger pressure angles are paired with steeper lead angles to keep teeth strong and avoid undercutting.',
      terms: [
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle' },
        { sym: '&phi;<sub>x</sub>', def: 'Axial pressure angle' },
        { sym: '&lambda;', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}${mop('=')}${mfn('tan')}${mu('(')}${mv('&phi;<sub>x</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&lambda;')}${mu(')')}`,
      cam: { x: 0, y: -132, z: 3.1 },
    },
    {
      id: 'helixAngle', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: '&psi;', name: 'Helix Angle',
      takeaway: 'The angle between the tooth line and the shaft axis. On a standard 90 degree worm drive, the worm helix angle is the complement of the lead angle, while the gear helix angle equals the worm lead angle.',
      terms: [
        { sym: '&psi;<sub>w</sub>', def: 'Worm helix angle' },
        { sym: '&psi;<sub>g</sub>', def: 'Worm gear helix angle' },
        { sym: '&lambda;', def: 'Worm lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('&psi;<sub>w</sub>')}${mop('=')}${mu('90&deg;')}${mop('&minus;')}${mv('&lambda;')}${mu(',&nbsp;&nbsp;')}${mv('&psi;<sub>g</sub>')}${mop('=')}${mv('&lambda;')}`,
      cam: { x: 0, y: -158, z: 1.55 },
    },

    // -------------------------------------------------------------------------
    // 4. MESH, RATIO & EFFICIENCY
    // -------------------------------------------------------------------------
    {
      id: 'centerDistance', cat: 'mesh', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'C', name: 'Center Distance',
      takeaway: 'The shortest perpendicular distance between the worm shaft centerline and the worm gear shaft centerline. It equals half the sum of both pitch diameters.',
      terms: [
        { sym: 'C', def: 'Center distance between shafts' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'D<sub>g</sub>', def: 'Gear pitch diameter', ref: 'gearPitchDia' },
      ],
      formula: `${mv('C')}${mop('=')}${frac(`${mv('D<sub>w</sub>')}${mop('+')}${mv('D<sub>g</sub>')}`, mu('2'))}`,
      cam: { x: 0, y: -86, z: 0.90 },
    },
    {
      id: 'velocityRatio', cat: 'mesh', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'VR', name: 'Velocity Ratio',
      takeaway: 'How many full turns the worm must make to turn the worm gear one full revolution. Unlike spur gears, it depends on the tooth count divided by the number of worm starts rather than the diameter ratio.',
      terms: [
        { sym: 'VR', def: 'Velocity (speed) ratio' },
        { sym: '&omega;<sub>w</sub>, &omega;<sub>g</sub>', def: 'Angular speeds of worm and gear' },
        { sym: 'N<sub>g</sub>', def: 'Number of gear teeth', ref: 'gearTeeth' },
        { sym: 'N<sub>w</sub>', def: 'Number of worm starts', ref: 'numStarts' },
      ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>w</sub>'), mv('&omega;<sub>g</sub>'))}${mop('=')}${frac(mv('N<sub>g</sub>'), mv('N<sub>w</sub>'))}`,
      cam: { x: 0, y: -62, z: 0.90 },
    },
    {
      id: 'rubbingVelocity', cat: 'mesh', mode: '2d', spin: true, color: COL.amber, tint: COL.amberTint,
      sym: 'V<sub>s</sub>', name: 'Rubbing Velocity',
      takeaway: 'The sliding speed of the worm thread gliding across the worm gear tooth surface. High sliding creates heat and wear, which is why worm gears are usually made of bronze paired with a hardened steel worm.',
      terms: [
        { sym: 'V<sub>s</sub>', def: 'Rubbing (sliding) velocity along thread' },
        { sym: 'V<sub>w</sub>', def: 'Pitch-line velocity of the worm' },
        { sym: '&lambda;', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('V<sub>s</sub>')}${mop('=')}${frac(mv('V<sub>w</sub>'), `${mfn('cos')}${mu('(')}${mv('&lambda;')}${mu(')')}`)}`,
      cam: { x: 0, y: -158, z: 1.45 },
    },
    {
      id: 'selfLocking', cat: 'mesh', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&lambda;&le;&phi;<sub>f</sub>', name: 'Self-Locking Condition',
      takeaway: 'A useful brake-like feature where the worm can drive the gear, but the gear cannot back-drive the worm. This occurs when the lead angle is small enough that thread friction holds the load in place.',
      terms: [
        { sym: '&lambda;', def: 'Lead angle', ref: 'leadAngle' },
        { sym: 'f', def: 'Coefficient of sliding friction' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&lambda;')}${mu(')')}${mop('&le;')}${frac(mv('f'), `${mfn('cos')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'efficiency', cat: 'mesh', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&eta;', name: 'Worm Gear Efficiency',
      takeaway: 'The fraction of input power delivered to the output shaft after sliding friction losses. Higher lead angles and smoother lubrication improve efficiency, while self-locking worm sets always stay below 50 percent.',
      terms: [
        { sym: '&eta;', def: 'Mechanical efficiency of the worm mesh' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: 'f', def: 'Coefficient of sliding friction' },
        { sym: '&lambda;', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('&eta;')}${mop('=')}${frac(`${mfn('cos')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}${mop('&minus;')}${mv('f')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&lambda;')}${mu(')')}`, `${mfn('cos')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}${mop('+')}${mv('f')}${mop('&middot;')}${mfn('cot')}${mu('(')}${mv('&lambda;')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 5. 3D GEOMETRY & SHAFTS
    // -------------------------------------------------------------------------
    {
      id: 'gearFaceWidth', cat: 'worm3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'F<sub>g</sub>', name: 'Gear Face Width',
      takeaway: 'The axial thickness of the worm gear wheel measured parallel to the gear shaft. It is kept within about two thirds of the worm pitch diameter so the curved edges do not become sharp and weak.',
      terms: [
        { sym: 'F<sub>g</sub>', def: 'Face width of the worm gear' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
      ],
      formula: `${mv('F<sub>g</sub>')}${mop('&le;')}${mu('0.67')}${mop('&middot;')}${mv('D<sub>w</sub>')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'envelopingThroat', cat: 'worm3d', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'Throat', name: 'Single-Enveloping Throat',
      takeaway: 'The curved saddle-shaped rim of the worm gear that partially wraps around the cylindrical worm. Wrapping increases the contact area between teeth so the drive can carry heavier loads.',
      terms: [
        { sym: 'R<sub>t</sub>', def: 'Concave throat radius', ref: 'throatRadius' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'a', def: 'Addendum', ref: 'wormAddendum' },
      ],
      formula: `${mv('R<sub>t</sub>')}${mop('=')}${frac(mv('D<sub>w</sub>'), mu('2'))}${mop('&minus;')}${mv('a')}`,
      preset3d: 'side',
    },
    {
      id: 'shaftAngle', cat: 'worm3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&Sigma;', name: 'Shaft Angle',
      takeaway: 'The angle between the non-intersecting worm shaft and worm gear shaft when viewed along their common center line. Standard worm gear drives operate at a right angle of 90 degrees.',
      terms: [
        { sym: '&Sigma;', def: 'Shaft angle between axes' },
        { sym: '&psi;<sub>w</sub>', def: 'Worm helix angle', ref: 'helixAngle' },
        { sym: '&psi;<sub>g</sub>', def: 'Gear helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('&Sigma;')}${mop('=')}${mv('&psi;<sub>w</sub>')}${mop('+')}${mv('&psi;<sub>g</sub>')}${mop('=')}${mu('90&deg;')}`,
      preset3d: 'threeQuarter',
    },

    // -------------------------------------------------------------------------
    // 6. TOOTH FORCES (3D)
    // -------------------------------------------------------------------------
    {
      id: 'wormTangentialForce', cat: 'forces3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>tw</sub>', name: 'Worm Tangential Force',
      takeaway: 'The turning force acting tangent to the worm pitch cylinder created by the input shaft torque. Because the shafts sit at 90 degrees, this exact force pushes sideways as the axial thrust load on the worm gear.',
      terms: [
        { sym: 'W<sub>tw</sub>', def: 'Tangential force on the worm' },
        { sym: 'W<sub>ag</sub>', def: 'Axial thrust force on the worm gear' },
        { sym: '&tau;<sub>w</sub>', def: 'Input torque on the worm shaft' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
      ],
      formula: `${mv('W<sub>tw</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;<sub>w</sub>')}`, mv('D<sub>w</sub>'))}${mop('=')}${mv('W<sub>ag</sub>')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'gearTangentialForce', cat: 'forces3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'W<sub>tg</sub>', name: 'Gear Tangential Force',
      takeaway: 'The useful output turning force acting tangent to the worm gear pitch circle that drives the output shaft. By action and reaction, this exact force pushes lengthwise as the axial thrust load on the worm shaft.',
      terms: [
        { sym: 'W<sub>tg</sub>', def: 'Tangential force on the worm gear' },
        { sym: 'W<sub>aw</sub>', def: 'Axial thrust force on the worm' },
        { sym: '&tau;<sub>g</sub>', def: 'Output torque on the worm gear shaft' },
        { sym: 'D<sub>g</sub>', def: 'Gear pitch diameter', ref: 'gearPitchDia' },
      ],
      formula: `${mv('W<sub>tg</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;<sub>g</sub>')}`, mv('D<sub>g</sub>'))}${mop('=')}${mv('W<sub>aw</sub>')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'wormRadialForce', cat: 'forces3d', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>r</sub>', name: 'Radial Separating Force',
      takeaway: 'The separating force pushing straight outward along the line of centers trying to force the worm shaft and gear shaft apart. It acts equally in opposite directions on both shafts.',
      terms: [
        { sym: 'W<sub>r</sub>', def: 'Radial separating force' },
        { sym: 'W<sub>n</sub>', def: 'Normal contact force on thread flank' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
  ];

  // ===========================================================================
  // 2. MODULE INTERACTIVE CONTROL STATE & PARAMETRIC GEOMETRY
  // ===========================================================================
  let wormStarts = 1;       // 1, 2, 3, or 4
  let wormLeadDeg = 12;     // 2..35 deg
  let wormFriction = 0.08;  // 0.02..0.20

  const NG = 24;
  const RG = 128;                          // Gear pitch radius
  const PX = (2 * Math.PI * RG) / NG;      // Axial pitch = Gear circular pitch (~33.51)
  const A_W = PX * 0.3183;                 // Addendum (~10.67)
  const B_W = PX * 0.3683;                 // Dedendum (~12.34)
  const RW = 44;                           // Worm pitch radius
  const ROW = RW + A_W;                    // Worm outside radius
  const RRW = RW - B_W;                    // Worm root radius
  const RTG = RG + A_W;                    // Gear throat radius
  const RRG = RG - B_W;                    // Gear root radius
  const CD = RG + RW;                      // Center distance (172)
  const FW_HALF = 118;                     // Worm threaded half-length

  // ===========================================================================
  // 3. CONTEXTUAL INLINE CONTROLS (HOOKED BY app.js)
  // ===========================================================================
  function renderWormContextBar(part, bar) {
    if (!part) return false;

    if (part.id === 'numStarts' || part.id === 'lead' || part.id === 'velocityRatio') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">Starts (N<sub>w</sub>)</span>
          </div>
          <div class="seg-group" role="group" aria-label="Number of worm starts">
            <button type="button" class="seg-btn ${wormStarts === 1 ? 'active' : ''}" data-starts="1">1</button>
            <button type="button" class="seg-btn ${wormStarts === 2 ? 'active' : ''}" data-starts="2">2</button>
            <button type="button" class="seg-btn ${wormStarts === 3 ? 'active' : ''}" data-starts="3">3</button>
            <button type="button" class="seg-btn ${wormStarts === 4 ? 'active' : ''}" data-starts="4">4</button>
          </div>
        </div>
        <span class="hint-chip">Higher starts advance the gear faster per worm turn</span>
      `;
      bar.querySelectorAll('[data-starts]').forEach((btn) => {
        btn.addEventListener('click', () => {
          wormStarts = parseInt(btn.dataset.starts, 10) || 1;
          renderWormContextBar(part, bar);
        });
      });
      return true;
    }

    if (part.id === 'leadAngle') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&lambda; = <span id="wormLamRead">${wormLeadDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="4" max="35" step="0.5" value="${wormLeadDeg}" class="flat-range" id="wormLamSlider" />
          </div>
          <div class="seg-group">
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 6) < 0.2 ? 'active' : ''}" data-lam="6">6&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 15) < 0.2 ? 'active' : ''}" data-lam="15">15&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 28) < 0.2 ? 'active' : ''}" data-lam="28">28&deg;</button>
          </div>
        </div>
      `;
      const slider = document.getElementById('wormLamSlider');
      const readout = document.getElementById('wormLamRead');
      const snaps = bar.querySelectorAll('[data-lam]');
      const setLam = (v) => {
        wormLeadDeg = Math.max(4, Math.min(35, parseFloat(v)));
        slider.value = String(wormLeadDeg);
        readout.textContent = wormLeadDeg.toFixed(1);
        snaps.forEach((b) => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.lam) - wormLeadDeg) < 0.2));
      };
      slider.addEventListener('input', (e) => setLam(e.target.value));
      slider.addEventListener('change', (e) => setLam(e.target.value));
      snaps.forEach((b) => b.addEventListener('click', () => setLam(b.dataset.lam)));
      return true;
    }

    if (part.id === 'selfLocking' || part.id === 'efficiency') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&lambda; = <span id="wEffLamRead">${wormLeadDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="2" max="35" step="0.5" value="${wormLeadDeg}" class="flat-range" id="wEffLamSlider" />
          </div>
          <div class="ctx-slider-panel">
            <span class="ctx-label">f = <span id="wEffFRead">${wormFriction.toFixed(2)}</span></span>
            <input type="range" min="0.02" max="0.20" step="0.01" value="${wormFriction}" class="flat-range" id="wEffFSlider" />
          </div>
        </div>
      `;
      const sL = document.getElementById('wEffLamSlider');
      const rL = document.getElementById('wEffLamRead');
      const sF = document.getElementById('wEffFSlider');
      const rF = document.getElementById('wEffFRead');
      const setL = (v) => { wormLeadDeg = Math.max(2, Math.min(35, parseFloat(v))); sL.value = String(wormLeadDeg); rL.textContent = wormLeadDeg.toFixed(1); };
      const setF = (v) => { wormFriction = Math.max(0.02, Math.min(0.20, parseFloat(v))); sF.value = String(wormFriction); rF.textContent = wormFriction.toFixed(2); };
      sL.addEventListener('input', (e) => setL(e.target.value));
      sL.addEventListener('change', (e) => setL(e.target.value));
      sF.addEventListener('input', (e) => setF(e.target.value));
      sF.addEventListener('change', (e) => setF(e.target.value));
      return true;
    }

    return false;
  }

  // ===========================================================================
  // 4. SHARED 2D DRAWING PRIMITIVES
  // ===========================================================================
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
    const topPad = window.innerWidth > 720 && contextBar && !contextBar.classList.contains('is-hidden') ? 44 : 8;
    rx = Math.max(8, Math.min(viewW - w - 8, rx));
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
  // 5. 2D WORM GEAR DRAWING PRIMITIVES
  // ===========================================================================
  function wormWheelInvolutePt(rb, t, baseAngle, sign) {
    const r = rb * Math.sqrt(1 + t * t);
    const theta = baseAngle + sign * (t - Math.atan(t));
    return { x: r * Math.cos(theta), y: r * Math.sin(theta) };
  }

  function traceWormWheel(ctx, cx, cy, rot) {
    const pitchAng = (2 * Math.PI) / NG;
    const alpha = (20 * Math.PI) / 180;
    const rb = RG * Math.cos(alpha);
    const invAlpha = Math.tan(alpha) - alpha;
    const halfToothP = (Math.PI / (2 * NG)) * 0.96;
    const halfToothB = halfToothP + invAlpha;
    const tMax = Math.sqrt(Math.max(0.01, (RTG / rb) * (RTG / rb) - 1));
    const tipSpan = tMax - Math.atan(tMax);
    const filletAng = 0.014;
    const rFilTop = Math.min(rb, RRG + 3.2);
    const steps = 7;

    ctx.beginPath();
    for (let i = 0; i < NG; i++) {
      const cA = -Math.PI / 2 + rot + i * pitchAng;
      const aBaseL = cA - halfToothB;
      const aRootL = aBaseL - filletAng;
      const prevARootR = cA - pitchAng + halfToothB + filletAng;

      if (i === 0) {
        ctx.moveTo(cx + RRG * Math.cos(aRootL), cy + RRG * Math.sin(aRootL));
      } else {
        ctx.arc(cx, cy, RRG, prevARootR, aRootL, false);
      }

      ctx.quadraticCurveTo(
        cx + RRG * Math.cos(aBaseL),
        cy + RRG * Math.sin(aBaseL),
        cx + rFilTop * Math.cos(aBaseL),
        cy + rFilTop * Math.sin(aBaseL)
      );

      for (let s = 0; s <= steps; s++) {
        const t = (s / steps) * tMax;
        const pt = wormWheelInvolutePt(rb, t, aBaseL, 1);
        ctx.lineTo(cx + pt.x, cy + pt.y);
      }

      const aBaseR = cA + halfToothB;
      ctx.arc(cx, cy, RTG, aBaseL + tipSpan, aBaseR - tipSpan, false);

      for (let s = steps; s >= 0; s--) {
        const t = (s / steps) * tMax;
        const pt = wormWheelInvolutePt(rb, t, aBaseR, -1);
        ctx.lineTo(cx + pt.x, cy + pt.y);
      }

      ctx.lineTo(cx + rFilTop * Math.cos(aBaseR), cy + rFilTop * Math.sin(aBaseR));
      const aRootR = aBaseR + filletAng;
      ctx.quadraticCurveTo(
        cx + RRG * Math.cos(aBaseR),
        cy + RRG * Math.sin(aBaseR),
        cx + RRG * Math.cos(aRootR),
        cy + RRG * Math.sin(aRootR)
      );
    }

    const lastARootR = -Math.PI / 2 + rot + (NG - 1) * pitchAng + halfToothB + filletAng;
    const firstARootL = -Math.PI / 2 + rot + NG * pitchAng - halfToothB - filletAng;
    ctx.arc(cx, cy, RRG, lastARootR, firstARootL, false);
    ctx.closePath();
  }

  function drawWorm2DProfile(ctx, cy, shiftPx, sc, alphaFill = 1.0, leadDegOverride = null) {
    const tanPhi = Math.tan((20 * Math.PI) / 180);
    const halfToothP = PX * 0.25 * 0.96;
    const halfTip = Math.max(2, halfToothP - A_W * tanPhi);
    const halfRoot = halfToothP + B_W * tanPhi;

    const topOffset =
      leadDegOverride !== null
        ? ROW * 2 * Math.tan((leadDegOverride * Math.PI) / 180)
        : wormStarts * PX * 0.5;
    const baseWrap = ((shiftPx % PX) + PX) % PX;
    const extraIdx = Math.ceil(Math.abs(topOffset) / PX) + 3;
    const firstIdx = Math.floor((-FW_HALF - PX * 2) / PX) - extraIdx;
    const lastIdx = Math.ceil((FW_HALF + PX * 2) / PX) + extraIdx;

    ctx.save();
    ctx.globalAlpha = alphaFill;

    // Worm shaft extensions
    const shaftR = 16;
    ctx.fillStyle = COL.gray100;
    ctx.strokeStyle = COL.ink;
    ctx.lineWidth = 1.15 / sc;
    ctx.fillRect(-FW_HALF - 42, cy - shaftR, 42, shaftR * 2);
    ctx.strokeRect(-FW_HALF - 42, cy - shaftR, 42, shaftR * 2);
    ctx.fillRect(FW_HALF, cy - shaftR, 42, shaftR * 2);
    ctx.strokeRect(FW_HALF, cy - shaftR, 42, shaftR * 2);

    // Clipped threaded worm body (bottom threads offset +0.5*PX to mesh cleanly into gear spaces)
    ctx.save();
    ctx.beginPath();
    ctx.rect(-FW_HALF, cy - ROW - 4, FW_HALF * 2, (ROW + 4) * 2);
    ctx.clip();

    ctx.beginPath();
    ctx.moveTo(-FW_HALF - PX * (extraIdx + 2), cy - RRW);
    for (let i = firstIdx; i <= lastIdx; i++) {
      const xt = (i + 0.5) * PX + baseWrap + topOffset;
      ctx.lineTo(xt - halfRoot, cy - RRW);
      ctx.lineTo(xt - halfTip, cy - ROW);
      ctx.lineTo(xt + halfTip, cy - ROW);
      ctx.lineTo(xt + halfRoot, cy - RRW);
    }
    ctx.lineTo(FW_HALF + PX * (extraIdx + 2), cy - RRW);
    ctx.lineTo(FW_HALF + PX * (extraIdx + 2), cy + RRW);
    for (let i = lastIdx; i >= firstIdx; i--) {
      const xb = (i + 0.5) * PX + baseWrap;
      ctx.lineTo(xb + halfRoot, cy + RRW);
      ctx.lineTo(xb + halfTip, cy + ROW);
      ctx.lineTo(xb - halfTip, cy + ROW);
      ctx.lineTo(xb - halfRoot, cy + RRW);
    }
    ctx.lineTo(-FW_HALF - PX * (extraIdx + 2), cy + RRW);
    ctx.closePath();

    ctx.fillStyle = '#FAFAFB';
    ctx.fill();
    ctx.strokeStyle = COL.ink;
    ctx.lineWidth = 1.25 / sc;
    ctx.stroke();

    // Helical crest lines connecting each bottom tooth crest cleanly to its matching top tooth crest
    ctx.strokeStyle = COL.gray500;
    ctx.lineWidth = 0.85 / sc;
    for (let i = firstIdx; i <= lastIdx; i++) {
      const xb = (i + 0.5) * PX + baseWrap;
      const xt = xb + topOffset;
      ctx.beginPath();
      ctx.moveTo(xb - halfTip, cy + ROW);
      ctx.lineTo(xt - halfTip, cy - ROW);
      ctx.moveTo(xb + halfTip, cy + ROW);
      ctx.lineTo(xt + halfTip, cy - ROW);
      ctx.stroke();
    }

    ctx.restore();

    // End cap vertical lines of worm body
    ctx.strokeStyle = COL.ink;
    ctx.lineWidth = 1.25 / sc;
    ctx.beginPath();
    ctx.moveTo(-FW_HALF, cy - RRW); ctx.lineTo(-FW_HALF, cy + RRW);
    ctx.moveTo(FW_HALF, cy - RRW);  ctx.lineTo(FW_HALF, cy + RRW);
    ctx.stroke();

    // Worm shaft centerline
    ctx.strokeStyle = COL.gray500;
    ctx.lineWidth = 0.9 / sc;
    ctx.setLineDash([8 / sc, 4 / sc, 2 / sc, 4 / sc]);
    ctx.beginPath();
    ctx.moveTo(-FW_HALF - 54, cy);
    ctx.lineTo(FW_HALF + 54, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  // ===========================================================================
  // 6. SPECIAL 2D VIEWS (THROAT AXIAL SECTION & SELF-LOCKING / EFFICIENCY)
  // ===========================================================================
  function renderThroatSection2D(part, sc) {
    const wormCy = -CD;
    const rThroatArc = RW - A_W;
    const faceHalf = 36;
    const flareLift = rThroatArc - Math.sqrt(Math.max(10, rThroatArc * rThroatArc - faceHalf * faceHalf));
    const rOuterRim = RTG + flareLift;

    ctx2d.save();
    ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
    ctx2d.scale(sc, sc);

    // Worm gear axial cross-section (bottom, concave throated outer profile)
    ctx2d.beginPath();
    const steps = 20;
    for (let s = 0; s <= steps; s++) {
      const x = -faceHalf + (s / steps) * (faceHalf * 2);
      const dy = rThroatArc - Math.sqrt(Math.max(10, rThroatArc * rThroatArc - x * x));
      const y = -(RTG + dy);
      if (s === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.lineTo(faceHalf, RTG + flareLift);
    for (let s = steps; s >= 0; s--) {
      const x = -faceHalf + (s / steps) * (faceHalf * 2);
      const dy = rThroatArc - Math.sqrt(Math.max(10, rThroatArc * rThroatArc - x * x));
      ctx2d.lineTo(x, RTG + dy);
    }
    ctx2d.closePath();
    ctx2d.fillStyle = '#FAFAFB';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.35 / sc;
    ctx2d.stroke();

    // Gear bore cutaway lines & centerline
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(-faceHalf - 2, -24, (faceHalf + 2) * 2, 48);
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.1 / sc;
    ctx2d.beginPath();
    ctx2d.moveTo(-faceHalf, -24); ctx2d.lineTo(faceHalf, -24);
    ctx2d.moveTo(-faceHalf, 24);  ctx2d.lineTo(faceHalf, 24);
    ctx2d.stroke();

    // Gear shaft axis (horizontal)
    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 0.9 / sc;
    ctx2d.setLineDash([8 / sc, 4 / sc, 2 / sc, 4 / sc]);
    ctx2d.beginPath();
    ctx2d.moveTo(-90, 0); ctx2d.lineTo(90, 0);
    ctx2d.moveTo(0, -CD - ROW - 24); ctx2d.lineTo(0, RTG + flareLift + 26);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Top Worm end-view (circles at y = -CD)
    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, ROW, 0, Math.PI * 2);
    ctx2d.fillStyle = COL.gray100;
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.25 / sc;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, RW, 0, Math.PI * 2);
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.0 / sc;
    ctx2d.setLineDash([7 / sc, 3.5 / sc, 2 / sc, 3.5 / sc]);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, RRW, 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.1 / sc;
    ctx2d.stroke();

    // Highlight concave throat arc
    const angHalf = Math.asin(Math.min(0.95, faceHalf / rThroatArc));
    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, rThroatArc, Math.PI / 2 - angHalf, Math.PI / 2 + angHalf, false);
    ctx2d.strokeStyle = part.color;
    ctx2d.lineWidth = 2.6 / sc;
    ctx2d.stroke();

    ctx2d.restore();

    // Screen-space dimension overlays
    if (part.id === 'throatDia') {
      const pTop = w2s(0, -RTG);
      const pBot = w2s(0, RTG);
      const xDim = w2s(faceHalf + 36, 0).x;
      ctx2d.save();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.1;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x, pTop.y); ctx2d.lineTo(xDim + 8, pTop.y);
      ctx2d.moveTo(pBot.x, pBot.y); ctx2d.lineTo(xDim + 8, pBot.y);
      ctx2d.stroke();
      ctx2d.restore();
      drawVector(ctx2d, xDim, pTop.y, xDim, pBot.y, COL.orange, 2.3, true);
      drawDot(ctx2d, pTop.x, pTop.y, COL.orange, 4.4);
      drawDot(ctx2d, pBot.x, pBot.y, COL.orange, 4.4);
      drawLabelPill(ctx2d, xDim + 12, (pTop.y + pBot.y) / 2, 'Dt \u00B7 Throat Diameter', COL.orange, 'left', COL.orangeTint);
    } else if (part.id === 'gearOutsideDia') {
      const pTop = w2s(faceHalf, -rOuterRim);
      const pBot = w2s(faceHalf, rOuterRim);
      const xDim = w2s(faceHalf + 40, 0).x;
      ctx2d.save();
      ctx2d.strokeStyle = COL.amber;
      ctx2d.lineWidth = 1.1;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x, pTop.y); ctx2d.lineTo(xDim + 8, pTop.y);
      ctx2d.moveTo(pBot.x, pBot.y); ctx2d.lineTo(xDim + 8, pBot.y);
      ctx2d.stroke();
      ctx2d.restore();
      drawVector(ctx2d, xDim, pTop.y, xDim, pBot.y, COL.amber, 2.3, true);
      drawDot(ctx2d, pTop.x, pTop.y, COL.amber, 4.4);
      drawDot(ctx2d, pBot.x, pBot.y, COL.amber, 4.4);
      drawLabelPill(ctx2d, xDim + 12, (pTop.y + pBot.y) / 2, 'Dog \u00B7 Gear Outside Diameter', COL.amber, 'left', COL.amberTint);
    } else if (part.id === 'throatRadius') {
      const oW = w2s(0, wormCy);
      const pArc = w2s(rThroatArc * Math.sin(0.42), wormCy + rThroatArc * Math.cos(0.42));
      drawVector(ctx2d, oW.x, oW.y, pArc.x, pArc.y, COL.violet, 2.3, false);
      drawDot(ctx2d, oW.x, oW.y, COL.ink, 4.2);
      drawDot(ctx2d, pArc.x, pArc.y, COL.violet, 4.6);
      drawLabelPill(ctx2d, pArc.x + 14, pArc.y + 8, 'Rt \u00B7 Throat Radius', COL.violet, 'left', COL.violetTint);
      drawLabelPill(ctx2d, oW.x - 16, oW.y - 18, 'Worm Axis', COL.blue, 'right', COL.blueTint);
    }
  }

  function renderSelfLockOrEff2D(part) {
    const phiN = (20 * Math.PI) / 180;
    const cosPhiN = Math.cos(phiN);
    const lamRad = (wormLeadDeg * Math.PI) / 180;
    const lockLimitRad = Math.atan(wormFriction / cosPhiN);
    const lockLimitDeg = (lockLimitRad * 180) / Math.PI;
    const isLocked = wormLeadDeg <= lockLimitDeg + 0.05;
    const effVal = (cosPhiN - wormFriction * Math.tan(lamRad)) / (cosPhiN + wormFriction / Math.tan(lamRad));
    const effPct = Math.max(0, Math.min(100, effVal * 100));

    if (part.id === 'selfLocking') {
      const cx = viewW * 0.5;
      const baseW = Math.min(viewW * 0.68, 320);
      const x0 = cx - baseW * 0.5;
      const y0 = viewH * 0.72;
      const x1 = cx + baseW * 0.5;
      const rampH = Math.min(viewH * 0.42, baseW * Math.tan(lamRad));
      const yTop = y0 - rampH;

      // Unwrapped thread incline wedge
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      ctx2d.lineTo(x1, y0);
      ctx2d.lineTo(x1, yTop);
      ctx2d.closePath();
      ctx2d.fillStyle = isLocked ? COL.orangeTint : COL.emeraldTint;
      ctx2d.fill();
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.6;
      ctx2d.stroke();

      // Friction threshold dashed line
      const lockH = Math.min(viewH * 0.46, baseW * Math.tan(lockLimitRad));
      ctx2d.strokeStyle = COL.amber;
      ctx2d.lineWidth = 1.5;
      ctx2d.setLineDash([6, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      ctx2d.lineTo(x1, y0 - lockH);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      // Angle arc for lambda
      ctx2d.beginPath();
      ctx2d.arc(x0, y0, 56, 0, -Math.atan2(rampH, baseW), true);
      ctx2d.strokeStyle = COL.blue;
      ctx2d.lineWidth = 2.2;
      ctx2d.stroke();

      // Gear tooth block resting on worm thread slope
      const midX = (x0 + x1) * 0.5;
      const midY = (y0 + yTop) * 0.5;
      const slopeAng = -Math.atan2(rampH, baseW);
      ctx2d.translate(midX, midY);
      ctx2d.rotate(slopeAng);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.6;
      ctx2d.fillRect(-26, -30, 52, 30);
      ctx2d.strokeRect(-26, -30, 52, 30);
      ctx2d.restore();

      const statusCol = isLocked ? COL.orange : COL.emerald;
      const statusTint = isLocked ? COL.orangeTint : COL.emeraldTint;
      const statusTxt = isLocked
        ? `Self-Locking (\u03BB = ${wormLeadDeg.toFixed(1)}\u00B0 \u2264 ${lockLimitDeg.toFixed(1)}\u00B0)`
        : `Back-Drivable (\u03BB = ${wormLeadDeg.toFixed(1)}\u00B0 > ${lockLimitDeg.toFixed(1)}\u00B0)`;

      drawLabelPill(ctx2d, cx, Math.max(66, yTop - 44), statusTxt, statusCol, 'center', statusTint);
      drawLabelPill(ctx2d, x0 + 70, y0 - 16, `\u03BB = ${wormLeadDeg.toFixed(1)}\u00B0`, COL.blue, 'left', COL.blueTint);
      drawLabelPill(ctx2d, x1 - 6, y0 - lockH - 14, `Friction Limit (${lockLimitDeg.toFixed(1)}\u00B0)`, COL.amber, 'right', COL.amberTint);
      drawLabelPill(ctx2d, cx, y0 + 22, 'Unwrapped Worm Pitch Circumference (\u03C0Dw)', COL.ink, 'center');
      return;
    }

    // Efficiency curve vs Lead Angle (0..45 deg)
    const padL = 56;
    const padR = 26;
    const padT = window.innerWidth > 720 ? 70 : 34;
    const padB = 52;
    const gW = Math.max(140, viewW - padL - padR);
    const gH = Math.max(120, viewH - padT - padB);
    const xOf = (deg) => padL + (deg / 45) * gW;
    const yOf = (pct) => padT + gH - (pct / 100) * gH;

    // Grid lines
    ctx2d.save();
    ctx2d.strokeStyle = COL.gray200;
    ctx2d.lineWidth = 1;
    [25, 50, 75, 100].forEach((p) => {
      const y = yOf(p);
      ctx2d.beginPath();
      ctx2d.moveTo(padL, y); ctx2d.lineTo(padL + gW, y);
      ctx2d.stroke();
    });

    // 50% self-locking threshold dashed line
    const y50 = yOf(50);
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.25;
    ctx2d.setLineDash([5, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(padL, y50); ctx2d.lineTo(padL + gW, y50);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Axes
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.moveTo(padL, padT); ctx2d.lineTo(padL, padT + gH); ctx2d.lineTo(padL + gW, padT + gH);
    ctx2d.stroke();

    // Efficiency curve for current friction f
    ctx2d.beginPath();
    for (let deg = 1; deg <= 45; deg += 0.5) {
      const r = (deg * Math.PI) / 180;
      const e = Math.max(0, (cosPhiN - wormFriction * Math.tan(r)) / (cosPhiN + wormFriction / Math.tan(r))) * 100;
      const sx = xOf(deg), sy = yOf(e);
      if (deg === 1) ctx2d.moveTo(sx, sy); else ctx2d.lineTo(sx, sy);
    }
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 2.6;
    ctx2d.stroke();

    // Current operating point
    const curX = xOf(wormLeadDeg);
    const curY = yOf(effPct);
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.1;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(curX, padT + gH); ctx2d.lineTo(curX, curY);
    ctx2d.moveTo(padL, curY); ctx2d.lineTo(curX, curY);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Axis text ticks
    ctx2d.fillStyle = COL.gray600;
    ctx2d.font = '600 10.5px "JetBrains Mono", monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    [0, 50, 100].forEach((p) => ctx2d.fillText(`${p}%`, padL - 8, yOf(p)));
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    [0, 15, 30, 45].forEach((d) => ctx2d.fillText(`${d}\u00B0`, xOf(d), padT + gH + 8));
    ctx2d.restore();

    drawDot(ctx2d, curX, curY, COL.emerald, 5.4);
    drawLabelPill(ctx2d, curX + 12, curY - 16, `\u03B7 = ${effPct.toFixed(1)}% (\u03BB = ${wormLeadDeg.toFixed(1)}\u00B0, f = ${wormFriction.toFixed(2)})`, COL.emerald, curX > viewW * 0.58 ? 'right' : 'left', COL.emeraldTint);
    drawLabelPill(ctx2d, padL + gW - 4, y50 - 12, '50% Self-Lock Limit', COL.orange, 'right', COL.orangeTint);
    drawLabelPill(ctx2d, padL + gW * 0.5, padT + gH + 34, 'Lead Angle (\u03BB)', COL.ink, 'center');
  }

  // ===========================================================================
  // 7. MAIN 2D WORM GEAR RENDERER
  // ===========================================================================
  function renderWorm2D(part) {
    const sc = getScale2D();

    if (part && (part.id === 'throatDia' || part.id === 'gearOutsideDia' || part.id === 'throatRadius')) {
      renderThroatSection2D(part, sc);
      return;
    }
    if (part && (part.id === 'selfLocking' || part.id === 'efficiency')) {
      renderSelfLockOrEff2D(part);
      return;
    }

    const shiftPx =
      !part || part.spin
        ? (animPhase / 360) * wormStarts * PX
        : (part.fixedShiftPitch || 0) * PX;
    const rotGear = (shiftPx / RG);

    const isWormFocus = part && part.cat === 'wormGeom';
    const isGearFocus = part && part.cat === 'gearGeom';
    const isDepthFocus = part && part.cat === 'depths';

    const gearAlpha = !part || isGearFocus || (part && (part.id === 'centerDistance' || part.id === 'velocityRatio')) ? 0.96 : isDepthFocus ? 0.42 : 0.28;
    const wormAlpha = !part || isWormFocus || (part && (part.id === 'centerDistance' || part.id === 'velocityRatio' || part.id === 'rubbingVelocity')) ? 0.96 : isDepthFocus ? 0.48 : 0.34;

    ctx2d.save();
    ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
    ctx2d.scale(sc, sc);

    // Bottom Worm Gear (Wheel)
    ctx2d.save();
    ctx2d.globalAlpha = gearAlpha;
    traceWormWheel(ctx2d, 0, 0, rotGear);
    ctx2d.fillStyle = part && part.id === 'gearPitchDia' ? COL.emeraldTint : '#FAFAFB';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.2 / sc;
    ctx2d.stroke();

    // Hub & bore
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

    // Gear pitch circle & root circle references
    ctx2d.save();
    ctx2d.globalAlpha = !part || (part && (part.id === 'gearPitchDia' || part.id === 'gearCircularPitch' || part.id === 'gearDiametralPitch')) ? 0.95 : 0.25;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, RG, 0, Math.PI * 2);
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = (part && part.id === 'gearPitchDia' ? 2.0 : 1.0) / sc;
    ctx2d.setLineDash([10 / sc, 4 / sc, 2 / sc, 4 / sc]);
    ctx2d.stroke();
    ctx2d.restore();

    if (part && (part.id === 'gearRootDia' || part.id === 'wormDedendum' || part.id === 'wormWholeDepth' || part.id === 'wormClearance')) {
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.arc(0, 0, RRG, 0, Math.PI * 2);
      ctx2d.strokeStyle = COL.violet;
      ctx2d.lineWidth = 1.6 / sc;
      ctx2d.setLineDash([5 / sc, 4 / sc]);
      ctx2d.stroke();
      ctx2d.restore();
    }

    // Top Worm Profile
    drawWorm2DProfile(ctx2d, -CD, shiftPx, sc, wormAlpha, part && part.id === 'leadAngle' ? wormLeadDeg : null);

    // Worm Pitch Lines
    ctx2d.save();
    ctx2d.globalAlpha = !part || (part && (part.id === 'wormPitchDia' || part.id === 'axialPitch' || part.id === 'lead')) ? 0.9 : 0.22;
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = (part && part.id === 'wormPitchDia' ? 1.8 : 0.95) / sc;
    ctx2d.setLineDash([9 / sc, 4 / sc, 2 / sc, 4 / sc]);
    ctx2d.beginPath();
    ctx2d.moveTo(-FW_HALF - 10, -CD - RW); ctx2d.lineTo(FW_HALF + 10, -CD - RW);
    ctx2d.moveTo(-FW_HALF - 10, -CD + RW); ctx2d.lineTo(FW_HALF + 10, -CD + RW);
    ctx2d.stroke();
    ctx2d.restore();

    ctx2d.restore();

    if (!part) return;
    renderWorm2DOverlay(part, sc, shiftPx);
  }

  function renderWorm2DOverlay(part, sc, shiftPx) {
    const col = part.color;

    switch (part.id) {
      case 'wormPitchDia':
      case 'wormOutsideDia':
      case 'wormRootDia': {
        const r = part.id === 'wormPitchDia' ? RW : part.id === 'wormOutsideDia' ? ROW : RRW;
        const pTop = w2s(0, -CD - r);
        const pBot = w2s(0, -CD + r);
        const xDim = w2s(FW_HALF + 28, 0).x;
        ctx2d.save();
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(pTop.x, pTop.y); ctx2d.lineTo(xDim + 8, pTop.y);
        ctx2d.moveTo(pBot.x, pBot.y); ctx2d.lineTo(xDim + 8, pBot.y);
        ctx2d.stroke();
        ctx2d.restore();
        drawVector(ctx2d, xDim, pTop.y, xDim, pBot.y, col, 2.2, true);
        const lbl = part.id === 'wormPitchDia' ? 'Dw \u00B7 Worm Pitch Diameter' : part.id === 'wormOutsideDia' ? 'Dow \u00B7 Worm Outside Diameter' : 'Drw \u00B7 Worm Root Diameter';
        drawLabelPill(ctx2d, xDim + 12, (pTop.y + pBot.y) / 2, lbl, col, 'left', part.tint);
        break;
      }

      case 'numStarts':
      case 'lead': {
        const x1 = -PX * (wormStarts * 0.5);
        const x2 = x1 + wormStarts * PX;
        const yBar = -CD - ROW - 18;
        const p1 = w2s(x1, yBar);
        const p2 = w2s(x2, yBar);
        const q1 = w2s(x1, -CD - ROW);
        const q2 = w2s(x2, -CD - ROW);
        ctx2d.save();
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(q1.x, q1.y); ctx2d.lineTo(p1.x, p1.y);
        ctx2d.moveTo(q2.x, q2.y); ctx2d.lineTo(p2.x, p2.y);
        ctx2d.stroke();
        ctx2d.restore();
        drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, col, 2.4, true);
        for (let k = 0; k < wormStarts; k++) {
          const dm = w2s(x1 + (k + 0.5) * PX, -CD);
          drawDot(ctx2d, dm.x, dm.y, COL.orange, 4.4);
        }
        const lbl = part.id === 'numStarts'
          ? `Nw = ${wormStarts} ${wormStarts === 1 ? 'Start' : 'Starts'} (L = Nw \u00B7 Px)`
          : `L = ${wormStarts} \u00B7 Px (Lead)`;
        drawLabelPill(ctx2d, (p1.x + p2.x) / 2, p1.y - 16, lbl, col, 'center', part.tint);
        break;
      }

      case 'axialPitch': {
        const x1 = wormStarts % 2 === 1 ? 0 : -PX * 0.5;
        const x2 = x1 + PX;
        const p1 = w2s(x1, -CD - ROW - 16);
        const p2 = w2s(x2, -CD - ROW - 16);
        const q1 = w2s(x1, -CD - ROW);
        const q2 = w2s(x2, -CD - ROW);
        ctx2d.save();
        ctx2d.strokeStyle = COL.blue;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(q1.x, q1.y); ctx2d.lineTo(p1.x, p1.y);
        ctx2d.moveTo(q2.x, q2.y); ctx2d.lineTo(p2.x, p2.y);
        ctx2d.stroke();
        ctx2d.restore();
        drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, COL.blue, 2.4, true);
        drawDot(ctx2d, q1.x, q1.y, COL.blue, 4.2);
        drawDot(ctx2d, q2.x, q2.y, COL.blue, 4.2);
        drawLabelPill(ctx2d, (p1.x + p2.x) / 2, p1.y - 18, 'Px \u00B7 Axial Pitch (= Pcg)', COL.blue, 'center', COL.blueTint);
        break;
      }

      case 'leadAngle':
      case 'helixAngle': {
        const lam = (wormLeadDeg * Math.PI) / 180;
        const p0 = w2s(0, -CD);
        const len = 62 * sc;
        // Vertical line perpendicular to worm axis
        const pVert = { x: p0.x, y: p0.y - len };
        // Horizontal line parallel to worm axis
        const pAxis = { x: p0.x + len, y: p0.y };
        // Thread helix tangent slanted by lambda from vertical
        const pHelix = { x: p0.x + Math.sin(lam) * len, y: p0.y - Math.cos(lam) * len };

        ctx2d.save();
        ctx2d.strokeStyle = COL.gray500;
        ctx2d.lineWidth = 1.3;
        ctx2d.setLineDash([5, 4]);
        ctx2d.beginPath();
        ctx2d.moveTo(p0.x, p0.y + len * 0.6); ctx2d.lineTo(pVert.x, pVert.y);
        ctx2d.moveTo(p0.x - len * 0.6, p0.y); ctx2d.lineTo(pAxis.x, pAxis.y);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        // Shaded angle sector
        ctx2d.beginPath();
        ctx2d.moveTo(p0.x, p0.y);
        if (part.id === 'leadAngle') {
          ctx2d.arc(p0.x, p0.y, 44 * sc, -Math.PI / 2, -Math.PI / 2 + lam, false);
          ctx2d.closePath();
          ctx2d.fillStyle = 'rgba(185, 28, 28, 0.18)';
          ctx2d.fill();
          ctx2d.strokeStyle = COL.orange;
        } else {
          ctx2d.arc(p0.x, p0.y, 44 * sc, -Math.PI / 2 + lam, 0, false);
          ctx2d.closePath();
          ctx2d.fillStyle = 'rgba(67, 56, 202, 0.16)';
          ctx2d.fill();
          ctx2d.strokeStyle = COL.violet;
        }
        ctx2d.lineWidth = 2.0;
        ctx2d.stroke();
        ctx2d.restore();

        drawVector(ctx2d, p0.x, p0.y, pHelix.x, pHelix.y, col, 2.6);
        drawDot(ctx2d, p0.x, p0.y, COL.ink, 4.4);
        if (part.id === 'leadAngle') {
          drawLabelPill(ctx2d, pHelix.x + 12, pHelix.y - 10, `\u03BB = ${wormLeadDeg.toFixed(1)}\u00B0 \u00B7 Lead Angle`, COL.orange, 'left', COL.orangeTint);
        } else {
          drawLabelPill(ctx2d, pAxis.x + 10, pAxis.y - 16, '\u03C8w = 90\u00B0 - \u03BB \u00B7 Worm Helix Angle', COL.violet, 'left', COL.violetTint);
        }
        break;
      }

      case 'wormFaceLength': {
        const pL = w2s(-FW_HALF, -CD - ROW - 18);
        const pR = w2s(FW_HALF, -CD - ROW - 18);
        const qL = w2s(-FW_HALF, -CD - RRW);
        const qR = w2s(FW_HALF, -CD - RRW);
        ctx2d.save();
        ctx2d.strokeStyle = COL.violet;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(qL.x, qL.y); ctx2d.lineTo(pL.x, pL.y);
        ctx2d.moveTo(qR.x, qR.y); ctx2d.lineTo(pR.x, pR.y);
        ctx2d.stroke();
        ctx2d.restore();
        drawVector(ctx2d, pL.x, pL.y, pR.x, pR.y, COL.violet, 2.3, true);
        drawLabelPill(ctx2d, (pL.x + pR.x) / 2, pL.y - 18, 'Fw \u00B7 Worm Face Length', COL.violet, 'center', COL.violetTint);
        break;
      }

      case 'gearPitchDia':
      case 'gearRootDia': {
        const r = part.id === 'gearPitchDia' ? RG : RRG;
        const ang = -0.32;
        const p1 = w2s(-r * Math.cos(ang), -r * Math.sin(ang));
        const p2 = w2s(r * Math.cos(ang), r * Math.sin(ang));
        drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, col, 2.1, true, true, -animPhase * 0.4);
        const lbl = part.id === 'gearPitchDia' ? 'Dg \u00B7 Gear Pitch Diameter' : 'Drg \u00B7 Gear Root Diameter';
        drawLabelPill(ctx2d, (p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - 16, lbl, col, 'center', part.tint);
        break;
      }

      case 'gearTeeth': {
        const activeIdx = Math.floor((animPhase / 360) * NG) % NG;
        for (let i = 0; i < NG; i++) {
          const a = -Math.PI / 2 + (i * Math.PI * 2) / NG;
          const pt = w2s((RTG + 12) * Math.cos(a), (RTG + 12) * Math.sin(a));
          drawDot(ctx2d, pt.x, pt.y, i === activeIdx ? COL.orange : COL.emerald, i === activeIdx ? 5.2 : 2.9);
        }
        const o = w2s(0, 0);
        drawLabelPill(ctx2d, o.x, o.y, 'Ng \u00B7 Number of Gear Teeth', COL.emerald, 'center', COL.emeraldTint);
        break;
      }

      case 'gearCircularPitch': {
        const pitchAng = (2 * Math.PI) / NG;
        const a1 = -Math.PI / 2 - pitchAng * 0.25;
        const a2 = a1 + pitchAng;
        const o = w2s(0, 0);
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(o.x, o.y, RG * sc, a1, a2, false);
        ctx2d.strokeStyle = COL.blue;
        ctx2d.lineWidth = 3.2;
        ctx2d.stroke();
        ctx2d.restore();
        const p1 = w2s(RG * Math.cos(a1), RG * Math.sin(a1));
        const p2 = w2s(RG * Math.cos(a2), RG * Math.sin(a2));
        drawDot(ctx2d, p1.x, p1.y, COL.blue, 4.4);
        drawDot(ctx2d, p2.x, p2.y, COL.blue, 4.4);
        drawLabelPill(ctx2d, (p1.x + p2.x) / 2 + 12, (p1.y + p2.y) / 2 - 20, 'Pcg \u00B7 Gear Circular Pitch', COL.blue, 'center', COL.blueTint);
        break;
      }

      case 'gearDiametralPitch': {
        const pL = w2s(-RG, 0);
        const pR = w2s(RG, 0);
        drawVector(ctx2d, pL.x, pL.y, pR.x, pR.y, COL.orange, 2.0, true);
        const segW = (pR.x - pL.x) / NG;
        ctx2d.save();
        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 1.2;
        for (let i = 1; i < NG; i++) {
          const tx = pL.x + i * segW;
          ctx2d.beginPath();
          ctx2d.moveTo(tx, pL.y - 5); ctx2d.lineTo(tx, pL.y + 5);
          ctx2d.stroke();
        }
        ctx2d.restore();
        drawLabelPill(ctx2d, (pL.x + pR.x) / 2, pL.y + 22, 'Pd \u00B7 Gear Diametral Pitch', COL.orange, 'center', COL.orangeTint);
        break;
      }

      case 'wormAddendum':
      case 'wormDedendum':
      case 'wormWholeDepth': {
        const r1 = part.id === 'wormAddendum' ? RG : RRG;
        const r2 = part.id === 'wormDedendum' ? RG : RTG;
        const p1 = w2s(0, -r1);
        const p2 = w2s(0, -r2);
        drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, col, 2.4, true);
        const lbl = part.id === 'wormAddendum' ? 'a \u00B7 Addendum' : part.id === 'wormDedendum' ? 'b \u00B7 Dedendum' : 'ht \u00B7 Whole Depth';
        drawLabelPill(ctx2d, p2.x + 18, (p1.y + p2.y) / 2, lbl, col, 'left', part.tint);
        break;
      }

      case 'wormWorkingDepth': {
        const pTop = w2s(0, -RTG);
        const pBot = w2s(0, -(CD - ROW));
        ctx2d.save();
        ctx2d.strokeStyle = COL.blue;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(pTop.x - 36, pTop.y); ctx2d.lineTo(pTop.x + 18, pTop.y);
        ctx2d.moveTo(pBot.x - 36, pBot.y); ctx2d.lineTo(pBot.x + 18, pBot.y);
        ctx2d.stroke();
        ctx2d.restore();
        drawVector(ctx2d, pTop.x, pTop.y, pBot.x, pBot.y, COL.blue, 2.4, true);
        drawLabelPill(ctx2d, pTop.x + 20, (pTop.y + pBot.y) / 2, 'hk \u00B7 Working Depth', COL.blue, 'left', COL.blueTint);
        break;
      }

      case 'wormClearance': {
        const pTip = w2s(0, -(CD - ROW));
        const pRoot = w2s(0, -RRG);
        ctx2d.save();
        ctx2d.fillStyle = 'rgba(185, 28, 28, 0.16)';
        ctx2d.fillRect(pTip.x - 36, pTip.y, 72, pRoot.y - pTip.y);
        ctx2d.restore();
        drawVector(ctx2d, pTip.x, pTip.y, pRoot.x, pRoot.y, COL.orange, 2.2, true);
        drawLabelPill(ctx2d, pRoot.x + 22, (pTip.y + pRoot.y) / 2, 'c \u00B7 Root Clearance', COL.orange, 'left', COL.orangeTint);
        break;
      }

      case 'normalPitch': {
        const lam = (12 * Math.PI) / 180;
        const p1 = w2s(-PX * 0.5, -CD);
        const p2 = w2s(PX * 0.5, -CD);
        const pNormEnd = w2s(-PX * 0.5 + PX * Math.cos(lam) * Math.cos(lam), -CD - PX * Math.cos(lam) * Math.sin(lam));
        drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, COL.gray500, 1.4, true, true);
        drawVector(ctx2d, p1.x, p1.y, pNormEnd.x, pNormEnd.y, COL.emerald, 2.5, true);
        drawLabelPill(ctx2d, pNormEnd.x + 12, pNormEnd.y - 16, 'Pcn \u00B7 Normal Circular Pitch', COL.emerald, 'left', COL.emeraldTint);
        drawLabelPill(ctx2d, p2.x + 12, p2.y + 16, 'Px \u00B7 Axial Pitch', COL.gray600, 'left', COL.gray100);
        break;
      }

      case 'normalPressureAngle': {
        const phi = (20 * Math.PI) / 180;
        const tanPhi = Math.tan(phi);
        const pBase = w2s(PX * 0.25 * 0.96, -CD + RW);
        const len = 46 * sc;
        const pVert = { x: pBase.x, y: pBase.y + len };
        const pFlank = { x: pBase.x + len * tanPhi, y: pBase.y + len };
        ctx2d.save();
        ctx2d.strokeStyle = COL.gray500;
        ctx2d.lineWidth = 1.2;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(pBase.x, pBase.y - 18); ctx2d.lineTo(pVert.x, pVert.y);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.beginPath();
        ctx2d.moveTo(pBase.x, pBase.y);
        ctx2d.arc(pBase.x, pBase.y, 34 * sc, Math.PI / 2 - phi, Math.PI / 2, false);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(185, 28, 28, 0.18)';
        ctx2d.fill();
        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 1.8;
        ctx2d.stroke();
        ctx2d.restore();
        drawVector(ctx2d, pBase.x, pBase.y, pFlank.x, pFlank.y, COL.orange, 2.4);
        drawDot(ctx2d, pBase.x, pBase.y, COL.ink, 4.0);
        drawLabelPill(ctx2d, pFlank.x + 10, pFlank.y + 8, '\u03C6n \u00B7 Normal Pressure Angle', COL.orange, 'left', COL.orangeTint);
        break;
      }

      case 'centerDistance': {
        const oG = w2s(0, 0);
        const oW = w2s(0, -CD);
        drawVector(ctx2d, oG.x, oG.y, oW.x, oW.y, COL.emerald, 2.3, true, true, -animPhase * 0.4);
        drawDot(ctx2d, oG.x, oG.y, COL.emerald, 4.4);
        drawDot(ctx2d, oW.x, oW.y, COL.emerald, 4.4);
        drawLabelPill(ctx2d, oG.x + 16, (oG.y + oW.y) / 2, 'C \u00B7 Center Distance', COL.emerald, 'left', COL.emeraldTint);
        break;
      }

      case 'velocityRatio': {
        const oG = w2s(0, 0);
        const oW = w2s(0, -CD);
        drawCurvedDirArrow(ctx2d, oG.x, oG.y, 64 * sc, -2.2, -0.8, false, COL.emerald, 2.5);
        const wL = w2s(-FW_HALF - 26, -CD - 24);
        const wR = w2s(-FW_HALF - 26, -CD + 24);
        drawVector(ctx2d, wL.x, wL.y, wR.x, wR.y, COL.blue, 2.4);
        drawLabelPill(ctx2d, oW.x, oW.y - (ROW + 20) * sc, `Worm (Nw = ${wormStarts} \u00B7 \u03C9w)`, COL.blue, 'center', COL.blueTint);
        drawLabelPill(ctx2d, oG.x, oG.y, 'Worm Gear (Ng \u00B7 \u03C9g)', COL.emerald, 'center', COL.emeraldTint);
        break;
      }

      case 'rubbingVelocity': {
        const pC = w2s(0, -RG);
        const lam = (12 * Math.PI) / 180;
        const len = 84;
        const pVs = { x: pC.x + Math.cos(lam) * len, y: pC.y - Math.sin(lam) * len };
        const pVw = { x: pC.x + len, y: pC.y };
        drawVector(ctx2d, pC.x, pC.y, pVw.x, pVw.y, COL.blue, 2.0, false, true);
        drawVector(ctx2d, pC.x, pC.y, pVs.x, pVs.y, COL.amber, 2.7);
        drawDot(ctx2d, pC.x, pC.y, COL.ink, 4.6);
        drawLabelPill(ctx2d, pVs.x + 10, pVs.y - 12, 'Vs \u00B7 Rubbing Velocity', COL.amber, 'left', COL.amberTint);
        drawLabelPill(ctx2d, pVw.x + 10, pVw.y + 14, 'Vw \u00B7 Worm Pitch Velocity', COL.blue, 'left', COL.blueTint);
        break;
      }
    }
  }

  // ===========================================================================
  // 8. TRUE ORTHOGRAPHIC SOLID 3D WORM GEAR ENGINE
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
    return Math.min(viewW, viewH) / 305;
  }

  function projectOrtho(p) {
    const r = rotateOrtho(p, yaw3D, pitch3D);
    const sc = getOrthoScale();
    return { x: viewW / 2 + r.x * sc, y: viewH / 2 - r.y * sc + 10, z: r.z };
  }

  // 3D Layout Constants (Contact Pitch Point at y = -16, Worm Axis at y = +16, Gear Axis at y = -108)
  const RG_3D = 92;
  const Y_GEAR_3D = -108;
  const RW_3D = 32;
  const Y_WORM_3D = 16;
  const FG_HALF_3D = 32;
  const WORM_LEN_HALF = 76;

  function buildWorm3DScene() {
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

    // -------------------------------------------------------------------------
    // A. SINGLE-ENVELOPING WORM GEAR SECTOR (5 TEETH, CONCAVE THROAT)
    // -------------------------------------------------------------------------
    const pitchAng = (2 * Math.PI) / 22;
    const rTipBase = RG_3D + 7.5;
    const rRootBase = RG_3D - 9.0;
    const rHub = 56;
    const prof = [];

    for (let idx = -2; idx <= 2; idx++) {
      const cA = Math.PI / 2 + idx * pitchAng;
      const hP = pitchAng * 0.25;
      const hR = hP + 0.022;
      const hT = hP - 0.020;
      if (idx === -2) prof.push({ a: cA - pitchAng * 0.5, r: rRootBase, isCrease: true, isTooth: false });
      prof.push({ a: cA - hR, r: rRootBase, isCrease: true, isTooth: true });
      prof.push({ a: cA - hT, r: rTipBase,  isCrease: true, isTooth: true });
      prof.push({ a: cA + hT, r: rTipBase,  isCrease: true, isTooth: true });
      prof.push({ a: cA + hR, r: rRootBase, isCrease: true, isTooth: true });
      prof.push({ a: cA + pitchAng * 0.5, r: rRootBase, isCrease: idx === 2, isTooth: false });
    }

    const clean = [];
    for (let i = 0; i < prof.length; i++) {
      if (clean.length === 0 || prof[i].a > clean[clean.length - 1].a + 0.0005) clean.push(prof[i]);
    }
    const N = clean.length;
    const zSlices = [-32, -22, -11, 0, 11, 22, 32];
    const tanLam = Math.tan((10 * Math.PI) / 180);

    const gearR = (ptObj, z) => {
      const u = z / FG_HALF_3D;
      const lift = 8.5 * u * u;
      return ptObj.r + lift;
    };
    const gearA = (ptObj, z) => ptObj.a + (z / RG_3D) * tanLam;
    const gPt = (a, r, z) => ({ x: r * Math.cos(a), y: r * Math.sin(a) + Y_GEAR_3D, z });

    // Front & back gear faces
    [
      { z: FG_HALF_3D, out: { x: 0, y: 0, z: 1 } },
      { z: -FG_HALF_3D, out: { x: 0, y: 0, z: -1 } },
    ].forEach(({ z, out }) => {
      for (let i = 0; i < N - 1; i++) {
        const h0 = clean[i].a, h1 = clean[i + 1].a;
        const a0 = gearA(clean[i], z), a1 = gearA(clean[i + 1], z);
        const r0 = gearR(clean[i], z), r1 = gearR(clean[i + 1], z);
        addQuad(gPt(h0, rHub, z), gPt(h1, rHub, z), gPt(a1, r1, z), gPt(a0, r0, z), out, [true, i === N - 2, true, i === 0], 'gearCap');
      }
    });

    // Concave throated outer tooth strip
    for (let s = 0; s < zSlices.length - 1; s++) {
      const z0 = zSlices[s], z1 = zSlices[s + 1];
      for (let i = 0; i < N - 1; i++) {
        const pA = clean[i], pB = clean[i + 1];
        const q0 = gPt(gearA(pA, z0), gearR(pA, z0), z0);
        const q1 = gPt(gearA(pB, z0), gearR(pB, z0), z0);
        const q2 = gPt(gearA(pB, z1), gearR(pB, z1), z1);
        const q3 = gPt(gearA(pA, z1), gearR(pA, z1), z1);
        const out = { x: q1.y - q0.y, y: -(q1.x - q0.x), z: 0 };
        const isCrest = pA.r > rRootBase + 1 && pB.r > rRootBase + 1;
        addQuad(q0, q1, q2, q3, out, [s === 0, pB.isCrease, s === zSlices.length - 2, pA.isCrease], isCrest ? 'gearThroat' : 'gearFlank');
      }
    }

    // Inner hub cylinder & sector side walls
    for (let i = 0; i < N - 1; i++) {
      const a0 = clean[i].a, a1 = clean[i + 1].a;
      const aMid = (a0 + a1) * 0.5;
      addQuad(
        gPt(a0, rHub, -FG_HALF_3D), gPt(a1, rHub, -FG_HALF_3D),
        gPt(a1, rHub, FG_HALF_3D), gPt(a0, rHub, FG_HALF_3D),
        { x: -Math.cos(aMid), y: -Math.sin(aMid), z: 0 },
        [true, i === N - 2, true, i === 0],
        'gearHub'
      );
    }
    [
      { idx: 0, sign: 1 },
      { idx: N - 1, sign: -1 },
    ].forEach(({ idx, sign }) => {
      const pObj = clean[idx];
      const a0 = pObj.a;
      const rEdge = gearR(pObj, FG_HALF_3D);
      addQuad(
        gPt(a0, rHub, -FG_HALF_3D), gPt(gearA(pObj, -FG_HALF_3D), rEdge, -FG_HALF_3D),
        gPt(gearA(pObj, FG_HALF_3D), rEdge, FG_HALF_3D), gPt(a0, rHub, FG_HALF_3D),
        { x: sign * Math.sin(a0), y: -sign * Math.cos(a0), z: 0 },
        [true, true, true, true],
        'gearSide'
      );
    });

    // -------------------------------------------------------------------------
    // B. CYLINDRICAL HELICAL WORM (HORIZONTAL ALONG X AT y = +16)
    // -------------------------------------------------------------------------
    const rWRoot = RW_3D - 9.0;  // 23
    const rWTip = RW_3D + 7.5;   // 39.5
    const rWShaft = 13;
    const px3 = 26;
    const turns = 5;
    const segsPerTurn = 16;
    const totalSteps = turns * segsPerTurn;
    const xStart = -turns * px3 * 0.5;

    const wProf = [
      { u: 0.00 * px3, r: rWRoot, c: true },
      { u: 0.18 * px3, r: rWRoot, c: true },
      { u: 0.34 * px3, r: rWTip,  c: true },
      { u: 0.66 * px3, r: rWTip,  c: true },
      { u: 0.82 * px3, r: rWRoot, c: true },
      { u: 1.00 * px3, r: rWRoot, c: false },
    ];
    const wPt = (x, r, th) => ({ x, y: Y_WORM_3D + r * Math.cos(th), z: r * Math.sin(th) });

    for (let s = 0; s < totalSteps; s++) {
      const th0 = (s / segsPerTurn) * Math.PI * 2;
      const th1 = ((s + 1) / segsPerTurn) * Math.PI * 2;
      const thMid = (th0 + th1) * 0.5;
      const xBase0 = xStart + (s / segsPerTurn) * px3;
      const xBase1 = xStart + ((s + 1) / segsPerTurn) * px3;

      for (let j = 0; j < wProf.length - 1; j++) {
        const a = wProf[j], b = wProf[j + 1];
        const x0 = Math.max(-WORM_LEN_HALF, Math.min(WORM_LEN_HALF, xBase0 + a.u));
        const x1 = Math.max(-WORM_LEN_HALF, Math.min(WORM_LEN_HALF, xBase0 + b.u));
        const x2 = Math.max(-WORM_LEN_HALF, Math.min(WORM_LEN_HALF, xBase1 + b.u));
        const x3 = Math.max(-WORM_LEN_HALF, Math.min(WORM_LEN_HALF, xBase1 + a.u));
        if (Math.abs(x1 - x0) < 0.05 && Math.abs(x2 - x3) < 0.05) continue;

        const q0 = wPt(x0, a.r, th0);
        const q1 = wPt(x1, b.r, th0);
        const q2 = wPt(x2, b.r, th1);
        const q3 = wPt(x3, a.r, th1);
        const dr = b.r - a.r;
        const dx = b.u - a.u;
        const out = { x: -dr, y: dx * Math.cos(thMid), z: dx * Math.sin(thMid) };
        const isTip = a.r > rWRoot + 1 && b.r > rWRoot + 1;
        addQuad(q0, q1, q2, q3, out, [false, b.c, false, a.c], isTip ? 'wormTip' : 'wormBody');
      }
    }

    // Worm shaft end stubs & end caps
    const stubSteps = 14;
    [
      { xA: -WORM_LEN_HALF - 26, xB: -WORM_LEN_HALF, outX: -1 },
      { xA: WORM_LEN_HALF, xB: WORM_LEN_HALF + 26, outX: 1 },
    ].forEach(({ xA, xB, outX }) => {
      const capX = outX < 0 ? xB : xA;
      for (let i = 0; i < stubSteps; i++) {
        const th0 = (i / stubSteps) * Math.PI * 2;
        const th1 = ((i + 1) / stubSteps) * Math.PI * 2;
        const thM = (th0 + th1) * 0.5;
        addQuad(
          wPt(xA, rWShaft, th0), wPt(xB, rWShaft, th0),
          wPt(xB, rWShaft, th1), wPt(xA, rWShaft, th1),
          { x: 0, y: Math.cos(thM), z: Math.sin(thM) },
          [false, i === 0, false, false],
          'wormShaft'
        );
        addQuad(
          wPt(capX, rWShaft, th0), wPt(capX, rWRoot, th0),
          wPt(capX, rWRoot, th1), wPt(capX, rWShaft, th1),
          { x: outX, y: 0, z: 0 },
          [false, true, false, true],
          'wormCap'
        );
      }
    });

    return quads;
  }

  const WORM_MESH_3D = buildWorm3DScene();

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

  function renderWorm3D(part) {
    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const visible = [];

    for (let i = 0; i < WORM_MESH_3D.length; i++) {
      const q = WORM_MESH_3D[i];
      const nRot = rotateOrtho(q.normal, yaw3D, pitch3D);
      if (nRot.z <= 1e-4) continue;

      const proj = q.verts.map(projectOrtho);
      const avgZ = (proj[0].z + proj[1].z + proj[2].z + proj[3].z) * 0.25;
      const ndl = Math.max(0, vDot(nRot, keyLight));
      const isWorm = q.tag.startsWith('worm');
      const baseLow = isWorm ? 204 : 218;
      const baseHigh = isWorm ? 244 : 253;
      const gray = Math.round(baseLow + (baseHigh - baseLow) * (0.35 + 0.65 * ndl));

      let fill = `rgb(${gray}, ${gray}, ${gray})`;
      if (part.id === 'envelopingThroat' && q.tag === 'gearThroat') fill = '#E6E6FA';
      else if (part.id === 'gearFaceWidth' && (q.tag === 'gearThroat' || q.tag === 'gearFlank')) fill = '#E4ECFA';

      visible.push({ proj, avgZ, fill, creases: q.creases });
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
      ctx3d.strokeStyle = f.fill;
      ctx3d.lineWidth = 0.6;
      ctx3d.stroke();

      ctx3d.strokeStyle = COL.inkSoft;
      ctx3d.lineWidth = 1.05;
      for (let e = 0; e < 4; e++) {
        if (!f.creases[e]) continue;
        const pA = f.proj[e], pB = f.proj[(e + 1) % 4];
        ctx3d.beginPath();
        ctx3d.moveTo(pA.x, pA.y);
        ctx3d.lineTo(pB.x, pB.y);
        ctx3d.stroke();
      }
    }

    // Worm shaft axis (X) & Gear shaft axis (Z)
    const wA1 = projectOrtho({ x: -120, y: Y_WORM_3D, z: 0 });
    const wA2 = projectOrtho({ x: 120,  y: Y_WORM_3D, z: 0 });
    const gA1 = projectOrtho({ x: 0, y: Y_GEAR_3D, z: -68 });
    const gA2 = projectOrtho({ x: 0, y: Y_GEAR_3D, z: 68 });

    ctx3d.save();
    ctx3d.strokeStyle = part.id === 'shaftAngle' ? COL.blue : COL.gray500;
    ctx3d.lineWidth = part.id === 'shaftAngle' ? 2.2 : 1.1;
    ctx3d.setLineDash([8, 4, 2, 4]);
    ctx3d.beginPath();
    ctx3d.moveTo(wA1.x, wA1.y); ctx3d.lineTo(wA2.x, wA2.y);
    ctx3d.stroke();

    ctx3d.strokeStyle = part.id === 'shaftAngle' ? COL.emerald : COL.gray500;
    ctx3d.beginPath();
    ctx3d.moveTo(gA1.x, gA1.y); ctx3d.lineTo(gA2.x, gA2.y);
    ctx3d.stroke();
    ctx3d.restore();

    if (part.id === 'gearFaceWidth') {
      const yRim = Y_GEAR_3D + RG_3D + 16;
      const pB = projectOrtho({ x: 0, y: yRim, z: -FG_HALF_3D });
      const pF = projectOrtho({ x: 0, y: yRim, z: FG_HALF_3D });
      const dB = projectOrtho({ x: 0, y: yRim - 34, z: -FG_HALF_3D });
      const dF = projectOrtho({ x: 0, y: yRim - 34, z: FG_HALF_3D });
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
      drawLabelPill(ctx3d, (dB.x + dF.x) / 2, (dB.y + dF.y) / 2 + 18, 'Fg \u00B7 Gear Face Width', COL.blue, 'center', COL.blueTint);
      return;
    }

    if (part.id === 'envelopingThroat') {
      ctx3d.save();
      ctx3d.strokeStyle = COL.violet;
      ctx3d.lineWidth = 2.6;
      ctx3d.beginPath();
      for (let s = 0; s <= 16; s++) {
        const z = -FG_HALF_3D + (s / 16) * (FG_HALF_3D * 2);
        const u = z / FG_HALF_3D;
        const y = Y_GEAR_3D + RG_3D + 7.5 + 8.5 * u * u;
        const p = projectOrtho({ x: 0, y, z });
        if (s === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
      }
      ctx3d.stroke();
      ctx3d.restore();
      const pMid = projectOrtho({ x: 0, y: Y_GEAR_3D + RG_3D + 7.5, z: 0 });
      drawDot(ctx3d, pMid.x, pMid.y, COL.violet, 4.8);
      drawLabelPill(ctx3d, pMid.x + 16, pMid.y + 20, 'Concave Single-Enveloping Throat', COL.violet, 'left', COL.violetTint);
      return;
    }

    if (part.id === 'shaftAngle') {
      const pW = projectOrtho({ x: 0, y: Y_WORM_3D, z: 0 });
      const pG = projectOrtho({ x: 0, y: Y_GEAR_3D, z: 0 });
      drawVector(ctx3d, pW.x, pW.y, pG.x, pG.y, COL.amber, 1.8, true, true);
      drawLabelPill(ctx3d, wA2.x - 10, wA2.y - 16, 'Worm Axis (X)', COL.blue, 'right', COL.blueTint);
      drawLabelPill(ctx3d, gA2.x + 10, gA2.y + 12, 'Gear Axis (Z)', COL.emerald, 'left', COL.emeraldTint);
      drawLabelPill(ctx3d, (pW.x + pG.x) / 2 + 16, (pW.y + pG.y) / 2, '\u03A3 = 90\u00B0 Skew Shafts', COL.emerald, 'left', COL.emeraldTint);
      return;
    }

    // 3D Orthogonal Worm Gear Forces at Contact Pitch Point O = (0, -16, 0)
    const O = { x: 0, y: Y_WORM_3D - RW_3D, z: 0 };
    const pulse = 1 + Math.sin((animPhase * Math.PI) / 90) * 0.03;
    const lenWtw = 74 * pulse;
    const lenWtg = 90 * pulse;
    const lenWr = 56 * pulse;

    const P_TW = { x: O.x, y: O.y, z: O.z + lenWtw };   // Along +Z (Worm Tangential = Gear Axial)
    const P_TG = { x: O.x + lenWtg, y: O.y, z: O.z };   // Along +X (Gear Tangential = Worm Axial)
    const P_R  = { x: O.x, y: O.y - lenWr, z: O.z };    // Along -Y (Radial Separating)

    const sO  = projectOrtho(O);
    const sTW = projectOrtho(P_TW);
    const sTG = projectOrtho(P_TG);
    const sR  = projectOrtho(P_R);

    const alphaFor = (id) => (part.id === id ? 1.0 : 0.28);

    ctx3d.save();
    ctx3d.globalAlpha = alphaFor('wormTangentialForce');
    draw3DArrow(O, P_TW, COL.blue, part.id === 'wormTangentialForce' ? 3.2 : 2.1);
    drawLabelPill(ctx3d, sTW.x - 10, sTW.y + 12, 'Wtw = Wag (Worm Tangential)', COL.blue, 'right', COL.blueTint);
    ctx3d.restore();

    ctx3d.save();
    ctx3d.globalAlpha = alphaFor('gearTangentialForce');
    draw3DArrow(O, P_TG, COL.emerald, part.id === 'gearTangentialForce' ? 3.2 : 2.1);
    drawLabelPill(ctx3d, sTG.x + 10, sTG.y - 8, 'Wtg = Waw (Gear Tangential)', COL.emerald, 'left', COL.emeraldTint);
    ctx3d.restore();

    ctx3d.save();
    ctx3d.globalAlpha = alphaFor('wormRadialForce');
    draw3DArrow(O, P_R, COL.orange, part.id === 'wormRadialForce' ? 3.2 : 2.1);
    drawLabelPill(ctx3d, sR.x + 10, sR.y + 14, 'Wr (Radial Force)', COL.orange, 'left', COL.orangeTint);
    ctx3d.restore();

    drawDot(ctx3d, sO.x, sO.y, COL.ink, 5.0);
  }

  const WORM_CORE_IDS = [
    'velocityRatio',
    'centerDistance',
    'wormPitchDia',
    'gearPitchDia',
    'lead',
    'leadAngle',
    'axialPitch',
    'numStarts',
    'gearTeeth',
    'wormAddendum',
    'wormDedendum',
    'wormWholeDepth',
    'throatDia',
    'efficiency',
    'selfLocking',
    'wormTangentialForce',
  ];

  // Register Worm Gear into Multi-Gear Catalog
  window.GEAR_REGISTRY.register({
    id: 'worm',
    name: 'Worm Gear',
    categories: WORM_CATEGORIES,
    parts: WORM_PARTS,
    coreIds: WORM_CORE_IDS,
    tableSubtitle: '90&deg; Single-Enveloping',
    overview: WORM_OVERVIEW,
    render2D: renderWorm2D,
    render3D: renderWorm3D,
    renderContextBar: renderWormContextBar,
  });
})();
