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
    preset3d: 'threeQuarter',
    spin3d: true,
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
        { sym: '&theta;<sub>L</sub>', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('D<sub>w</sub>')}${mop('=')}${mu('2')}${mv('C')}${mop('&minus;')}${mv('D<sub>g</sub>')}${mop('=')}${frac(mv('L'), `${mu('&pi;')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`)}`,
      cam: { x: 24, y: -156, z: 1.16 },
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
      cam: { x: 24, y: -156, z: 1.16 },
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
      cam: { x: 24, y: -156, z: 1.16 },
    },
    {
      id: 'numStarts', cat: 'wormGeom', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'N<sub>w</sub>', name: 'Number of Threads (Starts)',
      takeaway: 'The count of separate helical threads spiraling around the worm. Number of starts and number of threads mean the exact same thing, and more threads advance the worm gear faster per worm revolution.',
      terms: [ { sym: 'N<sub>w</sub>', def: 'Number of worm threads (starts)' }, { sym: 'L', def: 'Lead of the worm', ref: 'lead' }, { sym: 'P<sub>x</sub>', def: 'Axial pitch of the worm', ref: 'axialPitch' } ],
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
      id: 'equalPitch', cat: 'wormGeom', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'P<sub>xw</sub>=P<sub>cg</sub>', name: 'Equal Pitch Condition',
      takeaway: 'For a standard 90&deg; worm gearset, the axial pitch of the worm must equal the transverse circular pitch of the mating worm gear, and both share the same normal circular pitch. Unlike spur gears, the worm pitch diameter is chosen independently of thread count.',
      terms: [
        { sym: 'P<sub>xw</sub>', def: 'Worm axial pitch along the worm shaft', ref: 'axialPitch' },
        { sym: 'P<sub>cg</sub>', def: 'Worm gear transverse circular pitch along its pitch circle' },
        { sym: 'P<sub>cnw</sub>, P<sub>cng</sub>', def: 'Common normal circular pitch perpendicular to threads' },
        { sym: 'D<sub>g</sub>, N<sub>g</sub>', def: 'Worm gear pitch diameter and tooth count', ref: 'gearPitchDia' },
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle', ref: 'leadAngle' },
        { sym: '&theta;<sub>hg</sub>', def: 'Mating worm gear helix angle (equals lead angle on 90&deg; shafts)', ref: 'helixAngle' },
      ],
      formula: fstack([
        { tag: '90&deg; Mesh Pitch Match', expr: `${mv('P<sub>xw</sub>')}${mop('=')}${mv('P<sub>cg</sub>')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('D<sub>g</sub>')}`, mv('N<sub>g</sub>'))}` },
        { tag: 'Normal Pitch Match', expr: `${mv('P<sub>cnw</sub>')}${mop('=')}${mv('P<sub>cng</sub>')}${mop('=')}${mv('P<sub>xw</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('=')}${mv('P<sub>cg</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>hg</sub>')}${mu(')')}` },
      ]),
      cam: { x: 0, y: -162, z: 2.05 },
    },
    {
      id: 'lead', cat: 'wormGeom', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'L', name: 'Lead',
      takeaway: 'The axial distance a single thread advances along the worm shaft during one complete revolution. Multi-start worms advance farther per turn, trading reduction ratio for higher efficiency.',
      terms: [
        { sym: 'L', def: 'Axial lead per revolution' },
        { sym: 'N<sub>w</sub>', def: 'Number of worm threads (starts)', ref: 'numStarts' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: '&theta;<sub>L</sub>', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('L')}${mop('=')}${mv('N<sub>w</sub>')}${mop('&middot;')}${mv('P<sub>x</sub>')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('D<sub>w</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`,
      cam: { x: 0, y: -158, z: 1.55 },
    },
    {
      id: 'leadAngle', preset3d: 'top', dualView: true, cat: 'wormGeom', mode: '3d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>L</sub>', name: 'Lead Angle',
      takeaway: 'The inclination angle between a worm thread helix and a plane perpendicular to the worm shaft axis. On a standard 90&deg; worm gearset, &theta;<sub>L</sub> equals the mating worm gear helix angle &theta;<sub>hg</sub>, and on the 3D force prism it forms the top pitch-plane right triangle.',
      terms: [
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle (equals mating worm gear helix angle on 90&deg; shafts)' },
        { sym: '&theta;<sub>hg</sub>, &theta;<sub>hw</sub>', def: 'Mating worm gear helix angle and worm helix angle', ref: 'helixAngle' },
        { sym: 'L', def: 'Worm axial advance per revolution', ref: 'lead' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'W<sub>t</sub>, W<sub>tw</sub>', def: 'Worm tangential force matching gear axial thrust', ref: 'wormTangentialForce' },
        { sym: 'W<sub>x</sub>, W<sub>tg</sub>', def: 'Worm axial force matching gear tangential load', ref: 'gearTangentialForce' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant perpendicular to worm thread', ref: 'pitchPlaneForce' },
      ],
      formula: fstack([
        { tag: 'Geometry', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('=')}${frac(mv('L'), `${mu('&pi;')}${mop('&middot;')}${mv('D<sub>w</sub>')}`)}` },
        { tag: '90&deg; Shaft-Angle Match', expr: `${mv('&theta;<sub>L</sub>')}${mop('=')}${mv('&theta;<sub>hg</sub>')}${mop('=')}${mu('90&deg;')}${mop('&minus;')}${mv('&theta;<sub>hw</sub>')}` },
        { tag: 'Ideal Force Prism', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>t</sub>'), mv('W<sub>x</sub>'))}${mop('=')}${frac(mv('W<sub>tw</sub>'), mv('W<sub>tg</sub>'))}` },
        { tag: 'Pitch-Plane Ratios', expr: `${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>x</sub>'), mv('W<sub>p</sub>'))}${mu(',&nbsp;&nbsp;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>t</sub>'), mv('W<sub>p</sub>'))}` },
      ]),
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
      takeaway: 'The reference rolling diameter of the worm wheel measured in its central plane. It is measured in inches when working with diametral pitch P<sub>d</sub>.',
      terms: [
        { sym: 'D<sub>g</sub>', def: 'Worm gear pitch diameter (in inches for P<sub>d</sub>)' },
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
      takeaway: 'The tooth size measure of the worm gear wheel, counting how many teeth fit per inch of gear pitch diameter. A larger diametral pitch corresponds to smaller, more closely spaced teeth.',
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
      cam: { x: 30, y: -38, z: 0.94 },
      preset3d: 'threeQuarter',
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
      cam: { x: 30, y: -38, z: 0.94 },
      preset3d: 'threeQuarter',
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
      cam: { x: 18, y: -162, z: 1.92 },
      preset3d: 'threeQuarter',
    },

    // -------------------------------------------------------------------------
    // 3. DEPTHS, PITCH & ANGLES
    // -------------------------------------------------------------------------
    {
      id: 'wormAddendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'a', name: 'Addendum',
      takeaway: 'The radial height of a worm thread or gear tooth projecting outward above its pitch circle. Standard full-depth worm proportions size it directly from diametral pitch or axial pitch.',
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
      takeaway: 'The radial depth of the thread groove or tooth space cut below the pitch circle down to the root. Standard 14.5&deg; full-depth worm geometry includes root clearance beneath the working depth.',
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
      takeaway: 'The shortest straight-across distance between two neighboring worm threads measured perpendicular to the slanted ridges. Think of axial pitch P<sub>x</sub> as stepping along the shaft and normal pitch P<sub>cn</sub> as taking the shortest 90&deg; crosswalk across the thread groove, so normal pitch is always shorter.',
      terms: [
        { sym: 'P<sub>cn</sub>', def: 'Normal circular pitch' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: '&theta;<sub>L</sub>', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('P<sub>cn</sub>')}${mop('=')}${mv('P<sub>x</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`,
      cam: { x: 0, y: -162, z: 2.0 },
    },
    {
      id: 'normalPressureAngle', dualView: true, cat: 'depths', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>n</sub>', name: 'Normal Pressure Angle',
      takeaway: 'The pressure angle measured inside the diagonal normal plane perpendicular to the slanted worm thread. On the 3D force prism it lies between the diagonal pitch-plane resultant W<sub>p</sub> and the total normal load W<sub>n</sub>, opposite the vertical radial load W<sub>r</sub>.',
      terms: [ { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle (diagonal normal plane)' }, { sym: 'W<sub>r</sub>', def: 'Radial separating force (opposite vertical leg)', ref: 'wormRadialForce' }, { sym: 'W<sub>p</sub>', def: 'Pitch-plane normal force (adjacent diagonal leg)', ref: 'pitchPlaneForce' }, { sym: '&theta;<sub>p</sub>', def: 'Axial pressure angle on front X-Y face', ref: 'axialPressureAngle' }, { sym: '&theta;<sub>L</sub>', def: 'Lead angle on top pitch plane', ref: 'leadAngle' } ],
      formula: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>p</sub>'))}${mop('=')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'axialPressureAngle', dualView: true, cat: 'depths', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: '&theta;<sub>p</sub>', name: 'Pressure Angle',
      takeaway: 'The worm pressure angle measured in the axial plane along the worm shaft, matching the transverse pressure angle of the mating worm gear. On the 3D force prism it is the front vertical right triangle with worm axial load W<sub>x</sub> as adjacent leg and radial load W<sub>r</sub> as opposite leg.',
      terms: [
        { sym: '&theta;<sub>p</sub>', def: 'Axial pressure angle (worm axial / gear transverse plane)' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force (opposite vertical leg)', ref: 'wormRadialForce' },
        { sym: 'W<sub>x</sub>', def: 'Worm axial force (adjacent horizontal leg, ideal gear tangential load)', ref: 'gearTangentialForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle (diagonal normal plane)', ref: 'normalPressureAngle' },
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle on top pitch plane', ref: 'leadAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>x</sub>'))}${mop('=')}${frac(`${mfn('tan')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`, `${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`)}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'helixAngle', preset3d: 'top', dualView: true, cat: 'depths', mode: '3d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: '&theta;<sub>hw</sub>, &theta;<sub>hg</sub>', name: 'Helix Angle',
      takeaway: 'The helix angle measured from the gear or worm shaft axis. For a standard 90&deg; shaft-angle worm gearset, the mating worm gear helix angle &theta;<sub>hg</sub> equals the worm lead angle &theta;<sub>L</sub>, while the worm helix angle &theta;<sub>hw</sub> is its complement.',
      terms: [
        { sym: '&theta;<sub>hg</sub>', def: 'Worm gear helix angle (equals worm lead angle on 90&deg; shafts)' },
        { sym: '&theta;<sub>hw</sub>', def: 'Worm helix angle measured from the worm shaft axis' },
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle', ref: 'leadAngle' },
        { sym: '&theta;<sub>s</sub>', def: 'Shaft angle (90&deg; for standard orthogonal worm gearset)', ref: 'shaftAngle' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'L', def: 'Worm axial advance per revolution', ref: 'lead' },
      ],
      formula: fstack([
        { tag: '90&deg; Shaft-Angle Match', expr: `${mv('&theta;<sub>hg</sub>')}${mop('=')}${mv('&theta;<sub>L</sub>')}${mop('=')}${mu('90&deg;')}${mop('&minus;')}${mv('&theta;<sub>hw</sub>')}` },
        { tag: 'Worm Helix Complement', expr: `${mv('&theta;<sub>hw</sub>')}${mop('=')}${mu('90&deg;')}${mop('&minus;')}${mv('&theta;<sub>L</sub>')}${mu(',&nbsp;&nbsp;')}${mv('&theta;<sub>hw</sub>')}${mop('+')}${mv('&theta;<sub>hg</sub>')}${mop('=')}${mu('90&deg;')}` },
        { tag: 'Geometry', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>hw</sub>')}${mu(')')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('D<sub>w</sub>')}`, mv('L'))}${mu(',&nbsp;&nbsp;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>hg</sub>')}${mu(')')}${mop('=')}${frac(mv('L'), `${mu('&pi;')}${mop('&middot;')}${mv('D<sub>w</sub>')}`)}` },
      ]),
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
      takeaway: 'How many full turns the worm must make to rotate the worm gear one complete revolution. Using a single-start worm produces the highest possible speed reduction in one compact stage.',
      terms: [ { sym: 'VR', def: 'Velocity (speed) ratio' }, { sym: '&omega;<sub>w</sub>, &omega;<sub>g</sub>', def: 'Angular speeds of worm and gear' }, { sym: 'N<sub>g</sub>', def: 'Number of gear teeth', ref: 'gearTeeth' }, { sym: 'N<sub>w</sub>', def: 'Number of worm threads (starts)', ref: 'numStarts' } ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>w</sub>'), mv('&omega;<sub>g</sub>'))}${mop('=')}${frac(mv('N<sub>g</sub>'), mv('N<sub>w</sub>'))}`,
      cam: { x: 0, y: -62, z: 0.90 },
    },
    {
      id: 'pitchLineVelocity', cat: 'mesh', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'V<sub>w</sub>, V<sub>g</sub>', name: 'Pitch Line Velocity',
      takeaway: 'The tangential pitch speeds of the worm and worm gear wheel. Because the worm threads slide across the mating gear teeth at 90&deg;, the two pitch velocities are unequal and form the legs of the lead-angle velocity triangle.',
      terms: [
        { sym: 'V<sub>w</sub>, V<sub>g</sub>', def: 'Pitch line velocities of the worm and worm gear' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'D<sub>g</sub>', def: 'Worm gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'n<sub>w</sub>, n<sub>g</sub>', def: 'Rotational speeds of worm and gear (revolutions per unit time)' },
        { sym: '&omega;<sub>w</sub>, &omega;<sub>g</sub>', def: 'Angular velocities of worm and gear (radians per unit time)' },
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle', ref: 'leadAngle' },
      ],
      formula: fstack([
        { tag: 'Worm', expr: `${mv('V<sub>w</sub>')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('D<sub>w</sub>')}${mop('&middot;')}${mv('n<sub>w</sub>')}${mop('=')}${mv('&omega;<sub>w</sub>')}${mop('&middot;')}${frac(mv('D<sub>w</sub>'), mu('2'))}` },
        { tag: 'Worm Gear', expr: `${mv('V<sub>g</sub>')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('D<sub>g</sub>')}${mop('&middot;')}${mv('n<sub>g</sub>')}${mop('=')}${mv('V<sub>w</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}` },
      ]),
      cam: { x: 0, y: -158, z: 1.45 },
    },
    {
      id: 'rubbingVelocity', cat: 'mesh', mode: '2d', spin: true, color: COL.amber, tint: COL.amberTint,
      sym: 'V<sub>s</sub>', name: 'Rubbing Velocity',
      takeaway: 'The sliding speed of the worm thread gliding across the worm gear tooth surface. High sliding creates heat and wear, which is why worm gears are usually made of bronze paired with a hardened steel worm.',
      terms: [
        { sym: 'V<sub>s</sub>', def: 'Rubbing (sliding) velocity along thread' },
        { sym: 'V<sub>w</sub>', def: 'Pitch-line velocity of the worm' },
        { sym: '&theta;<sub>L</sub>', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('V<sub>s</sub>')}${mop('=')}${frac(mv('V<sub>w</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: -158, z: 1.45 },
    },
    {
      id: 'selfLocking', cat: 'mesh', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>L</sub>&le;&theta;<sub>p,f</sub>', name: 'Self-Locking Condition',
      takeaway: 'A useful brake-like feature where the worm can drive the gear, but the gear cannot back-drive the worm. This occurs when the lead angle is small enough that thread friction holds the load in place.',
      terms: [
        { sym: '&theta;<sub>L</sub>', def: 'Lead angle', ref: 'leadAngle' },
        { sym: 'f', def: 'Coefficient of sliding friction' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('&le;')}${frac(mv('f'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'efficiency', cat: 'mesh', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&eta;', name: 'Worm Gear Efficiency',
      takeaway: 'The fraction of input power delivered to the output shaft after sliding friction losses. Higher lead angles and smoother lubrication improve efficiency, while self-locking worm sets always stay below 50 percent.',
      terms: [
        { sym: '&eta;', def: 'Mechanical efficiency of the worm mesh' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: 'f', def: 'Coefficient of sliding friction' },
        { sym: '&theta;<sub>L</sub>', def: 'Lead angle', ref: 'leadAngle' },
      ],
      formula: `${mv('&eta;')}${mop('=')}${frac(`${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('&minus;')}${mv('f')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`, `${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('+')}${mv('f')}${mop('&middot;')}${mfn('cot')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`)}`,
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
      id: 'shaftAngle', dualView: true, cat: 'worm3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&theta;<sub>s</sub>', name: 'Shaft Angle',
      takeaway: 'The crossed-axis angle between the non-intersecting worm shaft and worm gear shaft, equal to the sum of the worm and gear helix angles. At the standard 90&deg; shaft angle, the gear helix angle &theta;<sub>hg</sub> equals the worm lead angle &theta;<sub>L</sub> directly.',
      terms: [
        { sym: '&theta;<sub>s</sub>', def: 'Shaft angle between axes' },
        { sym: '&theta;<sub>hw</sub>', def: 'Worm helix angle', ref: 'helixAngle' },
        { sym: '&theta;<sub>hg</sub>', def: 'Gear helix angle', ref: 'helixAngle' },
      ],
      formula: `${mu('&theta;<sub>s</sub>')}${mop('=')}${mv('&theta;<sub>hw</sub>')}${mop('+')}${mv('&theta;<sub>hg</sub>')}${mop('=')}${mu('90&deg;')}`,
      preset3d: 'threeQuarter',
    },

    // -------------------------------------------------------------------------
    // 6. TOOTH FORCES (3D)
    // -------------------------------------------------------------------------
    {
      id: 'wormTangentialForce', dualView: true, cat: 'forces3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>tw</sub>', name: 'Worm Tangential = Gear Axial',
      takeaway: 'The tangential driving force acting on the worm pitch cylinder, which equals the axial thrust load on the mating worm gear on 90&deg; shafts. Sliding friction along the helical thread adds directly to this driving force.',
      terms: [
        { sym: 'W<sub>tw</sub>, W<sub>ag</sub>', def: 'Worm tangential force and mating gear axial thrust' },
        { sym: '&tau;<sub>w</sub>', def: 'Input torque applied to the worm shaft' },
        { sym: 'D<sub>w</sub>', def: 'Worm pitch diameter', ref: 'wormPitchDia' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant', ref: 'pitchPlaneForce' },
        { sym: 'W<sub>tg</sub>', def: 'Gear tangential force matching worm axial thrust', ref: 'gearTangentialForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load perpendicular to thread flank', ref: 'normalForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle', ref: 'leadAngle' },
        { sym: 'f', def: 'Coefficient of sliding friction at the mesh', ref: 'efficiency' },
      ],
      formula: fstack([
        { tag: 'From Torque', expr: `${mv('W<sub>tw</sub>')}${mop('=')}${mv('W<sub>ag</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;<sub>w</sub>')}`, mv('D<sub>w</sub>'))}` },
        { tag: 'Ideal (Frictionless)', expr: `${mv('W<sub>tw</sub>')}${mop('=')}${mv('W<sub>p</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('=')}${mv('W<sub>tg</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}` },
        { tag: 'With Sliding Friction', expr: `${mv('W<sub>tw</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mu('(')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('+')}${mv('f')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'gearTangentialForce', dualView: true, cat: 'forces3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'W<sub>tg</sub>', name: 'Gear Tangential = Worm Axial',
      takeaway: 'The tangential output force turning the worm gear wheel, which equals the axial thrust load pushing along the worm shaft on 90&deg; shafts. Sliding friction subtracts from this transmitted output force.',
      terms: [
        { sym: 'W<sub>tg</sub>, W<sub>aw</sub>', def: 'Gear tangential force and mating worm axial thrust' },
        { sym: '&tau;<sub>g</sub>', def: 'Output torque on the worm gear shaft' },
        { sym: 'D<sub>g</sub>', def: 'Worm gear pitch diameter', ref: 'gearPitchDia' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant', ref: 'pitchPlaneForce' },
        { sym: 'W<sub>tw</sub>', def: 'Worm tangential force matching gear axial thrust', ref: 'wormTangentialForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load perpendicular to thread flank', ref: 'normalForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle', ref: 'leadAngle' },
        { sym: 'f', def: 'Coefficient of sliding friction at the mesh', ref: 'efficiency' },
      ],
      formula: fstack([
        { tag: 'From Torque', expr: `${mv('W<sub>tg</sub>')}${mop('=')}${mv('W<sub>aw</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;<sub>g</sub>')}`, mv('D<sub>g</sub>'))}` },
        { tag: 'Ideal (Frictionless)', expr: `${mv('W<sub>tg</sub>')}${mop('=')}${mv('W<sub>p</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>tw</sub>'), `${mfn('tan')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`)}` },
        { tag: 'With Sliding Friction', expr: `${mv('W<sub>tg</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mu('(')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mop('&minus;')}${mv('f')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'pitchPlaneForce', dualView: true, cat: 'forces3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'W<sub>p</sub>', name: 'Pitch-Plane Force',
      takeaway: 'The horizontal resultant of worm axial force W<sub>x</sub> and worm tangential force W<sub>t</sub> lying flat in the pitch plane perpendicular to the slanted worm thread. It bridges the top lead-angle right triangle and the diagonal normal-plane right triangle.',
      terms: [
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant perpendicular to worm thread' },
        { sym: 'W<sub>x</sub>', def: 'Worm axial force matching gear tangential load', ref: 'gearTangentialForce' },
        { sym: 'W<sub>t</sub>', def: 'Worm tangential force matching gear axial thrust', ref: 'wormTangentialForce' },
        { sym: '&theta;<sub>L</sub>', def: 'Worm lead angle', ref: 'leadAngle' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load perpendicular to thread flank', ref: 'normalForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: fstack([
        { tag: 'Top Pitch Triangle (&theta;<sub>L</sub>)', expr: `${mv('W<sub>p</sub>')}${mop('=')}${msqrt(`${mv('W<sub>x</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>t</sub>')}<sup>2</sup>`)}${mop('=')}${frac(mv('W<sub>x</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>L</sub>')}${mu(')')}`)}` },
        { tag: 'Normal Plane (&theta;<sub>n</sub>)', expr: `${mv('W<sub>p</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'wormRadialForce', dualView: true, cat: 'forces3d', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>r</sub>', name: 'Radial Force',
      takeaway: 'The separating force pushing straight outward along the center line trying to push both shafts apart. It as the exact same magnitude on both the worm and the worm gear.',
      terms: [
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant', ref: 'pitchPlaneForce' }, { sym: 'W<sub>r</sub>', def: 'Radial separating force (equal on worm and gear)' }, { sym: 'W<sub>n</sub>', def: 'Normal contact force on thread flank', ref: 'normalForce' }, { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' } ],
      formula: `${mv('W<sub>rw</sub>')}${mop('=')}${mv('W<sub>rg</sub>')}${mop('=')}${mv('W<sub>p</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'normalForce', dualView: true, cat: 'forces3d', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'W<sub>n</sub>', name: 'Total Normal Force',
      takeaway: 'The resultant 3D contact load acting straight perpendicular to the slanted worm thread flank at the mesh point. It forms the full space diagonal of the orthogonal force prism built from worm axial load W<sub>x</sub>, worm tangential load W<sub>t</sub>, and radial load W<sub>r</sub>.',
      terms: [
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load perpendicular to thread flank' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant perpendicular to worm thread', ref: 'pitchPlaneForce' },
        { sym: 'W<sub>x</sub>', def: 'Worm axial force matching gear tangential load', ref: 'gearTangentialForce' },
        { sym: 'W<sub>t</sub>', def: 'Worm tangential force matching gear axial thrust', ref: 'wormTangentialForce' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force', ref: 'wormRadialForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: fstack([
        { tag: 'Orthogonal Components', expr: `${mv('W<sub>n</sub>')}${mop('=')}${msqrt(`${mv('W<sub>x</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`)}${mop('=')}${msqrt(`${mv('W<sub>p</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`)}` },
        { tag: 'Normal Plane (&theta;<sub>n</sub>)', expr: `${mv('W<sub>n</sub>')}${mop('=')}${frac(mv('W<sub>p</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('W<sub>r</sub>'), `${mfn('sin')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`)}` },
      ]),
      preset3d: 'threeQuarter',
    },
  ];

  // ===========================================================================
  // 2. MODULE INTERACTIVE CONTROL STATE & PARAMETRIC GEOMETRY
  // ===========================================================================
  let wormStarts = 1;       // 1, 2, 3, or 4
  let wormLeadDeg = 18;     // 0..35 deg
  let throatViewMode = '3d'; // '3d' (Sliced 3D) or '2d' (2D Section)
  let wormFriction = 0.08;  // 0.02..0.20
  let wormAxialPhiDeg = 20; // 14.5..30 deg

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
  const THROAT_IDS = ['throatDia', 'gearOutsideDia', 'throatRadius'];

  function isWormPart3D(part) {
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'rubbingVelocity' });
    if (!part) return false;
    if (THROAT_IDS.includes(part.id)) return throatViewMode === '3d';
    return part.mode === '3d';
  }

  function presetButtonsHtml() {
    return `
      <div class="seg-group" role="group" aria-label="Orthographic 3D Views">
        <button type="button" class="seg-btn ${activePreset3D === 'threeQuarter' ? 'active' : ''}" data-preset="threeQuarter">3/4 View</button>
        <button type="button" class="seg-btn ${activePreset3D === 'front' ? 'active' : ''}" data-preset="front">Front</button>
        <button type="button" class="seg-btn ${activePreset3D === 'side' ? 'active' : ''}" data-preset="side">Side</button>
        <button type="button" class="seg-btn ${activePreset3D === 'top' ? 'active' : ''}" data-preset="top">Top</button>
      </div>
    `;
  }

  function bindPresetButtons(bar, part, refreshView) {
    bar.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const key = b.dataset.preset;
        activePreset3D = key;
        targetYaw3D = PRESETS_3D[key].yaw;
        targetPitch3D = PRESETS_3D[key].pitch;
        renderWormContextBar(part, bar, refreshView);
      });
    });
  }

  function renderWormContextBar(part, bar, refreshView) {
    /* === WORM_OV3D_CTX_START === */
    if (!part) {
      if (typeof isPart3D === 'function' && isPart3D(getActiveGear(), null)) {
        bar.classList.remove('is-hidden');
        bar.innerHTML = `
          <div class="ctx-cluster">
            ${presetButtonsHtml()}
            <div class="seg-group" role="group" aria-label="Worm starts">
              <button type="button" class="seg-btn ${wormOvStarts === 1 ? 'active' : ''}" data-worm-ov-nw="1">1-Start (20:1)</button>
              <button type="button" class="seg-btn ${wormOvStarts === 2 ? 'active' : ''}" data-worm-ov-nw="2">2-Start (10:1)</button>
            </div>
            <div class="seg-group" role="group" aria-label="Assembly layout">
              <button type="button" class="seg-btn ${!wormOvExploded ? 'active' : ''}" data-worm-exp="0">Assembled</button>
              <button type="button" class="seg-btn ${wormOvExploded ? 'active' : ''}" data-worm-exp="1">Exploded</button>
            </div>
          </div>
          <span class="hint-chip">Drag to orbit &bull; Scroll/Pinch to zoom</span>
        `;
        bindPresetButtons(bar, part, refreshView);
        bar.querySelectorAll('[data-worm-ov-nw]').forEach((b) => {
          b.addEventListener('click', () => {
            wormOvStarts = parseInt(b.dataset.wormOvNw, 10) === 2 ? 2 : 1;
            if (typeof refreshView === 'function') refreshView(part, false);
            else renderWormContextBar(part, bar, refreshView);
          });
        });
        bar.querySelectorAll('[data-worm-exp]').forEach((b) => {
          b.addEventListener('click', () => {
            wormOvExploded = b.dataset.wormExp === '1';
            if (typeof refreshView === 'function') refreshView(part, false);
            else renderWormContextBar(part, bar, refreshView);
          });
        });
        return true;
      }
      return false;
    }
    /* === WORM_OV3D_CTX_END === */
    /* WORM_ANGLE_3D_CTX */
    if (part && (part.id === 'leadAngle' || part.id === 'helixAngle')) {
      const in3D = typeof viewModeOverride === 'undefined' || viewModeOverride !== '2d';
      const activePr =
        Math.abs(pitch3D - PRESETS_3D.top.pitch) < 0.15 ? 'top' :
        Math.abs(pitch3D - PRESETS_3D.front.pitch) < 0.12 && Math.abs(yaw3D - PRESETS_3D.front.yaw) < 0.12 ? 'front' :
        Math.abs(yaw3D - PRESETS_3D.side.yaw) < 0.12 ? 'side' : 'threeQuarter';
      const viewBtnsHtml = in3D
        ? `<div class="seg-group" role="group" aria-label="3D view preset">
            <button type="button" class="seg-btn ${activePr === 'threeQuarter' ? 'active' : ''}" data-wang-preset="threeQuarter">3/4 View</button>
            <button type="button" class="seg-btn ${activePr === 'front' ? 'active' : ''}" data-wang-preset="front">Front</button>
            <button type="button" class="seg-btn ${activePr === 'side' ? 'active' : ''}" data-wang-preset="side">Side</button>
            <button type="button" class="seg-btn ${activePr === 'top' ? 'active' : ''}" data-wang-preset="top">Top</button>
          </div>`
        : '';
      contextBar.classList.remove('is-hidden');
      contextBar.innerHTML = `
        <div class="ctx-cluster">
          ${viewBtnsHtml}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>L</sub> = &theta;<sub>hg</sub> = <span id="wAngLamReadout">${wormLeadDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="5" max="40" step="0.5" value="${wormLeadDeg}" class="flat-range" id="wAngLamSlider" style="width:92px" />
          </div>
          <div class="seg-group">
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 6) < 0.4 ? 'active' : ''}" data-wang-lam="6">6&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 18) < 0.4 ? 'active' : ''}" data-wang-lam="18">18&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 28) < 0.4 ? 'active' : ''}" data-wang-lam="28">28&deg;</button>
          </div>
        </div>
      `;
      const sl = document.getElementById('wAngLamSlider');
      const rd = document.getElementById('wAngLamReadout');
      const snaps = contextBar.querySelectorAll('[data-wang-lam]');
      const setLam = (val) => {
        wormLeadDeg = Math.max(5, Math.min(40, parseFloat(val)));
        if (sl) sl.value = String(wormLeadDeg);
        if (rd) rd.textContent = wormLeadDeg.toFixed(1);
        snaps.forEach((b) => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.wangLam) - wormLeadDeg) < 0.4));
      };
      if (sl) {
        sl.addEventListener('input', (e) => setLam(e.target.value));
        sl.addEventListener('change', (e) => setLam(e.target.value));
      }
      snaps.forEach((b) => b.addEventListener('click', () => setLam(b.dataset.wangLam)));
      const pBtns = contextBar.querySelectorAll('[data-wang-preset]');
      pBtns.forEach((b) => {
        b.addEventListener('click', () => {
          const pr = b.dataset.wangPreset;
          if (!PRESETS_3D[pr]) return;
          yaw3D = PRESETS_3D[pr].yaw; pitch3D = PRESETS_3D[pr].pitch; if (typeof targetYaw3D !== "undefined") { targetYaw3D = yaw3D; targetPitch3D = pitch3D; }
          pBtns.forEach((x) => x.classList.toggle('active', x.dataset.wangPreset === pr));
        });
      });
      return true;
    }
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'rubbingVelocity' });
    if (!part) return false;

    if (THROAT_IDS.includes(part.id)) {
      bar.classList.remove('is-hidden');
      const in3D = throatViewMode === '3d';
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Throat view mode">
            <button type="button" class="seg-btn ${in3D ? 'active' : ''}" data-throat-mode="3d">3D Sliced</button>
            <button type="button" class="seg-btn ${!in3D ? 'active' : ''}" data-throat-mode="2d">2D Section</button>
          </div>
          ${in3D ? presetButtonsHtml() : ''}
        </div>
        <span class="hint-chip">${in3D ? 'Drag to orbit \u2022 Half-sectioned 3D worm wheel' : 'Side cutaway looking straight along worm shaft'}</span>
      `;
      bar.querySelectorAll('[data-throat-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = b.dataset.throatMode === '2d' ? '2d' : '3d';
          if (throatViewMode === next) return;
          throatViewMode = next;
          if (typeof refreshView === 'function') refreshView(part, next === '3d');
          else renderWormContextBar(part, bar, refreshView);
        });
      });
      if (in3D) bindPresetButtons(bar, part, refreshView);
      return true;
    }

    if (part.id === 'numStarts' || part.id === 'lead' || part.id === 'velocityRatio') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">Threads / Starts (N<sub>w</sub>)</span>
          </div>
          <div class="seg-group" role="group" aria-label="Number of worm starts">
            <button type="button" class="seg-btn ${wormStarts === 1 ? 'active' : ''}" data-starts="1">1</button>
            <button type="button" class="seg-btn ${wormStarts === 2 ? 'active' : ''}" data-starts="2">2</button>
            <button type="button" class="seg-btn ${wormStarts === 3 ? 'active' : ''}" data-starts="3">3</button>
            <button type="button" class="seg-btn ${wormStarts === 4 ? 'active' : ''}" data-starts="4">4</button>
          </div>
        </div>
        <span class="hint-chip">Starts = number of threads (more threads advance gear faster)</span>
      `;
      bar.querySelectorAll('[data-starts]').forEach((btn) => {
        btn.addEventListener('click', () => {
          wormStarts = parseInt(btn.dataset.starts, 10) || 1;
          renderWormContextBar(part, bar, refreshView);
        });
      });
      return true;
    }

    if ((part.id === 'normalPressureAngle' || part.id === 'pitchPlaneForce' || part.id === 'normalForce' || part.id === 'wormRadialForce' || part.id === 'wormTangentialForce' || part.id === 'gearTangentialForce') || part.id === 'axialPressureAngle') {
      bar.classList.remove('is-hidden');
      const phiNNow = (Math.atan(Math.tan((wormAxialPhiDeg * Math.PI) / 180) * Math.cos((wormLeadDeg * Math.PI) / 180)) * 180) / Math.PI;
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>p</sub> <span id="wPhiXRead">${wormAxialPhiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="14.5" max="30" step="0.5" value="${wormAxialPhiDeg}" class="flat-range" id="wPhiXSlider" style="width:76px" />
          </div>
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>L</sub> <span id="wNpaLamRead">${wormLeadDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="5" max="35" step="0.5" value="${wormLeadDeg}" class="flat-range" id="wNpaLamSlider" />
          </div>
        </div>
      `;
      bindPresetButtons(bar, part, refreshView);
      const sP = document.getElementById('wPhiXSlider');
      const rP = document.getElementById('wPhiXRead');
      const sL = document.getElementById('wNpaLamSlider');
      const rL = document.getElementById('wNpaLamRead');
      const rN = document.getElementById('wPhiNRead');
      const refreshPhiN = () => {
        const pn = (Math.atan(Math.tan((wormAxialPhiDeg * Math.PI) / 180) * Math.cos((wormLeadDeg * Math.PI) / 180)) * 180) / Math.PI;
        rN.textContent = pn.toFixed(1);
      };
      const setP = (v) => { wormAxialPhiDeg = Math.max(14.5, Math.min(30, parseFloat(v))); sP.value = String(wormAxialPhiDeg); rP.textContent = wormAxialPhiDeg.toFixed(1); refreshPhiN(); };
      const setL = (v) => { wormLeadDeg = Math.max(5, Math.min(35, parseFloat(v))); sL.value = String(wormLeadDeg); rL.textContent = wormLeadDeg.toFixed(1); refreshPhiN(); };
      sP.addEventListener('input', (e) => setP(e.target.value));
      sP.addEventListener('change', (e) => setP(e.target.value));
      sL.addEventListener('input', (e) => setL(e.target.value));
      sL.addEventListener('change', (e) => setL(e.target.value));
      return true;
    }

    if (part.id === 'normalPitch') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>L</sub> = <span id="wormLamRead">${wormLeadDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="0" max="35" step="0.5" value="${wormLeadDeg}" class="flat-range" id="wormLamSlider" />
          </div>
          <div class="seg-group">
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg) < 0.2 ? 'active' : ''}" data-lam="0">0&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 18) < 0.2 ? 'active' : ''}" data-lam="18">18&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(wormLeadDeg - 30) < 0.2 ? 'active' : ''}" data-lam="30">30&deg;</button>
          </div>
        </div>
        <span class="hint-chip">At 0&deg; (straight) Pcn = Px \u2022 Tilt threads to see Pcn shrink</span>
      `;
      const slider = document.getElementById('wormLamSlider');
      const readout = document.getElementById('wormLamRead');
      const snaps = bar.querySelectorAll('[data-lam]');
      const setLam = (v) => {
        wormLeadDeg = Math.max(0, Math.min(35, parseFloat(v)));
        slider.value = String(wormLeadDeg);
        readout.textContent = wormLeadDeg.toFixed(1);
        snaps.forEach((b) => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.lam) - wormLeadDeg) < 0.2));
      };
      slider.addEventListener('input', (e) => setLam(e.target.value));
      slider.addEventListener('change', (e) => setLam(e.target.value));
      snaps.forEach((b) => b.addEventListener('click', () => setLam(b.dataset.lam)));
      return true;
    }

    if (part.id === 'leadAngle' || part.id === 'helixAngle' || part.id === 'rubbingVelocity') {
      bar.classList.remove('is-hidden');
      const curLam = Math.max(4, wormLeadDeg);
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>L</sub> = <span id="wormLamRead">${curLam.toFixed(1)}</span>&deg;</span>
            <input type="range" min="4" max="35" step="0.5" value="${curLam}" class="flat-range" id="wormLamSlider" />
          </div>
          <div class="seg-group">
            <button type="button" class="seg-btn ${Math.abs(curLam - 6) < 0.2 ? 'active' : ''}" data-lam="6">6&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(curLam - 18) < 0.2 ? 'active' : ''}" data-lam="18">18&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(curLam - 28) < 0.2 ? 'active' : ''}" data-lam="28">28&deg;</button>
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
      const curLam = Math.max(2, wormLeadDeg);
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>L</sub> = <span id="wEffLamRead">${curLam.toFixed(1)}</span>&deg;</span>
            <input type="range" min="2" max="35" step="0.5" value="${curLam}" class="flat-range" id="wEffLamSlider" />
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

  // ===========================================================================  // 4. SHARED 2D DRAWING PRIMITIVES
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
    const topPad = 8;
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
  // 6. SPECIAL 2D VIEWS (SIDE THROAT SECTION + TRIG RIGHT-TRIANGLE SCHEMATICS)
  // ===========================================================================
  function drawRightAngleMark(ctx, vx, vy, u1x, u1y, u2x, u2y, size = 12, color = COL.ink) {
    const p1x = vx + u1x * size;
    const p1y = vy + u1y * size;
    const p2x = vx + (u1x + u2x) * size;
    const p2y = vy + (u1y + u2y) * size;
    const p3x = vx + u2x * size;
    const p3y = vy + u2y * size;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.lineTo(p3x, p3y);
    ctx.stroke();
    ctx.restore();
  }

  function renderThroatSection2D(part, sc) {
    // Exact Side Section View (looking straight along the worm shaft axis)
    // faceHalf = 26 strictly satisfies Fg <= 0.67 * Dw AND faceHalf < rThroatArc (33.33),
    // so the concave throat arc is 100% concentric with the worm shaft with zero clamping.
    const wormCy = -CD;
    const rThroatArc = RW - A_W; // 33.33 exact concentric throat radius
    const faceHalf = 26;
    const rootArcHalf = Math.sqrt(rThroatArc * rThroatArc - faceHalf * faceHalf); // 20.86
    const flareLift = rThroatArc - rootArcHalf; // 12.47
    const rOuterRim = RTG + flareLift;
    const angHalf = Math.asin(faceHalf / rThroatArc);

    ctx2d.save();
    ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
    ctx2d.scale(sc, sc);

    // Build exact concave throated gear side profile path
    const traceGearSection = () => {
      const steps = 24;
      ctx2d.beginPath();
      for (let s = 0; s <= steps; s++) {
        const x = -faceHalf + (s / steps) * (faceHalf * 2);
        const y = wormCy + Math.sqrt(rThroatArc * rThroatArc - x * x);
        if (s === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
      }
      ctx2d.lineTo(faceHalf, rOuterRim);
      for (let s = steps; s >= 0; s--) {
        const x = -faceHalf + (s / steps) * (faceHalf * 2);
        const y = -(wormCy + Math.sqrt(rThroatArc * rThroatArc - x * x));
        ctx2d.lineTo(x, y);
      }
      ctx2d.closePath();
    };

    // Gear solid fill + 45 deg CAD section hatching
    traceGearSection();
    ctx2d.fillStyle = '#FAFAFB';
    ctx2d.fill();

    ctx2d.save();
    traceGearSection();
    ctx2d.clip();
    ctx2d.strokeStyle = COL.gray300;
    ctx2d.lineWidth = 0.85 / sc;
    for (let d = -220; d <= 220; d += 10) {
      ctx2d.beginPath();
      ctx2d.moveTo(-faceHalf - 10, d - faceHalf - 10);
      ctx2d.lineTo(faceHalf + 10, d + faceHalf + 10);
      ctx2d.stroke();
    }
    ctx2d.restore();

    // Gear solid outline
    traceGearSection();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.4 / sc;
    ctx2d.stroke();

    // Gear hub bore cutaway (white horizontal tunnel through center)
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(-faceHalf - 1, -22, (faceHalf + 1) * 2, 44);
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.25 / sc;
    ctx2d.beginPath();
    ctx2d.moveTo(-faceHalf, -22); ctx2d.lineTo(faceHalf, -22);
    ctx2d.moveTo(-faceHalf, 22);  ctx2d.lineTo(faceHalf, 22);
    ctx2d.stroke();

    // Gear pitch-diameter reference lines (Dg)
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 0.95 / sc;
    ctx2d.setLineDash([7 / sc, 3.5 / sc, 2 / sc, 3.5 / sc]);
    ctx2d.beginPath();
    ctx2d.moveTo(-faceHalf - 16, -RG); ctx2d.lineTo(faceHalf + 16, -RG);
    ctx2d.moveTo(-faceHalf - 16, RG);  ctx2d.lineTo(faceHalf + 16, RG);
    ctx2d.stroke();

    // Centerlines: Gear Shaft Axis (horizontal) & Common Center Plane (vertical)
    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 0.95 / sc;
    ctx2d.beginPath();
    ctx2d.moveTo(-76, 0); ctx2d.lineTo(76, 0);
    ctx2d.moveTo(0, wormCy - ROW - 18); ctx2d.lineTo(0, rOuterRim + 22);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Top Worm End-View (looking straight into the worm shaft)
    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, ROW, 0, Math.PI * 2);
    ctx2d.fillStyle = 'rgba(242, 242, 243, 0.72)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.gray600;
    ctx2d.lineWidth = 1.1 / sc;
    ctx2d.setLineDash([5 / sc, 3.5 / sc]);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Worm pitch circle (Dw)
    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, RW, 0, Math.PI * 2);
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.1 / sc;
    ctx2d.setLineDash([7 / sc, 3.5 / sc, 2 / sc, 3.5 / sc]);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Worm root core circle (Drw) & center shaft circle
    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, RRW, 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.2 / sc;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, 14, 0, Math.PI * 2);
    ctx2d.fillStyle = COL.gray100;
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.1 / sc;
    ctx2d.stroke();

    // Worm shaft crosshair
    ctx2d.strokeStyle = COL.gray600;
    ctx2d.lineWidth = 0.9 / sc;
    ctx2d.beginPath();
    ctx2d.moveTo(-18, wormCy); ctx2d.lineTo(18, wormCy);
    ctx2d.stroke();

    // Highlight exact concentric concave throat arc
    ctx2d.beginPath();
    ctx2d.arc(0, wormCy, rThroatArc, Math.PI / 2 - angHalf, Math.PI / 2 + angHalf, false);
    ctx2d.strokeStyle = part.color;
    ctx2d.lineWidth = 2.8 / sc;
    ctx2d.stroke();

    if (part.id === 'throatRadius') {
      // Faint full reference circle of radius Rt centered on worm axis to prove concentricity
      ctx2d.beginPath();
      ctx2d.arc(0, wormCy, rThroatArc, 0, Math.PI * 2);
      ctx2d.strokeStyle = COL.violet;
      ctx2d.globalAlpha = 0.35;
      ctx2d.lineWidth = 1.15 / sc;
      ctx2d.setLineDash([4 / sc, 4 / sc]);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.globalAlpha = 1.0;
    }

    ctx2d.restore();

    // View orientation header pill so users immediately know where they are looking
    drawLabelPill(ctx2d, 12, 18, 'Side Section View (Looking Along Worm Shaft)', COL.ink, 'left', COL.gray100);

    const pWormSide = w2s(-ROW - 6, wormCy);
    const pGearSide = w2s(-faceHalf - 10, 0);
    if (part.id !== 'throatRadius') {
      drawLabelPill(ctx2d, pWormSide.x - 8, pWormSide.y, 'Worm (End View)', COL.blue, 'right', COL.blueTint);
      drawLabelPill(ctx2d, pGearSide.x - 8, pGearSide.y, 'Worm Gear (Side Cut)', COL.ink, 'right', COL.gray100);
    }

    // Part-specific dimension overlays
    if (part.id === 'throatDia') {
      const pTop = w2s(0, -RTG);
      const pBot = w2s(0, RTG);
      const xDim = w2s(faceHalf + 34, 0).x;
      ctx2d.save();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.15;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x, pTop.y); ctx2d.lineTo(xDim + 8, pTop.y);
      ctx2d.moveTo(pBot.x, pBot.y); ctx2d.lineTo(xDim + 8, pBot.y);
      ctx2d.stroke();
      ctx2d.restore();
      drawVector(ctx2d, xDim, pTop.y, xDim, pBot.y, COL.orange, 2.4, true);
      drawDot(ctx2d, pTop.x, pTop.y, COL.orange, 4.6);
      drawDot(ctx2d, pBot.x, pBot.y, COL.orange, 4.6);
      drawLabelPill(ctx2d, xDim + 12, (pTop.y + pBot.y) / 2 - 12, 'Dt \u00B7 Throat Dia.', COL.orange, 'left', COL.orangeTint);
      drawLabelPill(ctx2d, xDim + 12, (pTop.y + pBot.y) / 2 + 14, '(Center Dip of Saddle)', COL.gray600, 'left', COL.gray100);
    } else if (part.id === 'gearOutsideDia') {
      const pTop = w2s(faceHalf, -rOuterRim);
      const pBot = w2s(faceHalf, rOuterRim);
      const pThTop = w2s(0, -RTG);
      const xDim = w2s(faceHalf + 38, 0).x;
      ctx2d.save();
      ctx2d.strokeStyle = COL.amber;
      ctx2d.lineWidth = 1.15;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x, pTop.y); ctx2d.lineTo(xDim + 8, pTop.y);
      ctx2d.moveTo(pBot.x, pBot.y); ctx2d.lineTo(xDim + 8, pBot.y);
      ctx2d.stroke();
      ctx2d.restore();
      drawVector(ctx2d, xDim, pTop.y, xDim, pBot.y, COL.amber, 2.4, true);
      drawDot(ctx2d, pTop.x, pTop.y, COL.amber, 4.6);
      drawDot(ctx2d, pBot.x, pBot.y, COL.amber, 4.6);
      drawDot(ctx2d, pThTop.x, pThTop.y, COL.gray500, 3.6);
      drawLabelPill(ctx2d, xDim + 12, (pTop.y + pBot.y) / 2 - 12, 'Dog \u00B7 Outside Dia.', COL.amber, 'left', COL.amberTint);
      drawLabelPill(ctx2d, xDim + 12, (pTop.y + pBot.y) / 2 + 14, '(Outer Flared Rim Edges)', COL.gray600, 'left', COL.gray100);
    } else if (part.id === 'throatRadius') {
      const oW = w2s(0, wormCy);
      const pArc = w2s(rThroatArc * Math.sin(0.55), wormCy + rThroatArc * Math.cos(0.55));
      const pRootW = w2s(-RRW, wormCy);
      const pPitchW = w2s(-RW, wormCy);
      drawVector(ctx2d, oW.x, oW.y, pArc.x, pArc.y, COL.violet, 2.5, false);
      drawDot(ctx2d, oW.x, oW.y, COL.ink, 4.6);
      drawDot(ctx2d, pArc.x, pArc.y, COL.violet, 4.8);
      drawDot(ctx2d, pPitchW.x, pPitchW.y, COL.blue, 3.8);
      drawLabelPill(ctx2d, pArc.x + 14, pArc.y + 8, 'Rt \u00B7 Throat Radius', COL.violet, 'left', COL.violetTint);
      drawLabelPill(ctx2d, oW.x + 14, oW.y - 18, 'Ow \u00B7 Worm Center', COL.ink, 'left', COL.gray100);
      drawLabelPill(ctx2d, pRootW.x - 16, pRootW.y + 20, 'Dw \u00B7 Worm Pitch', COL.blue, 'right', COL.blueTint);
    }
  }

  function drawFadedUnrollWormCylinder(ctx, cx, yTop, yBot, rCyl, accent, opts = {}) {
    const h = Math.max(24, yBot - yTop);
    const ry = Math.max(5, Math.min(13, rCyl * 0.30));
    const stub = opts.stub || 14;
    const rShaft = Math.max(5, rCyl * 0.36);

    ctx.save();
    // Faded top & bottom shaft stubs
    ctx.fillStyle = 'rgba(242, 242, 242, 0.72)';
    ctx.strokeStyle = 'rgba(20, 20, 20, 0.24)';
    ctx.lineWidth = 1.05;
    ctx.fillRect(cx - rShaft, yTop - stub, rShaft * 2, stub);
    ctx.strokeRect(cx - rShaft, yTop - stub, rShaft * 2, stub);
    ctx.fillRect(cx - rShaft, yBot, rShaft * 2, stub);
    ctx.strokeRect(cx - rShaft, yBot, rShaft * 2, stub);

    // Faded cylindrical pitch body
    const grad = ctx.createLinearGradient(cx - rCyl, 0, cx + rCyl, 0);
    grad.addColorStop(0, 'rgba(218, 218, 224, 0.42)');
    grad.addColorStop(0.32, 'rgba(255, 255, 255, 0.72)');
    grad.addColorStop(0.75, 'rgba(242, 242, 246, 0.52)');
    grad.addColorStop(1, 'rgba(210, 210, 216, 0.42)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx - rCyl, yTop);
    ctx.ellipse(cx, yTop, rCyl, ry, 0, Math.PI, Math.PI * 2, false);
    ctx.lineTo(cx + rCyl, yBot);
    ctx.ellipse(cx, yBot, rCyl, ry, 0, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();

    // Cylinder silhouette & ellipses
    ctx.strokeStyle = 'rgba(20, 20, 20, 0.26)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - rCyl, yTop); ctx.lineTo(cx - rCyl, yBot);
    ctx.moveTo(cx + rCyl, yTop); ctx.lineTo(cx + rCyl, yBot);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, yTop, rCyl, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, yBot, rCyl, ry, 0, 0, Math.PI, false);
    ctx.stroke();
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.ellipse(cx, yBot, rCyl, ry, 0, Math.PI, Math.PI * 2, false);
    ctx.stroke();
    ctx.setLineDash([]);

    // Vertical worm shaft centerline
    ctx.strokeStyle = 'rgba(20, 20, 20, 0.24)';
    ctx.lineWidth = 0.95;
    ctx.setLineDash([6, 3, 2, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, yTop - stub - 6);
    ctx.lineTo(cx, yBot + stub + 6);
    ctx.stroke();
    ctx.setLineDash([]);

    // 1-turn 3D helical thread wrapping from yBot up to yTop (lead = L)
    const steps = 36;
    const helixPt = (t) => {
      const th = -Math.PI / 2 + t * Math.PI * 2; // starts front-center, wraps right -> back -> left -> front
      const x = cx + rCyl * Math.sin(th);
      const y = yBot - t * h + ry * Math.cos(th);
      return { x, y, front: Math.cos(th) >= 0 };
    };
    for (let i = 0; i < steps; i++) {
      const p0 = helixPt(i / steps);
      const p1 = helixPt((i + 1) / steps);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = p0.front ? 0.58 : 0.22;
      ctx.lineWidth = p0.front ? 2.1 : 1.25;
      if (!p0.front) ctx.setLineDash([3, 3]); else ctx.setLineDash([]);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1.0;

    // Projection lines connecting cylinder 1-turn height (L) to the unwrapped triangle
    if (opts.projectToX !== undefined) {
      ctx.strokeStyle = 'rgba(20, 20, 20, 0.24)';
      ctx.lineWidth = 1.0;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx + rCyl, yTop); ctx.lineTo(opts.projectToX, yTop);
      ctx.moveTo(cx + rCyl, yBot); ctx.lineTo(opts.projectToX, yBot);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Curved unroll indicator arrow peeling circumference off the bottom rim
    if (opts.unrollToX !== undefined && opts.unrollToX > cx + rCyl + 6) {
      const midX = (cx + rCyl + opts.unrollToX) * 0.5;
      const arcY = yBot + ry + 9;
      ctx.strokeStyle = 'rgba(29, 78, 216, 0.45)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(cx + rCyl * 0.4, yBot + ry * 0.85);
      ctx.quadraticCurveTo(midX, arcY + 6, opts.unrollToX - 2, yBot + 3);
      ctx.stroke();
      drawArrowHead(ctx, opts.unrollToX - 2, yBot + 3, -0.32, 'rgba(29, 78, 216, 0.62)', 6.5);
    }

    ctx.restore();
  }

  function renderLeadAngleTriangle2D() {
    const lamRad = (wormLeadDeg * Math.PI) / 180;
    const psiDeg = 90 - wormLeadDeg;
    const topSafe = 18;
    const isNarrow = viewW < 460;
    const rCyl = isNarrow ? 21 : 34;
    const gap = isNarrow ? 20 : 38;
    const rightMargin = isNarrow ? 76 : 112;
    const leftMargin = isNarrow ? 16 : 36;

    const maxBase = Math.max(115, Math.min(viewW - (rCyl * 2 + gap + leftMargin + rightMargin), 280));
    const maxH = Math.min(viewH - topSafe - 86, 195);

    const baseW = Math.min(maxBase, maxH / Math.max(0.10, Math.tan(lamRad)));
    const triH = Math.max(30, baseW * Math.tan(lamRad));

    const totalW = rCyl * 2 + gap + baseW;
    const startX = Math.max(leftMargin, (viewW - totalW - rightMargin * 0.35) * 0.5);
    const cylCx = startX + rCyl;
    const xL = startX + rCyl * 2 + gap;
    const xR = xL + baseW;
    const yBot = Math.min(viewH - 58, topSafe + (viewH - topSafe - 58) * 0.52 + triH * 0.5);
    const yTop = yBot - triH;

    // Faded 3D Worm Pitch Cylinder on the left unrolling into the right triangle
    drawFadedUnrollWormCylinder(ctx2d, cylCx, yTop, yBot, rCyl, COL.orange, {
      projectToX: xR,
      unrollToX: xL,
      stub: isNarrow ? 12 : 16,
    });

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.lineTo(xR, yBot);
    ctx2d.lineTo(xR, yTop);
    ctx2d.closePath();
    ctx2d.fillStyle = COL.orangeTint;
    ctx2d.fill();

    const sq = Math.min(15, triH * 0.36, baseW * 0.12);
    drawRightAngleMark(ctx2d, xR, yBot, -1, 0, 0, -1, sq, COL.ink);

    const arcR = Math.min(56, baseW * 0.34);
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.arc(xL, yBot, arcR, 0, -lamRad, true);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(185, 28, 28, 0.22)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();

    const topArcR = Math.min(30, triH * 0.42);
    ctx2d.beginPath();
    ctx2d.moveTo(xR, yTop);
    ctx2d.arc(xR, yTop, topArcR, Math.PI / 2, Math.PI - lamRad, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(67, 56, 202, 0.12)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 1.4;
    ctx2d.stroke();

    ctx2d.lineWidth = 2.6;
    ctx2d.strokeStyle = COL.blue;
    ctx2d.beginPath(); ctx2d.moveTo(xL, yBot); ctx2d.lineTo(xR, yBot); ctx2d.stroke();
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.beginPath(); ctx2d.moveTo(xR, yBot); ctx2d.lineTo(xR, yTop); ctx2d.stroke();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.beginPath(); ctx2d.moveTo(xL, yBot); ctx2d.lineTo(xR, yTop); ctx2d.stroke();
    ctx2d.restore();

    drawVector(ctx2d, xL, yBot + 14, xR, yBot + 14, COL.blue, 1.8, true);
    drawVector(ctx2d, xR + 14, yBot, xR + 14, yTop, COL.emerald, 1.8, true);

    drawDot(ctx2d, xL, yBot, COL.orange, 4.4);
    drawDot(ctx2d, xR, yBot, COL.ink, 4.0);
    drawDot(ctx2d, xR, yTop, COL.emerald, 4.4);

    drawLabelPill(ctx2d, cylCx, yTop - (isNarrow ? 26 : 32), 'Worm Pitch Cyl.', COL.gray600, 'center', '#FFFFFF');
    drawLabelPill(ctx2d, (xL + xR) * 0.5, yBot + 34, '\u03C0Dw \u00B7 Pitch Circ.', COL.blue, 'center', COL.blueTint);
    drawLabelPill(ctx2d, xR + 22, (yBot + yTop) * 0.5, 'L \u00B7 Lead', COL.emerald, 'left', COL.emeraldTint);
    drawLabelPill(ctx2d, (xL + xR) * 0.5 - 8, (yBot + yTop) * 0.5 - 22, 'Thread Helix', COL.orange, 'right', COL.orangeTint);
    drawLabelPill(ctx2d, xL + arcR + 8, yBot - Math.max(15, arcR * Math.sin(lamRad * 0.5)), `\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint);
    if (triH > 52) {
      
    }
  }

  function renderHelixAngle2D() {
    const lamRad = (wormLeadDeg * Math.PI) / 180;
    const psiDeg = 90 - wormLeadDeg;
    const topSafe = 18;
    const isNarrow = viewW < 460;
    const rCyl = isNarrow ? 21 : 34;
    const gap = isNarrow ? 20 : 38;
    const rightMargin = isNarrow ? 82 : 122;
    const leftMargin = isNarrow ? 16 : 36;

    const maxBase = Math.max(110, Math.min(viewW - (rCyl * 2 + gap + leftMargin + rightMargin), 270));
    const maxH = Math.min(viewH - topSafe - 96, 190);

    const baseW = Math.min(maxBase, maxH / Math.max(0.12, Math.tan(lamRad)));
    const triH = Math.max(38, baseW * Math.tan(lamRad));

    const totalW = rCyl * 2 + gap + baseW;
    const startX = Math.max(leftMargin, (viewW - totalW - rightMargin * 0.35) * 0.5);
    const cylCx = startX + rCyl;
    const xL = startX + rCyl * 2 + gap;
    const xR = xL + baseW;
    const yBot = Math.min(viewH - 66, topSafe + (viewH - topSafe - 66) * 0.54 + triH * 0.5);
    const yTop = yBot - triH;

    // Faded 3D Worm Pitch Cylinder (vertical axis) + subtle faded Gear Tooth Rim below base
    drawFadedUnrollWormCylinder(ctx2d, cylCx, yTop, yBot, rCyl, COL.violet, {
      projectToX: xR,
      unrollToX: xL,
      stub: isNarrow ? 12 : 16,
    });

    ctx2d.save();
    // Subtle faded horizontal worm-gear rim silhouette along the bottom gear axis
    const gearY = yBot + 2;
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.06)';
    ctx2d.strokeStyle = 'rgba(15, 118, 110, 0.25)';
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([4, 3]);
    ctx2d.fillRect(xL - 8, gearY, baseW + 16, 20);
    ctx2d.strokeRect(xL - 8, gearY, baseW + 16, 20);
    ctx2d.setLineDash([]);

    // Unwrapped right triangle
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.lineTo(xR, yBot);
    ctx2d.lineTo(xR, yTop);
    ctx2d.closePath();
    ctx2d.fillStyle = COL.violetTint;
    ctx2d.fill();

    const sq = Math.min(15, triH * 0.34, baseW * 0.12);
    drawRightAngleMark(ctx2d, xR, yBot, -1, 0, 0, -1, sq, COL.ink);

    const psiR = Math.min(50, triH * 0.60, baseW * 0.34);
    ctx2d.beginPath();
    ctx2d.moveTo(xR, yTop);
    ctx2d.arc(xR, yTop, psiR, Math.PI / 2, Math.PI - lamRad, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(67, 56, 202, 0.24)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 2.2;
    ctx2d.stroke();

    const lamR = Math.min(48, baseW * 0.32);
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.arc(xL, yBot, lamR, 0, -lamRad, true);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.20)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();

    ctx2d.lineWidth = 2.6;
    ctx2d.strokeStyle = COL.blue;
    ctx2d.beginPath(); ctx2d.moveTo(xL, yBot); ctx2d.lineTo(xR, yBot); ctx2d.stroke();
    ctx2d.strokeStyle = COL.violet;
    ctx2d.beginPath(); ctx2d.moveTo(xR, yBot); ctx2d.lineTo(xR, yTop); ctx2d.stroke();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.beginPath(); ctx2d.moveTo(xL, yBot); ctx2d.lineTo(xR, yTop); ctx2d.stroke();
    ctx2d.restore();

    drawVector(ctx2d, xR + 16, yBot, xR + 16, yTop - 14, COL.violet, 2.0, false, true);
    drawVector(ctx2d, xL, yBot + 16, xR + 14, yBot + 16, COL.emerald, 2.0, false, true);

    drawDot(ctx2d, xL, yBot, COL.emerald, 4.4);
    drawDot(ctx2d, xR, yBot, COL.ink, 4.0);
    drawDot(ctx2d, xR, yTop, COL.violet, 4.4);

    drawLabelPill(ctx2d, cylCx, yTop - (isNarrow ? 26 : 32), 'Worm Cyl.', COL.gray600, 'center', '#FFFFFF');
    drawLabelPill(ctx2d, xR - 12, yTop - 18, `\u03B8hw = ${psiDeg.toFixed(1)}\u00B0`, COL.violet, 'right', COL.violetTint);
    drawLabelPill(ctx2d, xL + lamR + 6, yBot - Math.max(15, lamR * Math.sin(lamRad * 0.5)), `\u03B8hg = ${wormLeadDeg.toFixed(1)}\u00B0`, COL.emerald, 'left', COL.emeraldTint);
    drawLabelPill(ctx2d, xR + 22, (yBot + yTop) * 0.5, 'L \u00B7 Worm Axis', COL.violet, 'left', COL.violetTint);
    drawLabelPill(ctx2d, (xL + xR) * 0.5, yBot + 38, '\u03C0Dw \u00B7 Gear Axis', COL.blue, 'center', COL.blueTint);
  }
  function renderNormalPitch2D() {
    // Straight-On Worm Screw Cylinder View showing Px (sideways along shaft) vs Pcn (shortest 90 deg crosswalk across slanted threads)
    const lamRad = (wormLeadDeg * Math.PI) / 180;
    const cosL = Math.cos(lamRad);
    const sinL = Math.sin(lamRad);
    const topSafe = 18;
    const cx = viewW * 0.5;
    const cy = topSafe + (viewH - topSafe) * 0.50;

    const cylHalfW = Math.min(viewW * 0.37, 196);
    const cylHalfH = Math.min((viewH - topSafe) * 0.26, 78);
    const shaftHalfH = Math.max(14, cylHalfH * 0.32);
    const pxPx = Math.min(cylHalfW * 0.62, 114);
    const stripeHalf = pxPx * 0.16;

    // Thread ridge unit tangent t = (sinL, -cosL); perpendicular normal n = (cosL, sinL)
    const tx = sinL, ty = -cosL;
    const nx = cosL, ny = sinL;

    ctx2d.save();

    // Left & right cylindrical worm shaft stubs
    const shaftW = Math.min(44, Math.max(20, (viewW * 0.5 - cylHalfW) - 16));
    ctx2d.fillStyle = COL.gray100;
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.35;
    ctx2d.fillRect(cx - cylHalfW - shaftW, cy - shaftHalfH, shaftW, shaftHalfH * 2);
    ctx2d.strokeRect(cx - cylHalfW - shaftW, cy - shaftHalfH, shaftW, shaftHalfH * 2);
    ctx2d.fillRect(cx + cylHalfW, cy - shaftHalfH, shaftW, shaftHalfH * 2);
    ctx2d.strokeRect(cx + cylHalfW, cy - shaftHalfH, shaftW, shaftHalfH * 2);

    // Shaded worm cylinder body
    const grad = ctx2d.createLinearGradient(0, cy - cylHalfH, 0, cy + cylHalfH);
    grad.addColorStop(0, '#E8E8EC');
    grad.addColorStop(0.28, '#FFFFFF');
    grad.addColorStop(0.72, '#F7F7F9');
    grad.addColorStop(1, '#DFDFE5');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    // Clipped slanted worm thread ridges across the cylinder face
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);
    ctx2d.clip();

    const diagHalf = cylHalfH / Math.max(0.5, cosL) + 30;
    for (let k = -3; k <= 3; k++) {
      const xm = cx + (k - 0.5) * pxPx;
      const pTop = { x: xm + tx * diagHalf, y: cy + ty * diagHalf };
      const pBot = { x: xm - tx * diagHalf, y: cy - ty * diagHalf };
      const isMain = k === 0 || k === 1;

      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x - nx * stripeHalf, pTop.y - ny * stripeHalf);
      ctx2d.lineTo(pTop.x + nx * stripeHalf, pTop.y + ny * stripeHalf);
      ctx2d.lineTo(pBot.x + nx * stripeHalf, pBot.y + ny * stripeHalf);
      ctx2d.lineTo(pBot.x - nx * stripeHalf, pBot.y - ny * stripeHalf);
      ctx2d.closePath();
      ctx2d.fillStyle = isMain ? 'rgba(20, 20, 20, 0.08)' : 'rgba(20, 20, 20, 0.04)';
      ctx2d.fill();
      ctx2d.strokeStyle = isMain ? COL.gray600 : COL.gray300;
      ctx2d.lineWidth = isMain ? 1.3 : 1.0;
      ctx2d.stroke();

      // Dashed crest centerline on each thread ridge
      ctx2d.strokeStyle = isMain ? COL.ink : COL.gray500;
      ctx2d.lineWidth = isMain ? 1.5 : 0.9;
      ctx2d.setLineDash([5, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(pBot.x, pBot.y);
      ctx2d.lineTo(pTop.x, pTop.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }
    ctx2d.restore();

    // Worm cylinder crisp outer border + shaft centerline
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.6;
    ctx2d.strokeRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([8, 4, 2, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(cx - cylHalfW - shaftW - 12, cy);
    ctx2d.lineTo(cx + cylHalfW + shaftW + 12, cy);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Right triangle directly across Ridge 1 (A) and Ridge 2 (B)
    const A = { x: cx - pxPx * 0.5, y: cy - 8 };
    const B = { x: cx + pxPx * 0.5, y: cy - 8 };
    const pcnLen = pxPx * cosL;
    const Foot = { x: A.x + nx * pcnLen, y: A.y + ny * pcnLen };

    // Shaded right-triangle wedge between Px (Hypotenuse) and Pcn (Adjacent)
    if (wormLeadDeg > 0.3) {
      ctx2d.beginPath();
      ctx2d.moveTo(A.x, A.y);
      ctx2d.lineTo(B.x, B.y);
      ctx2d.lineTo(Foot.x, Foot.y);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(15, 118, 110, 0.22)';
      ctx2d.fill();

      // Lead angle lambda arc at A
      const arcR = Math.min(38, pcnLen * 0.45);
      ctx2d.beginPath();
      ctx2d.moveTo(A.x, A.y);
      ctx2d.arc(A.x, A.y, arcR, 0, lamRad, false);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(185, 28, 28, 0.26)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.8;
      ctx2d.stroke();

      // Opposite leg along Ridge 2 (Foot -> B)
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.7;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(Foot.x, Foot.y);
      ctx2d.lineTo(B.x, B.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }
    ctx2d.restore();

    // Right-angle square where Pcn hits Ridge 2 at 90 degrees
    if (wormLeadDeg > 0.3) {
      drawRightAngleMark(ctx2d, Foot.x, Foot.y, -nx, -ny, tx, ty, 11, COL.ink);
    }

    // Faded Px along shaft, highlighted Pcn perpendicular across groove
    ctx2d.save(); ctx2d.globalAlpha = 0.40;
    drawVector(ctx2d, A.x, A.y, B.x, B.y, COL.blue, 2.1, true);
    ctx2d.restore();
    drawVector(ctx2d, A.x, A.y, Foot.x, Foot.y, COL.emerald, 3.2, true);

    drawDot(ctx2d, A.x, A.y, COL.ink, 4.2);
    drawDot(ctx2d, B.x, B.y, COL.blue, 3.6);
    drawDot(ctx2d, Foot.x, Foot.y, COL.emerald, 4.8);

    // Short uniform labels anchored directly beside their arrows

    drawLabelPill(ctx2d, (A.x + Foot.x) * 0.5, (A.y + Foot.y) * 0.5 + 22, 'Pcn \u00B7 Normal Pitch', COL.emerald, 'center', COL.emeraldTint);
    if (wormLeadDeg >= 0.3) {
      drawLabelPill(ctx2d, A.x - 12, A.y + 18, `\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0`, COL.orange, 'right', COL.orangeTint);
    }
    ctx2d.save(); ctx2d.globalAlpha = 0.55;
    drawLabelPill(ctx2d, cx - cylHalfW - shaftW * 0.5, cy + shaftHalfH + 18, 'Worm Shaft', COL.gray600, 'center', '#FFFFFF');
    ctx2d.restore();
  }

  function renderNormalPressureAngle2D() {
    // Twin Right-Triangle Comparison + Footprint Derivation:
    // Axial Cut: tan(phi_x) = wx / h  |  Normal Cut: tan(phi_n) = wn / h  |  Footprint: wn = wx cos(lambda)
    const phiXRad = (wormAxialPhiDeg * Math.PI) / 180;
    const lamRad = (wormLeadDeg * Math.PI) / 180;
    const phiNRad = Math.atan(Math.tan(phiXRad) * Math.cos(lamRad));
    const phiNDeg = (phiNRad * 180) / Math.PI;

    const topSafe = 18;
    const availH = Math.max(180, viewH - topSafe - 16);
    const upperH = availH * 0.58;
    const lowerY0 = topSafe + upperH + 10;
    const lowerH = Math.max(66, availH - upperH - 12);

    const hPx = Math.min(upperH * 0.62, 108);
    const wxPx = Math.min(viewW * 0.16, hPx * Math.tan(phiXRad) * 1.45);
    const wnPx = wxPx * Math.cos(lamRad);

    const drawToothTrianglePanel = (cx, yTop, runPx, angRad, title, eqText, accentCol, accentTint, runLbl) => {
      const yBot = yTop + hPx;
      const xVert = cx - runPx * 0.25;
      const xTip = xVert;
      const xRoot = xVert + runPx;

      ctx2d.save();
      // Stylized adjacent solid tooth half to give clear mechanical context
      ctx2d.beginPath();
      ctx2d.moveTo(xTip - 28, yTop);
      ctx2d.lineTo(xTip, yTop);
      ctx2d.lineTo(xRoot, yBot);
      ctx2d.lineTo(xTip - 28, yBot);
      ctx2d.closePath();
      ctx2d.fillStyle = COL.gray100;
      ctx2d.fill();
      ctx2d.strokeStyle = COL.gray300;
      ctx2d.lineWidth = 1.2;
      ctx2d.stroke();

      // Highlighted Right Triangle (Vertical Adjacent = h, Horizontal Opposite = runPx, Hypotenuse = Flank)
      ctx2d.beginPath();
      ctx2d.moveTo(xTip, yTop);
      ctx2d.lineTo(xTip, yBot);
      ctx2d.lineTo(xRoot, yBot);
      ctx2d.closePath();
      ctx2d.fillStyle = accentTint;
      ctx2d.fill();

      // 90 deg right-angle square at (xTip, yBot)
      drawRightAngleMark(ctx2d, xTip, yBot, 1, 0, 0, -1, Math.min(12, runPx * 0.45), COL.ink);

      // Shaded pressure angle sector at (xTip, yTop)
      const arcR = Math.min(36, hPx * 0.44);
      ctx2d.beginPath();
      ctx2d.moveTo(xTip, yTop);
      ctx2d.arc(xTip, yTop, arcR, Math.PI / 2 - angRad, Math.PI / 2, false);
      ctx2d.closePath();
      ctx2d.fillStyle = accentCol === COL.orange ? 'rgba(185, 28, 28, 0.22)' : 'rgba(29, 78, 216, 0.18)';
      ctx2d.fill();
      ctx2d.strokeStyle = accentCol;
      ctx2d.lineWidth = 1.8;
      ctx2d.stroke();

      // Triangle legs
      ctx2d.lineWidth = 2.4;
      ctx2d.strokeStyle = COL.ink;
      ctx2d.beginPath(); ctx2d.moveTo(xTip, yTop); ctx2d.lineTo(xTip, yBot); ctx2d.stroke();
      ctx2d.strokeStyle = accentCol;
      ctx2d.beginPath(); ctx2d.moveTo(xTip, yBot); ctx2d.lineTo(xRoot, yBot); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(xTip, yTop); ctx2d.lineTo(xRoot, yBot); ctx2d.stroke();
      ctx2d.restore();

      drawDot(ctx2d, xTip, yTop, COL.ink, 3.8);
      drawDot(ctx2d, xRoot, yBot, accentCol, 4.0);

      drawLabelPill(ctx2d, cx, yTop - 16, title, accentCol, 'center', accentTint);
      drawLabelPill(ctx2d, xTip - 10, (yTop + yBot) * 0.5, 'Adj = h', COL.ink, 'right', '#FFFFFF');
      drawLabelPill(ctx2d, (xTip + xRoot) * 0.5 + 8, yBot + 16, runLbl, accentCol, 'center', accentTint);
      drawLabelPill(ctx2d, xRoot + 10, (yTop + yBot) * 0.5, eqText, accentCol, 'left', accentTint);
    };

    const yUpperTop = topSafe + 28;
    const leftCx = viewW * 0.26;
    const rightCx = viewW * 0.74;

    // Divider line between axial & normal cut panels
    ctx2d.save();
    ctx2d.strokeStyle = COL.gray200;
    ctx2d.lineWidth = 1.2;
    ctx2d.setLineDash([4, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(viewW * 0.5, topSafe + 6);
    ctx2d.lineTo(viewW * 0.5, lowerY0 - 6);
    ctx2d.moveTo(16, lowerY0 - 6);
    ctx2d.lineTo(viewW - 16, lowerY0 - 6);
    ctx2d.stroke();
    ctx2d.restore();

    drawToothTrianglePanel(
      leftCx, yUpperTop, wxPx, phiXRad,
      `Axial Cut (\u03B8p = ${wormAxialPhiDeg.toFixed(1)}\u00B0)`,
      'tan(\u03B8p) = wx / h',
      COL.blue, COL.blueTint, 'Opp = wx'
    );
    drawToothTrianglePanel(
      rightCx, yUpperTop, wnPx, phiNRad,
      `Normal Cut (\u03B8n = ${phiNDeg.toFixed(1)}\u00B0)`,
      'tan(\u03B8n) = wn / h',
      COL.orange, COL.orangeTint, 'Opp = wn'
    );

    // Bottom Footprint Right Triangle connecting wx (Hypotenuse) -> wn = wx cos(lambda) (Adjacent)
    const fpHyp = Math.min(viewW * 0.34, 150);
    const fpCos = Math.cos(lamRad);
    const fpSin = Math.sin(lamRad);
    const fpA = { x: viewW * 0.5 - fpHyp * 0.45, y: lowerY0 + lowerH * 0.34 };
    const fpB = { x: fpA.x + fpHyp, y: fpA.y };
    const fpFoot = { x: fpA.x + fpHyp * fpCos * fpCos, y: fpA.y + fpHyp * fpCos * fpSin };

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(fpA.x, fpA.y);
    ctx2d.lineTo(fpB.x, fpB.y);
    ctx2d.lineTo(fpFoot.x, fpFoot.y);
    ctx2d.closePath();
    ctx2d.fillStyle = COL.emeraldTint;
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(fpA.x, fpA.y);
    ctx2d.arc(fpA.x, fpA.y, 30, 0, lamRad, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.22)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 1.6;
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.4;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath(); ctx2d.moveTo(fpFoot.x, fpFoot.y); ctx2d.lineTo(fpB.x, fpB.y); ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    drawRightAngleMark(ctx2d, fpFoot.x, fpFoot.y, -fpCos, -fpSin, fpSin, -fpCos, 10, COL.ink);
    drawVector(ctx2d, fpA.x, fpA.y, fpB.x, fpB.y, COL.blue, 2.2, true);
    drawVector(ctx2d, fpA.x, fpA.y, fpFoot.x, fpFoot.y, COL.orange, 2.4, true);

    drawLabelPill(ctx2d, fpA.x - 10, fpA.y + 8, `\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0`, COL.emerald, 'right', COL.emeraldTint);
    drawLabelPill(ctx2d, fpB.x + 12, fpB.y + 4, 'wx (Hyp)', COL.blue, 'left', COL.blueTint);
    drawLabelPill(ctx2d, (fpA.x + fpFoot.x) * 0.5, fpFoot.y + 16, 'wn = wx cos(\u03B8L) (Top-Down Footprint)', COL.orange, 'center', COL.orangeTint);
  }

  function renderRubbingVelocity2D() {
    // Top-Down Mesh Contact View:
    // Faded vertical Worm Screw (moving right at Vw) + Faded Mating Gear Wheel Rim (moving up at Vg)
    // Thread ridge aligns directly with hypotenuse Vs = Vw / cos(lambda)
    const lamRad = (wormLeadDeg * Math.PI) / 180;
    const cosL = Math.cos(lamRad);
    const sinL = Math.sin(lamRad);
    const topSafe = 18;
    const padX = Math.min(viewW * 0.16, 78);
    const maxBase = Math.min(viewW - padX * 2, 285);
    const maxH = Math.min(viewH - topSafe - 96, 185);

    const vwLen = Math.min(maxBase, maxH / Math.max(0.14, Math.tan(lamRad)));
    const vgLen = Math.max(36, vwLen * Math.tan(lamRad));

    const xL = viewW * 0.5 - vwLen * 0.5 - 10;
    const xR = xL + vwLen;
    const yBot = Math.min(viewH - 58, topSafe + (viewH - topSafe - 58) * 0.56 + vgLen * 0.5);
    const yTop = yBot - vgLen;

    const midX = (xL + xR) * 0.5;
    const midY = (yBot + yTop) * 0.5;
    const cylHalfW = vwLen * 0.56;
    const cylHalfH = Math.max(vgLen * 0.68, 72);

    ctx2d.save();
    // 1. Faded Top-Down Worm Cylinder (vertical shaft axis -> surface rotates right along Vw)
    const grad = ctx2d.createLinearGradient(midX - cylHalfW, 0, midX + cylHalfW, 0);
    grad.addColorStop(0, 'rgba(218, 218, 224, 0.34)');
    grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.55)');
    grad.addColorStop(1, 'rgba(212, 212, 218, 0.34)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(midX - cylHalfW, midY - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    // Faded vertical worm shaft stubs
    const shW = Math.max(12, cylHalfW * 0.22);
    ctx2d.fillStyle = 'rgba(235, 235, 240, 0.55)';
    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.22)';
    ctx2d.lineWidth = 1.0;
    ctx2d.fillRect(midX - shW, midY - cylHalfH - 16, shW * 2, 16);
    ctx2d.strokeRect(midX - shW, midY - cylHalfH - 16, shW * 2, 16);
    ctx2d.fillRect(midX - shW, midY + cylHalfH, shW * 2, 16);
    ctx2d.strokeRect(midX - shW, midY + cylHalfH, shW * 2, 16);

    // Clipped slanted worm threads running strictly parallel to Vs (angle -lamRad)
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(midX - cylHalfW, midY - cylHalfH, cylHalfW * 2, cylHalfH * 2);
    ctx2d.clip();
    const tx = cosL, ty = -sinL;
    const nx = sinL, ny = cosL;
    const pitchBand = Math.max(38, vgLen * 0.72);
    const bandHalf = 9;
    const span = cylHalfW / Math.max(0.4, cosL) + 40;
    for (let k = -2; k <= 2; k++) {
      const cyLine = midY + k * pitchBand;
      const p1 = { x: midX - tx * span, y: cyLine - ty * span };
      const p2 = { x: midX + tx * span, y: cyLine + ty * span };
      ctx2d.beginPath();
      ctx2d.moveTo(p1.x - nx * bandHalf, p1.y - ny * bandHalf);
      ctx2d.lineTo(p2.x - nx * bandHalf, p2.y - ny * bandHalf);
      ctx2d.lineTo(p2.x + nx * bandHalf, p2.y + ny * bandHalf);
      ctx2d.lineTo(p1.x + nx * bandHalf, p1.y + ny * bandHalf);
      ctx2d.closePath();
      ctx2d.fillStyle = k === 0 ? 'rgba(154, 52, 18, 0.08)' : 'rgba(20, 20, 20, 0.04)';
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.16)';
      ctx2d.lineWidth = 1.0;
      ctx2d.stroke();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.24)';
    ctx2d.lineWidth = 1.1;
    ctx2d.strokeRect(midX - cylHalfW, midY - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    // 2. Faded Mating Worm Gear Wheel Rim (vertical strip at right moving straight up along Vg)
    const rimW = 24;
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.07)';
    ctx2d.strokeStyle = 'rgba(15, 118, 110, 0.26)';
    ctx2d.lineWidth = 1.05;
    ctx2d.setLineDash([4, 3]);
    ctx2d.fillRect(xR - rimW * 0.5, midY - cylHalfH - 8, rimW, (cylHalfH + 8) * 2);
    ctx2d.strokeRect(xR - rimW * 0.5, midY - cylHalfH - 8, rimW, (cylHalfH + 8) * 2);
    ctx2d.setLineDash([]);

    // 3. Velocity Right Triangle right on top of the mesh contact point
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.lineTo(xR, yBot);
    ctx2d.lineTo(xR, yTop);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(251, 246, 242, 0.80)';
    ctx2d.fill();

    drawRightAngleMark(ctx2d, xR, yBot, -1, 0, 0, -1, Math.min(15, vgLen * 0.35), COL.ink);

    const arcR = Math.min(50, vwLen * 0.34);
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.arc(xL, yBot, arcR, 0, -lamRad, true);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(154, 52, 18, 0.22)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.amber;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();
    ctx2d.restore();

    drawVector(ctx2d, xL, yBot, xR, yBot, COL.blue, 2.5, false);
    drawVector(ctx2d, xR, yBot, xR, yTop, COL.emerald, 2.5, false);
    drawVector(ctx2d, xL, yBot, xR, yTop, COL.amber, 3.0, false);

    const slideT = (((animPhase % 360) + 360) % 360) / 360;
    drawDot(ctx2d, xL + (xR - xL) * slideT, yBot + (yTop - yBot) * slideT, COL.orange, 4.8);
    drawDot(ctx2d, xL, yBot, COL.ink, 4.4);
    drawDot(ctx2d, xR, yTop, COL.amber, 4.4);

    drawLabelPill(ctx2d, 12, 16, 'Top-Down Contact View (Worm Thread & Gear Rim)', COL.gray600, 'left', '#FFFFFF');
    drawLabelPill(ctx2d, (xL + xR) * 0.5, yBot + 24, 'Vw \u00B7 Worm Velocity', COL.blue, 'center', COL.blueTint);
    drawLabelPill(ctx2d, xR + 12, (yBot + yTop) * 0.5, 'Vg \u00B7 Gear Velocity', COL.emerald, 'left', COL.emeraldTint);
    drawLabelPill(ctx2d, (xL + xR) * 0.5 - 10, (yBot + yTop) * 0.5 - 24, 'Vs \u00B7 Rubbing Velocity', COL.amber, 'right', COL.amberTint);
    drawLabelPill(ctx2d, xL + arcR + 8, yBot - Math.max(15, arcR * Math.sin(lamRad * 0.5)), `\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0`, COL.amber, 'left', COL.amberTint);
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
      const topSafe = 18;
      const isNarrow = viewW < 460;
      const rCyl = isNarrow ? 18 : 28;
      const gap = isNarrow ? 16 : 28;
      const rightM = isNarrow ? 70 : 100;
      const baseW = Math.max(120, Math.min(viewW - (rCyl * 2 + gap + rightM + 24), 265));
      const rampH = Math.max(22, Math.min(viewH - topSafe - 112, baseW * Math.tan(lamRad)));
      const totalW = rCyl * 2 + gap + baseW;
      const startX = Math.max(14, (viewW - totalW - rightM * 0.35) * 0.5);
      const cylCx = startX + rCyl;
      const x0 = startX + rCyl * 2 + gap;
      const x1 = x0 + baseW;
      const y0 = Math.min(viewH - 58, topSafe + (viewH - topSafe - 58) * 0.62 + rampH * 0.45);
      const yTop = y0 - rampH;
      const cx = (x0 + x1) * 0.5;

      drawFadedUnrollWormCylinder(ctx2d, cylCx, yTop, y0, rCyl, isLocked ? COL.orange : COL.emerald, {
        projectToX: x1,
        unrollToX: x0,
        stub: isNarrow ? 10 : 14,
      });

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

      // Right-angle square at (x1, y0)
      drawRightAngleMark(ctx2d, x1, y0, -1, 0, 0, -1, Math.min(15, rampH * 0.36), COL.ink);

      // Friction threshold dashed line
      const lockH = Math.min(viewH - topSafe - 88, baseW * Math.tan(lockLimitRad));
      ctx2d.strokeStyle = COL.amber;
      ctx2d.lineWidth = 1.5;
      ctx2d.setLineDash([6, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      ctx2d.lineTo(x1, y0 - lockH);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      // Angle arc for lambda
      const arcR = Math.min(54, baseW * 0.28);
      ctx2d.beginPath();
      ctx2d.arc(x0, y0, arcR, 0, -Math.atan2(rampH, baseW), true);
      ctx2d.strokeStyle = COL.blue;
      ctx2d.lineWidth = 2.2;
      ctx2d.stroke();

      // Tooth block on incline
      const midX = (x0 + x1) * 0.5;
      const midY = (y0 + yTop) * 0.5;
      const slopeAng = -Math.atan2(rampH, baseW);
      ctx2d.translate(midX, midY);
      ctx2d.rotate(slopeAng);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.6;
      ctx2d.fillRect(-24, -26, 48, 26);
      ctx2d.strokeRect(-24, -26, 48, 26);
      ctx2d.restore();

      // Opposing friction vs back-drive force arrows along the slope
      const ux = (x1 - x0) / Math.hypot(x1 - x0, rampH);
      const uy = (yTop - y0) / Math.hypot(x1 - x0, rampH);
      const bCx = (x0 + x1) * 0.5 - uy * 13;
      const bCy = (y0 + yTop) * 0.5 + ux * 13;
      drawVector(ctx2d, bCx, bCy, bCx + ux * 46, bCy + uy * 46, COL.orange, 2.2);
      drawVector(ctx2d, bCx, bCy, bCx - ux * (isLocked ? 34 : 52), bCy - uy * (isLocked ? 34 : 52), COL.blue, 2.2);

      const statusCol = isLocked ? COL.orange : COL.emerald;
      const statusTint = isLocked ? COL.orangeTint : COL.emeraldTint;
      const statusTxt = isLocked
        ? `Self-Locking (\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0 \u2264 ${lockLimitDeg.toFixed(1)}\u00B0)`
        : `Back-Drivable (\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0 > ${lockLimitDeg.toFixed(1)}\u00B0)`;

      drawLabelPill(ctx2d, cx, Math.max(topSafe + 12, Math.min(yTop, y0 - lockH) - 24), statusTxt, statusCol, 'center', statusTint);
      drawLabelPill(ctx2d, x0 + arcR + 10, y0 - 14, `\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0`, COL.blue, 'left', COL.blueTint);
      drawLabelPill(ctx2d, x1 + 10, y0 - lockH, `Limit ${lockLimitDeg.toFixed(1)}\u00B0`, COL.amber, 'left', COL.amberTint);
      drawLabelPill(ctx2d, (x0 + x1) * 0.5, y0 + 24, '\u03C0Dw \u00B7 Pitch Circ.', COL.ink, 'center');
      return;
    }

    // Efficiency curve vs Lead Angle (0..45 deg)
    const padL = 56;
    const padR = 26;
    const padT = 26;
    const padB = 52;
    const gW = Math.max(140, viewW - padL - padR);
    const gH = Math.max(120, viewH - padT - padB);
    const xOf = (deg) => padL + (deg / 45) * gW;
    const yOf = (pct) => padT + gH - (pct / 100) * gH;

    ctx2d.save();
    ctx2d.strokeStyle = COL.gray200;
    ctx2d.lineWidth = 1;
    [25, 50, 75, 100].forEach((p) => {
      const y = yOf(p);
      ctx2d.beginPath();
      ctx2d.moveTo(padL, y); ctx2d.lineTo(padL + gW, y);
      ctx2d.stroke();
    });

    const y50 = yOf(50);
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.25;
    ctx2d.setLineDash([5, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(padL, y50); ctx2d.lineTo(padL + gW, y50);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.moveTo(padL, padT); ctx2d.lineTo(padL, padT + gH); ctx2d.lineTo(padL + gW, padT + gH);
    ctx2d.stroke();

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
    drawLabelPill(ctx2d, curX + 12, curY - 16, `\u03B7 = ${effPct.toFixed(1)}%`, COL.emerald, curX > viewW * 0.58 ? 'right' : 'left', COL.emeraldTint);
    drawLabelPill(ctx2d, padL + gW - 4, y50 - 12, '50% Self-Lock Limit', COL.orange, 'right', COL.orangeTint);
    drawLabelPill(ctx2d, padL + gW * 0.5, padT + gH + 34, 'Lead Angle (\u03B8L)', COL.ink, 'center');
  }

  // ===========================================================================  // 7. MAIN 2D WORM GEAR RENDERER
  // ===========================================================================
  function renderWorm2D(part) {
    /* EQUAL_PITCH_2D */
    if (part && part.id === 'equalPitch' && window.DRAW_2D_TECH && window.DRAW_2D_TECH.drawEqualPitch2D) {
      window.DRAW_2D_TECH.drawEqualPitch2D(ctx2d, viewW, viewH, 'worm');
      return;
    }
    /* WORM_DUAL_2D */
    if (part && window.DRAW_2D_TECH) {
      const T = window.DRAW_2D_TECH;
      const c2 = ctx2d;
      const lamD = wormLeadDeg;
      const phiXD = wormAxialPhiDeg;
      const phiND = (Math.atan(Math.tan((phiXD * Math.PI) / 180) * Math.cos((lamD * Math.PI) / 180)) * 180) / Math.PI;
      if (part.id === 'leadAngle' || part.id === 'helixAngle' || part.id === 'shaftAngle') {
        T.drawUnwrappedHelix2D(c2, viewW, viewH, {
          isWorm: true,
          title: '2D WORM LEAD & GEAR HELIX GEOMETRY',
          sub: `\u03B8s = 90\u00B0 \u00B7 \u03B8hg = \u03B8L = ${lamD.toFixed(1)}\u00B0 \u00B7 \u03B8hw = ${(90 - lamD).toFixed(1)}\u00B0`,
          leftTag: '1. UNWRAPPED WORM PITCH CYLINDER',
          angleDeg: lamD,
          baseLabel: '\u03C0 Dw',
          riseLabel: 'Lead L',
          anglePill: '\u03B8L',
          compPill: '\u03B8hw',
          accent: '#0F766E',
        });
        return;
      }
      const wForceMap = {
        pitchPlaneForce: { c: 0, hi: 'hyp' },
        wormTangentialForce: { c: 0, hi: 'opp' },
        gearTangentialForce: { c: 0, hi: 'adj' },
        axialPressureAngle: { c: 1, hi: 'all' },
        normalPressureAngle: { c: 2, hi: 'all' },
        wormRadialForce: { c: 2, hi: 'opp' },
        normalForce: { c: 2, hi: 'hyp' },
      };
      if (wForceMap[part.id]) {
        const fm = wForceMap[part.id];
        T.drawTriSheet(c2, viewW, viewH, '2D WORM 3-RIGHT-TRIANGLE FORCE DECOMPOSITION', `\u03B8L = ${lamD.toFixed(1)}\u00B0 \u00B7 \u03B8p = ${phiXD.toFixed(1)}\u00B0 \u00B7 \u03B8n = ${phiND.toFixed(1)}\u00B0`, [
          {
            tag: '1. PITCH PLANE (\u03B8L)', angleDeg: lamD, angleText: '\u03B8L',
            accent: '#0F766E', active: fm.c === 0 || part.id === 'normalForce', hi: fm.c === 0 ? fm.hi : '',
            adjLabel: 'Wx = Wtg', adjCol: '#1D4ED8', adjBg: '#EFF6FF',
            oppLabel: 'Wt = Wtw', oppCol: '#6D28D9', oppBg: '#F5F3FF',
            hypLabel: 'Wp', hypCol: '#0F766E', hypBg: '#F0FDFA',
            fillActive: 'rgba(15, 118, 110, 0.14)',
          },
          {
            tag: '2. AXIAL PLANE (\u03B8p)', angleDeg: phiXD, angleText: '\u03B8p',
            accent: '#1D4ED8', active: fm.c === 1, hi: fm.c === 1 ? fm.hi : '',
            adjLabel: 'Wx', adjCol: '#1D4ED8', adjBg: '#EFF6FF',
            oppLabel: 'Wr', oppCol: '#C2410C', oppBg: '#FFF7ED',
            hypLabel: 'Wxr', hypCol: '#52525B', hypBg: '#FFFFFF',
            fillActive: 'rgba(29, 78, 216, 0.13)',
          },
          {
            tag: '3. NORMAL PLANE (\u03B8n)', angleDeg: phiND, angleText: '\u03B8n',
            accent: '#C2410C', active: fm.c === 2 || part.id === 'pitchPlaneForce', hi: fm.c === 2 ? fm.hi : '',
            adjLabel: 'Wp \u00B7 Pitch-Plane', adjCol: '#0F766E', adjBg: '#F0FDFA',
            oppLabel: 'Wr \u00B7 Radial', oppCol: '#C2410C', oppBg: '#FFF7ED',
            hypLabel: 'Wn \u00B7 Normal', hypCol: '#6D28D9', hypBg: '#F5F3FF',
            fillActive: 'rgba(194, 65, 12, 0.13)',
          },
        ]);
        return;
      }
    }
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'rubbingVelocity' });
    const sc = getScale2D();

    if (part && (part.id === 'throatDia' || part.id === 'gearOutsideDia' || part.id === 'throatRadius')) {
      renderThroatSection2D(part, sc);
      return;
    }
    if (part && part.id === 'leadAngle') {
      renderLeadAngleTriangle2D();
      return;
    }
    if (part && part.id === 'helixAngle') {
      renderHelixAngle2D();
      return;
    }
    if (part && part.id === 'normalPitch') {
      renderNormalPitch2D();
      return;
    }
    if (part && part.id === 'normalPressureAngle') {
      renderNormalPressureAngle2D();
      return;
    }
    if (part && part.id === 'rubbingVelocity') {
      renderRubbingVelocity2D();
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
          ? `Nw = ${wormStarts} ${wormStarts === 1 ? 'Thread (Start)' : 'Threads (Starts)'}`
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
        if (part.id === 'normalPressureAngle') {
      bar.classList.remove('is-hidden');
      const phiNNow = (Math.atan(Math.tan((wormAxialPhiDeg * Math.PI) / 180) * Math.cos((wormLeadDeg * Math.PI) / 180)) * 180) / Math.PI;
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>p</sub> = <span id="wPhiXRead">${wormAxialPhiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="14.5" max="30" step="0.5" value="${wormAxialPhiDeg}" class="flat-range" id="wPhiXSlider" style="width:76px" />
          </div>
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>L</sub> = <span id="wNpaLamRead">${wormLeadDeg.toFixed(1)}</span>&deg; (&theta;<sub>n</sub> = <span id="wPhiNRead">${phiNNow.toFixed(1)}</span>&deg;)</span>
            <input type="range" min="5" max="35" step="0.5" value="${wormLeadDeg}" class="flat-range" id="wNpaLamSlider" />
          </div>
        </div>
      `;
      const sP = document.getElementById('wPhiXSlider');
      const rP = document.getElementById('wPhiXRead');
      const sL = document.getElementById('wNpaLamSlider');
      const rL = document.getElementById('wNpaLamRead');
      const rN = document.getElementById('wPhiNRead');
      const refreshPhiN = () => {
        const pn = (Math.atan(Math.tan((wormAxialPhiDeg * Math.PI) / 180) * Math.cos((wormLeadDeg * Math.PI) / 180)) * 180) / Math.PI;
        rN.textContent = pn.toFixed(1);
      };
      const setP = (v) => { wormAxialPhiDeg = Math.max(14.5, Math.min(30, parseFloat(v))); sP.value = String(wormAxialPhiDeg); rP.textContent = wormAxialPhiDeg.toFixed(1); refreshPhiN(); };
      const setL = (v) => { wormLeadDeg = Math.max(5, Math.min(35, parseFloat(v))); sL.value = String(wormLeadDeg); rL.textContent = wormLeadDeg.toFixed(1); refreshPhiN(); };
      sP.addEventListener('input', (e) => setP(e.target.value));
      sP.addEventListener('change', (e) => setP(e.target.value));
      sL.addEventListener('input', (e) => setL(e.target.value));
      sL.addEventListener('change', (e) => setL(e.target.value));
      return true;
    }

    if (part.id === 'leadAngle' || part.id === 'helixAngle' || part.id === 'normalPitch' || part.id === 'rubbingVelocity') {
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
        if (part.id === 'normalPressureAngle') {
      bar.classList.remove('is-hidden');
      const phiNNow = (Math.atan(Math.tan((wormAxialPhiDeg * Math.PI) / 180) * Math.cos((wormLeadDeg * Math.PI) / 180)) * 180) / Math.PI;
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>p</sub> = <span id="wPhiXRead">${wormAxialPhiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="14.5" max="30" step="0.5" value="${wormAxialPhiDeg}" class="flat-range" id="wPhiXSlider" style="width:76px" />
          </div>
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>L</sub> = <span id="wNpaLamRead">${wormLeadDeg.toFixed(1)}</span>&deg; (&theta;<sub>n</sub> = <span id="wPhiNRead">${phiNNow.toFixed(1)}</span>&deg;)</span>
            <input type="range" min="5" max="35" step="0.5" value="${wormLeadDeg}" class="flat-range" id="wNpaLamSlider" />
          </div>
        </div>
      `;
      const sP = document.getElementById('wPhiXSlider');
      const rP = document.getElementById('wPhiXRead');
      const sL = document.getElementById('wNpaLamSlider');
      const rL = document.getElementById('wNpaLamRead');
      const rN = document.getElementById('wPhiNRead');
      const refreshPhiN = () => {
        const pn = (Math.atan(Math.tan((wormAxialPhiDeg * Math.PI) / 180) * Math.cos((wormLeadDeg * Math.PI) / 180)) * 180) / Math.PI;
        rN.textContent = pn.toFixed(1);
      };
      const setP = (v) => { wormAxialPhiDeg = Math.max(14.5, Math.min(30, parseFloat(v))); sP.value = String(wormAxialPhiDeg); rP.textContent = wormAxialPhiDeg.toFixed(1); refreshPhiN(); };
      const setL = (v) => { wormLeadDeg = Math.max(5, Math.min(35, parseFloat(v))); sL.value = String(wormLeadDeg); rL.textContent = wormLeadDeg.toFixed(1); refreshPhiN(); };
      sP.addEventListener('input', (e) => setP(e.target.value));
      sP.addEventListener('change', (e) => setP(e.target.value));
      sL.addEventListener('input', (e) => setL(e.target.value));
      sL.addEventListener('change', (e) => setL(e.target.value));
      return true;
    }

    if (part.id === 'leadAngle' || part.id === 'helixAngle' || part.id === 'normalPitch' || part.id === 'rubbingVelocity') {
          drawLabelPill(ctx2d, pHelix.x + 12, pHelix.y - 10, `\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0 \u00B7 Lead Angle`, COL.orange, 'left', COL.orangeTint);
        } else {
          drawLabelPill(ctx2d, pAxis.x + 10, pAxis.y - 16, '\u03B8hw = 90\u00B0 - \u03B8L \u00B7 Worm Helix Angle', COL.violet, 'left', COL.violetTint);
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
        const activeIdx = ((Math.floor((animPhase / 360) * NG) % NG) + NG) % NG;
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
        drawLabelPill(ctx2d, pFlank.x + 10, pFlank.y + 8, '\u03B8n \u00B7 Normal Pressure Angle', COL.orange, 'left', COL.orangeTint);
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
  //    Watertight 2-manifold solids + exact non-overlapping mesh + silhouette ink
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

  let wormOrthoDiv = 292;
  let wormOrthoOffY = 8;
  function getOrthoScale() {
    return Math.min(viewW, viewH) / wormOrthoDiv;
  }

  function projectOrtho(p) {
    const r = rotateOrtho(p, yaw3D, pitch3D);
    const sc = getOrthoScale();
    return { x: viewW / 2 + r.x * sc, y: viewH / 2 - r.y * sc + wormOrthoOffY, z: r.z };
  }

  // Exact matched 3D worm & single-enveloping worm gear parameters
  // turns = 6 -> worm grooves sit at x = 0, +-20, +-40, +-60; crests sit at x = +-10, +-30, +-50
  // Gear teeth idx = -2..2 sit cleanly inside the worm grooves at x = 0, +-20, +-40
  const NG_3D = 26;
  const PX_3D = 20;
  const RG_3D = (NG_3D * PX_3D) / (2 * Math.PI); // 82.7606 (exact circular pitch = PX_3D)
  const RW_3D = 26.0;                            // Worm pitch radius (Dw = 52)
  const A_3D = 4.2;                              // Addendum
  const B_3D = 5.4;                              // Dedendum
  const RT_3D = RW_3D - A_3D;                    // 21.8 exact circular throat radius at tooth tips
  const FG_HALF_3D = 15.5;                       // Fg = 31 (~0.60 * Dw <= 0.67 * Dw)

  function vDistSq(a, b) {
    const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
    return dx * dx + dy * dy + dz * dz;
  }

  function newellNormal(verts) {
    let nx = 0, ny = 0, nz = 0;
    const n = verts.length;
    for (let i = 0; i < n; i++) {
      const a = verts[i];
      const b = verts[(i + 1) % n];
      nx += (a.y - b.y) * (a.z + b.z);
      ny += (a.z - b.z) * (a.x + b.x);
      nz += (a.x - b.x) * (a.y + b.y);
    }
    return { x: nx, y: ny, z: nz };
  }

  function pushSolidPoly(list, rawVerts, rawCreases, expectedOut, tag = '') {
    const verts = [];
    const creases = [];
    const m = rawVerts.length;
    for (let i = 0; i < m; i++) {
      const a = rawVerts[i];
      const b = rawVerts[(i + 1) % m];
      if (vDistSq(a, b) < 1e-6) continue;
      verts.push(a);
      creases.push(Boolean(rawCreases[i]));
    }
    if (verts.length < 3) return;

    const n = newellNormal(verts);
    const len = Math.hypot(n.x, n.y, n.z);
    if (len < 1e-6) return;

    if (vDot(n, expectedOut) < 0) {
      const k = verts.length;
      const revV = new Array(k);
      const revC = new Array(k);
      for (let i = 0; i < k; i++) revV[i] = verts[k - 1 - i];
      for (let i = 0; i < k; i++) revC[i] = creases[(k - 2 - i + k) % k];
      list.push({
        verts: revV,
        normal: { x: -n.x / len, y: -n.y / len, z: -n.z / len },
        creases: revC,
        adj: new Array(k).fill(-1),
        tag,
      });
      return;
    }

    list.push({
      verts,
      normal: { x: n.x / len, y: n.y / len, z: n.z / len },
      creases,
      adj: new Array(verts.length).fill(-1),
      tag,
    });
  }

  function attachManifoldAdjacency(faces) {
    const vKey = (v) => `${Math.round(v.x * 100)},${Math.round(v.y * 100)},${Math.round(v.z * 100)}`;
    const edgeMap = new Map();

    for (let fi = 0; fi < faces.length; fi++) {
      const vs = faces[fi].verts;
      const k = vs.length;
      for (let e = 0; e < k; e++) {
        const ka = vKey(vs[e]);
        const kb = vKey(vs[(e + 1) % k]);
        const ek = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
        let list = edgeMap.get(ek);
        if (!list) {
          list = [];
          edgeMap.set(ek, list);
        }
        list.push({ fi, e });
      }
    }

    let openEdges = 0;
    let nonManifoldEdges = 0;
    edgeMap.forEach((list) => {
      if (list.length === 2) {
        const a = list[0], b = list[1];
        faces[a.fi].adj[a.e] = b.fi;
        faces[b.fi].adj[b.e] = a.fi;
      } else if (list.length === 1) {
        openEdges++;
      } else {
        nonManifoldEdges++;
      }
    });

    return { faces, openEdges, nonManifoldEdges };
  }

  function buildWormGearSector3D(yGearCenter) {
    const faces = [];
    const pitchAng = (2 * Math.PI) / NG_3D;
    const rTipBase = RG_3D + A_3D;
    const rRootBase = RG_3D - B_3D;
    const rHub = 50;
    const rRootThroatArc = RW_3D + B_3D; // 31.4 (clears worm tip 29.6 by 1.8)
    const tanPhi = Math.tan((20 * Math.PI) / 180);
    const prof = [];

    // Tooth idx = 0 sits at x = 0 inside worm groove; compact mid-flank subdivision keeps depth sorting crisp
    for (let idx = -2; idx <= 2; idx++) {
      const cA = Math.PI / 2 + idx * pitchAng;
      const halfToothP = pitchAng * 0.20;
      const halfTip = Math.max(0.014, halfToothP - (A_3D * tanPhi) / RG_3D);
      const halfRoot = halfToothP + (B_3D * tanPhi) / RG_3D;

      if (idx === -2) prof.push({ a: cA - pitchAng * 0.5, layer: 0, isCrease: true });
      prof.push({ a: cA - halfRoot,   layer: 0, isCrease: true });
      prof.push({ a: cA - halfToothP, layer: 1, isCrease: false });
      prof.push({ a: cA - halfTip,    layer: 2, isCrease: true });
      prof.push({ a: cA + halfTip,    layer: 2, isCrease: true });
      prof.push({ a: cA + halfToothP, layer: 1, isCrease: false });
      prof.push({ a: cA + halfRoot,   layer: 0, isCrease: true });
      prof.push({ a: cA + pitchAng * 0.5, layer: 0, isCrease: idx === 2 });
    }

    const clean = [];
    for (let i = 0; i < prof.length; i++) {
      if (clean.length === 0 || prof[i].a > clean[clean.length - 1].a + 0.0005) clean.push(prof[i]);
    }
    const N = clean.length;
    const zCount = 10;
    const zSlices = [];
    for (let s = 0; s <= zCount; s++) {
      zSlices.push(-FG_HALF_3D + (s / zCount) * (FG_HALF_3D * 2));
    }
    const rRings = 4;

    const layerArc = (layer) => (layer === 2 ? RT_3D : layer === 1 ? RW_3D : rRootThroatArc);
    const layerBaseR = (layer) => (layer === 2 ? rTipBase : layer === 1 ? RG_3D : rRootBase);

    const outerR = (pObj, z) => {
      const rArc = layerArc(pObj.layer);
      const lift = rArc - Math.sqrt(Math.max(1, rArc * rArc - z * z));
      return layerBaseR(pObj.layer) + lift;
    };
    const outerA = (pObj, z) => {
      const rArc = layerArc(pObj.layer);
      return pObj.a + Math.asin(Math.max(-0.92, Math.min(0.92, z / rArc))) / NG_3D;
    };

    const gridPt = (pObj, z, k) => {
      const f = k / rRings;
      const r = rHub + f * (outerR(pObj, z) - rHub);
      const a = pObj.a + f * (outerA(pObj, z) - pObj.a);
      return { x: r * Math.cos(a), y: r * Math.sin(a) + yGearCenter, z };
    };

    // 1. Front & back gear faces (4 radial rings, zero T-junctions)
    [
      { z: FG_HALF_3D, out: { x: 0, y: 0, z: 1 } },
      { z: -FG_HALF_3D, out: { x: 0, y: 0, z: -1 } },
    ].forEach(({ z, out }) => {
      for (let k = 0; k < rRings; k++) {
        for (let i = 0; i < N - 1; i++) {
          pushSolidPoly(
            faces,
            [gridPt(clean[i], z, k), gridPt(clean[i + 1], z, k), gridPt(clean[i + 1], z, k + 1), gridPt(clean[i], z, k + 1)],
            [k === 0, i === N - 2, k === rRings - 1, i === 0],
            out,
            'gearCap'
          );
        }
      }
    });

    // 2. Concave single-enveloping outer tooth surface (10 Z-slices)
    for (let s = 0; s < zCount; s++) {
      const z0 = zSlices[s], z1 = zSlices[s + 1];
      for (let i = 0; i < N - 1; i++) {
        const pA = clean[i], pB = clean[i + 1];
        const q0 = gridPt(pA, z0, rRings);
        const q1 = gridPt(pB, z0, rRings);
        const q2 = gridPt(pB, z1, rRings);
        const q3 = gridPt(pA, z1, rRings);
        const out = { x: q1.y - q0.y, y: -(q1.x - q0.x), z: 0 };
        const isCrest = pA.layer === 2 && pB.layer === 2;
        pushSolidPoly(
          faces,
          [q0, q1, q2, q3],
          [s === 0, pB.isCrease, s === zCount - 1, pA.isCrease],
          out,
          isCrest ? 'gearThroat' : 'gearFlank'
        );
      }
    }

    // 3. Inner hub bore cylinder
    for (let s = 0; s < zCount; s++) {
      const z0 = zSlices[s], z1 = zSlices[s + 1];
      for (let i = 0; i < N - 1; i++) {
        const pA = clean[i], pB = clean[i + 1];
        const aMid = (pA.a + pB.a) * 0.5;
        pushSolidPoly(
          faces,
          [gridPt(pA, z0, 0), gridPt(pB, z0, 0), gridPt(pB, z1, 0), gridPt(pA, z1, 0)],
          [s === 0, i === N - 2, s === zCount - 1, i === 0],
          { x: -Math.cos(aMid), y: -Math.sin(aMid), z: 0 },
          'gearHub'
        );
      }
    }

    // 4. Sector side walls matching caps & hub vertex-for-vertex
    [
      { idx: 0, sign: 1 },
      { idx: N - 1, sign: -1 },
    ].forEach(({ idx, sign }) => {
      const pObj = clean[idx];
      const outN = { x: sign * Math.sin(pObj.a), y: -sign * Math.cos(pObj.a), z: 0 };
      for (let s = 0; s < zCount; s++) {
        const z0 = zSlices[s], z1 = zSlices[s + 1];
        for (let k = 0; k < rRings; k++) {
          pushSolidPoly(
            faces,
            [gridPt(pObj, z0, k), gridPt(pObj, z0, k + 1), gridPt(pObj, z1, k + 1), gridPt(pObj, z1, k)],
            [s === 0, k === rRings - 1, s === zCount - 1, k === 0],
            outN,
            'gearSide'
          );
        }
      }
    });

    return attachManifoldAdjacency(faces);
  }

  function buildWormSolid3D(yWormCenter, cfg = {}) {
    const faces = [];
    const segs = cfg.segs || 28;
    const turns = cfg.turns || 6;
    const px = cfg.px || PX_3D;
    const rw = cfg.rw || RW_3D;
    const aAdd = cfg.a !== undefined ? cfg.a : A_3D;
    const bDed = cfg.b !== undefined ? cfg.b : B_3D;
    const rWShaft = cfg.rShaft || 11.0;
    const tipClr = cfg.tipClr !== undefined ? cfg.tipClr : 0.6;
    const tagPrefix = cfg.tagPrefix || 'worm';

    const totalSteps = turns * segs;
    const rWRoot = rw - bDed;
    const rWTip = rw + aAdd - tipClr;
    const hThread = rWTip - rWRoot;

    const xStart = -((turns + 1) * px) * 0.5;
    const xEnd = ((turns + 1) * px) * 0.5;
    const xLeftCap = xStart - 4;
    const xRightCap = xEnd + 4;
    const shaftLen = cfg.shaftLen || 20;
    const xLeftShaft = xLeftCap - shaftLen;
    const xRightShaft = xRightCap + shaftLen;

    const angAt = (idx) => (((idx % segs) + segs) % segs) * ((Math.PI * 2) / segs);
    const wPt = (x, r, idx) => {
      const th = angAt(idx);
      return { x, y: yWormCenter + r * Math.cos(th), z: r * Math.sin(th) };
    };
    const radOut = (idxA, idxB) => {
      const th0 = angAt(idxA);
      const th1 = angAt(idxB);
      let d = th1 - th0;
      if (d < -Math.PI) d += Math.PI * 2;
      if (d > Math.PI) d -= Math.PI * 2;
      const thM = th0 + d * 0.5;
      return { x: 0, y: Math.cos(thM), z: Math.sin(thM) };
    };

    const prof = [
      { t: 0.000, h: 0.0, c: false },
      { t: 0.240, h: 0.0, c: true },
      { t: 0.315, h: 0.5, c: false },
      { t: 0.390, h: 1.0, c: true },
      { t: 0.610, h: 1.0, c: true },
      { t: 0.685, h: 0.5, c: false },
      { t: 0.760, h: 0.0, c: true },
      { t: 1.000, h: 0.0, c: false },
    ];

    const fadeStart = Math.round(segs * 0.28);
    const fadeSpan = Math.round(segs * 0.55);
    const fadeAt = (step) => {
      if (step <= fadeStart || step >= totalSteps - fadeStart) return 0;
      if (step < fadeStart + fadeSpan) return 0.5 - 0.5 * Math.cos((Math.PI * (step - fadeStart)) / fadeSpan);
      if (step > totalSteps - fadeStart - fadeSpan) return 0.5 - 0.5 * Math.cos((Math.PI * (totalSteps - fadeStart - step)) / fadeSpan);
      return 1;
    };

    const cPitch = px / (Math.PI * 2);
    for (let s = 0; s < totalSteps; s++) {
      const f0 = fadeAt(s);
      const f1 = fadeAt(s + 1);
      const hasCrest = f0 > 0.08 || f1 > 0.08;
      const th0 = angAt(s);
      const thM = th0 + Math.PI / segs;
      const cosM = Math.cos(thM), sinM = Math.sin(thM);
      const xBase0 = xStart + (s / segs) * px;
      const xBase1 = xStart + ((s + 1) / segs) * px;

      for (let j = 0; j < prof.length - 1; j++) {
        const a = prof[j], b = prof[j + 1];
        const rA0 = rWRoot + a.h * hThread * f0;
        const rB0 = rWRoot + b.h * hThread * f0;
        const rB1 = rWRoot + b.h * hThread * f1;
        const rA1 = rWRoot + a.h * hThread * f1;

        const q0 = wPt(xBase0 + a.t * px, rA0, s);
        const q1 = wPt(xBase0 + b.t * px, rB0, s);
        const q2 = wPt(xBase1 + b.t * px, rB1, s + 1);
        const q3 = wPt(xBase1 + a.t * px, rA1, s + 1);

        const rMid = (rA0 + rB0 + rB1 + rA1) * 0.25;
        const du = (b.t - a.t) * px;
        const dr = ((b.h - a.h) * hThread) * (f0 + f1) * 0.5;
        const tTh = { x: cPitch, y: -rMid * sinM, z: rMid * cosM };
        const tPr = { x: du, y: dr * cosM, z: dr * sinM };
        const out = vCross(tTh, tPr);

        const isTip = hasCrest && a.h === 1 && b.h === 1;
        pushSolidPoly(
          faces,
          [q0, q1, q2, q3],
          [false, hasCrest && b.c, false, hasCrest && a.c],
          out,
          isTip ? `${tagPrefix}Tip` : hasCrest ? `${tagPrefix}Flank` : `${tagPrefix}Core`
        );
      }
    }

    for (let s = 0; s < segs; s++) {
      const u0 = s / segs, u1 = (s + 1) / segs;
      const v0 = 1 - u0, v1 = 1 - u1;
      const out = radOut(s, s + 1);

      for (let j = 0; j < prof.length - 1; j++) {
        const tA = prof[j].t, tB = prof[j + 1].t;
        pushSolidPoly(
          faces,
          [
            wPt(xStart + tA * u0 * px, rWRoot, s),
            wPt(xStart + tB * u0 * px, rWRoot, s),
            wPt(xStart + tB * u1 * px, rWRoot, s + 1),
            wPt(xStart + tA * u1 * px, rWRoot, s + 1),
          ],
          [false, false, false, false],
          out,
          `${tagPrefix}Core`
        );
        pushSolidPoly(
          faces,
          [
            wPt(xEnd - (1 - tA) * v0 * px, rWRoot, s),
            wPt(xEnd - (1 - tB) * v0 * px, rWRoot, s),
            wPt(xEnd - (1 - tB) * v1 * px, rWRoot, s + 1),
            wPt(xEnd - (1 - tA) * v1 * px, rWRoot, s + 1),
          ],
          [false, false, false, false],
          out,
          `${tagPrefix}Core`
        );
      }
    }

    for (let s = 0; s < segs; s++) {
      const out = radOut(s, s + 1);
      pushSolidPoly(
        faces,
        [wPt(xLeftCap, rWRoot, s), wPt(xStart, rWRoot, s), wPt(xStart, rWRoot, s + 1), wPt(xLeftCap, rWRoot, s + 1)],
        [false, false, false, true],
        out,
        `${tagPrefix}Core`
      );
      pushSolidPoly(
        faces,
        [wPt(xEnd, rWRoot, s), wPt(xRightCap, rWRoot, s), wPt(xRightCap, rWRoot, s + 1), wPt(xEnd, rWRoot, s + 1)],
        [false, true, false, false],
        out,
        `${tagPrefix}Core`
      );
      pushSolidPoly(
        faces,
        [wPt(xLeftCap, rWShaft, s), wPt(xLeftCap, rWRoot, s), wPt(xLeftCap, rWRoot, s + 1), wPt(xLeftCap, rWShaft, s + 1)],
        [false, true, false, true],
        { x: -1, y: 0, z: 0 },
        `${tagPrefix}Cap`
      );
      pushSolidPoly(
        faces,
        [wPt(xRightCap, rWShaft, s), wPt(xRightCap, rWRoot, s), wPt(xRightCap, rWRoot, s + 1), wPt(xRightCap, rWShaft, s + 1)],
        [false, true, false, true],
        { x: 1, y: 0, z: 0 },
        `${tagPrefix}Cap`
      );
      const xLM = (xLeftShaft + xLeftCap) * 0.5;
      const xRM = (xRightCap + xRightShaft) * 0.5;
      pushSolidPoly(
        faces,
        [wPt(xLeftShaft, rWShaft, s), wPt(xLM, rWShaft, s), wPt(xLM, rWShaft, s + 1), wPt(xLeftShaft, rWShaft, s + 1)],
        [false, false, false, true],
        out,
        `${tagPrefix}Shaft`
      );
      pushSolidPoly(
        faces,
        [wPt(xLM, rWShaft, s), wPt(xLeftCap, rWShaft, s), wPt(xLeftCap, rWShaft, s + 1), wPt(xLM, rWShaft, s + 1)],
        [false, true, false, false],
        out,
        `${tagPrefix}Shaft`
      );
      pushSolidPoly(
        faces,
        [wPt(xRightCap, rWShaft, s), wPt(xRM, rWShaft, s), wPt(xRM, rWShaft, s + 1), wPt(xRightCap, rWShaft, s + 1)],
        [false, false, false, true],
        out,
        `${tagPrefix}Shaft`
      );
      pushSolidPoly(
        faces,
        [wPt(xRM, rWShaft, s), wPt(xRightShaft, rWShaft, s), wPt(xRightShaft, rWShaft, s + 1), wPt(xRM, rWShaft, s + 1)],
        [false, true, false, false],
        out,
        `${tagPrefix}Shaft`
      );
    }

    const leftDiscV = [], rightDiscV = [], discC = [];
    for (let s = 0; s < segs; s++) {
      leftDiscV.push(wPt(xLeftShaft, rWShaft, s));
      rightDiscV.push(wPt(xRightShaft, rWShaft, s));
      discC.push(true);
    }
    pushSolidPoly(faces, leftDiscV, discC, { x: -1, y: 0, z: 0 }, `${tagPrefix}Cap`);
    pushSolidPoly(faces, rightDiscV, discC, { x: 1, y: 0, z: 0 }, `${tagPrefix}Cap`);

    return attachManifoldAdjacency(faces);
  }

  const Y_GEAR_ONLY = -74;
  const Y_GEAR_ASM  = -94;
  const Y_WORM_ASM  = Y_GEAR_ASM + RG_3D + RW_3D;

  // Half-Sectioned (Sliced) 3D Full Worm Wheel WITH Sculpted Teeth + Faded Mating Worm Threads
  const NG_SLICE = 20;
  const R_SLICE_G = 66;
  const PX_SLICE = (2 * Math.PI * R_SLICE_G) / NG_SLICE; // 20.7345
  const A_SLICE = 4.6;
  const B_SLICE = 5.4;
  const R_SLICE_W = 24.0;
  const R_SLICE_T = R_SLICE_W - A_SLICE;     // 19.4 exact circular concave throat radius
  const R_SLICE_ROOT_ARC = R_SLICE_W + B_SLICE; // 29.4 concentric root arc
  const F_SLICE_HALF = 13.5;                 // Fg = 27 (~0.56 * Dw, strictly < R_SLICE_T)
  const Y_SLICE_CENTER = -14;
  const Y_SLICE_WORM = Y_SLICE_CENTER + R_SLICE_G + R_SLICE_W; // +76

  function buildSlicedWormWheel3D(yCenter) {
    const faces = [];
    const pitchAng = (2 * Math.PI) / NG_SLICE;
    const halfTeeth = NG_SLICE / 2; // 10 full pitches from -PI/2 (tooth crest) to +PI/2 (tooth crest)
    const rBore = 17;
    const rTipBase = R_SLICE_G + A_SLICE;   // 70.6
    const rRootBase = R_SLICE_G - B_SLICE;  // 60.6
    const tanPhi = Math.tan((20 * Math.PI) / 180);
    const halfToothP = pitchAng * 0.19;
    const halfTip = Math.max(0.015, halfToothP - (A_SLICE * tanPhi) / R_SLICE_G);
    const halfRoot = halfToothP + (B_SLICE * tanPhi) / R_SLICE_G;

    const clean = [];
    clean.push({ a: -Math.PI / 2, layer: 2, isCrease: true });
    for (let m = 0; m < halfTeeth; m++) {
      const c0 = -Math.PI / 2 + m * pitchAng;
      const c1 = c0 + pitchAng;
      clean.push({ a: c0 + halfTip,  layer: 2, isCrease: true });
      clean.push({ a: c0 + halfRoot, layer: 0, isCrease: true });
      clean.push({ a: c1 - halfRoot, layer: 0, isCrease: true });
      clean.push({ a: c1 - halfTip,  layer: 2, isCrease: true });
    }
    clean.push({ a: Math.PI / 2, layer: 2, isCrease: true });

    const N = clean.length;
    const zCount = 8;
    const rRings = 3;
    const zAt = (s) => -F_SLICE_HALF + (s / zCount) * (F_SLICE_HALF * 2);

    const outerR = (pObj, z) => {
      const rArc = pObj.layer === 2 ? R_SLICE_T : R_SLICE_ROOT_ARC;
      const baseR = pObj.layer === 2 ? rTipBase : rRootBase;
      return baseR + (rArc - Math.sqrt(Math.max(1, rArc * rArc - z * z)));
    };
    const outerA = (pObj, z) => {
      const rArc = pObj.layer === 2 ? R_SLICE_T : R_SLICE_ROOT_ARC;
      return pObj.a + Math.asin(Math.max(-0.92, Math.min(0.92, z / rArc))) / NG_SLICE;
    };

    const pt = (pIdx, s, k) => {
      const pObj = clean[pIdx];
      const z = zAt(s);
      const f = k / rRings;
      const r = rBore + f * (outerR(pObj, z) - rBore);
      const a = pObj.a + f * (outerA(pObj, z) - pObj.a);
      return { x: r * Math.cos(a), y: r * Math.sin(a) + yCenter, z };
    };

    // 1. Outer concave throated toothed rim (k = rRings)
    for (let p = 0; p < N - 1; p++) {
      const pA = clean[p], pB = clean[p + 1];
      const isCrest = pA.layer === 2 && pB.layer === 2;
      for (let s = 0; s < zCount; s++) {
        const q0 = pt(p, s, rRings);
        const q1 = pt(p + 1, s, rRings);
        const q2 = pt(p + 1, s + 1, rRings);
        const q3 = pt(p, s + 1, rRings);
        const out = { x: q1.y - q0.y, y: -(q1.x - q0.x), z: 0 };
        pushSolidPoly(
          faces,
          [q0, q1, q2, q3],
          [s === 0, pB.isCrease, s === zCount - 1, pA.isCrease],
          out,
          isCrest ? 'sliceThroat' : 'sliceTooth'
        );
      }
    }

    // 2. Inner bore wall (k = 0)
    for (let p = 0; p < N - 1; p++) {
      const phiM = (clean[p].a + clean[p + 1].a) * 0.5;
      const outN = { x: -Math.cos(phiM), y: -Math.sin(phiM), z: 0 };
      for (let s = 0; s < zCount; s++) {
        pushSolidPoly(
          faces,
          [pt(p, s, 0), pt(p + 1, s, 0), pt(p + 1, s + 1, 0), pt(p, s + 1, 0)],
          [s === 0, p === N - 2, s === zCount - 1, p === 0],
          outN,
          'sliceBore'
        );
      }
    }

    // 3. Front & Back wheel faces (s = zCount and s = 0)
    [
      { s: zCount, out: { x: 0, y: 0, z: 1 } },
      { s: 0,      out: { x: 0, y: 0, z: -1 } },
    ].forEach(({ s, out }) => {
      for (let p = 0; p < N - 1; p++) {
        for (let k = 0; k < rRings; k++) {
          pushSolidPoly(
            faces,
            [pt(p, s, k), pt(p + 1, s, k), pt(p + 1, s, k + 1), pt(p, s, k + 1)],
            [k === 0, p === N - 2, k === rRings - 1, p === 0],
            out,
            k === rRings - 1 ? 'sliceToothSide' : 'sliceSide'
          );
        }
      }
    });

    // 4. Top & Bottom vertical section cut faces along x ~ 0 (p = N - 1 and p = 0)
    [N - 1, 0].forEach((pIdx) => {
      for (let s = 0; s < zCount; s++) {
        for (let k = 0; k < rRings; k++) {
          pushSolidPoly(
            faces,
            [pt(pIdx, s, k), pt(pIdx, s + 1, k), pt(pIdx, s + 1, k + 1), pt(pIdx, s, k + 1)],
            [k === 0, s === zCount - 1, k === rRings - 1, s === 0],
            { x: -1, y: 0, z: 0 },
            'sliceCut'
          );
        }
      }
    });

    return attachManifoldAdjacency(faces);
  }

  const SLICE_WHEEL_SOLID = buildSlicedWormWheel3D(Y_SLICE_CENTER);
  const SLICE_WORM_SOLID  = buildWormSolid3D(Y_SLICE_WORM, {
    segs: 24, turns: 4, px: PX_SLICE, rw: R_SLICE_W, a: A_SLICE, b: B_SLICE,
    rShaft: 9.5, tipClr: 0.9, shaftLen: 16, tagPrefix: 'sliceWorm',
  });
  const GEAR_ONLY_SOLID = buildWormGearSector3D(Y_GEAR_ONLY);
  const ASM_GEAR_SOLID  = buildWormGearSector3D(Y_GEAR_ASM);
  const ASM_WORM_SOLID  = buildWormSolid3D(Y_WORM_ASM);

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

  function draw3DAngleSector(O, vA, vB, rad, strokeCol, fillCol) {
    const uA = vNorm(vA);
    const uB = vNorm(vB);
    const dotVal = Math.max(-1, Math.min(1, vDot(uA, uB)));
    const ang = Math.acos(dotVal);
    if (ang < 0.015) return projectOrtho(O);

    const sO = projectOrtho(O);
    const steps = 10;
    const arcPts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const d = vNorm({
        x: uA.x * (1 - t) + uB.x * t,
        y: uA.y * (1 - t) + uB.y * t,
        z: uA.z * (1 - t) + uB.z * t,
      });
      arcPts.push(projectOrtho({ x: O.x + d.x * rad, y: O.y + d.y * rad, z: O.z + d.z * rad }));
    }

    ctx3d.save();
    ctx3d.beginPath();
    ctx3d.moveTo(sO.x, sO.y);
    for (let i = 0; i < arcPts.length; i++) ctx3d.lineTo(arcPts[i].x, arcPts[i].y);
    ctx3d.closePath();
    ctx3d.fillStyle = fillCol;
    ctx3d.fill();

    ctx3d.beginPath();
    ctx3d.moveTo(arcPts[0].x, arcPts[0].y);
    for (let i = 1; i < arcPts.length; i++) ctx3d.lineTo(arcPts[i].x, arcPts[i].y);
    ctx3d.strokeStyle = strokeCol;
    ctx3d.lineWidth = 2.0;
    ctx3d.stroke();
    ctx3d.restore();

    return arcPts[Math.floor(steps / 2)];
  }

  function draw3DRightAngle(V, vA, vB, size, color = COL.ink) {
    const uA = vNorm(vA);
    const uB = vNorm(vB);
    const p1 = projectOrtho({ x: V.x + uA.x * size, y: V.y + uA.y * size, z: V.z + uA.z * size });
    const p2 = projectOrtho({ x: V.x + (uA.x + uB.x) * size, y: V.y + (uA.y + uB.y) * size, z: V.z + (uA.z + uB.z) * size });
    const p3 = projectOrtho({ x: V.x + uB.x * size, y: V.y + uB.y * size, z: V.z + uB.z * size });
    ctx3d.save();
    ctx3d.strokeStyle = color;
    ctx3d.lineWidth = 1.3;
    ctx3d.beginPath();
    ctx3d.moveTo(p1.x, p1.y);
    ctx3d.lineTo(p2.x, p2.y);
    ctx3d.lineTo(p3.x, p3.y);
    ctx3d.stroke();
    ctx3d.restore();
  }

  /* === WORM_OV3D_ENGINE_START === */
  const WORM_OV_NG = 20;
  const WORM_OV_PX = 18.0;
  const WORM_OV_RG = (WORM_OV_NG * WORM_OV_PX) / (Math.PI * 2); // 57.2958
  const WORM_OV_RW = 22.0;
  const WORM_OV_A  = 3.4;
  const WORM_OV_B  = 4.2;
  const WORM_OV_CD = WORM_OV_RG + WORM_OV_RW; // 79.2958
  const WORM_OV_FG = 26.0;
  const WORM_OV_YG = -22.0;
  const WORM_OV_YW = WORM_OV_YG + WORM_OV_CD; // +57.2958
  let wormOvStarts = 1;
  let wormOvExploded = false;
  const wormOvCache = new Map();

  function attachWormOvEdges(faces, creaseCos = 0.84, stats = null) {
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
    let openEdges = 0;
    let nonManifold = 0;
    edgeMap.forEach((lst) => {
      if (lst.length === 2) {
        const a = lst[0], b = lst[1];
        faces[a.fi].adj[a.e] = b.fi;
        faces[b.fi].adj[b.e] = a.fi;
        const isCrease = vDot(faces[a.fi].normal, faces[b.fi].normal) < creaseCos;
        faces[a.fi].creases[a.e] = isCrease;
        faces[b.fi].creases[b.e] = isCrease;
      } else if (lst.length === 1) {
        openEdges++;
        faces[lst[0].fi].creases[lst[0].e] = true;
      } else if (lst.length > 2) {
        nonManifold++;
      }
    });
    if (stats) {
      stats.faces = faces.length;
      stats.openEdges = openEdges;
      stats.nonManifold = nonManifold;
    }
    return faces;
  }

  function buildWormOvCylZ(r, z0, z1, segs, zSlices, tintRgb) {
    const faces = [];
    const pt = (a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });
    const cTop = { x: 0, y: 0, z: z1 };
    const cBot = { x: 0, y: 0, z: z0 };
    const addPoly = (verts) => {
      const n = vNorm(vCross(vSub(verts[1], verts[0]), vSub(verts[2], verts[0])));
      faces.push({ verts, normal: n, tintRgb });
    };
    for (let sl = 0; sl < zSlices; sl++) {
      const za = z0 + ((z1 - z0) * sl) / zSlices;
      const zb = z0 + ((z1 - z0) * (sl + 1)) / zSlices;
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        addPoly([pt(a0, za), pt(a1, za), pt(a1, zb), pt(a0, zb)]);
      }
    }
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      addPoly([cTop, pt(a0, z1), pt(a1, z1)]);
      addPoly([cBot, pt(a1, z0), pt(a0, z0)]);
    }
    return attachWormOvEdges(faces, 0.88);
  }

  // Single-surface watertight helical worm screw (0 interior shafts, 0 overlapping root cylinders)
  function buildWormOvScrewMesh(nStarts, stats) {
    const segs = 20;
    const lead = nStarts * WORM_OV_PX;
    const turns = nStarts === 2 ? 2 : 5; // (turns + 1) * lead = 108 for both 1-Start & 2-Start
    const totalSteps = turns * segs;
    const rRoot = WORM_OV_RW - WORM_OV_B;
    const rTip  = WORM_OV_RW + WORM_OV_A - 0.35;
    const hThread = rTip - rRoot;
    const rShaft = 10.0;

    const xStart = -((turns + 1) * lead) * 0.5; // -54
    const xEnd   =  ((turns + 1) * lead) * 0.5; // +54
    const xLCap  = xStart - 4.0;                // -58
    const xRCap  = xEnd + 4.0;                  // +58
    const xLSh   = xLCap - 20.0;                // -78
    const xRSh   = xRCap + 20.0;                // +78

    const toothTpl = [
      { tl: 0.00, h: 0.0 },
      { tl: 0.24, h: 0.0 },
      { tl: 0.36, h: 1.0 },
      { tl: 0.64, h: 1.0 },
      { tl: 0.76, h: 0.0 },
    ];
    const prof = [];
    for (let k = 0; k < nStarts; k++) {
      for (let i = 0; i < toothTpl.length; i++) {
        prof.push({ t: (k + toothTpl[i].tl) / nStarts, h: toothTpl[i].h });
      }
    }
    prof.push({ t: 1.0, h: 0.0 });

    const fadeStart = Math.round(segs * 0.12);
    const fadeSpan  = Math.round(segs * 0.45);
    const fadeAt = (s) => {
      if (s <= fadeStart || s >= totalSteps - fadeStart) return 0;
      if (s < fadeStart + fadeSpan) return 0.5 - 0.5 * Math.cos((Math.PI * (s - fadeStart)) / fadeSpan);
      if (s > totalSteps - fadeStart - fadeSpan) return 0.5 - 0.5 * Math.cos((Math.PI * (totalSteps - fadeStart - s)) / fadeSpan);
      return 1;
    };

    const angAt = (idx) => (((idx % segs) + segs) % segs) * ((Math.PI * 2) / segs);
    const wPt = (x, r, idx) => {
      const th = angAt(idx);
      return { x, y: r * Math.cos(th), z: r * Math.sin(th) };
    };

    const faces = [];
    const addOriented = (verts, expectedOut, tintRgb) => {
      let v = verts;
      let n = vNorm(vCross(vSub(v[1], v[0]), vSub(v[2], v[0])));
      if (vDot(n, expectedOut) < 0) {
        v = v.slice().reverse();
        n = vNorm(vCross(vSub(v[1], v[0]), vSub(v[2], v[0])));
      }
      faces.push({ verts: v, normal: n, tintRgb });
    };

    const threadRgb = [178, 214, 255];
    const coreRgb   = [162, 200, 246];
    const shaftRgb  = [212, 198, 246];
    const cPitch = lead / (Math.PI * 2);

    // 1. Continuous helical barrel (root valleys + trapezoidal flanks + crests)
    for (let s = 0; s < totalSteps; s++) {
      const f0 = fadeAt(s);
      const f1 = fadeAt(s + 1);
      const thM = angAt(s) + Math.PI / segs;
      const cm = Math.cos(thM), sm = Math.sin(thM);
      const xb0 = xStart + (s / segs) * lead;
      const xb1 = xStart + ((s + 1) / segs) * lead;

      for (let j = 0; j < prof.length - 1; j++) {
        const a = prof[j], b = prof[j + 1];
        const rA0 = rRoot + a.h * hThread * f0;
        const rB0 = rRoot + b.h * hThread * f0;
        const rB1 = rRoot + b.h * hThread * f1;
        const rA1 = rRoot + a.h * hThread * f1;
        const q0 = wPt(xb0 + a.t * lead, rA0, s);
        const q1 = wPt(xb0 + b.t * lead, rB0, s);
        const q2 = wPt(xb1 + b.t * lead, rB1, s + 1);
        const q3 = wPt(xb1 + a.t * lead, rA1, s + 1);
        const rMid = (rA0 + rB0 + rB1 + rA1) * 0.25;
        const du = (b.t - a.t) * lead;
        const dr = ((b.h - a.h) * hThread) * (f0 + f1) * 0.5;
        const tTh = { x: cPitch, y: -rMid * sm, z: rMid * cm };
        const tPr = { x: du, y: dr * cm, z: dr * sm };
        let out = vCross(tTh, tPr);
        if (vDot(out, { x: 0, y: cm, z: sm }) < 0) {
          out = { x: -out.x, y: -out.y, z: -out.z };
        }
        const isRaised = (f0 > 0.08 || f1 > 0.08) && (a.h > 0 || b.h > 0);
        addOriented([q0, q1, q2, q3], out, isRaised ? threadRgb : coreRgb);
      }
    }

    // 2. End-fillers closing slanted helical boundaries cleanly to flat circles at xStart & xEnd
    for (let s = 0; s < segs; s++) {
      const u0 = s / segs, u1 = (s + 1) / segs;
      const v0 = 1 - u0, v1 = 1 - u1;
      const thM = angAt(s) + Math.PI / segs;
      const out = { x: 0, y: Math.cos(thM), z: Math.sin(thM) };
      for (let j = 0; j < prof.length - 1; j++) {
        const tA = prof[j].t, tB = prof[j + 1].t;
        const xL0a = xStart + tA * u0 * lead, xL0b = xStart + tB * u0 * lead;
        const xL1a = xStart + tA * u1 * lead, xL1b = xStart + tB * u1 * lead;
        if (s === 0) {
          addOriented([wPt(xStart, rRoot, s), wPt(xL1b, rRoot, s + 1), wPt(xL1a, rRoot, s + 1)], out, coreRgb);
        } else {
          addOriented([wPt(xL0a, rRoot, s), wPt(xL0b, rRoot, s), wPt(xL1b, rRoot, s + 1), wPt(xL1a, rRoot, s + 1)], out, coreRgb);
        }
        const xR0a = xEnd - (1 - tA) * v0 * lead, xR0b = xEnd - (1 - tB) * v0 * lead;
        const xR1a = xEnd - (1 - tA) * v1 * lead, xR1b = xEnd - (1 - tB) * v1 * lead;
        if (s === segs - 1) {
          addOriented([wPt(xR0a, rRoot, s), wPt(xR0b, rRoot, s), wPt(xEnd, rRoot, s + 1)], out, coreRgb);
        } else {
          addOriented([wPt(xR0a, rRoot, s), wPt(xR0b, rRoot, s), wPt(xR1b, rRoot, s + 1), wPt(xR1a, rRoot, s + 1)], out, coreRgb);
        }
      }
    }

    // 3. Shoulders, annular end caps, and EXTERNAL-ONLY shaft stubs (zero interior shaft!)
    const xLM = (xLSh + xLCap) * 0.5;
    const xRM = (xRCap + xRSh) * 0.5;
    const cLSh = { x: xLSh, y: 0, z: 0 };
    const cRSh = { x: xRSh, y: 0, z: 0 };
    for (let s = 0; s < segs; s++) {
      const thM = angAt(s) + Math.PI / segs;
      const out = { x: 0, y: Math.cos(thM), z: Math.sin(thM) };
      addOriented([wPt(xLCap, rRoot, s), wPt(xStart, rRoot, s), wPt(xStart, rRoot, s + 1), wPt(xLCap, rRoot, s + 1)], out, coreRgb);
      addOriented([wPt(xEnd, rRoot, s), wPt(xRCap, rRoot, s), wPt(xRCap, rRoot, s + 1), wPt(xEnd, rRoot, s + 1)], out, coreRgb);
      addOriented([wPt(xLCap, rShaft, s), wPt(xLCap, rRoot, s), wPt(xLCap, rRoot, s + 1), wPt(xLCap, rShaft, s + 1)], { x: -1, y: 0, z: 0 }, coreRgb);
      addOriented([wPt(xRCap, rShaft, s), wPt(xRCap, rRoot, s), wPt(xRCap, rRoot, s + 1), wPt(xRCap, rShaft, s + 1)], { x: 1, y: 0, z: 0 }, coreRgb);

      addOriented([wPt(xLSh, rShaft, s), wPt(xLM, rShaft, s), wPt(xLM, rShaft, s + 1), wPt(xLSh, rShaft, s + 1)], out, shaftRgb);
      addOriented([wPt(xLM, rShaft, s), wPt(xLCap, rShaft, s), wPt(xLCap, rShaft, s + 1), wPt(xLM, rShaft, s + 1)], out, shaftRgb);
      addOriented([wPt(xRCap, rShaft, s), wPt(xRM, rShaft, s), wPt(xRM, rShaft, s + 1), wPt(xRCap, rShaft, s + 1)], out, shaftRgb);
      addOriented([wPt(xRM, rShaft, s), wPt(xRSh, rShaft, s), wPt(xRSh, rShaft, s + 1), wPt(xRM, rShaft, s + 1)], out, shaftRgb);

      addOriented([cLSh, wPt(xLSh, rShaft, s + 1), wPt(xLSh, rShaft, s)], { x: -1, y: 0, z: 0 }, shaftRgb);
      addOriented([cRSh, wPt(xRSh, rShaft, s), wPt(xRSh, rShaft, s + 1)], { x: 1, y: 0, z: 0 }, shaftRgb);
    }

    return attachWormOvEdges(faces, 0.82, stats);
  }

  function buildWormOvWheelMesh(nStarts) {
    const faces = [];
    const z = WORM_OV_NG;
    const step = (Math.PI * 2) / z;
    const hBase = step * 0.29;
    const hTip  = step * 0.15;
    const zHalf = WORM_OV_FG * 0.5;
    const zSlices = 4;
    const rBore = 14.5;
    const lead = nStarts * WORM_OV_PX;
    const tanLam = lead / (Math.PI * 2 * WORM_OV_RW);
    const phaseOff = nStarts % 2 === 1 ? Math.PI / z : 0;
    const rThroat = WORM_OV_RW - WORM_OV_A;
    const tintRgb = [174, 234, 210];

    const liftAt = (zz) => {
      const clamped = Math.min(Math.abs(zz), rThroat * 0.82);
      return (rThroat - Math.sqrt(rThroat * rThroat - clamped * clamped)) * 0.65;
    };
    const twistAt = (zz) => (zz / WORM_OV_RG) * tanLam;
    const pt = (r, a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });
    const addPoly = (verts) => {
      const n = vNorm(vCross(vSub(verts[1], verts[0]), vSub(verts[2], verts[0])));
      faces.push({ verts, normal: n, tintRgb });
    };

    const twBack = twistAt(-zHalf);
    const twFront = twistAt(zHalf);
    const rRootEnd = WORM_OV_RG - WORM_OV_B + liftAt(zHalf) * 0.45;
    const rTipEnd  = WORM_OV_RG + WORM_OV_A + liftAt(zHalf);

    for (let i = 0; i < z; i++) {
      const a = Math.PI * 0.5 + phaseOff + i * step;
      const a0 = a - step * 0.5;
      const a1 = a - hBase;
      const a2 = a - hTip;
      const a3 = a + hTip;
      const a4 = a + hBase;
      const a5 = a + step * 0.5;

      const spans = [[a0, a1], [a1, a4], [a4, a5]];
      for (let s = 0; s < spans.length; s++) {
        const [sa, sb] = spans[s];
        addPoly([pt(rBore, sa + twFront, zHalf), pt(rRootEnd, sa + twFront, zHalf), pt(rRootEnd, sb + twFront, zHalf), pt(rBore, sb + twFront, zHalf)]);
        addPoly([pt(rBore, sb + twBack, -zHalf), pt(rRootEnd, sb + twBack, -zHalf), pt(rRootEnd, sa + twBack, -zHalf), pt(rBore, sa + twBack, -zHalf)]);
        addPoly([pt(rBore, sb + twBack, -zHalf), pt(rBore, sa + twBack, -zHalf), pt(rBore, sa + twFront, zHalf), pt(rBore, sb + twFront, zHalf)]);
      }

      addPoly([pt(rRootEnd, a1 + twFront, zHalf), pt(rTipEnd, a2 + twFront, zHalf), pt(rTipEnd, a3 + twFront, zHalf), pt(rRootEnd, a4 + twFront, zHalf)]);
      addPoly([pt(rRootEnd, a4 + twBack, -zHalf), pt(rTipEnd, a3 + twBack, -zHalf), pt(rTipEnd, a2 + twBack, -zHalf), pt(rRootEnd, a1 + twBack, -zHalf)]);

      for (let sl = 0; sl < zSlices; sl++) {
        const za = -zHalf + (sl / zSlices) * WORM_OV_FG;
        const zb = -zHalf + ((sl + 1) / zSlices) * WORM_OV_FG;
        const twA = twistAt(za), twB = twistAt(zb);
        const lA = liftAt(za), lB = liftAt(zb);
        const rFA = WORM_OV_RG - WORM_OV_B + lA * 0.45;
        const rAA = WORM_OV_RG + WORM_OV_A + lA;
        const rFB = WORM_OV_RG - WORM_OV_B + lB * 0.45;
        const rAB = WORM_OV_RG + WORM_OV_A + lB;

        const ringA = [[rFA, a0], [rFA, a1], [rAA, a2], [rAA, a3], [rFA, a4], [rFA, a5]];
        const ringB = [[rFB, a0], [rFB, a1], [rAB, a2], [rAB, a3], [rFB, a4], [rFB, a5]];
        for (let k = 0; k < ringA.length - 1; k++) {
          addPoly([
            pt(ringA[k][0],     ringA[k][1]     + twA, za),
            pt(ringA[k + 1][0], ringA[k + 1][1] + twA, za),
            pt(ringB[k + 1][0], ringB[k + 1][1] + twB, zb),
            pt(ringB[k][0],     ringB[k][1]     + twB, zb),
          ]);
        }
      }
    }
    return attachWormOvEdges(faces, 0.84);
  }

  // External-only wheel shaft stubs when assembled (prevents Z-bleed through hub); full shaft when exploded
  const WORM_OV_SH_BACK  = buildWormOvCylZ(14.0, -34, -WORM_OV_FG * 0.5, 20, 2, [212, 198, 246]);
  const WORM_OV_SH_FRONT = buildWormOvCylZ(14.0,  WORM_OV_FG * 0.5, 34,  20, 2, [212, 198, 246]);
  const WORM_OV_SH_FULL  = buildWormOvCylZ(14.0, -34, 34, 20, 6, [212, 198, 246]);

  function getCachedWormOvAssembly(nStarts) {
    const key = nStarts === 2 ? 2 : 1;
    if (wormOvCache.has(key)) return wormOvCache.get(key);
    const stats = {};
    const entry = {
      nStarts: key,
      screw: buildWormOvScrewMesh(key, stats),
      wheel: buildWormOvWheelMesh(key),
      stats,
    };
    wormOvCache.set(key, entry);
    return entry;
  }

  if (typeof window !== 'undefined') {
    window.__WORM_OV_STATS = {
      s1: getCachedWormOvAssembly(1).stats,
      s2: getCachedWormOvAssembly(2).stats,
    };
  }

  function renderWormOverview3D() {
    const isNarrow = viewW < 460;
    const div = (wormOvExploded ? 298 : 244) + (isNarrow ? 24 : 0);
    const sc = Math.min(viewW, viewH) / div;
    const proj = (p) => {
      const r = rotateOrtho(p, yaw3D, pitch3D);
      return { x: viewW * 0.5 + r.x * sc, y: viewH * 0.5 + 8 - r.y * sc, z: r.z };
    };

    const asm = getCachedWormOvAssembly(wormOvStarts);
    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const phaseRad = (animPhase * Math.PI) / 180;
    const thW = phaseRad * 2;
    const thG = (asm.nStarts / WORM_OV_NG) * thW;

    const expY = wormOvExploded ? 18 : 0;
    const expShaftZ = wormOvExploded ? -22 : 0;
    const yG = WORM_OV_YG - expY * 0.5;
    const yW = WORM_OV_YW + expY;

    const visible = [];

    const pushMeshRotZ = (mesh, rotZ, tx, ty, tz) => {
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

    const pushMeshRotX = (mesh, rotX, tx, ty, tz) => {
      const c = Math.cos(rotX), s = Math.sin(rotX);
      const n = mesh.length;
      const isFront = new Uint8Array(n);
      const nCams = new Array(n);
      for (let i = 0; i < n; i++) {
        const f = mesh[i];
        const nrLoc = { x: f.normal.x, y: f.normal.y * c - f.normal.z * s, z: f.normal.y * s + f.normal.z * c };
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
          const p = proj({ x: v.x + tx, y: v.y * c - v.z * s + ty, z: v.y * s + v.z * c + tz });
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

    if (wormOvExploded) {
      pushMeshRotZ(WORM_OV_SH_FULL, thG, 0, yG, expShaftZ);
    } else {
      pushMeshRotZ(WORM_OV_SH_BACK,  thG, 0, yG, 0);
      pushMeshRotZ(WORM_OV_SH_FRONT, thG, 0, yG, 0);
    }
    pushMeshRotZ(asm.wheel, thG, 0, yG, 0);
    pushMeshRotX(asm.screw, thW, 0, yW, 0);

    visible.sort((a, b) => a.avgZ - b.avgZ);

    const drawAxis3D = (pA, pB, col) => {
      const sA = proj(pA), sB = proj(pB);
      ctx3d.save();
      ctx3d.strokeStyle = col;
      ctx3d.globalAlpha = 0.50;
      ctx3d.lineWidth = 1.25;
      ctx3d.setLineDash([7, 4, 2, 4]);
      ctx3d.beginPath();
      ctx3d.moveTo(sA.x, sA.y);
      ctx3d.lineTo(sB.x, sB.y);
      ctx3d.stroke();
      ctx3d.restore();
    };
    drawAxis3D({ x: -94, y: yW, z: 0 }, { x: 94, y: yW, z: 0 }, COL.blue);
    drawAxis3D({ x: 0, y: yG, z: -56 + expShaftZ }, { x: 0, y: yG, z: 54 }, COL.emerald);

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
      ctx3d.lineWidth = 0.82;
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

    const zF = WORM_OV_FG * 0.5 + 0.6;
    ctx3d.save();
    ctx3d.strokeStyle = COL.emerald;
    ctx3d.lineWidth = 1.35;
    ctx3d.setLineDash([5, 3]);
    ctx3d.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const s = proj({ x: WORM_OV_RG * Math.cos(a), y: yG + WORM_OV_RG * Math.sin(a), z: zF });
      if (i === 0) ctx3d.moveTo(s.x, s.y);
      else ctx3d.lineTo(s.x, s.y);
    }
    ctx3d.stroke();
    ctx3d.restore();

    const pMesh = proj({ x: 0, y: yG + WORM_OV_RG, z: 0 });
    if (!wormOvExploded) {
      drawDot(ctx3d, pMesh.x, pMesh.y, COL.orange, 4.4);
    }

    const vr = WORM_OV_NG / asm.nStarts;
    const lamDeg = (Math.atan((asm.nStarts * WORM_OV_PX) / (Math.PI * 2 * WORM_OV_RW)) * 180) / Math.PI;
    const hud = viewW < 640
      ? `3D Worm \u00B7 VR = ${vr}:1`
      : `3D Worm Drive \u00B7 Nw = ${asm.nStarts} : Ng = ${WORM_OV_NG} \u00B7 VR = ${vr}:1 \u00B7 \u03BB = ${lamDeg.toFixed(1)}\u00B0`;
    drawLabelPill(ctx3d, 12, 18, hud, COL.ink, 'left', '#FFFFFF');

    if (typeof showLabels !== 'undefined' && !showLabels) return;

    const pWormLbl = proj({ x: -72, y: yW + WORM_OV_RW + 4, z: 0 });
    const pGearLbl = proj({ x: WORM_OV_RG + 10, y: yG - 14, z: 0 });
    drawLabelPill(ctx3d, pWormLbl.x - 6, Math.max(42, pWormLbl.y - 10), `Worm (Nw = ${asm.nStarts} \u00B7 X-Axis)`, COL.blue, 'right', COL.blueTint);
    drawLabelPill(ctx3d, pGearLbl.x + 8, Math.min(viewH - 24, pGearLbl.y + 8), `Worm Wheel (Ng = ${WORM_OV_NG} \u00B7 Z-Axis)`, COL.emerald, 'left', COL.emeraldTint);
  }
  /* === WORM_OV3D_ENGINE_END === */

  function renderWorm3D(part) {
    /* === WORM_OV3D_DISPATCH === */ if (!part) { renderWormOverview3D(); return; }
    /* WORM_OVERVIEW_3D */ const isOverview3D = !part; if (!part) part = { id: '__overview3d__', color: COL.blue };
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'rubbingVelocity' });
    const isSlicedThroat = THROAT_IDS.includes(part.id);
    const isGearOnly = part.id === 'gearFaceWidth' || part.id === 'envelopingThroat';
    const isNpaPrism = (part.id === 'leadAngle' || part.id === 'helixAngle' || part.id === 'normalPressureAngle' || part.id === 'pitchPlaneForce' || part.id === 'normalForce' || part.id === 'wormRadialForce' || part.id === 'wormTangentialForce' || part.id === 'gearTangentialForce') || part.id === 'axialPressureAngle';
    wormOrthoDiv = isNpaPrism ? (viewW < 460 ? 226 : 206) : 292;
    wormOrthoOffY = isNpaPrism ? 18 : 8;
    const solids = isSlicedThroat
      ? [SLICE_WHEEL_SOLID, SLICE_WORM_SOLID]
      : isGearOnly
      ? [GEAR_ONLY_SOLID]
      : [ASM_GEAR_SOLID, ASM_WORM_SOLID];
    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const visible = [];

    for (let si = 0; si < solids.length; si++) {
      const faces = solids[si].faces;
      const isFront = new Uint8Array(faces.length);
      const nRots = new Array(faces.length);

      for (let i = 0; i < faces.length; i++) {
        const nr = rotateOrtho(faces[i].normal, yaw3D, pitch3D);
        nRots[i] = nr;
        if (nr.z > 1e-4) isFront[i] = 1;
      }

      for (let i = 0; i < faces.length; i++) {
        if (!isFront[i]) continue;
        const f = faces[i];
        const proj = f.verts.map(projectOrtho);
        let zSum = 0;
        for (let k = 0; k < proj.length; k++) zSum += proj[k].z;
        const avgZ = zSum / proj.length;

        const ndl = Math.max(0, vDot(nRots[i], keyLight));
        const isSliceWorm = f.tag.startsWith('sliceWorm');
        const isWorm = f.tag.startsWith('worm') || isSliceWorm;
        const baseLow = isWorm ? 204 : 218;
        const baseHigh = isWorm ? 245 : 253;
        const gray = Math.round(baseLow + (baseHigh - baseLow) * (0.35 + 0.65 * ndl));

        let fill = `rgb(${gray}, ${gray}, ${gray})`;
        let faceAlpha = 1.0;
        let edgeColor = COL.inkSoft;
        let edgeWidth = 1.05;

        if (isSliceWorm) {
          faceAlpha = 0.24;
          edgeColor = 'rgba(38, 38, 38, 0.55)';
          edgeWidth = 0.85;
        } else if (isSlicedThroat) {
          if (f.tag === 'sliceCut') {
            fill = '#ECECF1';
          } else if (f.tag === 'sliceThroat') {
            fill = part.id === 'throatDia' ? '#FCF1F1' : part.id === 'gearOutsideDia' ? '#FBF3EC' : '#F0EFFB';
            edgeColor = 'rgba(38, 38, 38, 0.42)';
            edgeWidth = 0.85;
          } else if (f.tag === 'sliceTooth' || f.tag === 'sliceToothSide') {
            const softGray = Math.round(230 + (252 - 230) * (0.35 + 0.65 * ndl));
            fill = `rgb(${softGray}, ${softGray}, ${softGray})`;
            edgeColor = 'rgba(38, 38, 38, 0.34)';
            edgeWidth = 0.8;
          }
        } else if (part.id === 'envelopingThroat' && f.tag === 'gearThroat') {
          fill = '#E6E6FA';
        } else if (part.id === 'gearFaceWidth' && (f.tag === 'gearThroat' || f.tag === 'gearFlank')) {
          fill = '#E4ECFA';
        }

        const edges = new Array(proj.length);
        const isSil = new Array(proj.length);
        for (let e = 0; e < proj.length; e++) {
          const opp = f.adj[e];
          const sil = opp >= 0 && !isFront[opp];
          isSil[e] = sil;
          edges[e] = f.creases[e] || sil;
        }

        visible.push({ proj, avgZ, fill, faceAlpha, edgeColor, edgeWidth, edges, isSil, tag: f.tag });
      }
    }

    visible.sort((a, b) => a.avgZ - b.avgZ);

    for (let i = 0; i < visible.length; i++) {
      const f = visible[i];
      const pts = f.proj;
      ctx3d.save();
      ctx3d.globalAlpha = isNpaPrism ? 0.22 : f.faceAlpha;

      ctx3d.beginPath();
      ctx3d.moveTo(pts[0].x, pts[0].y);
      for (let k = 1; k < pts.length; k++) ctx3d.lineTo(pts[k].x, pts[k].y);
      ctx3d.closePath();

      ctx3d.fillStyle = f.fill;
      ctx3d.fill();
      ctx3d.strokeStyle = f.fill;
      ctx3d.lineWidth = 0.55;
      ctx3d.stroke();

      for (let e = 0; e < pts.length; e++) {
        if (!f.edges[e]) continue;
        const pA = pts[e], pB = pts[(e + 1) % pts.length];
        ctx3d.strokeStyle = f.isSil[e] && !f.tag.startsWith('sliceWorm') ? COL.inkSoft : f.edgeColor;
        ctx3d.lineWidth = f.isSil[e] && !f.tag.startsWith('sliceWorm') ? 1.05 : f.edgeWidth;
        ctx3d.beginPath();
        ctx3d.moveTo(pA.x, pA.y);
        ctx3d.lineTo(pB.x, pB.y);
        ctx3d.stroke();
      }
      ctx3d.restore();
    }

    // -------------------------------------------------------------------------
    // A. SLICED 3D THROAT VIEWS (throatDia, gearOutsideDia, throatRadius)
    // -------------------------------------------------------------------------
    if (isSlicedThroat) {
      const rThroatBase = R_SLICE_G + A_SLICE; // 70.6
      const rimLift = R_SLICE_T - Math.sqrt(Math.max(1, R_SLICE_T * R_SLICE_T - F_SLICE_HALF * F_SLICE_HALF));
      const rOuterRim = rThroatBase + rimLift;
      const yWormAxis = Y_SLICE_WORM;
      const dAngEdge = Math.asin(Math.max(-0.92, Math.min(0.92, F_SLICE_HALF / R_SLICE_T))) / NG_SLICE;

      // Gear shaft axis (Z) & Worm shaft axis (X)
      const gAx1 = projectOrtho({ x: 0, y: Y_SLICE_CENTER, z: -38 });
      const gAx2 = projectOrtho({ x: 0, y: Y_SLICE_CENTER, z: 38 });
      const wAx1 = projectOrtho({ x: -78, y: yWormAxis, z: 0 });
      const wAx2 = projectOrtho({ x: 78,  y: yWormAxis, z: 0 });

      ctx3d.save();
      ctx3d.strokeStyle = COL.gray500;
      ctx3d.lineWidth = 1.1;
      ctx3d.setLineDash([7, 4, 2, 4]);
      ctx3d.beginPath();
      ctx3d.moveTo(gAx1.x, gAx1.y); ctx3d.lineTo(gAx2.x, gAx2.y);
      ctx3d.moveTo(wAx1.x, wAx1.y); ctx3d.lineTo(wAx2.x, wAx2.y);
      ctx3d.stroke();

      // Highlight top & bottom concave saddle cut arcs right on the tooth crest cutaway
      ctx3d.setLineDash([]);
      ctx3d.strokeStyle = part.color;
      ctx3d.lineWidth = 2.6;
      [Math.PI / 2, -Math.PI / 2].forEach((aBase) => {
        ctx3d.beginPath();
        for (let s = 0; s <= 18; s++) {
          const z = -F_SLICE_HALF + (s / 18) * (F_SLICE_HALF * 2);
          const r = rThroatBase + (R_SLICE_T - Math.sqrt(Math.max(1, R_SLICE_T * R_SLICE_T - z * z)));
          const a = aBase + Math.asin(Math.max(-0.92, Math.min(0.92, z / R_SLICE_T))) / NG_SLICE;
          const p = projectOrtho({ x: r * Math.cos(a), y: r * Math.sin(a) + Y_SLICE_CENTER, z });
          if (s === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
        }
        ctx3d.stroke();
      });
      ctx3d.restore();

      if (part.id === 'throatDia') {
        const pTop = projectOrtho({ x: 0, y: Y_SLICE_CENTER + rThroatBase, z: 0 });
        const pBot = projectOrtho({ x: 0, y: Y_SLICE_CENTER - rThroatBase, z: 0 });
        const dTop = projectOrtho({ x: -34, y: Y_SLICE_CENTER + rThroatBase, z: 0 });
        const dBot = projectOrtho({ x: -34, y: Y_SLICE_CENTER - rThroatBase, z: 0 });
        ctx3d.save();
        ctx3d.strokeStyle = COL.orange;
        ctx3d.lineWidth = 1.25;
        ctx3d.setLineDash([4, 3]);
        ctx3d.beginPath();
        ctx3d.moveTo(pTop.x, pTop.y); ctx3d.lineTo(dTop.x, dTop.y);
        ctx3d.moveTo(pBot.x, pBot.y); ctx3d.lineTo(dBot.x, dBot.y);
        ctx3d.stroke();
        ctx3d.restore();
        drawVector(ctx3d, dTop.x, dTop.y, dBot.x, dBot.y, COL.orange, 2.5, true);
        drawDot(ctx3d, pTop.x, pTop.y, COL.orange, 4.6);
        drawDot(ctx3d, pBot.x, pBot.y, COL.orange, 4.6);
        drawLabelPill(ctx3d, dTop.x - 10, (dTop.y + dBot.y) * 0.5, 'Dt \u00B7 Throat Dia.', COL.orange, 'right', COL.orangeTint);
        return;
      }

      if (part.id === 'gearOutsideDia') {
        const aTop = Math.PI / 2 + dAngEdge;
        const aBot = -Math.PI / 2 + dAngEdge;
        const pTop = projectOrtho({ x: rOuterRim * Math.cos(aTop), y: rOuterRim * Math.sin(aTop) + Y_SLICE_CENTER, z: F_SLICE_HALF });
        const pBot = projectOrtho({ x: rOuterRim * Math.cos(aBot), y: rOuterRim * Math.sin(aBot) + Y_SLICE_CENTER, z: F_SLICE_HALF });
        const dTop = projectOrtho({ x: -34, y: Y_SLICE_CENTER + rOuterRim, z: F_SLICE_HALF });
        const dBot = projectOrtho({ x: -34, y: Y_SLICE_CENTER - rOuterRim, z: F_SLICE_HALF });
        ctx3d.save();
        ctx3d.strokeStyle = COL.amber;
        ctx3d.lineWidth = 1.25;
        ctx3d.setLineDash([4, 3]);
        ctx3d.beginPath();
        ctx3d.moveTo(pTop.x, pTop.y); ctx3d.lineTo(dTop.x, dTop.y);
        ctx3d.moveTo(pBot.x, pBot.y); ctx3d.lineTo(dBot.x, dBot.y);
        ctx3d.stroke();
        ctx3d.restore();
        drawVector(ctx3d, dTop.x, dTop.y, dBot.x, dBot.y, COL.amber, 2.5, true);
        drawDot(ctx3d, pTop.x, pTop.y, COL.amber, 4.6);
        drawDot(ctx3d, pBot.x, pBot.y, COL.amber, 4.6);
        drawLabelPill(ctx3d, dTop.x - 10, (dTop.y + dBot.y) * 0.5, 'Dog \u00B7 Outside Dia.', COL.amber, 'right', COL.amberTint);
        return;
      }

      // throatRadius on Sliced 3D Wheel
      ctx3d.save();
      ctx3d.strokeStyle = COL.violet;
      ctx3d.globalAlpha = 0.5;
      ctx3d.lineWidth = 1.25;
      ctx3d.setLineDash([4, 4]);
      ctx3d.beginPath();
      for (let s = 0; s <= 24; s++) {
        const th = (s / 24) * Math.PI * 2;
        const p = projectOrtho({ x: 0, y: yWormAxis + R_SLICE_T * Math.cos(th), z: R_SLICE_T * Math.sin(th) });
        if (s === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
      }
      ctx3d.stroke();
      ctx3d.restore();

      const O_w = { x: 0, y: yWormAxis, z: 0 };
      const P_arc = { x: 0, y: yWormAxis - R_SLICE_T * Math.cos(0.55), z: R_SLICE_T * Math.sin(0.55) };
      const sOw = projectOrtho(O_w);
      const sArc = projectOrtho(P_arc);
      draw3DArrow(O_w, P_arc, COL.violet, 2.8);
      drawDot(ctx3d, sOw.x, sOw.y, COL.ink, 4.6);
      drawDot(ctx3d, sArc.x, sArc.y, COL.violet, 4.8);
      drawLabelPill(ctx3d, sOw.x + 14, sOw.y - 16, 'Ow \u00B7 Worm Shaft Axis', COL.blue, 'left', COL.blueTint);
      drawLabelPill(ctx3d, sArc.x - 14, sArc.y + 10, 'Rt \u00B7 Throat Radius', COL.violet, 'right', COL.violetTint);
      return;
    }

    // -------------------------------------------------------------------------
    // B. NORMAL PRESSURE ANGLE 3D RECTANGULAR PRISM ON FADED WORM GEAR
    // -------------------------------------------------------------------------
    if (isNpaPrism) {
      const isAxialFocus = part.id === 'axialPressureAngle';
          // Clean Zoomed 3D Worm Force Prism (Focus/Fade + Solid Closed Right Triangles + Outward Pills)
    const pPhiXRad = (wormAxialPhiDeg * Math.PI) / 180;
    const pLamRad = (wormLeadDeg * Math.PI) / 180;
    const pPhiNRad = Math.atan(Math.tan(pPhiXRad) * Math.cos(pLamRad));
    const pPhiNDeg = (pPhiNRad * 180) / Math.PI;

    const pLx = 92;
    const pLr = Math.max(24, Math.min(68, pLx * Math.tan(pPhiXRad)));
    const pLt = Math.max(18, Math.min(72, pLx * Math.tan(pLamRad)));

    const pBaseO = { x: -34, y: Y_WORM_ASM - RW_3D + 16, z: -12 };
    const pO   = { x: pBaseO.x,       y: pBaseO.y,       z: pBaseO.z };
    const pPx  = { x: pO.x + pLx,     y: pO.y,           z: pO.z };
    const pPt  = { x: pO.x,           y: pO.y,           z: pO.z + pLt };
    const pPp  = { x: pO.x + pLx,     y: pO.y,           z: pO.z + pLt };
    const pPr  = { x: pO.x,           y: pO.y - pLr,     z: pO.z };
    const pPxr = { x: pO.x + pLx,     y: pO.y - pLr,     z: pO.z };
    const pPtr = { x: pO.x,           y: pO.y - pLr,     z: pO.z + pLt };
    const pPn  = { x: pO.x + pLx,     y: pO.y - pLr,     z: pO.z + pLt };

        if (part && (part.id === 'leadAngle' || part.id === 'helixAngle')) {
      const isHelix = part.id === 'helixAngle';
      const lamD = wormLeadDeg;
      const psiWD = 90 - lamD;
      const pL = 94;
      const uXNeg = { x: -1, y: 0, z: 0 };
      const uZPos = { x: 0, y: 0, z: 1 }, uZNeg = { x: 0, y: 0, z: -1 };
      const uTh   = { x: -Math.sin(pLamRad), y: 0, z:  Math.cos(pLamRad) };
      const uThOp = { x:  Math.sin(pLamRad), y: 0, z: -Math.cos(pLamRad) };

      const pWormL = { x: pO.x - pL * 0.96, y: pO.y, z: pO.z };
      const pWormR = { x: pO.x + pL * 0.80, y: pO.y, z: pO.z };
      const pGearD = { x: pO.x, y: pO.y, z: pO.z + pL * 0.96 };
      const pGearU = { x: pO.x, y: pO.y, z: pO.z - pL * 0.96 };
      const pThD   = { x: pO.x + uTh.x * pL,   y: pO.y, z: pO.z + uTh.z * pL };
      const pThU   = { x: pO.x + uThOp.x * pL, y: pO.y, z: pO.z + uThOp.z * pL };

      const sO3 = projectOrtho(pO);
      const drawAngVec = (a, b, col, lw, dashed = false) => { draw3DArrow(a, b, col, lw, dashed); };

      const drawReadoutStrip = (items) => {
        ctx3d.save();
        const fs = viewW < 460 ? 10 : 11;
        ctx3d.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
        const sep = '   \u00B7   ';
        const tw = ctx3d.measureText(items.map((it) => it.text).join(sep)).width;
        const padX = 10, boxH = fs + 12, bx = 12, by = viewH - boxH - 10;
        ctx3d.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx3d.strokeStyle = '#D4D4D8';
        ctx3d.lineWidth = 1.1;
        ctx3d.beginPath(); ctx3d.rect(bx, by, tw + padX * 2, boxH); ctx3d.fill(); ctx3d.stroke();
        let curX = bx + padX;
        const midY = by + boxH * 0.5 + 0.5;
        ctx3d.textAlign = 'left'; ctx3d.textBaseline = 'middle';
        items.forEach((it, idx) => {
          ctx3d.fillStyle = it.col; ctx3d.fillText(it.text, curX, midY);
          curX += ctx3d.measureText(it.text).width;
          if (idx < items.length - 1) {
            ctx3d.fillStyle = '#A1A1AA'; ctx3d.fillText(sep, curX, midY);
            curX += ctx3d.measureText(sep).width;
          }
        });
        ctx3d.restore();
      };

      const placed = [];
      const placePill = (prefX, prefY, text, col, bg, anchorPt) => {
        if (typeof showLabels !== 'undefined' && !showLabels) return;
        ctx3d.save();
        const fs = viewW < 460 ? 10.5 : 11.5;
        ctx3d.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
        const pw = ctx3d.measureText(text).width + 14;
        const ph = fs + 10;
        const pad = 8, topSafe = 40, botSafe = viewH - 38;
        const minX = pad + pw * 0.5, maxX = Math.max(minX, viewW - pad - pw * 0.5);
        const minY = topSafe + ph * 0.5, maxY = Math.max(minY, botSafe - ph * 0.5);
        const clampX = (x) => Math.max(minX, Math.min(maxX, x));
        const clampY = (y) => Math.max(minY, Math.min(maxY, y));
        const isFree = (x, y) => {
          const x0 = x - pw * 0.5, y0 = y - ph * 0.5;
          for (let i = 0; i < placed.length; i++) {
            const b = placed[i];
            if (x0 < b.x + b.w + 4 && x0 + pw + 4 > b.x && y0 < b.y + b.h + 4 && y0 + ph + 4 > b.y) return false;
          }
          return true;
        };
        const bx = clampX(prefX), by = clampY(prefY);
        let cx = bx, cy = by;
        if (!isFree(bx, by)) {
          const stepY = ph + 5, stepX = Math.max(24, pw * 0.45);
          let best = null, bestD2 = Infinity;
          for (let ix = -4; ix <= 4; ix++) {
            for (let iy = -10; iy <= 10; iy++) {
              if (ix === 0 && iy === 0) continue;
              const tx = clampX(bx + ix * stepX), ty = clampY(by + iy * stepY);
              if (!isFree(tx, ty)) continue;
              const d2 = (tx - prefX) * (tx - prefX) * 1.2 + (ty - prefY) * (ty - prefY);
              if (d2 < bestD2) { bestD2 = d2; best = { x: tx, y: ty }; }
            }
          }
          if (!best) {
            for (let ty = minY; ty <= maxY; ty += ph + 4) {
              for (let tx = minX; tx <= maxX; tx += 22) {
                if (!isFree(tx, ty)) continue;
                const d2 = (tx - prefX) * (tx - prefX) + (ty - prefY) * (ty - prefY);
                if (d2 < bestD2) { bestD2 = d2; best = { x: tx, y: ty }; }
              }
            }
          }
          if (best) { cx = best.x; cy = best.y; }
        }
        placed.push({ x: cx - pw * 0.5, y: cy - ph * 0.5, w: pw, h: ph, text });
        ctx3d.restore();
        drawLabelPill(ctx3d, cx, cy, text, col, 'center', bg, anchorPt);
      };

      const pushRad = (pt, dist, fx, fy) => {
        const dx = pt.x - sO3.x, dy = pt.y - sO3.y;
        const m = Math.hypot(dx, dy);
        const ux = m > 4 ? dx / m : fx;
        const uy = m > 4 ? dy / m : fy;
        return { x: pt.x + ux * (dist + 32), y: pt.y + uy * (dist + 16) };
      };

      if (!isHelix) {
        ctx3d.save(); ctx3d.globalAlpha = 0.42;
        drawAngVec(pO, pWormL, '#71717A', 1.4, true);
        drawAngVec(pO, pWormR, '#71717A', 1.2, true);
        draw3DRightAngle(pO, uXNeg, uZNeg, 11, '#71717A');
        ctx3d.restore();

        drawAngVec(pO, pGearD, COL.emerald, 2.6, false);
        drawAngVec(pO, pGearU, COL.emerald, 1.4, true);
        drawAngVec(pThU, pThD, COL.ink, 3.4, false);

        const sLamArc = draw3DAngleSector(pO, uZPos, uTh, 64, COL.emerald, 'rgba(15, 118, 110, 0.28)');
        drawDot(ctx3d, sO3.x, sO3.y, COL.ink, 5.0);

        const sTr = projectOrtho(pGearD), sTh = projectOrtho(pThU), sWA = projectOrtho(pWormL);
        const oLam = pushRad(sLamArc, 26, -0.3, 1);
        const oTh  = pushRad(sTh, 16, 0.6, -0.8);
        placePill(oLam.x, oLam.y, '\u03B8L', COL.emerald, COL.emeraldTint, sLamArc);
        placePill(oTh.x,  oTh.y,  'Thread', COL.ink, '#FFFFFF', sTh);
        if (viewW >= 440) {
          const oTr = pushRad(sTr, 18, 0.3, 1), oWA = pushRad(sWA, 16, -1, 0);
          placePill(oTr.x, oTr.y, 'Transverse Plane', COL.emerald, COL.emeraldTint, sTr);
          placePill(oWA.x, oWA.y, 'Worm Axis', '#52525B', '#FFFFFF', sWA);
        }
        drawReadoutStrip([
          { text: `\u03B8L = ${lamD.toFixed(1)}\u00B0`, col: COL.emerald },
          { text: `\u03B8hg = \u03B8L = ${lamD.toFixed(1)}\u00B0`, col: COL.orange },
        ]);
      } else {
        draw3DRightAngle(pO, uXNeg, uZNeg, 13, COL.ink);
        drawAngVec(pO, pWormL, COL.blue, 2.8, false);
        drawAngVec(pO, pWormR, COL.blue, 1.2, true);
        drawAngVec(pO, pGearU, COL.orange, 2.8, false);
        drawAngVec(pO, pGearD, COL.orange, 1.2, true);
        drawAngVec(pThU, pThD, COL.ink, 3.4, false);

        const sPsiW = draw3DAngleSector(pO, uXNeg, uTh,   48, COL.blue,   'rgba(29, 78, 216, 0.24)');
        const sPsiG = draw3DAngleSector(pO, uZNeg, uThOp, 60, COL.orange, 'rgba(194, 65, 12, 0.26)');
        drawDot(ctx3d, sO3.x, sO3.y, COL.ink, 5.0);

        const sWA = projectOrtho(pWormL), sGA = projectOrtho(pGearU), sTh = projectOrtho(pThD);
        const oPsiW = pushRad(sPsiW, 24, -0.8, 0.6);
        const oPsiG = pushRad(sPsiG, 24, 0.5, -0.8);
        const oTh   = pushRad(sTh, 16, -0.3, 1);

        placePill(oPsiW.x, oPsiW.y, '\u03B8hw', COL.blue, COL.blueTint, sPsiW);
        placePill(oPsiG.x, oPsiG.y, '\u03B8hg', COL.orange, COL.orangeTint, sPsiG);
        placePill(oTh.x,   oTh.y,   'Thread', COL.ink, '#FFFFFF', sTh);
        if (viewW >= 440) {
          const oWA = pushRad(sWA, 18, -1, 0), oGA = pushRad(sGA, 18, 0, -1);
          placePill(oWA.x, oWA.y, 'Worm Axis', COL.blue, COL.blueTint, sWA);
          placePill(oGA.x, oGA.y, 'Gear Axis', COL.orange, COL.orangeTint, sGA);
        }
        drawReadoutStrip([
          { text: `\u03B8hw = ${psiWD.toFixed(1)}\u00B0`, col: COL.blue },
          { text: `\u03B8hg = \u03B8L = ${lamD.toFixed(1)}\u00B0`, col: COL.orange },
          { text: '\u03B8s = 90\u00B0', col: '#52525B' },
        ]);
      }

      if (typeof window !== 'undefined') window._wormAnglePills = placed;
      return;
    }
    const sPO = projectOrtho(pO), sPPx = projectOrtho(pPx), sPPt = projectOrtho(pPt), sPPp = projectOrtho(pPp);
    const sPPr = projectOrtho(pPr), sPPxr = projectOrtho(pPxr), sPPtr = projectOrtho(pPtr), sPPn = projectOrtho(pPn);
    const sPCtr = projectOrtho({ x: pO.x + pLx * 0.5, y: pO.y - pLr * 0.5, z: pO.z + pLt * 0.5 });

    const pId = part ? part.id : '';
    const WORM_PRISM_FOCUS = {
      normalForce:         { Wx: 0.78, Wt: 0.78, Wp: 0.80, Wr: 0.90, Wxr: 0.20, Wn: 1.00, lam: 0.45, phix: 0.20, phin: 0.90 },
      pitchPlaneForce:     { Wx: 0.90, Wt: 0.90, Wp: 1.00, Wr: 0.42, Wxr: 0.20, Wn: 0.65, lam: 1.00, phix: 0.20, phin: 0.65 },
      normalPressureAngle: { Wx: 0.42, Wt: 0.25, Wp: 1.00, Wr: 1.00, Wxr: 0.35, Wn: 1.00, lam: 0.45, phix: 0.42, phin: 1.00 },
      axialPressureAngle:  { Wx: 1.00, Wt: 0.22, Wp: 0.28, Wr: 1.00, Wxr: 1.00, Wn: 0.28, lam: 0.22, phix: 1.00, phin: 0.22 },
      wormTangentialForce: { Wx: 0.68, Wt: 1.00, Wp: 0.85, Wr: 0.25, Wxr: 0.20, Wn: 0.38, lam: 0.95, phix: 0.20, phin: 0.20 },
      gearTangentialForce: { Wx: 1.00, Wt: 0.68, Wp: 0.85, Wr: 0.25, Wxr: 0.25, Wn: 0.38, lam: 0.95, phix: 0.22, phin: 0.20 },
      wormRadialForce:     { Wx: 0.38, Wt: 0.28, Wp: 0.72, Wr: 1.00, Wxr: 0.42, Wn: 1.00, lam: 0.28, phix: 0.35, phin: 0.90 },
    };
    const wF = WORM_PRISM_FOCUS[pId] || { Wx: 0.72, Wt: 0.72, Wp: 0.55, Wr: 0.72, Wxr: 0.35, Wn: 1.00, lam: 0.45, phix: 0.45, phin: 0.75 };

    const fillPrismTri = (a, b, c, color) => {
      ctx3d.save();
      ctx3d.beginPath();
      ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y); ctx3d.lineTo(c.x, c.y);
      ctx3d.closePath();
      ctx3d.fillStyle = color;
      ctx3d.fill();
      ctx3d.restore();
    };

    if (wF.lam > 0.35)  fillPrismTri(sPO, sPPx, sPPp,  wF.lam > 0.7  ? 'rgba(15, 118, 110, 0.16)' : 'rgba(15, 118, 110, 0.08)');
    if (wF.phix > 0.35) fillPrismTri(sPO, sPPx, sPPxr, wF.phix > 0.7 ? 'rgba(29, 78, 216, 0.16)'  : 'rgba(29, 78, 216, 0.07)');
    if (wF.phin > 0.5)  fillPrismTri(sPO, sPPp, sPPn,  'rgba(185, 28, 28, 0.15)');

    const pBoxEdges = [
      [sPO, sPPx], [sPO, sPPt], [sPPx, sPPp], [sPPt, sPPp],
      [sPPr, sPPxr], [sPPr, sPPtr], [sPPxr, sPPn], [sPPtr, sPPn],
      [sPO, sPPr], [sPPx, sPPxr], [sPPt, sPPtr], [sPPp, sPPn],
    ];
    ctx3d.save();
    ctx3d.strokeStyle = 'rgba(74, 74, 82, 0.38)';
    ctx3d.lineWidth = 1.0;
    ctx3d.setLineDash([4.5, 3]);
    pBoxEdges.forEach(([a, b]) => {
      ctx3d.beginPath(); ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y); ctx3d.stroke();
    });
    ctx3d.restore();

    const pSq = Math.min(9.5, pLr * 0.32, pLt * 0.42);
    if (wF.lam > 0.3) {
      ctx3d.save(); ctx3d.globalAlpha = Math.max(0.35, wF.lam);
      draw3DRightAngle(pPx, { x: -1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, pSq, COL.emerald);
      ctx3d.restore();
    }
    if (wF.phix > 0.3) {
      ctx3d.save(); ctx3d.globalAlpha = Math.max(0.35, wF.phix);
      draw3DRightAngle(pPx, { x: -1, y: 0, z: 0 }, { x: 0, y: -1, z: 0 }, pSq, COL.blue);
      ctx3d.restore();
    }
    if (wF.phin > 0.4) {
      ctx3d.save(); ctx3d.globalAlpha = Math.max(0.45, wF.phin);
      draw3DRightAngle(pPp, { x: -pLx, y: 0, z: -pLt }, { x: 0, y: -1, z: 0 }, pSq, COL.orange);
      ctx3d.restore();
    }

    let pLamMid = sPO, pPhixMid = sPO, pPhinMid = sPO;
    if (wF.lam > 0.25) {
      ctx3d.save(); ctx3d.globalAlpha = wF.lam;
      pLamMid = draw3DAngleSector(pO, { x: pLx, y: 0, z: 0 }, { x: pLx, y: 0, z: pLt }, 34, COL.emerald, 'rgba(15, 118, 110, 0.22)');
      ctx3d.restore();
    }
    if (wF.phix > 0.25) {
      ctx3d.save(); ctx3d.globalAlpha = wF.phix;
      pPhixMid = draw3DAngleSector(pO, { x: pLx, y: 0, z: 0 }, { x: pLx, y: -pLr, z: 0 }, 42, COL.blue, 'rgba(29, 78, 216, 0.20)');
      ctx3d.restore();
    }
    if (wF.phin > 0.25) {
      ctx3d.save(); ctx3d.globalAlpha = wF.phin;
      pPhinMid = draw3DAngleSector(pO, { x: pLx, y: 0, z: pLt }, { x: pLx, y: -pLr, z: pLt }, 50, COL.orange, 'rgba(185, 28, 28, 0.24)');
      ctx3d.restore();
    }

    const drawWVec = (a, b, col, alpha, dashed = false) => {
      if (alpha <= 0.1) return;
      const lw = alpha > 0.85 ? 3.2 : 1.9;
      ctx3d.save();
      ctx3d.globalAlpha = alpha;
      draw3DArrow(a, b, col, lw, dashed);
      ctx3d.restore();
    };

    drawWVec(pO,  pPx,  COL.blue,    wF.Wx);
    drawWVec(pO,  pPt,  COL.violet,  wF.Wt);
    drawWVec(pO,  pPp,  COL.emerald, wF.Wp);
    if (pId === 'pitchPlaneForce' || pId === 'normalForce' || pId === 'wormTangentialForce' || pId === 'gearTangentialForce') drawWVec(pPx, pPp, COL.violet, (pId === 'pitchPlaneForce' || pId === 'wormTangentialForce') ? 0.92 : 0.72, true);
    drawWVec(pO,  pPxr, COL.blue,    wF.Wxr, pId !== 'axialPressureAngle');
    drawWVec(pO,  pPn,  (pId === 'normalForce' || pId === 'wormRadialForce') ? COL.violet : COL.orange,  wF.Wn);

    if (pId === 'normalPressureAngle' || pId === 'wormRadialForce' || pId === 'normalForce') {
      drawWVec(pPp, pPn, COL.orange, 1.00, false);
      drawWVec(pO,  pPr, COL.orange, 0.26, true);
    } else if (pId === 'normalForce') {
      const sWpMid = { x: (sPO.x + sPPp.x) * 0.5, y: (sPO.y + sPPp.y) * 0.5 };
      const sWrMid = { x: (sPPp.x + sPPn.x) * 0.5, y: (sPPp.y + sPPn.y) * 0.5 };
      const oWn = pushWOut(sPPn, 22, 0.7, 0.7);
      const oWp = pushWOut(sWpMid, 30, 0, -1);
      const oWr = { x: sWrMid.x + 26, y: sWrMid.y, align: 'left' };
      const oWx = pushWOut(sPPx, 22, 1, -0.5);
      const oPhin = { x: sPO.x - 16, y: sPO.y + 32, align: 'right' };
      drawLabelPill(ctx3d, oWn.x,   oWn.y + 8,  'Wn \u00B7 Total Normal Force', COL.violet,  oWn.align,   COL.violetTint,  sPPn);
      drawLabelPill(ctx3d, oWp.x,   oWp.y - 12, 'Wp \u00B7 Pitch-Plane',        COL.emerald, oWp.align,   COL.emeraldTint, sWpMid);
      drawLabelPill(ctx3d, oWr.x,   oWr.y,      'Wr \u00B7 Radial',             COL.orange,  oWr.align,   COL.orangeTint,  sWrMid);
      drawLabelPill(ctx3d, oWx.x,   oWx.y - 8,  'Wx',                            COL.blue,    oWx.align,   COL.blueTint,    sPPx);
      drawLabelPill(ctx3d, oPhin.x, oPhin.y,    `\u03B8n = ${pPhiNDeg.toFixed(1)}\u00B0`, COL.orange, oPhin.align, COL.orangeTint, pPhinMid);
    } else if (pId === 'axialPressureAngle') {
      drawWVec(pPx, pPxr, COL.orange, 1.00, false);
      drawWVec(pO,  pPr,  COL.orange, 0.26, true);
    } else {
      drawWVec(pO,  pPr, COL.orange, wF.Wr, false);
      drawWVec(pPp, pPn, COL.orange, wF.Wr * 0.45, true);
    }

    drawDot(ctx3d, sPO.x, sPO.y, COL.ink, 5.0);

    const pushWOut = (pt, dist, fallX = 0, fallY = -1) => {
      const dx = pt.x - sPCtr.x, dy = pt.y - sPCtr.y;
      const m = Math.hypot(dx, dy);
      const ux = m > 4 ? dx / m : fallX;
      const uy = m > 4 ? dy / m : fallY;
      return { x: pt.x + ux * (dist + 38), y: pt.y + uy * (dist + 12), align: 'center' };
    };

    const placedPrism = [];
    const placePrismPill = (prefX, prefY, text, col, bg, align, anchorPt) => {
      if (typeof showLabels !== 'undefined' && !showLabels) return;
      ctx3d.save();
      const fs = viewW < 460 ? 10.5 : 11.5;
      ctx3d.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
      const pw = ctx3d.measureText(text).width + 14;
      const ph = fs + 10;
      const pad = 8, topSafe = 40, botSafe = viewH - 38;
      const minX = pad + pw * 0.5, maxX = Math.max(minX, viewW - pad - pw * 0.5);
      const minY = topSafe + ph * 0.5, maxY = Math.max(minY, botSafe - ph * 0.5);
      const clampX = (x) => Math.max(minX, Math.min(maxX, x));
      const clampY = (y) => Math.max(minY, Math.min(maxY, y));
      const isFree = (x, y) => {
        const x0 = x - pw * 0.5, y0 = y - ph * 0.5;
        for (let i = 0; i < placedPrism.length; i++) {
          const b = placedPrism[i];
          if (x0 < b.x + b.w + 4 && x0 + pw + 4 > b.x && y0 < b.y + b.h + 4 && y0 + ph + 4 > b.y) return false;
        }
        return true;
      };

      const targetX = align === 'left' ? prefX + pw * 0.5 : align === 'right' ? prefX - pw * 0.5 : prefX;
      const bx = clampX(targetX), by = clampY(prefY);
      let cx = bx, cy = by;
      if (!isFree(bx, by)) {
        const stepY = ph + 5, stepX = Math.max(24, pw * 0.45);
        let best = null, bestD2 = Infinity;
        for (let ix = -4; ix <= 4; ix++) {
          for (let iy = -10; iy <= 10; iy++) {
            if (ix === 0 && iy === 0) continue;
            const tx = clampX(bx + ix * stepX), ty = clampY(by + iy * stepY);
            if (!isFree(tx, ty)) continue;
            const d2 = (tx - targetX) * (tx - targetX) * 1.2 + (ty - prefY) * (ty - prefY);
            if (d2 < bestD2) { bestD2 = d2; best = { x: tx, y: ty }; }
          }
        }
        if (!best) {
          for (let ty = minY; ty <= maxY; ty += ph + 4) {
            for (let tx = minX; tx <= maxX; tx += 22) {
              if (!isFree(tx, ty)) continue;
              const d2 = (tx - targetX) * (tx - targetX) + (ty - prefY) * (ty - prefY);
              if (d2 < bestD2) { bestD2 = d2; best = { x: tx, y: ty }; }
            }
          }
        }
        if (best) { cx = best.x; cy = best.y; }
      }
      placedPrism.push({ x: cx - pw * 0.5, y: cy - ph * 0.5, w: pw, h: ph, text });
      ctx3d.restore();
      drawLabelPill(ctx3d, cx, cy, text, col, 'center', bg, anchorPt);
    };

    if (pId === 'pitchPlaneForce') {
      const sWpMid = { x: (sPO.x + sPPp.x) * 0.5, y: (sPO.y + sPPp.y) * 0.5 };
      const sWtLeg = { x: (sPPx.x + sPPp.x) * 0.5, y: (sPPx.y + sPPp.y) * 0.5 };
      const oWp = pushWOut(sWpMid, 28, 0, -1), oWx = pushWOut(sPPx, 22, 1, -0.4), oWt = pushWOut(sWtLeg, 22, 0.6, 0.8), oWn = pushWOut(sPPn, 18, 0.7, 0.7);
      placePrismPill(oWp.x, oWp.y - 12, 'Wp \u00B7 Pitch-Plane', COL.emerald, COL.emeraldTint, 'center', sWpMid);
      placePrismPill(oWx.x, oWx.y,      'Wx \u00B7 Adjacent',    COL.blue,    COL.blueTint,    'center', sPPx);
      placePrismPill(oWt.x, oWt.y,      'Wt \u00B7 Opposite',    COL.violet,  COL.violetTint,  'center', sWtLeg);
      placePrismPill(oWn.x, oWn.y,      'Wn \u00B7 Normal',      COL.orange,  COL.orangeTint,  'center', sPPn);
      placePrismPill(sPO.x - 16, sPO.y - 24, '\u03B8L',           COL.emerald, COL.emeraldTint, 'right',  pLamMid);
    } else if (pId === 'normalPressureAngle') {
      const sWrMid = { x: (sPPp.x + sPPn.x) * 0.5, y: (sPPp.y + sPPn.y) * 0.5 };
      const sWpMid = { x: (sPO.x + sPPp.x) * 0.5,  y: (sPO.y + sPPp.y) * 0.5 };
      const oWp = pushWOut(sWpMid, 24, 0, -1), oWn = pushWOut(sPPn, 18, 0.7, 0.7);
      placePrismPill(oWp.x, oWp.y - 10, 'Wp \u00B7 Adjacent', COL.emerald, COL.emeraldTint, 'center', sWpMid);
      placePrismPill(sWrMid.x + 24, sWrMid.y, 'Wr \u00B7 Opposite', COL.orange, COL.orangeTint, 'left', sWrMid);
      placePrismPill(oWn.x, oWn.y + 8,  'Wn \u00B7 Normal',   COL.violet,  COL.violetTint,  'center', sPPn);
      placePrismPill(sPO.x - 16, sPO.y + 34, '\u03B8n',       COL.orange,  COL.orangeTint,  'right',  pPhinMid);
    } else if (pId === 'wormRadialForce') {
      const sWrMid = { x: (sPPp.x + sPPn.x) * 0.5, y: (sPPp.y + sPPn.y) * 0.5 };
      const sWpMid = { x: (sPO.x + sPPp.x) * 0.5,  y: (sPO.y + sPPp.y) * 0.5 };
      const oWp = pushWOut(sWpMid, 26, 0, -1), oWn = pushWOut(sPPn, 20, 0.7, 0.7);
      placePrismPill(sWrMid.x + 26, sWrMid.y, 'Wr \u00B7 Radial',      COL.orange,  COL.orangeTint,  'left',   sWrMid);
      placePrismPill(oWp.x, oWp.y - 12,       'Wp \u00B7 Pitch-Plane', COL.emerald, COL.emeraldTint, 'center', sWpMid);
      placePrismPill(oWn.x, oWn.y + 8,        'Wn \u00B7 Normal',      COL.violet,  COL.violetTint,  'center', sPPn);
      placePrismPill(sPO.x - 16, sPO.y + 32,  '\u03B8n',               COL.orange,  COL.orangeTint,  'right',  pPhinMid);
    } else if (pId === 'normalForce') {
      const sWpMid = { x: (sPO.x + sPPp.x) * 0.5, y: (sPO.y + sPPp.y) * 0.5 };
      const sWrMid = { x: (sPPp.x + sPPn.x) * 0.5, y: (sPPp.y + sPPn.y) * 0.5 };
      const oWn = pushWOut(sPPn, 22, 0.7, 0.7), oWp = pushWOut(sWpMid, 28, 0, -1), oWx = pushWOut(sPPx, 22, 1, -0.5), oWt = pushWOut(sPPt, 22, -0.7, 0.5);
      placePrismPill(oWn.x, oWn.y + 8,        'Wn \u00B7 Normal',      COL.violet,  COL.violetTint,  'center', sPPn);
      placePrismPill(oWp.x, oWp.y - 12,       'Wp \u00B7 Pitch-Plane', COL.emerald, COL.emeraldTint, 'center', sWpMid);
      placePrismPill(sWrMid.x + 26, sWrMid.y, 'Wr \u00B7 Radial',      COL.orange,  COL.orangeTint,  'left',   sWrMid);
      placePrismPill(oWx.x, oWx.y - 8,        'Wx',                    COL.blue,    COL.blueTint,    'center', sPPx);
      placePrismPill(oWt.x, oWt.y,            'Wt',                    COL.violet,  COL.violetTint,  'center', sPPt);
    } else if (pId === 'wormTangentialForce' || pId === 'gearTangentialForce') {
      const sWpMid = { x: (sPO.x + sPPp.x) * 0.5, y: (sPO.y + sPPp.y) * 0.5 };
      const sWtLeg = { x: (sPPx.x + sPPp.x) * 0.5, y: (sPPx.y + sPPp.y) * 0.5 };
      const oWx = pushWOut(sPPx, 22, 1, -0.4), oWt = pushWOut(sWtLeg, 24, 0.6, 0.8), oWp = pushWOut(sWpMid, 28, 0, -1);
      placePrismPill(oWt.x, oWt.y,      'Wtw = Wag',             COL.violet,  COL.violetTint,  'center', sWtLeg);
      placePrismPill(oWx.x, oWx.y,      'Wtg = Waw',             COL.blue,    COL.blueTint,    'center', sPPx);
      placePrismPill(oWp.x, oWp.y - 12, 'Wp \u00B7 Pitch-Plane', COL.emerald, COL.emeraldTint, 'center', sWpMid);
      placePrismPill(sPO.x - 16, sPO.y - 24, '\u03B8L',           COL.emerald, COL.emeraldTint, 'right',  pLamMid);
    } else if (pId === 'axialPressureAngle') {
      const sWrMid = { x: (sPPx.x + sPPxr.x) * 0.5, y: (sPPx.y + sPPxr.y) * 0.5 };
      const oWx = pushWOut(sPPx, 24, 1, -0.4);
      placePrismPill(oWx.x, oWx.y - 8,        'Wx \u00B7 Adjacent', COL.blue,   COL.blueTint,   'center', sPPx);
      placePrismPill(sWrMid.x + 24, sWrMid.y, 'Wr \u00B7 Opposite', COL.orange, COL.orangeTint, 'left',   sWrMid);
      placePrismPill(sPO.x - 16, sPO.y + 30,  '\u03B8p',            COL.blue,   COL.blueTint,   'right',  pPhixMid);
    } else {
      const oWx = pushWOut(sPPx, 22), oWt = pushWOut(sPPt, 22), oWr = pushWOut(sPPr, 22), oWn = pushWOut(sPPn, 22);
      placePrismPill(oWx.x, oWx.y, 'Wtg = Waw',       COL.blue,   COL.blueTint,   'center', sPPx);
      placePrismPill(oWt.x, oWt.y, 'Wtw = Wag',       COL.violet, COL.violetTint, 'center', sPPt);
      placePrismPill(oWr.x, oWr.y, 'Wr \u00B7 Radial', COL.orange, COL.orangeTint, 'center', sPPr);
      placePrismPill(oWn.x, oWn.y, 'Wn \u00B7 Normal', COL.ink,    '#FFFFFF',      'center', sPPn);
    }

    ctx3d.save();
    const rFs = viewW < 460 ? 10 : 11;
    ctx3d.font = `600 ${rFs}px "JetBrains Mono", ui-monospace, monospace`;
    const rParts = [
      { text: `\u03B8p = ${wormAxialPhiDeg.toFixed(1)}\u00B0`, col: COL.blue },
      { text: `\u03B8L = ${wormLeadDeg.toFixed(1)}\u00B0`, col: COL.emerald },
      { text: `\u03B8n = ${pPhiNDeg.toFixed(1)}\u00B0`, col: COL.orange },
    ];
    const rSep = '   \u00B7   ';
    const rTw = ctx3d.measureText(rParts.map((r) => r.text).join(rSep)).width;
    const rPadX = 10, rBoxH = rFs + 12, rBx = 12, rBy = viewH - rBoxH - 10;
    ctx3d.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx3d.strokeStyle = '#D4D4D8';
    ctx3d.lineWidth = 1.1;
    ctx3d.beginPath(); ctx3d.rect(rBx, rBy, rTw + rPadX * 2, rBoxH); ctx3d.fill(); ctx3d.stroke();
    let rX = rBx + rPadX;
    ctx3d.textAlign = 'left'; ctx3d.textBaseline = 'middle';
    rParts.forEach((r, idx) => {
      ctx3d.fillStyle = r.col; ctx3d.fillText(r.text, rX, rBy + rBoxH * 0.5 + 0.5);
      rX += ctx3d.measureText(r.text).width;
      if (idx < rParts.length - 1) {
        ctx3d.fillStyle = '#A1A1AA'; ctx3d.fillText(rSep, rX, rBy + rBoxH * 0.5 + 0.5);
        rX += ctx3d.measureText(rSep).width;
      }
    });
    ctx3d.restore();
    if (typeof window !== 'undefined') window._wormAnglePills = placedPrism;
    return;
  }

    // -------------------------------------------------------------------------
    // C. GEAR-ONLY 3D VIEWS (gearFaceWidth, envelopingThroat)
    // -------------------------------------------------------------------------
    if (part.id === 'gearFaceWidth') {
      const rimLift = RT_3D - Math.sqrt(Math.max(1, RT_3D * RT_3D - FG_HALF_3D * FG_HALF_3D));
      const yRim = Y_GEAR_ONLY + RG_3D + A_3D + rimLift;
      const pB = projectOrtho({ x: 0, y: yRim, z: -FG_HALF_3D });
      const pF = projectOrtho({ x: 0, y: yRim, z: FG_HALF_3D });
      const dB = projectOrtho({ x: 0, y: yRim + 24, z: -FG_HALF_3D });
      const dF = projectOrtho({ x: 0, y: yRim + 24, z: FG_HALF_3D });
      const dist = Math.hypot(dF.x - dB.x, dF.y - dB.y);

      if (dist < 6) {
        ctx3d.save();
        ctx3d.strokeStyle = COL.blue;
        ctx3d.lineWidth = 1.6;
        ctx3d.beginPath();
        ctx3d.moveTo(pF.x, pF.y); ctx3d.lineTo(pF.x, pF.y - 26);
        ctx3d.stroke();
        ctx3d.restore();
        drawDot(ctx3d, pF.x, pF.y, COL.blue, 4.4);
        drawLabelPill(ctx3d, pF.x, pF.y - 36, 'Fg \u00B7 Gear Face Width (Axial)', COL.blue, 'center', COL.blueTint);
        return;
      }

      ctx3d.save();
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.25;
      ctx3d.setLineDash([4, 3]);
      ctx3d.beginPath();
      ctx3d.moveTo(pB.x, pB.y); ctx3d.lineTo(dB.x, dB.y);
      ctx3d.moveTo(pF.x, pF.y); ctx3d.lineTo(dF.x, dF.y);
      ctx3d.stroke();
      ctx3d.restore();

      drawVector(ctx3d, dB.x, dB.y, dF.x, dF.y, COL.blue, 2.3, true);
      drawDot(ctx3d, dB.x, dB.y, COL.blue, 4.0);
      drawDot(ctx3d, dF.x, dF.y, COL.blue, 4.0);
      drawLabelPill(ctx3d, (dB.x + dF.x) / 2, (dB.y + dF.y) / 2 - 18, 'Fg \u00B7 Gear Face Width', COL.blue, 'center', COL.blueTint);
      return;
    }

    if (part.id === 'envelopingThroat') {
      const yWormRef = Y_GEAR_ONLY + RG_3D + RW_3D;
      ctx3d.save();
      ctx3d.strokeStyle = COL.violet;
      ctx3d.lineWidth = 2.6;
      ctx3d.beginPath();
      for (let s = 0; s <= 18; s++) {
        const z = -FG_HALF_3D + (s / 18) * (FG_HALF_3D * 2);
        const y = yWormRef - Math.sqrt(Math.max(1, RT_3D * RT_3D - z * z));
        const p = projectOrtho({ x: 0, y, z });
        if (s === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
      }
      ctx3d.stroke();

      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.4;
      ctx3d.setLineDash([5, 4]);
      ctx3d.beginPath();
      for (let s = 0; s <= 28; s++) {
        const th = (s / 28) * Math.PI * 2;
        const p = projectOrtho({ x: 0, y: yWormRef + RW_3D * Math.cos(th), z: RW_3D * Math.sin(th) });
        if (s === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
      }
      ctx3d.stroke();
      ctx3d.restore();

      const pMid = projectOrtho({ x: 0, y: yWormRef - RT_3D, z: 0 });
      const pRefTop = projectOrtho({ x: 0, y: yWormRef + RW_3D, z: 0 });
      drawDot(ctx3d, pMid.x, pMid.y, COL.violet, 4.8);
      drawLabelPill(ctx3d, pMid.x + 14, pMid.y + 22, 'Concave Single-Enveloping Throat', COL.violet, 'left', COL.violetTint);
      drawLabelPill(ctx3d, pRefTop.x, pRefTop.y - 14, 'Mating Worm Pitch Circle', COL.blue, 'center', COL.blueTint);
      return;
    }

    // -------------------------------------------------------------------------
    // D. FULL 3D ASSEMBLY VIEWS (shaftAngle & 3D Orthogonal Forces)
    // -------------------------------------------------------------------------
    const wA1 = projectOrtho({ x: -112, y: Y_WORM_ASM, z: 0 });
    const wA2 = projectOrtho({ x: 112,  y: Y_WORM_ASM, z: 0 });
    const gA1 = projectOrtho({ x: 0, y: Y_GEAR_ASM, z: -56 });
    const gA2 = projectOrtho({ x: 0, y: Y_GEAR_ASM, z: 56 });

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

    if (part.id === 'shaftAngle') {
      const pW = projectOrtho({ x: 0, y: Y_WORM_ASM, z: 0 });
      const pG = projectOrtho({ x: 0, y: Y_GEAR_ASM, z: 0 });
      drawVector(ctx3d, pW.x, pW.y, pG.x, pG.y, COL.amber, 1.8, true, true);
      drawDot(ctx3d, pW.x, pW.y, COL.blue, 4.2);
      drawDot(ctx3d, pG.x, pG.y, COL.emerald, 4.2);
      drawLabelPill(ctx3d, wA2.x - 10, wA2.y - 16, 'Worm Axis (X)', COL.blue, 'right', COL.blueTint);
      drawLabelPill(ctx3d, gA2.x + 10, gA2.y + 12, 'Gear Axis (Z)', COL.emerald, 'left', COL.emeraldTint);
      drawLabelPill(ctx3d, (pW.x + pG.x) / 2 + 16, (pW.y + pG.y) / 2, '\u03B8s = 90\u00B0 Skew Shafts', COL.emerald, 'left', COL.emeraldTint);
      return;
    }

    if (isOverview3D) {
      if (typeof showLabels === 'undefined' || showLabels) {
        drawLabelPill(ctx3d, wA2.x - 10, wA2.y - 16, 'Worm (Tw)', COL.blue, 'right', COL.blueTint);
        drawLabelPill(ctx3d, gA2.x + 10, gA2.y + 12, 'Worm Gear (Tg)', COL.emerald, 'left', COL.emeraldTint);
        const pMesh = projectOrtho({ x: 0, y: Y_WORM_ASM - RW_3D, z: 0 });
        drawLabelPill(ctx3d, pMesh.x + 14, pMesh.y - 16, '90\u00B0 Crossed-Axis Mesh', COL.ink, 'left', '#FFFFFF', pMesh);
      }
      return;
    }
        const O = { x: 0, y: Y_WORM_ASM - RW_3D, z: 0 };
    const pulse = 1 + Math.sin((animPhase * Math.PI) / 90) * 0.03;
    const lenWtw = 74 * pulse;
    const lenWtg = 88 * pulse;
    const lenWr = 56 * pulse;

    const P_TW = { x: O.x, y: O.y, z: O.z + lenWtw };
    const P_TG = { x: O.x + lenWtg, y: O.y, z: O.z };
    const P_R  = { x: O.x, y: O.y - lenWr, z: O.z };

    const sO  = projectOrtho(O);
    const sTW = projectOrtho(P_TW);
    const sTG = projectOrtho(P_TG);
    const sR  = projectOrtho(P_R);

    const alphaFor = (id) => (part.id === id ? 1.0 : 0.28);

    ctx3d.save();
    ctx3d.globalAlpha = alphaFor('wormTangentialForce');
    draw3DArrow(O, P_TW, COL.blue, part.id === 'wormTangentialForce' ? 3.2 : 2.1);
    if (part.id === 'wormTangentialForce') drawLabelPill(ctx3d, sTW.x - 10, sTW.y + 14, 'Wtw \u00B7 Worm Tangential', COL.blue, 'right', COL.blueTint);
    ctx3d.restore();

    ctx3d.save();
    ctx3d.globalAlpha = alphaFor('gearTangentialForce');
    draw3DArrow(O, P_TG, COL.emerald, part.id === 'gearTangentialForce' ? 3.2 : 2.1);
    if (part.id === 'gearTangentialForce') drawLabelPill(ctx3d, sTG.x + 10, sTG.y - 10, 'Wtg \u00B7 Gear Tangential', COL.emerald, 'left', COL.emeraldTint);
    ctx3d.restore();

    if (part.id === 'wormRadialForce') {
      const P_H = { x: O.x + lenWtg * 0.85, y: O.y, z: O.z };
      const P_N = { x: P_H.x, y: P_R.y, z: O.z };
      const sH = projectOrtho(P_H);
      const sN = projectOrtho(P_N);
      ctx3d.save();
      ctx3d.fillStyle = 'rgba(185, 28, 28, 0.12)';
      ctx3d.beginPath();
      ctx3d.moveTo(sO.x, sO.y); ctx3d.lineTo(sH.x, sH.y); ctx3d.lineTo(sN.x, sN.y);
      ctx3d.closePath();
      ctx3d.fill();
      ctx3d.strokeStyle = COL.orange;
      ctx3d.lineWidth = 1.25;
      ctx3d.setLineDash([4, 3]);
      ctx3d.beginPath();
      ctx3d.moveTo(sH.x, sH.y); ctx3d.lineTo(sN.x, sN.y);
      ctx3d.moveTo(sR.x, sR.y); ctx3d.lineTo(sN.x, sN.y);
      ctx3d.stroke();
      ctx3d.restore();
      draw3DArrow(O, P_N, COL.violet, 2.6);
      drawLabelPill(ctx3d, sN.x + 10, sN.y + 10, 'Wn \u00B7 Normal Force', COL.violet, 'left', COL.violetTint);
    }

    ctx3d.save();
    ctx3d.globalAlpha = alphaFor('wormRadialForce');
    draw3DArrow(O, P_R, COL.orange, part.id === 'wormRadialForce' ? 3.2 : 2.1);
    if (part.id === 'wormRadialForce') drawLabelPill(ctx3d, sR.x - 10, sR.y + 14, 'Wr \u00B7 Radial Force', COL.orange, 'right', COL.orangeTint);
    ctx3d.restore();

    drawDot(ctx3d, sO.x, sO.y, COL.ink, 5.0);
  }

  const WORM_3D_STATS = {
    sliceWheel: { faces: SLICE_WHEEL_SOLID.faces.length, openEdges: SLICE_WHEEL_SOLID.openEdges, nonManifoldEdges: SLICE_WHEEL_SOLID.nonManifoldEdges },
    sliceWorm:  { faces: SLICE_WORM_SOLID.faces.length,  openEdges: SLICE_WORM_SOLID.openEdges,  nonManifoldEdges: SLICE_WORM_SOLID.nonManifoldEdges },
    gearOnly:   { faces: GEAR_ONLY_SOLID.faces.length,   openEdges: GEAR_ONLY_SOLID.openEdges,   nonManifoldEdges: GEAR_ONLY_SOLID.nonManifoldEdges },
    asmGear:    { faces: ASM_GEAR_SOLID.faces.length,    openEdges: ASM_GEAR_SOLID.openEdges,    nonManifoldEdges: ASM_GEAR_SOLID.nonManifoldEdges },
    asmWorm:    { faces: ASM_WORM_SOLID.faces.length,    openEdges: ASM_WORM_SOLID.openEdges,    nonManifoldEdges: ASM_WORM_SOLID.nonManifoldEdges },
    solids:     { gear: ASM_GEAR_SOLID, worm: ASM_WORM_SOLID, sliceWheel: SLICE_WHEEL_SOLID, sliceWorm: SLICE_WORM_SOLID },
  };
  const WORM_CORE_IDS = [
    'velocityRatio', 'pitchLineVelocity',
    'centerDistance',
    'wormPitchDia',
    'gearPitchDia',
    'lead',
    'leadAngle', 'helixAngle',
    'axialPressureAngle',
    'normalPressureAngle', 'pitchPlaneForce', 'normalForce',
    'axialPitch', 'equalPitch',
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
    isPart3D: isWormPart3D,
    _stats3d: WORM_3D_STATS,
  });
})();
