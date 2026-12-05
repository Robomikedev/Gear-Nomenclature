'use strict';

(() => {
  // ===========================================================================
  // 1. HELICAL GEAR CATEGORIES & 30 NOMENCLATURE TERMS
  // ===========================================================================
  const HELICAL_CATEGORIES = [
    { id: 'geom2d',    title: '1. Pitch & Sizing',          color: COL.blue },
    { id: 'angles',    title: '2. Helix & Pressure Angles', color: COL.orange },
    { id: 'depths',    title: '3. Depths & Virtual Gear',   color: COL.emerald },
    { id: 'mesh',      title: '4. Mesh, Ratio & Overlap',   color: COL.amber },
    { id: 'helical3d', title: '5. 3D Geometry & Forces',    color: COL.violet },
  ];

  const HELICAL_OVERVIEW = {
    badge: 'OVERVIEW \u00B7 HELICAL GEAR',
    title: 'Helical Gear Velocity Ratio',
    formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}`,
    takeaway: 'Helical gear teeth are cut at a helix angle along the pitch cylinder so engagement begins gradually at one edge and sweeps smoothly across the face width. This gives quieter running and higher load capacity than spur gears while producing an axial thrust load.',
    terms: [
      { sym: 'VR', def: 'Velocity (speed) ratio', ref: 'velocityRatio' },
      { sym: '&omega;<sub>1</sub>, &omega;<sub>2</sub>', def: 'Angular speeds of pinion and gear' },
      { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on pinion and gear', ref: 'numTeeth' },
      { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch diameters of pinion and gear', ref: 'pitchDia' },
    ],
    defaultCam: { x: 0, y: -58, z: 0.90 },
    preset3d: 'threeQuarter',
    spin3d: true,
  };

  const HELICAL_PARTS = [
    // -------------------------------------------------------------------------
    // 1. PITCH & SIZING
    // -------------------------------------------------------------------------
    {
      id: 'pitchDia', cat: 'geom2d', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'd', name: 'Pitch Diameter',
      takeaway: 'The reference rolling diameter of the helical gear measured in the transverse plane perpendicular to the shaft. It is measured in inches when working with diametral pitch.',
      terms: [
        { sym: 'd', def: 'Pitch circle diameter (in inches for P<sub>d</sub> and P<sub>dn</sub>)' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'P<sub>d</sub>', def: 'Diametral pitch (transverse plane)', ref: 'transverseDiametralPitch' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('d')}${mop('=')}${frac(mv('T'), mv('P<sub>d</sub>'))}${mop('=')}${frac(mv('T'), `${mv('P<sub>dn</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'outsideDia', cat: 'geom2d', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'd<sub>a</sub>', name: 'Outside Diameter',
      takeaway: 'The full outer tip-to-tip diameter of the helical gear blank. It equals the pitch diameter plus two addendums sized from the normal diametral pitch.',
      terms: [
        { sym: 'd<sub>a</sub>', def: 'Outside (tip) diameter' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: 'a', def: 'Addendum', ref: 'addendum' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('d<sub>a</sub>')}${mop('=')}${mv('d')}${mop('+')}${mu('2')}${mv('a')}${mop('=')}${mv('d')}${mop('+')}${frac(mu('2'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.02 },
    },
    {
      id: 'rootDia', cat: 'geom2d', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'd<sub>f</sub>', name: 'Root Diameter',
      takeaway: 'The inner diameter measured across the bottoms of the tooth spaces. It equals the pitch diameter minus two dedendums sized from the normal diametral pitch.',
      terms: [
        { sym: 'd<sub>f</sub>', def: 'Root circle diameter' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: 'b', def: 'Dedendum', ref: 'dedendum' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('d<sub>f</sub>')}${mop('=')}${mv('d')}${mop('&minus;')}${mu('2')}${mv('b')}${mop('=')}${mv('d')}${mop('&minus;')}${frac(mu('2.5'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'numTeeth', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T', name: 'Number of Teeth',
      takeaway: 'The total whole count of helical teeth cut around the circumference of the gear. Combined with transverse diametral pitch, it sets the pitch diameter and gear ratio.',
      terms: [
        { sym: 'T', def: 'Number of teeth' },
        { sym: 'P<sub>d</sub>', def: 'Diametral pitch (transverse plane)', ref: 'transverseDiametralPitch' },
        { sym: 'd', def: 'Pitch diameter in inches', ref: 'pitchDia' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('T')}${mop('=')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('d')}${mop('=')}${mv('P<sub>dn</sub>')}${mop('&middot;')}${mv('d')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 1.02 },
    },
    {
      id: 'normalDiametralPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'P<sub>dn</sub>', name: 'Normal Diametral Pitch',
      takeaway: 'How many teeth fit per inch of diameter when slicing straight across the slanted teeth at 90&deg;. Because a perpendicular cut sees narrower teeth than the front face, normal diametral pitch P<sub>dn</sub> is always larger than transverse diametral pitch P<sub>d</sub>.',
      terms: [
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch (tooth density in normal plane)' },
        { sym: 'P<sub>d</sub>', def: 'Diametral pitch (tooth density in transverse plane)', ref: 'transverseDiametralPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'P<sub>cn</sub>', def: 'Normal circular pitch (arc length in normal plane)', ref: 'normalCircularPitch' },
      ],
      formula: `${mv('P<sub>dn</sub>')}${mop('=')}${frac(mv('P<sub>d</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}${mop('=')}${frac(mu('&pi;'), mv('P<sub>cn</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
      preset3d: 'threeQuarter',
    },
    {
      id: 'equalPitch', cat: 'geom2d', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'P<sub>cn1</sub>=P<sub>cn2</sub>', name: 'Equal Pitch Condition',
      takeaway: 'Meshing helical gears must share identical normal pitch and normal pressure angle. On parallel shafts with equal opposite-hand helix angles, their transverse pitch and axial pitch are also identical.',
      terms: [
        { sym: 'P<sub>cn1</sub>, P<sub>cn2</sub>', def: 'Normal circular pitch measured perpendicular to teeth', ref: 'normalCircularPitch' },
        { sym: 'P<sub>dn1</sub>, P<sub>dn2</sub>', def: 'Normal diametral pitch of mating helical gears', ref: 'normalDiametralPitch' },
        { sym: 'm<sub>n1</sub>, m<sub>n2</sub>', def: 'Normal metric module of mating helical gears' },
        { sym: 'P<sub>c1</sub>, P<sub>c2</sub>', def: 'Transverse circular pitch (equal on parallel shafts)', ref: 'transverseCircularPitch' },
        { sym: 'P<sub>x1</sub>, P<sub>x2</sub>', def: 'Axial pitch along the shaft (equal on parallel shafts)', ref: 'axialPitch' },
        { sym: '&theta;<sub>h1</sub>, &theta;<sub>h2</sub>', def: 'Opposite-hand helix angles on parallel shafts', ref: 'handOfHelix' },
        { sym: '&theta;<sub>n1</sub>, &theta;<sub>n2</sub>', def: 'Matching normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: fstack([
        { tag: 'All Meshes (Normal Plane)', expr: `${mv('P<sub>cn1</sub>')}${mop('=')}${mv('P<sub>cn2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('P<sub>dn1</sub>')}${mop('=')}${mv('P<sub>dn2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('m<sub>n1</sub>')}${mop('=')}${mv('m<sub>n2</sub>')}` },
        { tag: 'Parallel Shafts (Opposite Hands)', expr: `${mv('P<sub>c1</sub>')}${mop('=')}${mv('P<sub>c2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('P<sub>x1</sub>')}${mop('=')}${mv('P<sub>x2</sub>')}${mu(',&nbsp;&nbsp;')}${mu('|')}${mv('&theta;<sub>h1</sub>')}${mu('|')}${mop('=')}${mu('|')}${mv('&theta;<sub>h2</sub>')}${mu('|')}` },
      ]),
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'transverseDiametralPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'P<sub>d</sub>', name: 'Diametral Pitch',
      takeaway: 'How many teeth fit per inch of pitch diameter on the flat front face perpendicular to the shaft. For the same pitch diameter, a larger transverse diametral pitch P<sub>d</sub> packs more, smaller teeth around the circle.',
      terms: [
        { sym: 'P<sub>d</sub>', def: 'Diametral pitch (teeth per inch of pitch diameter in transverse plane)' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'd', def: 'Pitch diameter in inches', ref: 'pitchDia' },
        { sym: 'P<sub>c</sub>', def: 'Circular pitch', ref: 'transverseCircularPitch' },
      ],
      formula: `${mv('P<sub>d</sub>')}${mop('=')}${mv('P<sub>dn</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${frac(mv('T'), mv('d'))}${mop('=')}${frac(mu('&pi;'), mv('P<sub>c</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
      preset3d: 'threeQuarter',
    },
    {
      id: 'normalCircularPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'P<sub>cn</sub>', name: 'Normal Circular Pitch',
      takeaway: 'The shortest arc distance between adjacent teeth measured on the tilted normal plane perpendicular to the slanted tooth helix. Because crossing straight across slanted teeth is shorter than following the front rotation plane, normal circular pitch P<sub>cn</sub> is always smaller than circular pitch P<sub>c</sub>.',
      terms: [
        { sym: 'P<sub>cn</sub>', def: 'Normal circular pitch (90 deg shortest gap across slanted teeth)' },
        { sym: 'P<sub>c</sub>', def: 'Circular pitch along the pitch circle', ref: 'transverseCircularPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('P<sub>cn</sub>')}${mop('=')}${mv('P<sub>c</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${frac(mu('&pi;'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
      preset3d: 'threeQuarter',
    },
    {
      id: 'transverseCircularPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'P<sub>c</sub>', name: 'Circular Pitch',
      takeaway: 'The arc distance between matching points on adjacent teeth measured along the pitch circle in the front transverse plane of rotation. It spreads the full pitch circumference evenly across all teeth.',
      terms: [
        { sym: 'P<sub>c</sub>', def: 'Circular pitch (arc distance along pitch circle in transverse plane)' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'P<sub>cn</sub>', def: 'Normal circular pitch', ref: 'normalCircularPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('P<sub>c</sub>')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('d')}`, mv('T'))}${mop('=')}${frac(mv('P<sub>cn</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
      preset3d: 'threeQuarter',
    },
    {
      id: 'axialPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'P<sub>x</sub>', name: 'Axial Pitch',
      takeaway: 'The straight distance measured parallel to the gear shaft axis from a point on one tooth to the matching point on the next tooth. The gear face width must be at least one axial pitch to keep continuous helical overlap.',
      terms: [
        { sym: 'P<sub>x</sub>', def: 'Axial pitch along shaft axis' },
        { sym: 'P<sub>c</sub>', def: 'Circular pitch', ref: 'transverseCircularPitch' },
        { sym: 'P<sub>cn</sub>', def: 'Normal circular pitch', ref: 'normalCircularPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('P<sub>x</sub>')}${mop('=')}${frac(mv('P<sub>c</sub>'), `${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('P<sub>cn</sub>'), `${mfn('sin')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'lead', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'L', name: 'Helical Lead',
      takeaway: 'The axial distance a single helical tooth would advance along the shaft if it wrapped one complete 360 degree turn around the pitch cylinder. It is the adjacent leg of the unwrapped pitch-cylinder right triangle.',
      terms: [
        { sym: 'L', def: 'Axial lead for one complete turn' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mv('L')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('d')}`, `${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}${mop('=')}${mv('T')}${mop('&middot;')}${mv('P<sub>x</sub>')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 2. HELIX & PRESSURE ANGLES
    // -------------------------------------------------------------------------
    {
      id: 'helixAngle', dualView: true, cat: 'angles', mode: '3d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>h</sub>', name: 'Helix Angle',
      takeaway: 'The inclination angle between a helical tooth trace and the gear shaft axis. On the 3D force prism it is also the angle of the top pitch-plane right triangle relating tangential load W<sub>t</sub>, axial thrust W<sub>a</sub>, and pitch-plane resultant W<sub>p</sub>.',
      terms: [
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle measured from the shaft axis' },
        { sym: 'd', def: 'Transverse pitch diameter', ref: 'pitchDia' },
        { sym: 'L', def: 'Helical lead advance per full turn', ref: 'lead' },
        { sym: 'P<sub>c</sub>, P<sub>x</sub>', def: 'Transverse circular pitch and axial pitch', ref: 'transverseCircularPitch' },
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force (opposite leg)', ref: 'axialForce' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted force (adjacent leg)', ref: 'tangentialForce' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant (hypotenuse)', ref: 'pitchPlaneForce' },
      ],
      formula: fstack([
        { tag: 'Geometry', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('d')}`, mv('L'))}${mop('=')}${frac(mv('P<sub>c</sub>'), mv('P<sub>x</sub>'))}` },
        { tag: 'Force Prism', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>a</sub>'), mv('W<sub>t</sub>'))}` },
        { tag: 'Pitch-Plane Ratios', expr: `${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>t</sub>'), mv('W<sub>p</sub>'))}${mu(',&nbsp;&nbsp;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>a</sub>'), mv('W<sub>p</sub>'))}` },
      ]),
      cam: { x: 0, y: 0, z: 1.0 },
      preset3d: 'threeQuarter',
    },
    {
      id: 'normalPressureAngle', dualView: true, cat: 'angles', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>n</sub>', name: 'Normal Pressure Angle',
      takeaway: 'The tooth flank pressure angle measured inside the diagonal normal plane perpendicular to the slanted tooth. On the 3D rectangular force prism it lies between the pitch-plane resultant W<sub>p</sub> and the total normal load W<sub>n</sub>.',
      terms: [
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle (diagonal normal plane)' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force (opposite leg)', ref: 'radialForce' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant (adjacent leg)', ref: 'pitchPlaneForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Pressure angle (transverse plane)', ref: 'transversePressureAngle' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>p</sub>'))}${mop('=')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'transversePressureAngle', dualView: true, cat: 'angles', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: '&theta;<sub>p</sub>', name: 'Pressure Angle',
      takeaway: 'The gear pressure angle measured in the transverse plane on the flat front face perpendicular to the shaft. On the 3D rectangular force prism it lies on the front face between tangential load W<sub>t</sub> and the transverse resultant.',
      terms: [
        { sym: '&theta;<sub>p</sub>', def: 'Pressure angle (transverse front face plane)' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force (opposite leg)', ref: 'radialForce' },
        { sym: 'W<sub>t</sub>', def: 'Tangential force (adjacent leg)', ref: 'tangentialForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>t</sub>'))}${mop('=')}${frac(`${mfn('tan')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`, `${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'baseHelixAngle', preset3d: 'threeQuarter', dualView: true, cat: 'angles', mode: '3d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: '&theta;<sub>hb</sub>', name: 'Base Helix Angle',
      takeaway: 'The helix angle measured on the smaller base cylinder rather than the pitch cylinder. Because both cylinders share the same axial lead while the base circumference is smaller, the base helix angle is always slightly gentler than the pitch helix angle.',
      terms: [
        { sym: '&theta;<sub>hb</sub>', def: 'Base cylinder helix angle' },
        { sym: '&theta;<sub>h</sub>', def: 'Pitch cylinder helix angle', ref: 'helixAngle' },
        { sym: '&theta;<sub>p</sub>', def: 'Pressure angle (transverse plane)', ref: 'transversePressureAngle' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>hb</sub>')}${mu(')')}${mop('=')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 3. DEPTHS & VIRTUAL GEAR
    // -------------------------------------------------------------------------
    {
      id: 'addendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'a', name: 'Addendum',
      takeaway: 'The radial tooth height projecting outward above the pitch circle to the tip circle. Helical tooth proportions are sized from the normal diametral pitch P<sub>dn</sub> because standard hobs cut straight across the normal plane.',
      terms: [
        { sym: 'a', def: 'Addendum height above pitch circle' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('a')}${mop('=')}${frac(mu('1'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: -130, z: 3.15 },
    },
    {
      id: 'dedendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'b', name: 'Dedendum',
      takeaway: 'The radial depth of the tooth space cut inward below the pitch circle to the root circle. Like the addendum, standard full-depth helical dedendum is sized directly from the normal diametral pitch P<sub>dn</sub>.',
      terms: [
        { sym: 'b', def: 'Dedendum depth below pitch circle' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('b')}${mop('=')}${frac(mu('1.25'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: -116, z: 3.15 },
    },
    {
      id: 'wholeDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'h', name: 'Whole Depth',
      takeaway: 'The total radial tooth height measured from the root circle to the tip circle. It combines the normal-plane addendum and dedendum heights.',
      terms: [
        { sym: 'h', def: 'Whole depth of tooth' },
        { sym: 'a', def: 'Addendum', ref: 'addendum' },
        { sym: 'b', def: 'Dedendum', ref: 'dedendum' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('h')}${mop('=')}${mv('a')}${mop('+')}${mv('b')}${mop('=')}${frac(mu('2.25'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: -124, z: 3.0 },
    },
    {
      id: 'workingDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'h<sub>w</sub>', name: 'Working Depth',
      takeaway: 'The radial engagement depth reached by a mating tooth inside the tooth space during meshing. It spans twice the addendum height above the root clearance gap.',
      terms: [
        { sym: 'h<sub>w</sub>', def: 'Working depth of engagement' },
        { sym: 'a', def: 'Addendum', ref: 'addendum' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('h<sub>w</sub>')}${mop('=')}${mu('2')}${mv('a')}${mop('=')}${frac(mu('2'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: -128, z: 3.1 },
    },
    {
      id: 'rootClearance', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'c', name: 'Root Clearance',
      takeaway: 'The radial bottom gap between the tip of a mating tooth and the root floor of the tooth space. It ensures smooth lubrication and prevents tip interference at the root fillet.',
      terms: [
        { sym: 'c', def: 'Root clearance gap' },
        { sym: 'b', def: 'Dedendum', ref: 'dedendum' },
        { sym: 'a', def: 'Addendum', ref: 'addendum' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('c')}${mop('=')}${mv('b')}${mop('&minus;')}${mv('a')}${mop('=')}${frac(mu('0.25'), mv('P<sub>dn</sub>'))}`,
      cam: { x: 0, y: -112, z: 3.8 },
    },
    {
      id: 'virtualTeeth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T<sub>v</sub>', name: 'Virtual Number of Teeth',
      takeaway: 'The equivalent spur gear tooth count seen on the larger osculating circle fitted to the oblique normal-plane ellipse. It is always larger than the actual tooth count and governs Lewis bending strength and minimum teeth against undercutting.',
      terms: [
        { sym: 'T<sub>v</sub>', def: 'Virtual (formative) number of teeth' },
        { sym: 'T', def: 'Actual number of helical teeth', ref: 'numTeeth' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('T<sub>v</sub>')}${mop('=')}${frac(mv('T'), `${mfn('cos')}<sup>3</sup>${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 4. MESH, RATIO & OVERLAP
    // -------------------------------------------------------------------------
    {
      id: 'centerDistance', cat: 'mesh', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'C', name: 'Center Distance',
      takeaway: 'The perpendicular distance between the two parallel gear shaft centerlines. For fixed normal pitch and tooth counts, increasing the helix angle enlarges both pitch diameters and increases center distance.',
      terms: [
        { sym: 'C', def: 'Center distance between parallel shafts' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch diameters of mating gears', ref: 'pitchDia' },
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Tooth counts of mating gears', ref: 'numTeeth' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('C')}${mop('=')}${frac(`${mv('d<sub>1</sub>')}${mop('+')}${mv('d<sub>2</sub>')}`, mu('2'))}${mop('=')}${frac(`${mv('T<sub>1</sub>')}${mop('+')}${mv('T<sub>2</sub>')}`, `${mu('2')}${mv('P<sub>dn</sub>')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}`,
      cam: { x: 0, y: -116, z: 0.88 },
    },
    {
      id: 'velocityRatio', cat: 'mesh', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'VR', name: 'Velocity Ratio',
      takeaway: 'The ratio of input pinion speed to output gear speed on parallel helical shafts. It depends directly on the ratio of driven teeth to driving teeth.',
      terms: [
        { sym: 'VR', def: 'Velocity (speed) ratio' },
        { sym: '&omega;<sub>1</sub>, &omega;<sub>2</sub>', def: 'Angular speeds of pinion and gear' },
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch diameters', ref: 'pitchDia' },
      ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}`,
      cam: { x: 0, y: -116, z: 0.86 },
    },
    {
      id: 'pitchLineVelocity', cat: 'mesh', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'v', name: 'Pitch Line Velocity',
      takeaway: 'The tangential linear speed of a point moving along the transverse pitch circle. Mating helical gears on parallel shafts share the exact same pitch line velocity at the mesh point.',
      terms: [
        { sym: 'v', def: 'Pitch line (tangential) velocity in the transverse plane' },
        { sym: 'd', def: 'Transverse pitch circle diameter', ref: 'pitchDia' },
        { sym: 'r', def: 'Transverse pitch circle radius' },
        { sym: 'N', def: 'Rotational speed (revolutions per unit time)' },
        { sym: '&omega;', def: 'Angular velocity (radians per unit time)' },
      ],
      formula: `${mv('v')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('d')}${mop('&middot;')}${mv('N')}${mop('=')}${mv('&omega;')}${mop('&middot;')}${mv('r')}${mop('=')}${frac(`${mv('&omega;')}${mop('&middot;')}${mv('d')}`, mu('2'))}`,
      cam: { x: 0, y: -116, z: 0.86 },
    },
    {
      id: 'overlapRatio', cat: 'mesh', mode: '2d', spin: false, fixedPhase: 0, color: COL.amber, tint: COL.amberTint,
      sym: 'm<sub>F</sub>', name: 'Overlap Ratio',
      takeaway: 'How many axial pitches fit across the face width of a helical gear, also called the face contact ratio. Keeping m<sub>F</sub> at least 1.0 ensures the leading end of one tooth advances a full circular pitch before the trailing end leaves contact.',
      terms: [
        { sym: 'm<sub>F</sub>', def: 'Overlap (face contact) ratio' },
        { sym: 'F', def: 'Gear face width', ref: 'faceWidth' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: 'P<sub>c</sub>', def: 'Circular pitch (transverse plane)', ref: 'transverseCircularPitch' },
        { sym: 'P<sub>dn</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('m<sub>F</sub>')}${mop('=')}${frac(mv('F'), mv('P<sub>x</sub>'))}${mop('=')}${frac(`${mv('F')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`, mv('P<sub>c</sub>'))}${mop('=')}${frac(`${mv('F')}${mop('&middot;')}${mv('P<sub>dn</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`, mu('&pi;'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'handOfHelix', preset3d: 'threeQuarter', dualView: true, cat: 'mesh', mode: '3d', spin: false, fixedPhase: 0, color: COL.amber, tint: COL.amberTint,
      sym: 'RH / LH', name: 'Hand of Helix',
      takeaway: 'The slant direction of the helical teeth viewed looking along the shaft axis. External helical gears mounted on parallel shafts must have equal helix angles of opposite hand, pairing one right-hand gear with one left-hand gear.',
      terms: [
        { sym: '&theta;<sub>h1</sub>, &theta;<sub>h2</sub>', def: 'Helix angles of mating parallel gears (opposite signs)', ref: 'helixAngle' },
        { sym: 'RH', def: 'Right-hand helix (slants up and to the right)' },
        { sym: 'LH', def: 'Left-hand helix (slants up and to the left)' },
      ],
      formula: fstack([
        { tag: 'Opposite Hands (Parallel Shafts)', expr: `${mv('&theta;<sub>h1</sub>')}${mop('+')}${mv('&theta;<sub>h2</sub>')}${mop('=')}${mu('0&deg;')}` },
        { tag: 'Equal Magnitude', expr: `${mu('|')}${mv('&theta;<sub>h1</sub>')}${mu('|')}${mop('=')}${mu('|')}${mv('&theta;<sub>h2</sub>')}${mu('|')}` },
      ]),
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 5. 3D GEOMETRY & FORCES
    // -------------------------------------------------------------------------
    {
      id: 'faceWidth', cat: 'helical3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'F', name: 'Face Width',
      takeaway: 'The axial thickness of the helical gear teeth measured parallel to the shaft axis. Designers size F to exceed at least 1.15 axial pitches so multiple teeth share load smoothly across the gear face.',
      terms: [
        { sym: 'F', def: 'Face width parallel to shaft axis' },
        { sym: 'P<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: 'P<sub>c</sub>', def: 'Circular pitch', ref: 'transverseCircularPitch' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('F')}${mop('&ge;')}${mu('1.15')}${mop('&middot;')}${mv('P<sub>x</sub>')}${mop('=')}${frac(`${mu('1.15')}${mop('&middot;')}${mv('P<sub>c</sub>')}`, `${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'tangentialForce', dualView: true, cat: 'helical3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>t</sub>', name: 'Tangential Force',
      takeaway: 'The useful torque-transmitting force acting tangent to the pitch cylinder. On the 3D rectangular force prism it is the adjacent leg shared by both the pitch-plane helix triangle and the transverse pressure-angle triangle.',
      terms: [
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted tooth load' },
        { sym: '&tau;', def: 'Transmitted shaft torque' },
        { sym: 'd, r', def: 'Transverse pitch diameter and radius', ref: 'pitchDia' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant', ref: 'pitchPlaneForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load', ref: 'normalForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: fstack([
        { tag: 'From Torque', expr: `${mv('W<sub>t</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;')}`, mv('d'))}${mop('=')}${frac(mv('&tau;'), mv('r'))}` },
        { tag: 'Force Prism', expr: `${mv('W<sub>t</sub>')}${mop('=')}${mv('W<sub>p</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'pitchPlaneForce', dualView: true, cat: 'helical3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'W<sub>p</sub>', name: 'Pitch-Plane Force',
      takeaway: 'The horizontal resultant of tangential force W<sub>t</sub> and axial thrust W<sub>a</sub> lying flat on the pitch cylinder tangent plane perpendicular to the slanted helical tooth. It bridges the top helix-angle right triangle and the diagonal normal-plane right triangle.',
      terms: [
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant perpendicular to helical tooth' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted force (adjacent leg)', ref: 'tangentialForce' },
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force (opposite leg)', ref: 'axialForce' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load', ref: 'normalForce' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: fstack([
        { tag: 'Top Pitch Triangle (&theta;<sub>h</sub>)', expr: `${mv('W<sub>p</sub>')}${mop('=')}${msqrt(`${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>a</sub>')}<sup>2</sup>`)}${mop('=')}${frac(mv('W<sub>t</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}` },
        { tag: 'Normal Plane (&theta;<sub>n</sub>)', expr: `${mv('W<sub>p</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'radialForce', dualView: true, cat: 'helical3d', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>r</sub>', name: 'Radial Force',
      takeaway: 'The inward force acting along the line of centers trying to push the two gear shafts apart. On the 3D rectangular prism it is the vertical leg opposite both transverse pressure angle &theta;<sub>p</sub> and normal pressure angle &theta;<sub>n</sub>.',
      terms: [
        { sym: 'W<sub>r</sub>', def: 'Radial separating load pushing shafts apart' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted force', ref: 'tangentialForce' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant', ref: 'pitchPlaneForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load', ref: 'normalForce' },
        { sym: '&theta;<sub>p</sub>, &theta;<sub>n</sub>', def: 'Transverse and normal pressure angles', ref: 'normalPressureAngle' },
      ],
      formula: fstack([
        { tag: 'Transverse & Normal Planes', expr: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${mv('W<sub>p</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}` },
        { tag: 'From Normal Load', expr: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'axialForce', dualView: true, cat: 'helical3d', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'W<sub>a</sub>', name: 'Axial Thrust Force',
      takeaway: 'The sideways force pushing along the gear shaft axis caused by the slanted helical teeth. On the top pitch plane of the 3D prism it is the leg opposite the helix angle &theta;<sub>h</sub>, requiring thrust bearings unless canceled by a herringbone gear.',
      terms: [
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force along the gear shaft' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted force', ref: 'tangentialForce' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant', ref: 'pitchPlaneForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load', ref: 'normalForce' },
        { sym: '&theta;<sub>h</sub>', def: 'Helix angle', ref: 'helixAngle' },
        { sym: '&theta;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: fstack([
        { tag: 'Pitch Plane (&theta;<sub>h</sub>)', expr: `${mv('W<sub>a</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}${mop('=')}${mv('W<sub>p</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}` },
        { tag: 'From Normal Load', expr: `${mv('W<sub>a</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'normalForce', dualView: true, cat: 'helical3d', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>n</sub>', name: 'Total Normal Force',
      takeaway: 'The true 3D contact force pressing straight perpendicular to the slanted tooth flank. It forms the full space diagonal of the rectangular force prism built from orthogonal components W<sub>t</sub>, W<sub>r</sub>, and W<sub>a</sub>.',
      terms: [
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load perpendicular to helical flank' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant perpendicular to tooth', ref: 'pitchPlaneForce' },
        { sym: 'W<sub>t</sub>', def: 'Tangential transmitted force', ref: 'tangentialForce' },
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force', ref: 'axialForce' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force', ref: 'radialForce' },
        { sym: '&theta;<sub>n</sub>, &theta;<sub>h</sub>', def: 'Normal pressure angle and helix angle', ref: 'normalPressureAngle' },
      ],
      formula: fstack([
        { tag: 'Orthogonal Components', expr: `${mv('W<sub>n</sub>')}${mop('=')}${msqrt(`${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>a</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`)}${mop('=')}${msqrt(`${mv('W<sub>p</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`)}` },
        { tag: 'Normal Plane (&theta;<sub>n</sub>)', expr: `${mv('W<sub>n</sub>')}${mop('=')}${frac(mv('W<sub>p</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('W<sub>r</sub>'), `${mfn('sin')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('W<sub>t</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>h</sub>')}${mu(')')}`)}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'herringboneGear', cat: 'helical3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&plusmn;&theta;<sub>h</sub>', name: 'Double Helical (Herringbone)',
      takeaway: 'Two opposite-hand helical gear halves joined back to back in a V-shaped chevron pattern on one shaft. The left and right axial thrust forces push equally in opposite directions so the net thrust load on the bearings drops to zero.',
      terms: [
        { sym: 'W<sub>a,net</sub>', def: 'Net axial thrust load on shaft bearings' },
        { sym: 'W<sub>a,R</sub>, W<sub>a,L</sub>', def: 'Opposing axial thrust forces on right and left halves', ref: 'axialForce' },
        { sym: '&theta;<sub>h</sub>', def: 'Matched opposite-hand helix angles', ref: 'helixAngle' },
      ],
      formula: `${mv('W<sub>a,net</sub>')}${mop('=')}${mv('W<sub>a,R</sub>')}${mop('&minus;')}${mv('W<sub>a,L</sub>')}${mop('=')}${mu('0')}`,
      preset3d: 'threeQuarter',
    },
  ];

  // ===========================================================================
  // 2. INTERACTIVE STATE & PARAMETRIC 2D INVOLUTE GEOMETRY
  // ===========================================================================
  let helicalPsiDeg = 25;
  let helicalPhiNDeg = 20;
  let circPitchView = '3d';     // '3d' (3D Plane + Arc) or '2d' (2D Flat) for Pc & Pcn
  let diaPitchView = 'sameDia'; // 'sameDia' | 'cut' | '3d' for Pd
  let normDiaPitchView = 'cut'; // 'cut' | '3d' for Pdn
  let helixAngleView = '3d';    // '3d' (3D Forces) | '2d' (2D Lead) for psi

  const Z1 = 18;
  const Z2 = 14;
  const RP1 = 114;
  const MOD_2D = (RP1 * 2) / Z1;
  const RP2 = (MOD_2D * Z2) / 2;
  const CD_2D = RP1 + RP2;
  const HA_2D = MOD_2D * 0.92;
  const HF_2D = MOD_2D * 1.15;
  const RA1 = RP1 + HA_2D;
  const RF1 = RP1 - HF_2D;
  const RA2 = RP2 + HA_2D;
  const RF2 = RP2 - HF_2D;

  const PRISM_IDS = [
    'normalPressureAngle', 'pitchPlaneForce',
    'transversePressureAngle',
    'tangentialForce',
    'radialForce',
    'axialForce',
    'normalForce',
  , 'helixAngle', 'baseHelixAngle', 'handOfHelix'];

  const CIRC_PITCH_IDS = ['normalCircularPitch', 'transverseCircularPitch'];
  const DIA_PITCH_IDS  = ['normalDiametralPitch', 'transverseDiametralPitch'];
  const PITCH_3D_IDS   = [...CIRC_PITCH_IDS, ...DIA_PITCH_IDS];

  const PSI_2D_IDS = [
    'axialPitch',
    'lead',
    'helixAngle',
    'baseHelixAngle',
    'virtualTeeth',
    'overlapRatio',
    'handOfHelix',
  ];

  function isHelicalPart3D(part) {
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'velocityRatio' });
    if (!part) return false;
    if (CIRC_PITCH_IDS.includes(part.id)) return circPitchView === '3d';
    if (part.id === 'transverseDiametralPitch') return diaPitchView === '3d';
    if (part.id === 'normalDiametralPitch') return normDiaPitchView === '3d';
    if (part.id === 'helixAngle') return helixAngleView === '3d';
    return part.mode === '3d';
  }

  function getPhiTDeg() {
    const phiN = (helicalPhiNDeg * Math.PI) / 180;
    const psi = (helicalPsiDeg * Math.PI) / 180;
    return (Math.atan(Math.tan(phiN) / Math.max(0.25, Math.cos(psi))) * 180) / Math.PI;
  }

  // ===========================================================================
  // 3. CONTEXTUAL INLINE CONTROLS (HOOKED BY app.js)
  // ===========================================================================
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
        renderHelicalContextBar(part, bar, refreshView);
      });
    });
  }

  function renderHelicalContextBar(part, bar, refreshView) {
    /* === HELICAL_OV3D_CTX_START === */
    if (!part) {
      if (typeof isPart3D === 'function' && isPart3D(getActiveGear(), null)) {
        bar.classList.remove('is-hidden');
        bar.innerHTML = `
          <div class="ctx-cluster">
            ${presetButtonsHtml()}
            <div class="seg-group" role="group" aria-label="Assembly layout">
              <button type="button" class="seg-btn ${!helOvExploded ? 'active' : ''}" data-hel-exp="0">Assembled</button>
              <button type="button" class="seg-btn ${helOvExploded ? 'active' : ''}" data-hel-exp="1">Exploded</button>
            </div>
            <div class="ctx-slider-panel">
              <span class="ctx-label">&theta;<sub>h</sub> = <span id="hOvPsiReadout">${helicalPsiDeg.toFixed(0)}</span>&deg;</span>
              <input type="range" min="15" max="40" step="1" value="${helicalPsiDeg}" class="flat-range" id="hOvPsiSlider" aria-label="Helix angle" />
            </div>
          </div>
          <span class="hint-chip">Drag to orbit &bull; Scroll/Pinch to zoom</span>
        `;
        bindPresetButtons(bar, part, refreshView);
        bar.querySelectorAll('[data-hel-exp]').forEach((b) => {
          b.addEventListener('click', () => {
            helOvExploded = b.dataset.helExp === '1';
            if (typeof refreshView === 'function') refreshView(part, false);
            else renderHelicalContextBar(part, bar, refreshView);
          });
        });
        const sPsi = document.getElementById('hOvPsiSlider');
        const rPsi = document.getElementById('hOvPsiReadout');
        if (sPsi && rPsi) {
          const upd = (v) => {
            helicalPsiDeg = Math.max(15, Math.min(40, Math.round(parseFloat(v) || 25)));
            sPsi.value = String(helicalPsiDeg);
            rPsi.textContent = helicalPsiDeg.toFixed(0);
          };
          sPsi.addEventListener('input', (e) => upd(e.target.value));
          sPsi.addEventListener('change', (e) => upd(e.target.value));
        }
        return true;
      }
      return false;
    }
    /* === HELICAL_OV3D_CTX_END === */
    if (!part) {
      if (typeof isPart3D === 'function' && isPart3D(getActiveGear(), null)) {
        bar.classList.remove('is-hidden');
        bar.innerHTML = `
          <div class="ctx-cluster">
            ${presetButtonsHtml()}
            <div class="ctx-slider-panel">
              <span class="ctx-label">&theta;<sub>h</sub> = <span id="hOvPsiReadout">${helicalPsiDeg.toFixed(0)}</span>&deg;</span>
              <input type="range" min="15" max="40" step="1" value="${helicalPsiDeg}" class="flat-range" id="hOvPsiSlider" aria-label="Helix angle" />
            </div>
          </div>
          <span class="hint-chip">Drag to orbit 3D helical solid</span>
        `;
        bindPresetButtons(bar, part, refreshView);
        const sPsi = document.getElementById('hOvPsiSlider');
        const rPsi = document.getElementById('hOvPsiReadout');
        if (sPsi && rPsi) {
          const upd = (v) => {
            helicalPsiDeg = Math.max(15, Math.min(40, parseFloat(v) || 25));
            sPsi.value = String(helicalPsiDeg);
            rPsi.textContent = helicalPsiDeg.toFixed(0);
          };
          sPsi.addEventListener('input', (e) => upd(e.target.value));
          sPsi.addEventListener('change', (e) => upd(e.target.value));
        }
        return true;
      }
      return false;
    }

    if (part.id === 'transverseDiametralPitch') {
      bar.classList.remove('is-hidden');
      const showPsi = diaPitchView !== 'sameDia';
      const in3D = diaPitchView === '3d';
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Diametral pitch view">
            <button type="button" class="seg-btn ${diaPitchView === 'sameDia' ? 'active' : ''}" data-pd-mode="sameDia">Same Diameter</button>
            <button type="button" class="seg-btn ${diaPitchView === 'cut' ? 'active' : ''}" data-pd-mode="cut">Helix Cut</button>
            <button type="button" class="seg-btn ${in3D ? 'active' : ''}" data-pd-mode="3d">3D Plane</button>
          </div>
          ${in3D ? presetButtonsHtml() : ''}
          ${showPsi ? `
            <div class="ctx-slider-panel">
              <span class="ctx-label">&theta;<sub>h</sub> = <span id="hPdPsiRead">${helicalPsiDeg.toFixed(1)}</span>&deg;</span>
              <input type="range" min="0" max="42" step="0.5" value="${helicalPsiDeg}" class="flat-range" id="hPdPsiSlider" />
            </div>
          ` : ''}
        </div>
      `;
      bar.querySelectorAll('[data-pd-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = b.dataset.pdMode;
          if (diaPitchView === next) return;
          const was3D = diaPitchView === '3d';
          diaPitchView = next;
          if (typeof refreshView === 'function') refreshView(part, !was3D && next === '3d');
          else renderHelicalContextBar(part, bar, refreshView);
        });
      });
      if (in3D) bindPresetButtons(bar, part, refreshView);
      const sPsi = document.getElementById('hPdPsiSlider');
      const rPsi = document.getElementById('hPdPsiRead');
      if (sPsi && rPsi) {
        const setPsi = (v) => {
          helicalPsiDeg = Math.max(0, Math.min(42, parseFloat(v)));
          sPsi.value = String(helicalPsiDeg);
          rPsi.textContent = helicalPsiDeg.toFixed(1);
        };
        sPsi.addEventListener('input', (e) => setPsi(e.target.value));
        sPsi.addEventListener('change', (e) => setPsi(e.target.value));
      }
      return true;
    }

    if (part.id === 'normalDiametralPitch') {
      bar.classList.remove('is-hidden');
      const in3D = normDiaPitchView === '3d';
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Normal diametral pitch view">
            <button type="button" class="seg-btn ${!in3D ? 'active' : ''}" data-pdn-mode="cut">Normal Cut</button>
            <button type="button" class="seg-btn ${in3D ? 'active' : ''}" data-pdn-mode="3d">3D Plane</button>
          </div>
          ${in3D ? presetButtonsHtml() : ''}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>h</sub> = <span id="hPdnPsiRead">${helicalPsiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="0" max="42" step="0.5" value="${helicalPsiDeg}" class="flat-range" id="hPdnPsiSlider" />
          </div>
          ${!in3D ? `
            <div class="seg-group">
              <button type="button" class="seg-btn ${Math.abs(helicalPsiDeg) < 0.2 ? 'active' : ''}" data-pdn-snap="0">0&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(helicalPsiDeg - 25) < 0.2 ? 'active' : ''}" data-pdn-snap="25">25&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(helicalPsiDeg - 40) < 0.2 ? 'active' : ''}" data-pdn-snap="40">40&deg;</button>
            </div>
          ` : ''}
        </div>
      `;
      bar.querySelectorAll('[data-pdn-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = b.dataset.pdnMode === '3d' ? '3d' : 'cut';
          if (normDiaPitchView === next) return;
          normDiaPitchView = next;
          if (typeof refreshView === 'function') refreshView(part, next === '3d');
          else renderHelicalContextBar(part, bar, refreshView);
        });
      });
      if (in3D) bindPresetButtons(bar, part, refreshView);
      const sPsi = document.getElementById('hPdnPsiSlider');
      const rPsi = document.getElementById('hPdnPsiRead');
      const snaps = bar.querySelectorAll('[data-pdn-snap]');
      const setPsi = (v) => {
        helicalPsiDeg = Math.max(0, Math.min(42, parseFloat(v)));
        sPsi.value = String(helicalPsiDeg);
        rPsi.textContent = helicalPsiDeg.toFixed(1);
        snaps.forEach((btn) => btn.classList.toggle('active', Math.abs(parseFloat(btn.dataset.pdnSnap) - helicalPsiDeg) < 0.2));
      };
      sPsi.addEventListener('input', (e) => setPsi(e.target.value));
      sPsi.addEventListener('change', (e) => setPsi(e.target.value));
      snaps.forEach((btn) => btn.addEventListener('click', () => setPsi(btn.dataset.pdnSnap)));
      return true;
    }

    if (CIRC_PITCH_IDS.includes(part.id)) {
      bar.classList.remove('is-hidden');
      const in3D = circPitchView === '3d';
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Circular pitch view mode">
            <button type="button" class="seg-btn ${in3D ? 'active' : ''}" data-circ-mode="3d">3D Plane</button>
            <button type="button" class="seg-btn ${!in3D ? 'active' : ''}" data-circ-mode="2d">2D Flat</button>
          </div>
          ${in3D ? presetButtonsHtml() : ''}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>h</sub> = <span id="hPitchPsiRead">${helicalPsiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="0" max="42" step="0.5" value="${helicalPsiDeg}" class="flat-range" id="hPitchPsiSlider" />
          </div>
        </div>
      `;
      bar.querySelectorAll('[data-circ-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = b.dataset.circMode === '2d' ? '2d' : '3d';
          if (circPitchView === next) return;
          circPitchView = next;
          if (typeof refreshView === 'function') refreshView(part, next === '3d');
          else renderHelicalContextBar(part, bar, refreshView);
        });
      });
      if (in3D) bindPresetButtons(bar, part, refreshView);
      const sPsi = document.getElementById('hPitchPsiSlider');
      const rPsi = document.getElementById('hPitchPsiRead');
      const setPsi = (v) => {
        helicalPsiDeg = Math.max(0, Math.min(42, parseFloat(v)));
        sPsi.value = String(helicalPsiDeg);
        rPsi.textContent = helicalPsiDeg.toFixed(1);
      };
      sPsi.addEventListener('input', (e) => setPsi(e.target.value));
      sPsi.addEventListener('change', (e) => setPsi(e.target.value));
      return true;
    }

    if (PRISM_IDS.includes(part.id)) {
      bar.classList.remove('is-hidden');
      const phiTNow = getPhiTDeg();
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>h</sub> = <span id="hPsiRead">${helicalPsiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="8" max="42" step="0.5" value="${helicalPsiDeg}" class="flat-range" id="hPsiSlider" />
          </div>
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>n</sub> = <span id="hPhiNRead">${helicalPhiNDeg.toFixed(1)}</span>&deg; (&theta;<sub>p</sub> = <span id="hPhiTRead">${phiTNow.toFixed(1)}</span>&deg;)</span>
            <input type="range" min="14.5" max="25" step="0.5" value="${helicalPhiNDeg}" class="flat-range" id="hPhiNSlider" />
          </div>
        </div>
      `;
      bindPresetButtons(bar, part, refreshView);
      const sPsi = document.getElementById('hPsiSlider');
      const rPsi = document.getElementById('hPsiRead');
      const sPhi = document.getElementById('hPhiNSlider');
      const rPhi = document.getElementById('hPhiNRead');
      const rPhiT = document.getElementById('hPhiTRead');
      const setPsi = (v) => {
        helicalPsiDeg = Math.max(8, Math.min(42, parseFloat(v)));
        sPsi.value = String(helicalPsiDeg);
        rPsi.textContent = helicalPsiDeg.toFixed(1);
        rPhiT.textContent = getPhiTDeg().toFixed(1);
      };
      const setPhi = (v) => {
        helicalPhiNDeg = Math.max(14.5, Math.min(25, parseFloat(v)));
        sPhi.value = String(helicalPhiNDeg);
        rPhi.textContent = helicalPhiNDeg.toFixed(1);
        rPhiT.textContent = getPhiTDeg().toFixed(1);
      };
      sPsi.addEventListener('input', (e) => setPsi(e.target.value));
      sPsi.addEventListener('change', (e) => setPsi(e.target.value));
      sPhi.addEventListener('input', (e) => setPhi(e.target.value));
      sPhi.addEventListener('change', (e) => setPhi(e.target.value));
      return true;
    }

    if (part.id === 'faceWidth' || part.id === 'herringboneGear') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>h</sub> = <span id="h3dPsiRead">${helicalPsiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="8" max="40" step="1" value="${helicalPsiDeg}" class="flat-range" id="h3dPsiSlider" />
          </div>
        </div>
        <span class="hint-chip">Drag to orbit 3D solid</span>
      `;
      bindPresetButtons(bar, part, refreshView);
      const sPsi = document.getElementById('h3dPsiSlider');
      const rPsi = document.getElementById('h3dPsiRead');
      const setPsi = (v) => {
        helicalPsiDeg = Math.max(8, Math.min(40, parseFloat(v)));
        sPsi.value = String(helicalPsiDeg);
        rPsi.textContent = helicalPsiDeg.toFixed(1);
      };
      sPsi.addEventListener('input', (e) => setPsi(e.target.value));
      sPsi.addEventListener('change', (e) => setPsi(e.target.value));
      return true;
    }

    if (part.id === 'helixAngle') {
      bar.classList.remove('is-hidden');
      const in3D = helixAngleView === '3d';
      const curPsi = Math.max(8, Math.min(45, helicalPsiDeg));
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Helix angle view">
            <button type="button" class="seg-btn ${in3D ? 'active' : ''}" data-a-mode="3d">3D Forces</button>
            <button type="button" class="seg-btn ${!in3D ? 'active' : ''}" data-a-mode="2d">2D Lead</button>
          </div>
          ${in3D ? presetButtonsHtml() : ''}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>h</sub> = <span id="hHaPsiRead">${curPsi.toFixed(1)}</span>&deg;</span>
            <input type="range" min="8" max="45" step="0.5" value="${curPsi}" class="flat-range" id="hHaPsiSlider" />
          </div>
          ${!in3D ? `
            <div class="seg-group">
              <button type="button" class="seg-btn ${Math.abs(curPsi - 15) < 0.2 ? 'active' : ''}" data-a-snap="15">15&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(curPsi - 25) < 0.2 ? 'active' : ''}" data-a-snap="25">25&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(curPsi - 40) < 0.2 ? 'active' : ''}" data-a-snap="40">40&deg;</button>
            </div>
          ` : ''}
        </div>
        ${in3D ? '<span class="hint-chip">Drag to orbit 3D solid</span>' : ''}
      `;
      bar.querySelectorAll('[data-a-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = b.dataset.haMode === '2d' ? '2d' : '3d';
          if (helixAngleView === next) return;
          helixAngleView = next;
          if (typeof refreshView === 'function') refreshView(part, next === '3d');
          else renderHelicalContextBar(part, bar, refreshView);
        });
      });
      if (in3D) bindPresetButtons(bar, part, refreshView);
      const slider = document.getElementById('hHaPsiSlider');
      const readout = document.getElementById('hHaPsiRead');
      const snaps = bar.querySelectorAll('[data-a-snap]');
      const setPsi = (v) => {
        helicalPsiDeg = Math.max(8, Math.min(45, parseFloat(v)));
        slider.value = String(helicalPsiDeg);
        readout.textContent = helicalPsiDeg.toFixed(1);
        snaps.forEach((btn) => btn.classList.toggle('active', Math.abs(parseFloat(btn.dataset.haSnap) - helicalPsiDeg) < 0.2));
      };
      slider.addEventListener('input', (e) => setPsi(e.target.value));
      slider.addEventListener('change', (e) => setPsi(e.target.value));
      snaps.forEach((btn) => btn.addEventListener('click', () => setPsi(btn.dataset.haSnap)));
      return true;
    }

    if (PSI_2D_IDS.includes(part.id)) {
      bar.classList.remove('is-hidden');
      const minPsi = part.id === 'axialPitch' ? 10 : 8;
      const curPsi = Math.max(minPsi, helicalPsiDeg);
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&theta;<sub>h</sub> = <span id="h2dPsiRead">${curPsi.toFixed(1)}</span>&deg;</span>
            <input type="range" min="${minPsi}" max="45" step="0.5" value="${curPsi}" class="flat-range" id="h2dPsiSlider" />
          </div>
          <div class="seg-group">
            <button type="button" class="seg-btn ${Math.abs(curPsi - 15) < 0.2 ? 'active' : ''}" data-hpsi="15">15&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(curPsi - 25) < 0.2 ? 'active' : ''}" data-hpsi="25">25&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(curPsi - 40) < 0.2 ? 'active' : ''}" data-hpsi="40">40&deg;</button>
          </div>
        </div>
      `;
      const slider = document.getElementById('h2dPsiSlider');
      const readout = document.getElementById('h2dPsiRead');
      const snaps = bar.querySelectorAll('[data-hpsi]');
      const setPsi = (v) => {
        helicalPsiDeg = Math.max(minPsi, Math.min(45, parseFloat(v)));
        slider.value = String(helicalPsiDeg);
        readout.textContent = helicalPsiDeg.toFixed(1);
        snaps.forEach((b) => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.hpsi) - helicalPsiDeg) < 0.2));
      };
      slider.addEventListener('input', (e) => setPsi(e.target.value));
      slider.addEventListener('change', (e) => setPsi(e.target.value));
      snaps.forEach((b) => b.addEventListener('click', () => setPsi(b.dataset.hpsi)));
      return true;
    }

    return false;
  }

  // ===========================================================================
  // 4. SHARED DRAWING PRIMITIVES & COLLISION-FREE LABEL PLACER
  // ===========================================================================
  let placedPills = [];

  function resetLabelLayout() {
    placedPills = [];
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
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 2) return;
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
    const headSize = Math.min(dist * 0.45, 7 + width);
    drawArrowHead(ctx, x2, y2, ang, color, headSize);
    if (bothEnds) drawArrowHead(ctx, x1, y1, ang + Math.PI, color, headSize);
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
    drawArrowHead(ctx, tipX, tipY, tang, color, 8.5);
    ctx.restore();
  }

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

  function pillCollides(rx, ry, w, h, pad = 3) {
    for (let i = 0; i < placedPills.length; i++) {
      const p = placedPills[i];
      if (rx < p.x + p.w + pad && rx + w + pad > p.x && ry < p.y + p.h + pad && ry + h + pad > p.y) {
        return true;
      }
    }
    return false;
  }

  function drawLabelPill(ctx, sx, sy, text, borderColor = COL.ink, align = 'center', fillBg = '#FFFFFF', anchor = null) {
    if (!showLabels) return;
    ctx.save();
    const isNarrow = viewW < 460;
    const fontSize = isNarrow ? 10 : 11;
    ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
    const tw = ctx.measureText(text).width;
    const padX = isNarrow ? 5 : 7;
    const h = isNarrow ? 18 : 21;
    const w = Math.min(viewW - 16, tw + padX * 2);

    const minX = 6, maxX = Math.max(6, viewW - w - 6);
    const minY = 6, maxY = Math.max(6, viewH - h - 6);

    let baseX = sx - w / 2;
    if (align === 'left') baseX = sx;
    if (align === 'right') baseX = sx - w;
    let baseY = sy - h / 2;

    baseX = Math.max(minX, Math.min(maxX, baseX));
    baseY = Math.max(minY, Math.min(maxY, baseY));

    let rx = baseX;
    let ry = baseY;

    if (pillCollides(rx, ry, w, h, 3)) {
      const stepY = h + 5;
      const stepX = Math.max(28, Math.round(w * 0.45));
      let best = null;
      let bestDistSq = Infinity;

      const trySlot = (cx, cy) => {
        const tx = Math.max(minX, Math.min(maxX, cx));
        const ty = Math.max(minY, Math.min(maxY, cy));
        if (!pillCollides(tx, ty, w, h, 3)) {
          const d2 = (tx - baseX) * (tx - baseX) + (ty - baseY) * (ty - baseY);
          if (d2 < bestDistSq) {
            bestDistSq = d2;
            best = { x: tx, y: ty };
          }
        }
      };

      for (let ring = 1; ring <= 6; ring++) {
        const dy = ring * stepY;
        const dx = ring * stepX;
        trySlot(baseX, baseY - dy);
        trySlot(baseX, baseY + dy);
        trySlot(baseX - dx, baseY);
        trySlot(baseX + dx, baseY);
        trySlot(baseX - dx, baseY - dy);
        trySlot(baseX + dx, baseY - dy);
        trySlot(baseX - dx, baseY + dy);
        trySlot(baseX + dx, baseY + dy);
        if (best) break;
      }

      if (!best) {
        for (let gy = minY; gy <= maxY; gy += stepY) {
          for (let gx = minX; gx <= maxX; gx += 26) {
            trySlot(gx, gy);
          }
        }
      }

      if (best) {
        rx = best.x;
        ry = best.y;
      }
    }

    placedPills.push({ x: rx, y: ry, w, h, text });

    const ax = anchor ? anchor.x : sx;
    const ay = anchor ? anchor.y : sy;
    const cxBox = rx + w / 2;
    const cyBox = ry + h / 2;
    if (anchor && Math.hypot(cxBox - ax, cyBox - ay) > Math.max(w * 0.55, 28)) {
      const ex = Math.max(rx, Math.min(rx + w, ax));
      const ey = Math.max(ry, Math.min(ry + h, ay));
      ctx.strokeStyle = borderColor;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.0;
      ctx.setLineDash([3, 2]);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1.0;
    }

    ctx.fillStyle = fillBg;
    ctx.fillRect(rx, ry, w, h);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.15;
    ctx.strokeRect(rx, ry, w, h);

    ctx.fillStyle = COL.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, rx + w / 2, ry + h / 2 + 0.5, w - 4);
    ctx.restore();
  }

  // ===========================================================================
  // 5. 2D TRANSVERSE INVOLUTE HELICAL GEAR DRAWING PRIMITIVES
  // ===========================================================================
  function involutePt(rb, t, baseAngle, sign) {
    const r = rb * Math.sqrt(1 + t * t);
    const theta = baseAngle + sign * (t - Math.atan(t));
    return { x: r * Math.cos(theta), y: r * Math.sin(theta) };
  }

  function traceInvoluteGear(ctx, cx, cy, z, rp, ra, rf, rot) {
    const alpha = (20 * Math.PI) / 180;
    const rb = rp * Math.cos(alpha);
    const invAlpha = Math.tan(alpha) - alpha;
    const pitchAng = (2 * Math.PI) / z;
    const halfToothP = (Math.PI / (2 * z)) * 0.96;
    const halfToothB = halfToothP + invAlpha;
    const tMax = Math.sqrt(Math.max(0.01, (ra / rb) * (ra / rb) - 1));
    const tipSpan = tMax - Math.atan(tMax);
    const filletAng = 0.014;
    const rFilTop = Math.min(rb, rf + 3.0);
    const steps = 6;

    ctx.beginPath();
    for (let i = 0; i < z; i++) {
      const cA = -Math.PI / 2 + rot + i * pitchAng;
      const aBaseL = cA - halfToothB;
      const aRootL = aBaseL - filletAng;
      const prevARootR = cA - pitchAng + halfToothB + filletAng;

      if (i === 0) {
        ctx.moveTo(cx + rf * Math.cos(aRootL), cy + rf * Math.sin(aRootL));
      } else {
        ctx.arc(cx, cy, rf, prevARootR, aRootL, false);
      }

      ctx.quadraticCurveTo(
        cx + rf * Math.cos(aBaseL), cy + rf * Math.sin(aBaseL),
        cx + rFilTop * Math.cos(aBaseL), cy + rFilTop * Math.sin(aBaseL)
      );

      for (let s = 0; s <= steps; s++) {
        const pt = involutePt(rb, (s / steps) * tMax, aBaseL, 1);
        ctx.lineTo(cx + pt.x, cy + pt.y);
      }

      const aBaseR = cA + halfToothB;
      ctx.arc(cx, cy, ra, aBaseL + tipSpan, aBaseR - tipSpan, false);

      for (let s = steps; s >= 0; s--) {
        const pt = involutePt(rb, (s / steps) * tMax, aBaseR, -1);
        ctx.lineTo(cx + pt.x, cy + pt.y);
      }

      ctx.lineTo(cx + rFilTop * Math.cos(aBaseR), cy + rFilTop * Math.sin(aBaseR));
      const aRootR = aBaseR + filletAng;
      ctx.quadraticCurveTo(
        cx + rf * Math.cos(aBaseR), cy + rf * Math.sin(aBaseR),
        cx + rf * Math.cos(aRootR), cy + rf * Math.sin(aRootR)
      );
    }

    const lastR = -Math.PI / 2 + rot + (z - 1) * pitchAng + halfToothB + filletAng;
    const firstL = -Math.PI / 2 + rot + z * pitchAng - halfToothB - filletAng;
    ctx.arc(cx, cy, rf, lastR, firstL, false);
    ctx.closePath();
  }

  // ===========================================================================
  // 6. DEDICATED 2D HELICAL TRIGONOMETRIC & SCHEMATIC VIEWS
  // ===========================================================================
  function drawFadedLabel(ctx, alpha, sx, sy, text, borderColor, align, fillBg, anchor = null) {
    if (alpha < 0.65) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    drawLabelPill(ctx, sx, sy, text, borderColor, align, fillBg, anchor);
    ctx.restore();
  }

  function renderAxialPitch2D() {
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const cosP = Math.cos(psiRad);
    const sinP = Math.sin(psiRad);
    const tanP = Math.max(0.16, Math.tan(psiRad));
    const cx = viewW * 0.5;
    const cy = viewH * 0.51;

    const cylHalfW = Math.min(viewW * 0.36, 174);
    const cylHalfH = Math.min(viewH * 0.34, 118);
    const shaftHalfW = Math.max(13, cylHalfW * 0.19);
    const shaftH = Math.min(24, Math.max(12, (viewH * 0.5 - cylHalfH) - 16));

    const maxPx = cylHalfH * 1.38;
    const maxPc = cylHalfW * 0.96;
    let pxPx = maxPx;
    let pcPx = pxPx * tanP;
    if (pcPx > maxPc) {
      pcPx = maxPc;
      pxPx = pcPx / tanP;
    }

    const xA = cx - pcPx * 0.42;
    const yTop = cy - pxPx * 0.5;
    const yBot = cy + pxPx * 0.5;
    const A = { x: xA, y: yTop };
    const B = { x: xA + pcPx, y: yTop };
    const C = { x: xA, y: yBot };

    const tx = sinP, ty = -cosP;
    const nx = cosP, ny = sinP;
    const stripeHalf = Math.max(5, Math.min(13, pcPx * cosP * 0.18));

    ctx2d.save();
    ctx2d.fillStyle = 'rgba(242, 242, 242, 0.72)';
    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.28)';
    ctx2d.lineWidth = 1.15;
    ctx2d.fillRect(cx - shaftHalfW, cy - cylHalfH - shaftH, shaftHalfW * 2, shaftH);
    ctx2d.strokeRect(cx - shaftHalfW, cy - cylHalfH - shaftH, shaftHalfW * 2, shaftH);
    ctx2d.fillRect(cx - shaftHalfW, cy + cylHalfH, shaftHalfW * 2, shaftH);
    ctx2d.strokeRect(cx - shaftHalfW, cy + cylHalfH, shaftHalfW * 2, shaftH);

    const grad = ctx2d.createLinearGradient(cx - cylHalfW, 0, cx + cylHalfW, 0);
    grad.addColorStop(0, '#E4E4E8');
    grad.addColorStop(0.30, '#FFFFFF');
    grad.addColorStop(0.72, '#F7F7F9');
    grad.addColorStop(1, '#DCDCE2');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);
    ctx2d.clip();

    const span = (cylHalfH * 2) / Math.max(0.4, cosP) + 60;
    for (let k = -4; k <= 5; k++) {
      const xm = xA + k * pcPx;
      const pUp = { x: xm + tx * span, y: yTop + ty * span };
      const pDn = { x: xm - tx * span, y: yTop - ty * span };
      const isPair = k === 0 || k === 1;

      ctx2d.beginPath();
      ctx2d.moveTo(pUp.x - nx * stripeHalf, pUp.y - ny * stripeHalf);
      ctx2d.lineTo(pUp.x + nx * stripeHalf, pUp.y + ny * stripeHalf);
      ctx2d.lineTo(pDn.x + nx * stripeHalf, pDn.y + ny * stripeHalf);
      ctx2d.lineTo(pDn.x - nx * stripeHalf, pDn.y - ny * stripeHalf);
      ctx2d.closePath();
      ctx2d.fillStyle = isPair ? 'rgba(67, 56, 202, 0.11)' : 'rgba(20, 20, 20, 0.035)';
      ctx2d.fill();
      ctx2d.strokeStyle = isPair ? 'rgba(67, 56, 202, 0.42)' : 'rgba(20, 20, 20, 0.16)';
      ctx2d.lineWidth = isPair ? 1.25 : 0.9;
      ctx2d.stroke();

      ctx2d.strokeStyle = isPair ? COL.ink : 'rgba(20, 20, 20, 0.25)';
      ctx2d.lineWidth = isPair ? 1.45 : 0.85;
      ctx2d.setLineDash([5, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(pDn.x, pDn.y);
      ctx2d.lineTo(pUp.x, pUp.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }
    ctx2d.restore();

    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.45)';
    ctx2d.lineWidth = 1.35;
    ctx2d.strokeRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.28)';
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([7, 4, 2, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - cylHalfH - shaftH - 6);
    ctx2d.lineTo(cx, cy + cylHalfH + shaftH + 6);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.beginPath();
    ctx2d.moveTo(A.x, A.y);
    ctx2d.lineTo(B.x, B.y);
    ctx2d.lineTo(C.x, C.y);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(67, 56, 202, 0.16)';
    ctx2d.fill();

    const arcR = Math.min(40, pxPx * 0.42);
    ctx2d.beginPath();
    ctx2d.moveTo(C.x, C.y);
    ctx2d.arc(C.x, C.y, arcR, -Math.PI / 2, -Math.PI / 2 + psiRad, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(185, 28, 28, 0.24)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.8;
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.75;
    ctx2d.beginPath();
    ctx2d.moveTo(B.x, B.y);
    ctx2d.lineTo(C.x, C.y);
    ctx2d.stroke();
    ctx2d.restore();

    drawRightAngleMark(ctx2d, A.x, A.y, 1, 0, 0, 1, Math.min(10, pcPx * 0.35), COL.ink);

    ctx2d.save();
    ctx2d.globalAlpha = 0.42;
    drawVector(ctx2d, A.x, A.y, B.x, B.y, COL.blue, 2.0, true);
    ctx2d.restore();

    drawVector(ctx2d, A.x, A.y, C.x, C.y, COL.violet, 3.2, true);

    drawDot(ctx2d, A.x, A.y, COL.violet, 4.8);
    drawDot(ctx2d, C.x, C.y, COL.violet, 4.8);
    drawDot(ctx2d, B.x, B.y, COL.blue, 3.8);

    drawLabelPill(ctx2d, xA - 12, cy, 'Px \u00B7 Axial Pitch', COL.violet, 'right', COL.violetTint, { x: xA, y: cy });
    drawLabelPill(ctx2d, C.x + Math.max(16, pcPx * 0.45), C.y - 16, `\u03B8h = ${helicalPsiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint, C);
    drawFadedLabel(ctx2d, 0.48, (A.x + B.x) * 0.5, A.y - 16, 'Pc \u00B7 Circular Pitch', COL.blue, 'center', COL.blueTint, { x: (A.x + B.x) * 0.5, y: A.y });
    drawFadedLabel(ctx2d, 0.55, cx, cy - cylHalfH - shaftH - 12, 'Shaft Axis', COL.gray600, 'center', '#FFFFFF');
  }

  function renderPitchCylinderTriangle2D(part) {
    // 2D Flat unwrapped view of Circular Pitch (Pc) & Normal Circular Pitch (Pcn)
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const cosP = Math.cos(psiRad);
    const sinP = Math.sin(psiRad);
    const cx = viewW * 0.5;
    const cy = viewH * 0.51;

    const cylHalfW = Math.min(viewW * 0.36, 178);
    const cylHalfH = Math.min(viewH * 0.32, 114);
    const shaftHalfW = Math.max(14, cylHalfW * 0.20);
    const shaftH = Math.min(24, Math.max(12, (viewH * 0.5 - cylHalfH) - 16));

    const pcPx = Math.min(cylHalfW * 0.62, 108);
    const stripeHalf = pcPx * 0.16;
    const tx = sinP, ty = -cosP;
    const nx = cosP, ny = sinP;

    const isPc = part.id === 'transverseCircularPitch';
    const isPcn = part.id === 'normalCircularPitch';
    const aPc = isPc ? 1.0 : 0.36;
    const aPcn = isPcn ? 1.0 : 0.36;

    ctx2d.save();
    ctx2d.fillStyle = COL.gray100;
    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.32)';
    ctx2d.lineWidth = 1.2;
    ctx2d.fillRect(cx - shaftHalfW, cy - cylHalfH - shaftH, shaftHalfW * 2, shaftH);
    ctx2d.strokeRect(cx - shaftHalfW, cy - cylHalfH - shaftH, shaftHalfW * 2, shaftH);
    ctx2d.fillRect(cx - shaftHalfW, cy + cylHalfH, shaftHalfW * 2, shaftH);
    ctx2d.strokeRect(cx - shaftHalfW, cy + cylHalfH, shaftHalfW * 2, shaftH);

    const grad = ctx2d.createLinearGradient(cx - cylHalfW, 0, cx + cylHalfW, 0);
    grad.addColorStop(0, '#E4E4E9');
    grad.addColorStop(0.28, '#FFFFFF');
    grad.addColorStop(0.72, '#F7F7F9');
    grad.addColorStop(1, '#DCDCE2');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);
    ctx2d.clip();

    const diagHalf = cylHalfH / Math.max(0.45, cosP) + 40;
    for (let k = -3; k <= 3; k++) {
      const xm = cx + (k - 0.5) * pcPx;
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
      ctx2d.lineWidth = isMain ? 1.2 : 0.9;
      ctx2d.stroke();

      ctx2d.strokeStyle = isMain ? COL.ink : COL.gray500;
      ctx2d.lineWidth = isMain ? 1.45 : 0.85;
      ctx2d.setLineDash([5, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(pBot.x, pBot.y);
      ctx2d.lineTo(pTop.x, pTop.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }
    ctx2d.restore();

    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.45)';
    ctx2d.lineWidth = 1.4;
    ctx2d.strokeRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.26)';
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([7, 4, 2, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - cylHalfH - shaftH - 6);
    ctx2d.lineTo(cx, cy + cylHalfH + shaftH + 6);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    const A = { x: cx - pcPx * 0.5, y: cy - 12 };
    const B = { x: cx + pcPx * 0.5, y: cy - 12 };
    const pcnLen = pcPx * cosP;
    const Foot = { x: A.x + nx * pcnLen, y: A.y + ny * pcnLen };

    if (helicalPsiDeg > 0.3) {
      ctx2d.beginPath();
      ctx2d.moveTo(A.x, A.y);
      ctx2d.lineTo(B.x, B.y);
      ctx2d.lineTo(Foot.x, Foot.y);
      ctx2d.closePath();
      ctx2d.fillStyle = isPc ? 'rgba(29, 78, 216, 0.14)' : 'rgba(15, 118, 110, 0.18)';
      ctx2d.fill();

      const arcR = Math.min(34, pcnLen * 0.44);
      ctx2d.beginPath();
      ctx2d.moveTo(A.x, A.y);
      ctx2d.arc(A.x, A.y, arcR, 0, psiRad, false);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(185, 28, 28, 0.22)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.7;
      ctx2d.stroke();

      ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.55)';
      ctx2d.lineWidth = 1.5;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(Foot.x, Foot.y);
      ctx2d.lineTo(B.x, B.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }
    ctx2d.restore();

    if (helicalPsiDeg > 0.3) {
      drawRightAngleMark(ctx2d, Foot.x, Foot.y, -nx, -ny, tx, ty, 10, COL.ink);
    }

    ctx2d.save(); ctx2d.globalAlpha = aPc;
    drawVector(ctx2d, A.x, A.y, B.x, B.y, COL.blue, isPc ? 3.2 : 2.1, true);
    ctx2d.restore();

    ctx2d.save(); ctx2d.globalAlpha = aPcn;
    drawVector(ctx2d, A.x, A.y, Foot.x, Foot.y, COL.emerald, isPcn ? 3.2 : 2.1, true);
    ctx2d.restore();

    drawDot(ctx2d, A.x, A.y, COL.ink, 4.2);
    drawDot(ctx2d, B.x, B.y, COL.blue, isPc ? 4.6 : 3.4);
    drawDot(ctx2d, Foot.x, Foot.y, COL.emerald, isPcn ? 4.8 : 3.4);

    const pcMid = { x: (A.x + B.x) * 0.5, y: A.y };
    const pcnMid = { x: (A.x + Foot.x) * 0.5, y: (A.y + Foot.y) * 0.5 };
    const pcnText = helicalPsiDeg < 0.3 ? 'Pcn \u00B7 Normal Pitch (= Pc)' : 'Pcn \u00B7 Normal Pitch';

    if (isPc) {
      drawLabelPill(ctx2d, pcMid.x, pcMid.y - 18, 'Pc \u00B7 Circular Pitch', COL.blue, 'center', COL.blueTint, pcMid);
      drawFadedLabel(ctx2d, aPcn, pcnMid.x, pcnMid.y + 22, pcnText, COL.emerald, 'center', COL.emeraldTint, pcnMid);
    } else {
      drawLabelPill(ctx2d, pcnMid.x, pcnMid.y + 22, pcnText, COL.emerald, 'center', COL.emeraldTint, pcnMid);
      drawFadedLabel(ctx2d, aPc, pcMid.x, pcMid.y - 18, 'Pc \u00B7 Circular Pitch', COL.blue, 'center', COL.blueTint, pcMid);
    }
    if (helicalPsiDeg >= 0.3) {
      drawLabelPill(ctx2d, A.x - 12, A.y + 18, `\u03B8h = ${helicalPsiDeg.toFixed(1)}\u00B0`, COL.orange, 'right', COL.orangeTint, A);
    }
  }

  function drawFadedHelicalUnrollCylinder(ctx, cx, yTop, yBot, rCyl, accent, opts = {}) {
    const h = Math.max(32, yBot - yTop);
    const ry = Math.max(5, Math.min(13, rCyl * 0.30));
    const stub = opts.stub || 14;
    const rShaft = Math.max(5, rCyl * 0.34);

    ctx.save();
    ctx.fillStyle = 'rgba(242, 242, 242, 0.72)';
    ctx.strokeStyle = 'rgba(20, 20, 20, 0.24)';
    ctx.lineWidth = 1.05;
    ctx.fillRect(cx - rShaft, yTop - stub, rShaft * 2, stub);
    ctx.strokeRect(cx - rShaft, yTop - stub, rShaft * 2, stub);
    ctx.fillRect(cx - rShaft, yBot, rShaft * 2, stub);
    ctx.strokeRect(cx - rShaft, yBot, rShaft * 2, stub);

    const grad = ctx.createLinearGradient(cx - rCyl, 0, cx + rCyl, 0);
    grad.addColorStop(0, 'rgba(218, 218, 224, 0.42)');
    grad.addColorStop(0.32, 'rgba(255, 255, 255, 0.72)');
    grad.addColorStop(0.75, 'rgba(242, 242, 246, 0.50)');
    grad.addColorStop(1, 'rgba(210, 210, 216, 0.42)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx - rCyl, yTop);
    ctx.ellipse(cx, yTop, rCyl, ry, 0, Math.PI, Math.PI * 2, false);
    ctx.lineTo(cx + rCyl, yBot);
    ctx.ellipse(cx, yBot, rCyl, ry, 0, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();

    if (opts.innerR && opts.innerR > 4) {
      const rIn = opts.innerR;
      const ryIn = Math.max(4, rIn * 0.30);
      ctx.fillStyle = 'rgba(67, 56, 202, 0.10)';
      ctx.beginPath();
      ctx.moveTo(cx - rIn, yTop);
      ctx.ellipse(cx, yTop, rIn, ryIn, 0, Math.PI, Math.PI * 2, false);
      ctx.lineTo(cx + rIn, yBot);
      ctx.ellipse(cx, yBot, rIn, ryIn, 0, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(67, 56, 202, 0.45)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx - rIn, yTop); ctx.lineTo(cx - rIn, yBot);
      ctx.moveTo(cx + rIn, yTop); ctx.lineTo(cx + rIn, yBot);
      ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, yTop, rIn, ryIn, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, yBot, rIn, ryIn, 0, 0, Math.PI, false); ctx.stroke();

      const steps = 32;
      for (let i = 0; i < steps; i++) {
        const t0 = i / steps, t1 = (i + 1) / steps;
        const th0 = -Math.PI / 2 + t0 * Math.PI * 2;
        const th1 = -Math.PI / 2 + t1 * Math.PI * 2;
        const front = Math.cos(th0) >= 0;
        ctx.beginPath();
        ctx.moveTo(cx + rIn * Math.sin(th0), yTop + t0 * h + ryIn * Math.cos(th0));
        ctx.lineTo(cx + rIn * Math.sin(th1), yTop + t1 * h + ryIn * Math.cos(th1));
        ctx.strokeStyle = opts.innerAccent || COL.violet;
        ctx.globalAlpha = front ? 0.65 : 0.24;
        ctx.lineWidth = front ? 2.0 : 1.15;
        if (!front) ctx.setLineDash([3, 3]); else ctx.setLineDash([]);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1.0;
    }

    ctx.strokeStyle = 'rgba(20, 20, 20, 0.26)';
    ctx.lineWidth = 1.1;
    if (opts.dashedOuter) ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx - rCyl, yTop); ctx.lineTo(cx - rCyl, yBot);
    ctx.moveTo(cx + rCyl, yTop); ctx.lineTo(cx + rCyl, yBot);
    ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, yTop, rCyl, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, yBot, rCyl, ry, 0, 0, Math.PI, false); ctx.stroke();
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.ellipse(cx, yBot, rCyl, ry, 0, Math.PI, Math.PI * 2, false); ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(20, 20, 20, 0.22)';
    ctx.lineWidth = 0.95;
    ctx.setLineDash([6, 3, 2, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, yTop - stub - 6);
    ctx.lineTo(cx, yBot + stub + 6);
    ctx.stroke();
    ctx.setLineDash([]);

    const steps = 36;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps, t1 = (i + 1) / steps;
      const th0 = -Math.PI / 2 + t0 * Math.PI * 2;
      const th1 = -Math.PI / 2 + t1 * Math.PI * 2;
      const front = Math.cos(th0) >= 0;
      ctx.beginPath();
      ctx.moveTo(cx + rCyl * Math.sin(th0), yTop + t0 * h + ry * Math.cos(th0));
      ctx.lineTo(cx + rCyl * Math.sin(th1), yTop + t1 * h + ry * Math.cos(th1));
      ctx.strokeStyle = accent;
      ctx.globalAlpha = front ? 0.56 : 0.20;
      ctx.lineWidth = front ? 2.0 : 1.15;
      if (!front) ctx.setLineDash([3, 3]); else ctx.setLineDash([]);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1.0;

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

    if (opts.unrollToX !== undefined && opts.unrollToX > cx + rCyl + 6) {
      const midX = (cx + rCyl + opts.unrollToX) * 0.5;
      const arcY = yBot + ry + 8;
      ctx.strokeStyle = 'rgba(29, 78, 216, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + rCyl * 0.4, yBot + ry * 0.85);
      ctx.quadraticCurveTo(midX, arcY + 6, opts.unrollToX - 2, yBot + 2);
      ctx.stroke();
      drawArrowHead(ctx, opts.unrollToX - 2, yBot + 2, -0.32, 'rgba(29, 78, 216, 0.62)', 6.5);
    }

    ctx.restore();
  }

  function renderDiametralSameDia2D() {
    // Crystal-Clear 1-Second Visual for Diametral Pitch (Pd = T / d):
    // Two gears of the EXACT SAME Pitch Diameter d (2 in):
    // Left = Coarse (Pd = 5 -> 10 large teeth) | Right = Fine (Pd = 10 -> 20 small teeth)
    const isNarrow = viewW < 460;
    const cy = viewH * 0.51;
    const xL = viewW * 0.27;
    const xR = viewW * 0.73;
    const rP = Math.min(viewW * 0.165, viewH * 0.24, 92);

    const drawCompareGear = (cx, zCount, accent, tint, topLbl, botLbl) => {
      const m = (rP * 2) / zCount;
      const rA = rP + m * 0.90;
      const rF = rP - m * 1.12;
      const rBore = rP * 0.26;

      ctx2d.save();
      traceInvoluteGear(ctx2d, cx, cy, zCount, rP, rA, rF, 0);
      ctx2d.fillStyle = tint;
      ctx2d.fill();
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.25;
      ctx2d.stroke();

      // Hub bore
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rBore, 0, Math.PI * 2);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fill();
      ctx2d.stroke();

      // Exact identical Pitch Circle (d) on both gears
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rP, 0, Math.PI * 2);
      ctx2d.strokeStyle = accent;
      ctx2d.lineWidth = 1.8;
      ctx2d.setLineDash([7, 4, 2, 4]);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.restore();

      // Horizontal Pitch Diameter d arrow across pitch circle
      drawVector(ctx2d, cx - rP, cy, cx + rP, cy, accent, 2.0, true);
      drawDot(ctx2d, cx - rP, cy, accent, 3.6);
      drawDot(ctx2d, cx + rP, cy, accent, 3.6);

      const yTop = cy - rA - (isNarrow ? 18 : 24);
      const yBot = cy + rA + (isNarrow ? 18 : 24);
      drawLabelPill(ctx2d, cx, yTop, topLbl, accent, 'center', tint);
      drawLabelPill(ctx2d, cx, yBot, botLbl, COL.ink, 'center', '#FFFFFF');
    };

    // Subtle vertical divider between the two identical-diameter gears
    ctx2d.save();
    ctx2d.strokeStyle = COL.gray200;
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([4, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(viewW * 0.5, 22);
    ctx2d.lineTo(viewW * 0.5, viewH - 22);
    ctx2d.stroke();
    ctx2d.restore();

    drawCompareGear(
      xL, 10, COL.blue, COL.blueTint,
      isNarrow ? 'Pd = 5 (10T / 2")' : 'Pd = 5 (T = 10, d = 2")',
      isNarrow ? 'd = 2" (Coarse)' : 'd = 2" (Larger Teeth)'
    );
    drawCompareGear(
      xR, 20, COL.emerald, COL.emeraldTint,
      isNarrow ? 'Pd = 10 (20T / 2")' : 'Pd = 10 (T = 20, d = 2")',
      isNarrow ? 'd = 2" (Fine)' : 'd = 2" (Smaller Teeth)'
    );
  }

  function renderDiametralCutCompare2D(part) {
    // 2-Panel Physical Cutaway (NO abstract arrow triangle):
    // LEFT: Top-down helical gear cylinder with horizontal Front Cut (Pd) vs 90 deg Normal Cut (Pdn)
    // RIGHT: Exact sliced teeth packed inside an IDENTICAL fixed-width ruler span
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const cosP = Math.cos(psiRad);
    const sinP = Math.sin(psiRad);
    const isPdn = part.id === 'normalDiametralPitch';
    const aPdn = isPdn ? 1.0 : 0.34;
    const aPd  = isPdn ? 0.34 : 1.0;
    const isNarrow = viewW < 520;

    // -------------------------------------------------------------------------
    // LEFT PANEL: Top-Down Helical Gear Cylinder + Two Section Cut Lines
    // -------------------------------------------------------------------------
    const cylCx = viewW * (isNarrow ? 0.22 : 0.25);
    const cylCy = viewH * 0.52;
    const cylHalfW = Math.min(viewW * (isNarrow ? 0.16 : 0.17), 96);
    const cylHalfH = Math.min(viewH * 0.30, 104);
    const shHalfW = Math.max(9, cylHalfW * 0.24);
    const shH = Math.min(18, Math.max(10, (viewH * 0.48 - cylHalfH) - 16));

    const toothStep = Math.max(24, cylHalfW * 0.56);
    const bandHalf = toothStep * 0.20;
    const tx = sinP, ty = -cosP;
    const nx = cosP, ny = sinP;

    ctx2d.save();
    // Vertical shaft stubs
    ctx2d.fillStyle = COL.gray100;
    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.32)';
    ctx2d.lineWidth = 1.1;
    ctx2d.fillRect(cylCx - shHalfW, cylCy - cylHalfH - shH, shHalfW * 2, shH);
    ctx2d.strokeRect(cylCx - shHalfW, cylCy - cylHalfH - shH, shHalfW * 2, shH);
    ctx2d.fillRect(cylCx - shHalfW, cylCy + cylHalfH, shHalfW * 2, shH);
    ctx2d.strokeRect(cylCx - shHalfW, cylCy + cylHalfH, shHalfW * 2, shH);

    // Cylinder shading
    const grad = ctx2d.createLinearGradient(cylCx - cylHalfW, 0, cylCx + cylHalfW, 0);
    grad.addColorStop(0, '#E4E4E8');
    grad.addColorStop(0.32, '#FFFFFF');
    grad.addColorStop(0.72, '#F7F7F9');
    grad.addColorStop(1, '#DCDCE2');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(cylCx - cylHalfW, cylCy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    // Clipped slanted teeth
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cylCx - cylHalfW, cylCy - cylHalfH, cylHalfW * 2, cylHalfH * 2);
    ctx2d.clip();
    const diagSpan = cylHalfH / Math.max(0.45, cosP) + 40;
    for (let k = -4; k <= 4; k++) {
      const xm = cylCx + k * toothStep;
      const pTop = { x: xm + tx * diagSpan, y: cylCy + ty * diagSpan };
      const pBot = { x: xm - tx * diagSpan, y: cylCy - ty * diagSpan };
      ctx2d.beginPath();
      ctx2d.moveTo(pTop.x - nx * bandHalf, pTop.y - ny * bandHalf);
      ctx2d.lineTo(pTop.x + nx * bandHalf, pTop.y + ny * bandHalf);
      ctx2d.lineTo(pBot.x + nx * bandHalf, pBot.y + ny * bandHalf);
      ctx2d.lineTo(pBot.x - nx * bandHalf, pBot.y - ny * bandHalf);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(20, 20, 20, 0.08)';
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.24)';
      ctx2d.lineWidth = 1.0;
      ctx2d.stroke();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.35;
    ctx2d.strokeRect(cylCx - cylHalfW, cylCy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    // Cut Line A (Front Cut, horizontal) & Cut Line B (Normal Cut, tilted by psi)
    // Both intersect squarely at (cylCx, cylCy) on the k = 0 center tooth ridge
    const cutX = cylCx;
    const cutY = cylCy;

    // Subtle dashed centerline along the k = 0 tooth ridge
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cylCx - cylHalfW, cylCy - cylHalfH, cylHalfW * 2, cylHalfH * 2);
    ctx2d.clip();
    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.42)';
    ctx2d.lineWidth = 1.15;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(cutX - tx * diagSpan, cutY - ty * diagSpan);
    ctx2d.lineTo(cutX + tx * diagSpan, cutY + ty * diagSpan);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    // Shaded helix angle psi sector directly between Front Cut (0) and Normal Cut (+psiRad)
    if (helicalPsiDeg > 0.3) {
      const angR = Math.min(44, cylHalfW * 0.56);
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(cutX, cutY);
      ctx2d.arc(cutX, cutY, angR, 0, psiRad, false);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(185, 28, 28, 0.24)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.9;
      ctx2d.stroke();
      ctx2d.restore();
    }

    // Cut Line A: Horizontal Front / Rotation Cut (Blue)
    const cutLen = cylHalfW + 10;
    ctx2d.save();
    ctx2d.globalAlpha = aPd;
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = isPdn ? 1.8 : 2.8;
    ctx2d.setLineDash([7, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(cutX - cutLen, cutY);
    ctx2d.lineTo(cutX + cutLen, cutY);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    // Cut Line B: Tilted 90-deg Normal Cut perpendicular to teeth (Orange)
    const nCutHalf = cylHalfW + 8;
    const nX1 = cutX - nx * nCutHalf;
    const nY1 = cutY - ny * nCutHalf;
    const nX2 = cutX + nx * nCutHalf;
    const nY2 = cutY + ny * nCutHalf;
    ctx2d.save();
    ctx2d.globalAlpha = aPdn;
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = isPdn ? 2.8 : 1.8;
    ctx2d.setLineDash([7, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(nX1, nY1);
    ctx2d.lineTo(nX2, nY2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    // 90-deg square on opposite side of intersection (between -n and -t) so psi arc stays unobstructed
    if (helicalPsiDeg > 1) {
      ctx2d.save();
      ctx2d.globalAlpha = Math.max(0.60, aPdn);
      drawRightAngleMark(ctx2d, cutX, cutY, -nx, -ny, -tx, -ty, 9, COL.ink);
      ctx2d.restore();
    }

    drawDot(ctx2d, cutX, cutY, COL.ink, 3.8);

    // Subtle divider between Left Gear and Right Cross-Sections
    const divX = viewW * (isNarrow ? 0.44 : 0.48);
    ctx2d.strokeStyle = COL.gray200;
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([4, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(divX, 18);
    ctx2d.lineTo(divX, viewH - 18);
    ctx2d.stroke();
    ctx2d.restore();

    // -------------------------------------------------------------------------
    // RIGHT PANEL: Sliced Tooth Profiles Inside Identical Fixed-Width Span
    // -------------------------------------------------------------------------
    const rightLeft = divX + (isNarrow ? 12 : 24);
    const rightRight = viewW - (isNarrow ? 12 : 26);
    const spanW = Math.max(120, rightRight - rightLeft);
    const rightCx = (rightLeft + rightRight) * 0.5;
    const toothH = isNarrow ? 22 : 34;

    const yRowTop = viewH * 0.42;
    const yRowBot = viewH * 0.78;

    const drawSlicedTeeth = (yBase, pitchPx, accent, tint, alpha) => {
      ctx2d.save();
      ctx2d.globalAlpha = alpha;

      // Clipped teeth filling the exact fixed ruler width
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.rect(rightLeft, yBase - toothH - 2, spanW, toothH + 10);
      ctx2d.clip();

      ctx2d.beginPath();
      ctx2d.moveTo(rightLeft, yBase + 6);
      const count = Math.ceil(spanW / pitchPx) + 1;
      for (let i = 0; i < count; i++) {
        const bx = rightLeft + i * pitchPx;
        ctx2d.lineTo(bx + pitchPx * 0.14, yBase);
        ctx2d.lineTo(bx + pitchPx * 0.28, yBase - toothH);
        ctx2d.lineTo(bx + pitchPx * 0.62, yBase - toothH);
        ctx2d.lineTo(bx + pitchPx * 0.76, yBase);
        ctx2d.lineTo(bx + pitchPx, yBase);
      }
      ctx2d.lineTo(rightRight, yBase + 6);
      ctx2d.closePath();
      ctx2d.fillStyle = tint;
      ctx2d.fill();
      ctx2d.strokeStyle = accent;
      ctx2d.lineWidth = alpha > 0.8 ? 2.0 : 1.3;
      ctx2d.stroke();
      ctx2d.restore();

      // Solid black end stops marking the exact identical span width
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.3;
      ctx2d.beginPath();
      ctx2d.moveTo(rightLeft, yBase - toothH - 4);  ctx2d.lineTo(rightLeft, yBase + 7);
      ctx2d.moveTo(rightRight, yBase - toothH - 4); ctx2d.lineTo(rightRight, yBase + 7);
      ctx2d.stroke();
      ctx2d.restore();
    };

    const pdTeeth = 4.0;
    const pdnTeeth = pdTeeth / cosP;
    const frontPitchPx = spanW / pdTeeth;
    const normPitchPx  = frontPitchPx * cosP;

    drawSlicedTeeth(yRowTop, frontPitchPx, COL.blue,   COL.blueTint,   aPd);
    drawSlicedTeeth(yRowBot, normPitchPx,  COL.orange, COL.orangeTint, aPdn);

    // Fixed-width reference ruler bar above top strip
    const yRuler = yRowTop - toothH - (isNarrow ? 34 : 44);
    drawVector(ctx2d, rightLeft, yRuler, rightRight, yRuler, COL.gray600, 1.5, true);
    drawLabelPill(ctx2d, rightCx, Math.max(14, yRuler - 14), 'Same Cut Width', COL.gray600, 'center', '#FFFFFF');

    // Clean short labels on left & right (focused drawn first)
    const pdLbl  = isNarrow ? `Pd \u00B7 ${pdTeeth.toFixed(1)} Teeth`  : `Front Cut (Pd) \u00B7 ${pdTeeth.toFixed(1)} Teeth`;
    const pdnLbl = isNarrow ? `Pdn \u00B7 ${pdnTeeth.toFixed(1)} Teeth` : `Normal Cut (Pdn) \u00B7 ${pdnTeeth.toFixed(1)} Teeth`;

    if (isPdn) {
      drawLabelPill(ctx2d, rightCx, yRowBot - toothH - 15, pdnLbl, COL.orange, 'center', COL.orangeTint);
      drawFadedLabel(ctx2d, aPd, rightCx, yRowTop - toothH - 15, pdLbl, COL.blue, 'center', COL.blueTint);
      drawLabelPill(ctx2d, cylCx, cylCy + cylHalfH + shH + 14, '90\u00B0 Normal Cut', COL.orange, 'center', COL.orangeTint);
    } else {
      drawLabelPill(ctx2d, rightCx, yRowTop - toothH - 15, pdLbl, COL.blue, 'center', COL.blueTint);
      drawFadedLabel(ctx2d, aPdn, rightCx, yRowBot - toothH - 15, pdnLbl, COL.orange, 'center', COL.orangeTint);
      drawLabelPill(ctx2d, cylCx, cylCy + cylHalfH + shH + 14, 'Front Cut', COL.blue, 'center', COL.blueTint);
    }
    if (helicalPsiDeg > 0.3) {
      const angR = Math.min(44, cylHalfW * 0.56);
      const midA = psiRad * 0.5;
      const ax = cylCx + angR * Math.cos(midA);
      const ay = cylCy + angR * Math.sin(midA);
      drawLabelPill(
        ctx2d,
        cylCx + angR + 10,
        cylCy + Math.max(12, angR * Math.sin(midA)),
        `\u03B8h = ${helicalPsiDeg.toFixed(1)}\u00B0`,
        COL.orange,
        'left',
        COL.orangeTint,
        { x: ax, y: ay }
      );
    }
  }
  function renderHelixLeadTriangle2D(part) {
    // Shared by helixAngle (psi) & lead (L): fades non-focused concept
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const tanP = Math.tan(psiRad);
    const isNarrow = viewW < 460;
    const rCyl = isNarrow ? 21 : 34;
    const gap = isNarrow ? 20 : 38;
    const sidePad = isNarrow ? 20 : 44;

    const maxW = Math.max(95, Math.min(viewW - (rCyl * 2 + gap + sidePad * 2), 230));
    const maxH = Math.min(viewH * 0.56, 200);

    let legL = maxH;
    let legCirc = legL * tanP;
    if (legCirc > maxW) {
      legCirc = maxW;
      legL = legCirc / Math.max(0.14, tanP);
    }
    legL = Math.max(54, legL);
    legCirc = Math.max(44, legCirc);

    const totalW = rCyl * 2 + gap + legCirc;
    const startX = Math.max(14, (viewW - totalW) * 0.5);
    const cylCx = startX + rCyl;
    const xL = startX + rCyl * 2 + gap;
    const xR = xL + legCirc;
    const yTop = viewH * 0.5 - legL * 0.5 - 2;
    const yBot = yTop + legL;
    const isLead = part.id === 'lead';

    drawFadedHelicalUnrollCylinder(ctx2d, cylCx, yTop, yBot, rCyl, isLead ? COL.emerald : COL.orange, {
      projectToX: xL,
      unrollToX: xL,
      stub: isNarrow ? 12 : 16,
    });

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.lineTo(xL, yBot);
    ctx2d.lineTo(xR, yBot);
    ctx2d.closePath();
    ctx2d.fillStyle = isLead ? COL.emeraldTint : COL.orangeTint;
    ctx2d.fill();

    const arcR = Math.min(50, legL * 0.44);
    ctx2d.save();
    ctx2d.globalAlpha = isLead ? 0.36 : 1.0;
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.arc(xL, yTop, arcR, Math.PI / 2 - psiRad, Math.PI / 2, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(185, 28, 28, 0.22)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = isLead ? 1.8 : 2.8;
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.lineTo(xR, yBot);
    ctx2d.stroke();
    ctx2d.restore();
    ctx2d.restore();

    drawRightAngleMark(ctx2d, xL, yBot, 1, 0, 0, -1, Math.min(13, legCirc * 0.28, legL * 0.28), COL.ink);

    ctx2d.save(); ctx2d.globalAlpha = isLead ? 1.0 : 0.58;
    drawVector(ctx2d, xL, yTop, xL, yBot, COL.emerald, isLead ? 3.2 : 2.1, true);
    ctx2d.restore();

    ctx2d.save(); ctx2d.globalAlpha = isLead ? 0.40 : 0.58;
    drawVector(ctx2d, xL, yBot, xR, yBot, COL.blue, 2.2, true);
    ctx2d.restore();

    drawDot(ctx2d, xL, yTop, isLead ? COL.emerald : COL.orange, 4.4);
    drawDot(ctx2d, xL, yBot, COL.ink, 4.0);
    drawDot(ctx2d, xR, yBot, COL.blue, 4.0);

    const midL = { x: xL, y: (yTop + yBot) * 0.5 };
    const midC = { x: (xL + xR) * 0.5, y: yBot };
    const midH = { x: (xL + xR) * 0.5, y: (yTop + yBot) * 0.5 };

    if (isLead) {
      drawLabelPill(ctx2d, xL - 10, midL.y, 'L \u00B7 Lead', COL.emerald, 'right', COL.emeraldTint, midL);
      drawFadedLabel(ctx2d, 0.42, xL + 12, yTop - 16, `\u03B8h = ${helicalPsiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint);
      drawFadedLabel(ctx2d, 0.42, midC.x, yBot + 20, '\u03C0d \u00B7 Pitch Circ.', COL.blue, 'center', COL.blueTint, midC);
    } else {
      drawLabelPill(ctx2d, xL + 12, yTop - 16, `\u03B8h = ${helicalPsiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint);
      drawLabelPill(ctx2d, midH.x + 12, midH.y - 10, 'Tooth Helix', COL.orange, 'left', COL.orangeTint, midH);
      drawFadedLabel(ctx2d, 0.62, xL - 10, midL.y, 'L \u00B7 Lead', COL.emerald, 'right', COL.emeraldTint, midL);
      drawFadedLabel(ctx2d, 0.62, midC.x, yBot + 20, '\u03C0d \u00B7 Pitch Circ.', COL.blue, 'center', COL.blueTint, midC);
    }
    drawFadedLabel(ctx2d, 0.52, cylCx, yTop - (isNarrow ? 24 : 30), 'Pitch Cyl.', COL.gray600, 'center', '#FFFFFF');
  }

  function renderBaseHelixAngle2D() {
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const phiTRad = (getPhiTDeg() * Math.PI) / 180;
    const psiBRad = Math.atan(Math.tan(psiRad) * Math.cos(phiTRad));
    const psiBDeg = (psiBRad * 180) / Math.PI;

    const isNarrow = viewW < 460;
    const rOuter = isNarrow ? 22 : 36;
    const rInner = Math.max(10, rOuter * Math.cos(phiTRad));
    const gap = isNarrow ? 18 : 36;
    const sidePad = isNarrow ? 18 : 42;

    const maxW = Math.max(95, Math.min(viewW - (rOuter * 2 + gap + sidePad * 2), 225));
    const maxH = Math.min(viewH * 0.54, 195);
    let legL = maxH;
    let legPitch = legL * Math.tan(psiRad);
    if (legPitch > maxW) {
      legPitch = maxW;
      legL = legPitch / Math.max(0.14, Math.tan(psiRad));
    }
    legL = Math.max(56, legL);
    const legBase = legPitch * Math.cos(phiTRad);

    const totalW = rOuter * 2 + gap + legPitch;
    const startX = Math.max(14, (viewW - totalW) * 0.5);
    const cylCx = startX + rOuter;
    const xL = startX + rOuter * 2 + gap;
    const xBase = xL + legBase;
    const xPitch = xL + legPitch;
    const yTop = viewH * 0.5 - legL * 0.5 - 4;
    const yBot = yTop + legL;

    drawFadedHelicalUnrollCylinder(ctx2d, cylCx, yTop, yBot, rOuter, COL.orange, {
      innerR: rInner,
      innerAccent: COL.violet,
      dashedOuter: true,
      projectToX: xL,
      unrollToX: xL,
      stub: isNarrow ? 11 : 15,
    });

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xL, yBot); ctx2d.lineTo(xPitch, yBot);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(252, 244, 244, 0.55)';
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xL, yBot); ctx2d.lineTo(xBase, yBot);
    ctx2d.closePath();
    ctx2d.fillStyle = COL.violetTint;
    ctx2d.fill();

    const rArcOut = Math.min(58, legL * 0.48);
    const rArcIn = Math.min(38, legL * 0.32);

    ctx2d.save(); ctx2d.globalAlpha = 0.42;
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.arc(xL, yTop, rArcOut, Math.PI / 2 - psiRad, Math.PI / 2, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(185, 28, 28, 0.14)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.5;
    ctx2d.stroke();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.8;
    ctx2d.setLineDash([5, 4]);
    ctx2d.beginPath(); ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xPitch, yBot); ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.arc(xL, yTop, rArcIn, Math.PI / 2 - psiBRad, Math.PI / 2, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(67, 56, 202, 0.26)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 2.1;
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 2.9;
    ctx2d.beginPath(); ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xBase, yBot); ctx2d.stroke();
    ctx2d.restore();

    drawRightAngleMark(ctx2d, xL, yBot, 1, 0, 0, -1, 11, COL.ink);
    ctx2d.save(); ctx2d.globalAlpha = 0.58;
    drawVector(ctx2d, xL, yTop, xL, yBot, COL.emerald, 2.2, true);
    ctx2d.restore();

    drawVector(ctx2d, xL, yBot, xBase, yBot, COL.violet, 2.8, true);

    ctx2d.save(); ctx2d.globalAlpha = 0.40;
    drawVector(ctx2d, xL, yBot + 16, xPitch, yBot + 16, COL.orange, 1.8, true);
    ctx2d.restore();

    drawDot(ctx2d, xL, yTop, COL.ink, 4.2);
    drawDot(ctx2d, xBase, yBot, COL.violet, 4.5);
    drawDot(ctx2d, xPitch, yBot, COL.orange, 3.6);

    drawLabelPill(ctx2d, xL + 10, yTop - 16, `\u03B8hb = ${psiBDeg.toFixed(1)}\u00B0`, COL.violet, 'left', COL.violetTint);
    drawLabelPill(ctx2d, (xL + xBase) * 0.5, yBot - 16, '\u03C0db \u00B7 Base Circ.', COL.violet, 'center', COL.violetTint);
    drawFadedLabel(ctx2d, 0.45, (xL + xPitch) * 0.5, yBot + 34, '\u03C0d \u00B7 Pitch Circ.', COL.orange, 'center', COL.orangeTint);
    drawFadedLabel(ctx2d, 0.55, xL - 10, (yTop + yBot) * 0.5, 'L \u00B7 Lead', COL.emerald, 'right', COL.emeraldTint, { x: xL, y: (yTop + yBot) * 0.5 });
    drawFadedLabel(ctx2d, 0.50, cylCx, yTop - (isNarrow ? 24 : 30), 'Base & Pitch Cyls.', COL.violet, 'center', COL.violetTint);
  }

  function renderVirtualTeeth2D() {
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const cosP = Math.cos(psiRad);
    const factor = 1 / (cosP * cosP * cosP);
    const cx = viewW * 0.5;
    const cy = viewH * 0.55;

    const rPitch = Math.min(viewW * 0.21, viewH * 0.25, 76);
    const semiA = rPitch / cosP;
    const rVirt = Math.min(rPitch / (cosP * cosP), viewH * 1.4);

    const yTop = cy - rPitch;
    const yVirtCenter = yTop + rVirt;

    ctx2d.save();
    ctx2d.save();
    ctx2d.globalAlpha = 0.22;
    traceInvoluteGear(ctx2d, cx, cy, 16, rPitch, rPitch * 1.11, rPitch * 0.87, 0);
    ctx2d.fillStyle = COL.blueTint;
    ctx2d.fill();
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.0;
    ctx2d.stroke();
    ctx2d.restore();

    ctx2d.beginPath();
    ctx2d.arc(cx, yVirtCenter, rVirt, -Math.PI * 0.78, -Math.PI * 0.22, false);
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 2.8;
    ctx2d.stroke();

    const toothH = rPitch * 0.11;
    const toothAng = Math.min(0.16, (rPitch * 0.34) / rVirt);
    ctx2d.save();
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.14)';
    ctx2d.strokeStyle = 'rgba(15, 118, 110, 0.45)';
    ctx2d.lineWidth = 1.1;
    [-1, 0, 1].forEach((k) => {
      const ca = -Math.PI / 2 + k * toothAng;
      const hwB = toothAng * 0.26;
      const hwT = toothAng * 0.16;
      const rIn = rVirt - toothH * 0.85;
      const rOut = rVirt + toothH;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + rIn * Math.cos(ca - hwB), yVirtCenter + rIn * Math.sin(ca - hwB));
      ctx2d.lineTo(cx + rOut * Math.cos(ca - hwT), yVirtCenter + rOut * Math.sin(ca - hwT));
      ctx2d.lineTo(cx + rOut * Math.cos(ca + hwT), yVirtCenter + rOut * Math.sin(ca + hwT));
      ctx2d.lineTo(cx + rIn * Math.cos(ca + hwB), yVirtCenter + rIn * Math.sin(ca + hwB));
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    });
    ctx2d.restore();

    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, semiA, rPitch, 0, 0, Math.PI * 2);
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.06)';
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(185, 28, 28, 0.55)';
    ctx2d.lineWidth = 1.6;
    ctx2d.setLineDash([6, 4]);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rPitch, 0, Math.PI * 2);
    ctx2d.strokeStyle = 'rgba(29, 78, 216, 0.55)';
    ctx2d.lineWidth = 1.8;
    ctx2d.stroke();

    if (viewW >= 420) {
      const ix = 54, iy = 64, ir = 20, ih = 32;
      ctx2d.save();
      ctx2d.fillStyle = 'rgba(242, 242, 246, 0.65)';
      ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.28)';
      ctx2d.lineWidth = 1.0;
      ctx2d.fillRect(ix - ir, iy - ih, ir * 2, ih * 2);
      ctx2d.strokeRect(ix - ir, iy - ih, ir * 2, ih * 2);
      const dy = ir * Math.tan(psiRad) * 0.85;
      ctx2d.beginPath();
      ctx2d.moveTo(ix - ir - 6, iy + dy);
      ctx2d.lineTo(ix + ir + 6, iy - dy);
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 2.0;
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.ellipse(ix, iy, ir, Math.max(4, Math.abs(dy) * 0.45), -psiRad * 0.7, 0, Math.PI * 2);
      ctx2d.fillStyle = 'rgba(185, 28, 28, 0.16)';
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.restore();
      drawFadedLabel(ctx2d, 0.68, ix, iy + ih + 14, 'Oblique Cut', COL.orange, 'center', COL.orangeTint);
    }

    ctx2d.strokeStyle = COL.gray300;
    ctx2d.lineWidth = 1.0;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - semiA - 14, cy); ctx2d.lineTo(cx + semiA + 14, cy);
    ctx2d.moveTo(cx, yTop - 16); ctx2d.lineTo(cx, cy + rPitch + 16);
    ctx2d.stroke();
    ctx2d.restore();

    ctx2d.save(); ctx2d.globalAlpha = 0.55;
    drawVector(ctx2d, cx, cy, cx, yTop, COL.blue, 2.0);
    drawVector(ctx2d, cx, cy, cx + semiA, cy, COL.orange, 2.0);
    ctx2d.restore();
    drawDot(ctx2d, cx, cy, COL.ink, 4.0);
    drawDot(ctx2d, cx, yTop, COL.emerald, 5.0);

    drawLabelPill(ctx2d, cx, yTop - 26, `Tv \u00B7 Virtual Circle (${factor.toFixed(2)}\u00D7 T)`, COL.emerald, 'center', COL.emeraldTint);
    drawFadedLabel(ctx2d, 0.62, cx + semiA * 0.55, cy + 18, 'Normal Ellipse', COL.orange, 'center', COL.orangeTint);
    drawFadedLabel(ctx2d, 0.62, cx - 12, (cy + yTop) * 0.5, 'r \u00B7 Actual Radius', COL.blue, 'right', COL.blueTint);
  }

  function renderOverlapRatio2D() {
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const tanP = Math.tan(psiRad);
    const isNarrow = viewW < 460;
    const cx = viewW * 0.5;
    const cy = viewH * 0.56;

    // Viewport-independent tooth proportions: mF = F / Px = (F tan psi) / Pc
    const faceH = Math.min(viewH * 0.36, isNarrow ? 98 : 142);
    const gearHalfW = Math.min(viewW * (isNarrow ? 0.25 : 0.29), isNarrow ? 88 : 154);
    const yTop = cy - faceH * 0.5;
    const yBot = cy + faceH * 0.5;
    const ptPx = faceH * 0.44;
    const shiftX = faceH * tanP;
    const pxPx = ptPx / Math.max(0.08, tanP);
    const mF = shiftX / ptPx;
    const ok = mF >= 1.0;

    // Tooth 1 starts at A(x0, yBot) -> D(x0 + shiftX, yTop)
    // Tooth 2 starts at B(xNext, yBot) = (x0 + ptPx, yBot)
    // Vertical axial line at x = xNext intersects Tooth 1 at C(xNext, yBot - pxPx)
    const x0 = cx - ptPx * 0.95;
    const xNext = x0 + ptPx;
    const xAdv = x0 + shiftX;
    const yC = yBot - pxPx;
    const maxExtAbove = isNarrow ? 18 : 26;
    const yCVis = Math.max(yTop - maxExtAbove, yC);
    const pxClipped = yC < yTop - maxExtAbove;

    const xDimL = cx - gearHalfW - (isNarrow ? 12 : 18);
    const xDimR = cx + gearHalfW + (isNarrow ? 12 : 18);
    const toothCol = ok ? COL.emerald : COL.orange;

    ctx2d.save();
    // Gear face body
    ctx2d.fillStyle = ok ? 'rgba(15, 118, 110, 0.05)' : 'rgba(185, 28, 28, 0.05)';
    ctx2d.fillRect(cx - gearHalfW, yTop, gearHalfW * 2, faceH);

    // Clip slanted teeth and shaded triangle cleanly inside gear face
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cx - gearHalfW, yTop, gearHalfW * 2, faceH);
    ctx2d.clip();

    // Shade Tooth 1 advance triangle: vertical = F, horizontal = F tan(psi)
    ctx2d.beginPath();
    ctx2d.moveTo(x0, yBot);
    ctx2d.lineTo(x0, yTop);
    ctx2d.lineTo(xAdv, yTop);
    ctx2d.closePath();
    ctx2d.fillStyle = ok ? 'rgba(15, 118, 110, 0.13)' : 'rgba(185, 28, 28, 0.13)';
    ctx2d.fill();

    // Draw slanted parallel helical teeth
    for (let k = -6; k <= 6; k++) {
      const xb = x0 + k * ptPx;
      const xt = xb + shiftX;
      const isTooth1 = k === 0;
      const isTooth2 = k === 1;
      ctx2d.strokeStyle = isTooth1 ? toothCol : isTooth2 ? COL.ink : COL.gray500;
      ctx2d.lineWidth = isTooth1 ? 2.7 : isTooth2 ? 2.2 : 1.2;
      ctx2d.beginPath();
      ctx2d.moveTo(xb, yBot);
      ctx2d.lineTo(xt, yTop);
      ctx2d.stroke();
    }
    ctx2d.restore();

    // If mF < 1 (Px > F), extend Tooth 1 dashed past yTop so viewer sees why Px exceeds F
    if (!ok) {
      const extRise = yTop - yCVis;
      const xExtEnd = xAdv + extRise * tanP;
      ctx2d.strokeStyle = toothCol;
      ctx2d.lineWidth = 1.6;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(xAdv, yTop);
      ctx2d.lineTo(xExtEnd, yCVis);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }

    // Gear face outline
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.6;
    ctx2d.strokeRect(cx - gearHalfW, yTop, gearHalfW * 2, faceH);

    // Dashed vertical reference line for F tan(psi) at x0
    ctx2d.strokeStyle = COL.amber;
    ctx2d.lineWidth = 1.35;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(x0, yBot);
    ctx2d.lineTo(x0, yTop);
    ctx2d.stroke();

    // Horizontal dashed projection lines from Point C (Tooth 1) & Point B (Tooth 2) to right Px bracket
    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 1.15;
    ctx2d.beginPath();
    ctx2d.moveTo(xNext, yCVis);
    ctx2d.lineTo(xDimR + 5, yCVis);
    ctx2d.moveTo(xNext, yBot);
    ctx2d.lineTo(xDimR + 5, yBot);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    // Right-angle marks: top-left (F vs F tan psi) & bottom-right on Tooth 2 (Pc vs Px)
    drawRightAngleMark(ctx2d, x0, yTop, 1, 0, 0, 1, 8, COL.ink);
    drawRightAngleMark(ctx2d, xNext, yBot, -1, 0, 0, -1, 8, COL.violet);

    // Point-to-point Axial Pitch vector directly between Tooth 2 (B) and Tooth 1 (C) along shaft axis
    drawVector(ctx2d, xNext, yBot, xNext, yCVis, COL.violet, 2.2, !pxClipped, !ok);

    // Exterior dimension brackets (all strictly outside the gear face)
    drawVector(ctx2d, xDimL, yTop, xDimL, yBot, COL.blue, 2.2, true);
    drawVector(ctx2d, xDimR, yBot, xDimR, yCVis, COL.violet, 2.2, !pxClipped);

    const xAdvClamp = Math.min(cx + gearHalfW, xAdv);
    const yAdvArrow = yTop - (isNarrow ? 11 : 13);
    const yPcArrow = yBot + (isNarrow ? 11 : 14);
    drawVector(ctx2d, x0, yAdvArrow, xAdvClamp, yAdvArrow, COL.amber, 2.2, true);
    drawVector(ctx2d, x0, yPcArrow, xNext, yPcArrow, COL.ink, 2.0, true);

    // Anchor dots highlighting the exact tooth-to-tooth points
    drawDot(ctx2d, x0, yBot, toothCol, 4.0);
    drawDot(ctx2d, xAdvClamp, yTop, toothCol, 4.0);
    drawDot(ctx2d, xNext, yBot, COL.violet, 4.2);
    if (!pxClipped) {
      drawDot(ctx2d, xNext, yCVis, COL.violet, 4.2);
    }

    // Unobstructed exterior labels (generous vertical spacing so no pill ever enters the gear face)
    const statusCol = ok ? COL.emerald : COL.orange;
    const statusTint = ok ? COL.emeraldTint : COL.orangeTint;
    const statusText = ok ? 'mF \u2265 1 \u00B7 Continuous Overlap' : 'mF < 1 \u00B7 Low Overlap';

    const yStatus = Math.max(isNarrow ? 15 : 20, yTop - (isNarrow ? 64 : 80));
    const yAdvPill = Math.min(yTop - (isNarrow ? 26 : 33), yCVis - (isNarrow ? 14 : 18));
    const xAdvMid = !ok ? x0 + (xAdvClamp - x0) * 0.35 : (x0 + xAdvClamp) * 0.5;
    const yPcPill = Math.min(viewH - (isNarrow ? 15 : 18), yBot + (isNarrow ? 30 : 36));
    const pxLbl = isNarrow ? (pxClipped ? 'Px > F' : 'Px') : (pxClipped ? 'Px > F \u00B7 Axial Pitch' : 'Px \u00B7 Axial Pitch');
    const fLbl = isNarrow ? 'F' : 'F \u00B7 Face Width';
    const pcLbl = isNarrow ? 'Pc' : 'Pc \u00B7 Circular Pitch';

    drawLabelPill(ctx2d, cx, yStatus, statusText, statusCol, 'center', statusTint);
    drawLabelPill(ctx2d, xAdvMid, yAdvPill, 'F tan(\u03B8h)', COL.amber, 'center', COL.amberTint, { x: (x0 + xAdvClamp) * 0.5, y: yAdvArrow });
    drawLabelPill(ctx2d, xDimL - 8, cy, fLbl, COL.blue, 'right', COL.blueTint, { x: xDimL, y: cy });
    drawLabelPill(ctx2d, xDimR + 8, (yBot + yCVis) * 0.5, pxLbl, COL.violet, 'left', COL.violetTint, { x: xDimR, y: (yBot + yCVis) * 0.5 });
    drawLabelPill(ctx2d, (x0 + xNext) * 0.5, yPcPill, pcLbl, COL.ink, 'center', '#FFFFFF', { x: (x0 + xNext) * 0.5, y: yPcArrow });
  }

  function renderHandOfHelix2D() {
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const tanP = Math.tan(psiRad);
    const cx = viewW * 0.5;
    const cy = viewH * 0.52;

    const wBox = Math.min(viewW * 0.30, 128);
    const hBox = Math.min(viewH * 0.48, 158);
    const gap = 8;
    const xL = cx - gap / 2 - wBox;
    const xR = cx + gap / 2;
    const yT = cy - hBox / 2;
    const yB = cy + hBox / 2;

    const drawCyl = (x0, handSign, accent, tint, title) => {
      ctx2d.save();
      ctx2d.fillStyle = tint;
      ctx2d.fillRect(x0, yT, wBox, hBox);

      const sw = 20;
      const sx = x0 + wBox / 2 - sw / 2;
      ctx2d.fillStyle = COL.gray100;
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.2;
      ctx2d.fillRect(sx, yT - 20, sw, 20);
      ctx2d.strokeRect(sx, yT - 20, sw, 20);
      ctx2d.fillRect(sx, yB, sw, 20);
      ctx2d.strokeRect(sx, yB, sw, 20);

      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.rect(x0, yT, wBox, hBox);
      ctx2d.clip();
      const dx = hBox * tanP * handSign;
      const step = 28;
      ctx2d.strokeStyle = accent;
      ctx2d.lineWidth = 2.2;
      for (let ox = -wBox; ox <= wBox * 2; ox += step) {
        ctx2d.beginPath();
        ctx2d.moveTo(x0 + ox, yB);
        ctx2d.lineTo(x0 + ox + dx, yT);
        ctx2d.stroke();
      }
      ctx2d.restore();

      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.5;
      ctx2d.strokeRect(x0, yT, wBox, hBox);
      ctx2d.restore();

      const midX = x0 + wBox / 2;
      if (handSign > 0) {
        drawVector(ctx2d, midX, yT - 6, midX, yT - 34, accent, 2.2);
      } else {
        drawVector(ctx2d, midX, yB + 6, midX, yB + 34, accent, 2.2);
      }

      drawLabelPill(ctx2d, midX, yT - 48, title, accent, 'center', tint);
    };

    drawCyl(xL,  1, COL.blue,    COL.blueTint,    'Right-Hand (+\u03B8h)');
    drawCyl(xR, -1, COL.emerald, COL.emeraldTint, 'Left-Hand (-\u03B8h)');

    drawDot(ctx2d, cx, cy, COL.orange, 4.8);
    drawLabelPill(ctx2d, cx, yB + 48, 'Opposite Hands Required on Parallel Shafts', COL.amber, 'center', COL.amberTint);
  }

  // ===========================================================================
  // 7. MAIN 2D HELICAL GEAR RENDERER
  // ===========================================================================
  function renderHelical2D(part) {
    /* EQUAL_PITCH_2D */
    if (part && part.id === 'equalPitch' && window.DRAW_2D_TECH && window.DRAW_2D_TECH.drawEqualPitch2D) {
      window.DRAW_2D_TECH.drawEqualPitch2D(ctx2d, viewW, viewH, 'helical');
      return;
    }
    /* HELICAL_DUAL_2D */
    if (part && window.DRAW_2D_TECH) {
      const T = window.DRAW_2D_TECH;
      const c2 = ctx2d;
      const psiD = Number(helicalPsiDeg) || 25;
      const phiND = Number(helicalPhiNDeg) || 20;
      const psiR = (psiD * Math.PI) / 180;
      const phiTD = (Math.atan(Math.tan((phiND * Math.PI) / 180) / Math.cos(psiR)) * 180) / Math.PI;
      const psiBD = (Math.atan(Math.tan(psiR) * Math.cos((phiTD * Math.PI) / 180)) * 180) / Math.PI;

      if (part.id === 'helixAngle' || part.id === 'baseHelixAngle' || part.id === 'handOfHelix') {
        const isBase = part.id === 'baseHelixAngle';
        const aD = isBase ? psiBD : psiD;
        T.drawUnwrappedHelix2D(c2, viewW, viewH, {
          isWorm: false,
          title: isBase ? '2D BASE HELIX GEOMETRY & FORCE TRIANGLE' : '2D HELICAL CYLINDER & PITCH-PLANE FORCES',
          sub: `\u03B8h = ${psiD.toFixed(1)}\u00B0 \u00B7 \u03B8hb = ${psiBD.toFixed(1)}\u00B0`,
          leftTag: isBase ? '1. DEVELOPED BASE CYLINDER (\u03B8hb)' : '1. DEVELOPED PITCH CYLINDER (\u03B8h)',
          angleDeg: aD,
          baseLabel: 'Lead L',
          riseLabel: isBase ? '\u03C0 db' : '\u03C0 d',
          anglePill: isBase ? `\u03B8hb = ${psiBD.toFixed(1)}\u00B0` : `\u03B8h = ${psiD.toFixed(1)}\u00B0`,
          accent: '#0F766E',
          rightTri: {
            tag: '2. PITCH-PLANE FORCE TRIANGLE (\u03B8h)',
            angleDeg: psiD, angleText: `\u03B8h = ${psiD.toFixed(1)}\u00B0`,
            accent: '#0F766E', active: true, hi: 'hyp',
            adjLabel: 'Wt \u00B7 Tangential', adjCol: '#1D4ED8', adjBg: '#EFF6FF',
            oppLabel: 'Wa \u00B7 Axial', oppCol: '#C2410C', oppBg: '#FFF7ED',
            hypLabel: 'Wp \u00B7 Pitch-Plane', hypCol: '#0F766E', hypBg: '#F0FDFA',
            fillActive: 'rgba(15, 118, 110, 0.14)',
          },
        });
        return;
      }

      const hForceMap = {
        tangentialForce: { c: 0, hi: 'adj' },
        axialForce: { c: 0, hi: 'opp' },
        pitchPlaneForce: { c: 0, hi: 'hyp' },
        transversePressureAngle: { c: 1, hi: 'all' },
        normalPressureAngle: { c: 2, hi: 'all' },
        radialForce: { c: 2, hi: 'opp' },
        normalForce: { c: 2, hi: 'hyp' },
      };
      if (hForceMap[part.id]) {
        const fm = hForceMap[part.id];
        T.drawTriSheet(c2, viewW, viewH, '2D HELICAL 3-RIGHT-TRIANGLE FORCE DECOMPOSITION', `\u03B8h = ${psiD.toFixed(1)}\u00B0 \u00B7 \u03B8p = ${phiTD.toFixed(1)}\u00B0 \u00B7 \u03B8n = ${phiND.toFixed(1)}\u00B0`, [
          {
            tag: '1. PITCH PLANE (\u03B8h)', angleDeg: psiD, angleText: `\u03B8h = ${psiD.toFixed(1)}\u00B0`,
            accent: '#0F766E', active: fm.c === 0 || part.id === 'normalForce', hi: fm.c === 0 ? fm.hi : '',
            adjLabel: 'Wt', adjCol: '#1D4ED8', adjBg: '#EFF6FF',
            oppLabel: 'Wa', oppCol: '#C2410C', oppBg: '#FFF7ED',
            hypLabel: 'Wp', hypCol: '#0F766E', hypBg: '#F0FDFA',
            fillActive: 'rgba(15, 118, 110, 0.14)',
          },
          {
            tag: '2. TRANSVERSE PLANE (\u03B8p)', angleDeg: phiTD, angleText: `\u03B8p = ${phiTD.toFixed(1)}\u00B0`,
            accent: '#1D4ED8', active: fm.c === 1 || part.id === 'radialForce', hi: fm.c === 1 ? fm.hi : '',
            adjLabel: 'Wt', adjCol: '#1D4ED8', adjBg: '#EFF6FF',
            oppLabel: 'Wr', oppCol: '#C2410C', oppBg: '#FFF7ED',
            hypLabel: 'Wtr', hypCol: '#52525B', hypBg: '#FFFFFF',
            fillActive: 'rgba(29, 78, 216, 0.13)',
          },
          {
            tag: '3. NORMAL PLANE (\u03B8n)', angleDeg: phiND, angleText: `\u03B8n = ${phiND.toFixed(1)}\u00B0`,
            accent: '#6D28D9', active: fm.c === 2 || part.id === 'pitchPlaneForce', hi: fm.c === 2 ? fm.hi : '',
            adjLabel: 'Wp \u00B7 Pitch-Plane', adjCol: '#0F766E', adjBg: '#F0FDFA',
            oppLabel: 'Wr \u00B7 Radial', oppCol: '#C2410C', oppBg: '#FFF7ED',
            hypLabel: 'Wn \u00B7 Normal', hypCol: '#6D28D9', hypBg: '#F5F3FF',
            fillActive: 'rgba(109, 40, 217, 0.13)',
          },
        ]);
        return;
      }
    }
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'velocityRatio' });
    resetLabelLayout();

    if (part) {
      if (part.id === 'axialPitch') {
        renderAxialPitch2D();
        return;
      }
      if (part.id === 'normalCircularPitch' || part.id === 'transverseCircularPitch') {
        renderPitchCylinderTriangle2D(part);
        return;
      }
      if (part.id === 'transverseDiametralPitch') {
        if (diaPitchView === 'sameDia') renderDiametralSameDia2D();
        else renderDiametralCutCompare2D(part);
        return;
      }
      if (part.id === 'normalDiametralPitch') {
        renderDiametralCutCompare2D(part);
        return;
      }
      if (part.id === 'helixAngle' || part.id === 'lead') {
        renderHelixLeadTriangle2D(part);
        return;
      }
      if (part.id === 'baseHelixAngle') {
        renderBaseHelixAngle2D();
        return;
      }
      if (part.id === 'virtualTeeth') {
        renderVirtualTeeth2D();
        return;
      }
      if (part.id === 'overlapRatio') {
        renderOverlapRatio2D();
        return;
      }
      if (part.id === 'handOfHelix') {
        renderHandOfHelix2D();
        return;
      }
    }

    const sc = getScale2D();
    const rot1 = !part || part.spin ? (animPhase * Math.PI) / 180 : (part.id === 'rootClearance' || part.id === 'workingDepth' ? Math.PI / Z1 : 0);
    const rot2 = Math.PI + Math.PI / Z2 - (rot1 * Z1) / Z2;

    const isMeshPart = !part || part.id === 'velocityRatio' || part.id === 'centerDistance' || part.id === 'workingDepth' || part.id === 'rootClearance';
    const isDepthPart = part && part.cat === 'depths';

    ctx2d.save();
    ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
    ctx2d.scale(sc, sc);

    if (isMeshPart || isDepthPart) {
      ctx2d.save();
      ctx2d.globalAlpha = isMeshPart ? 0.92 : 0.45;
      traceInvoluteGear(ctx2d, 0, -CD_2D, Z2, RP2, RA2, RF2, rot2);
      ctx2d.fillStyle = '#FAFAFB';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.15 / sc;
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.arc(0, -CD_2D, 24, 0, Math.PI * 2);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fill();
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.arc(0, -CD_2D, RP2, 0, Math.PI * 2);
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 0.95 / sc;
      ctx2d.setLineDash([8 / sc, 4 / sc, 2 / sc, 4 / sc]);
      ctx2d.stroke();
      ctx2d.restore();
    }

    ctx2d.save();
    ctx2d.globalAlpha = isDepthPart ? 0.65 : 0.96;
    traceInvoluteGear(ctx2d, 0, 0, Z1, RP1, RA1, RF1, rot1);
    ctx2d.fillStyle = part && part.id === 'pitchDia' ? COL.blueTint : '#FAFAFB';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.2 / sc;
    ctx2d.stroke();

    ctx2d.save();
    ctx2d.globalAlpha = 0.16;
    traceInvoluteGear(ctx2d, 0, 0, Z1, RP1, RA1, RF1, rot1 + 0.11);
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 0.85 / sc;
    ctx2d.setLineDash([3 / sc, 3 / sc]);
    ctx2d.stroke();
    ctx2d.restore();

    ctx2d.beginPath();
    ctx2d.arc(0, 0, 42, 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fill();
    ctx2d.lineWidth = 0.95 / sc;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(0, 0, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.restore();

    const drawRefCirc = (r, c, dash, active) => {
      ctx2d.save();
      ctx2d.globalAlpha = active ? 0.96 : 0.25;
      ctx2d.beginPath();
      ctx2d.arc(0, 0, r, 0, Math.PI * 2);
      ctx2d.strokeStyle = c;
      ctx2d.lineWidth = (active ? 2.0 : 0.95) / sc;
      if (dash) ctx2d.setLineDash(dash.map((d) => d / sc));
      ctx2d.stroke();
      ctx2d.restore();
    };

    drawRefCirc(RP1, COL.blue, [9, 4, 2, 4], !part || part.id === 'pitchDia' || part.id === 'addendum' || part.id === 'dedendum');
    if (part && (part.id === 'outsideDia' || part.id === 'addendum' || part.id === 'wholeDepth' || part.id === 'workingDepth')) {
      drawRefCirc(RA1, COL.orange, [5, 4], true);
    }
    if (part && (part.id === 'rootDia' || part.id === 'dedendum' || part.id === 'wholeDepth' || part.id === 'rootClearance')) {
      drawRefCirc(RF1, COL.violet, [5, 4], true);
    }

    ctx2d.restore();

    if (!part) return;
    renderHelical2DOverlay(part, sc);
  }

  function renderHelical2DOverlay(part, sc) {
    const col = part.color;

    switch (part.id) {
      case 'pitchDia':
      case 'outsideDia':
      case 'rootDia': {
        const r = part.id === 'pitchDia' ? RP1 : part.id === 'outsideDia' ? RA1 : RF1;
        const ang = -0.34;
        const p1 = w2s(-r * Math.cos(ang), -r * Math.sin(ang));
        const p2 = w2s(r * Math.cos(ang), r * Math.sin(ang));
        drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, col, 2.1, true, true, -animPhase * 0.4);
        const lbl = part.id === 'pitchDia' ? 'd \u00B7 Pitch Diameter' : part.id === 'outsideDia' ? 'da \u00B7 Outside Diameter' : 'df \u00B7 Root Diameter';
        drawLabelPill(ctx2d, (p1.x + p2.x) * 0.5, (p1.y + p2.y) * 0.5 - 18, lbl, col, 'center', part.tint);
        break;
      }

      case 'numTeeth': {
        const activeIdx = ((Math.floor((animPhase / 360) * Z1) % Z1) + Z1) % Z1;
        for (let i = 0; i < Z1; i++) {
          const a = -Math.PI / 2 + (i * Math.PI * 2) / Z1;
          const pt = w2s((RA1 + 12) * Math.cos(a), (RA1 + 12) * Math.sin(a));
          drawDot(ctx2d, pt.x, pt.y, i === activeIdx ? COL.orange : COL.emerald, i === activeIdx ? 5.2 : 3.0);
        }
        const o = w2s(0, 0);
        drawLabelPill(ctx2d, o.x, o.y, 'T \u00B7 Number of Teeth', COL.emerald, 'center', COL.emeraldTint);
        break;
      }

      case 'addendum':
      case 'dedendum':
      case 'wholeDepth': {
        const r1 = part.id === 'addendum' ? RP1 : RF1;
        const r2 = part.id === 'dedendum' ? RP1 : RA1;
        const p1 = w2s(0, -r1);
        const p2 = w2s(0, -r2);
        drawVector(ctx2d, p1.x, p1.y, p2.x, p2.y, col, 2.5, true);
        drawDot(ctx2d, p1.x, p1.y, col, 4.0);
        drawDot(ctx2d, p2.x, p2.y, col, 4.0);
        const lbl = part.id === 'addendum' ? 'ha \u00B7 Addendum' : part.id === 'dedendum' ? 'hf \u00B7 Dedendum' : 'h \u00B7 Whole Depth';
        drawLabelPill(ctx2d, p2.x + 18, (p1.y + p2.y) * 0.5, lbl, col, 'left', part.tint);
        break;
      }

      case 'workingDepth': {
        const pTop = w2s(0, -RA1);
        const pBot = w2s(0, -(CD_2D - RA2));
        ctx2d.save();
        ctx2d.strokeStyle = COL.blue;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(pTop.x - 36, pTop.y); ctx2d.lineTo(pTop.x + 18, pTop.y);
        ctx2d.moveTo(pBot.x - 36, pBot.y); ctx2d.lineTo(pBot.x + 18, pBot.y);
        ctx2d.stroke();
        ctx2d.restore();
        drawVector(ctx2d, pTop.x, pTop.y, pBot.x, pBot.y, COL.blue, 2.5, true);
        drawLabelPill(ctx2d, pTop.x + 18, (pTop.y + pBot.y) * 0.5, 'hw \u00B7 Working Depth', COL.blue, 'left', COL.blueTint);
        break;
      }

      case 'rootClearance': {
        const pTip = w2s(0, -(CD_2D - RA2));
        const pRoot = w2s(0, -RF1);
        ctx2d.save();
        ctx2d.fillStyle = 'rgba(185, 28, 28, 0.16)';
        ctx2d.fillRect(pTip.x - 34, pTip.y, 68, pRoot.y - pTip.y);
        ctx2d.restore();
        drawVector(ctx2d, pTip.x, pTip.y, pRoot.x, pRoot.y, COL.orange, 2.3, true);
        drawLabelPill(ctx2d, pRoot.x + 18, (pTip.y + pRoot.y) * 0.5, 'c \u00B7 Root Clearance', COL.orange, 'left', COL.orangeTint);
        break;
      }

      case 'centerDistance': {
        const o1 = w2s(0, 0);
        const o2 = w2s(0, -CD_2D);
        drawVector(ctx2d, o1.x, o1.y, o2.x, o2.y, COL.emerald, 2.4, true, true, -animPhase * 0.4);
        drawDot(ctx2d, o1.x, o1.y, COL.emerald, 4.5);
        drawDot(ctx2d, o2.x, o2.y, COL.emerald, 4.5);
        drawLabelPill(ctx2d, o1.x + 18, (o1.y + o2.y) * 0.5, 'C \u00B7 Center Distance', COL.emerald, 'left', COL.emeraldTint);
        break;
      }

      case 'velocityRatio': {
        const o1 = w2s(0, 0);
        const o2 = w2s(0, -CD_2D);
        drawCurvedDirArrow(ctx2d, o1.x, o1.y, 62 * sc, -2.2, -0.8, false, COL.blue, 2.5);
        drawCurvedDirArrow(ctx2d, o2.x, o2.y, 48 * sc, 0.8, 2.2, false, COL.emerald, 2.5);
        drawLabelPill(ctx2d, o2.x + (RA2 + 12) * sc, o2.y, 'Pinion (T1)', COL.emerald, 'left', COL.emeraldTint);
        drawLabelPill(ctx2d, o1.x + (RA1 + 12) * sc, o1.y, 'Gear (T2)', COL.blue, 'left', COL.blueTint);
        break;
      }
    }
  }

  // ===========================================================================
  // 8. WATERTIGHT 2-MANIFOLD 3D HELICAL GEAR ENGINE + 3D FORCE/ANGLE PRISM
  // ===========================================================================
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
    return Math.min(viewW, viewH) / 280;
  }

  function projectOrtho(p) {
    const r = rotateOrtho(p, yaw3D, pitch3D);
    const sc = getOrthoScale();
    return { x: viewW / 2 + r.x * sc, y: viewH / 2 - r.y * sc + 8, z: r.z };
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

  function pushSolidPoly(list, verts, creases, expectedOut, tag = '') {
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

  const Z_3D = 18;
  const RP_3D = 66;
  const RA_3D = 73.2;
  const RF_3D = 57.5;
  const RBORE_3D = 20;
  const F_HALF_3D = 24;
  const F_HALF_HB = 28;
  const Y_GEAR_3D = -8;
  const Y_PRISM_GEAR = -34;

  const solidCache = new Map();

  function buildHelicalGear3D(psiDeg, herringbone = false, yCenter = Y_GEAR_3D) {
    const faces = [];
    const psiRad = (psiDeg * Math.PI) / 180;
    const tanPsi = Math.tan(psiRad);
    const fHalf = herringbone ? F_HALF_HB : F_HALF_3D;
    const zCount = herringbone ? 8 : 6;

    const pitchAng = (2 * Math.PI) / Z_3D;
    const halfP = pitchAng * 0.25;
    const halfT = halfP * 0.54;
    const halfR = halfP * 1.24;

    const prof = [];
    for (let i = 0; i < Z_3D; i++) {
      const cA = Math.PI / 2 + i * pitchAng;
      prof.push({ a: cA - halfR, r: RF_3D, isTip: false, isCrease: true });
      prof.push({ a: cA - halfT, r: RA_3D, isTip: true,  isCrease: true });
      prof.push({ a: cA + halfT, r: RA_3D, isTip: true,  isCrease: true });
      prof.push({ a: cA + halfR, r: RF_3D, isTip: false, isCrease: true });
    }
    const N = prof.length;

    const zAt = (s) => -fHalf + (s / zCount) * (fHalf * 2);
    const twistAt = (z) => (herringbone ? (Math.abs(z) / RP_3D) * tanPsi : (z / RP_3D) * tanPsi);

    const outerGrid = [];
    for (let s = 0; s <= zCount; s++) {
      const z = zAt(s);
      const tw = twistAt(z);
      const ring = new Array(N);
      for (let i = 0; i < N; i++) {
        const a = prof[i].a + tw;
        ring[i] = { x: prof[i].r * Math.cos(a), y: prof[i].r * Math.sin(a) + yCenter, z };
      }
      outerGrid.push(ring);
    }

    const boreBack = new Array(N);
    const boreFront = new Array(N);
    const midBack = new Array(N);
    const midFront = new Array(N);
    const twBack = twistAt(-fHalf);
    const twFront = twistAt(fHalf);
    const rMid = (RBORE_3D + RF_3D) * 0.5;

    for (let i = 0; i < N; i++) {
      const a0 = prof[i].a;
      boreBack[i]  = { x: RBORE_3D * Math.cos(a0), y: RBORE_3D * Math.sin(a0) + yCenter, z: -fHalf };
      boreFront[i] = { x: RBORE_3D * Math.cos(a0), y: RBORE_3D * Math.sin(a0) + yCenter, z:  fHalf };
      midBack[i]   = { x: rMid * Math.cos(a0 + twBack * 0.5),  y: rMid * Math.sin(a0 + twBack * 0.5) + yCenter,  z: -fHalf };
      midFront[i]  = { x: rMid * Math.cos(a0 + twFront * 0.5), y: rMid * Math.sin(a0 + twFront * 0.5) + yCenter, z:  fHalf };
    }

    for (let s = 0; s < zCount; s++) {
      const isMidApexFront = herringbone && s === zCount / 2 - 1;
      const isMidApexBack  = herringbone && s === zCount / 2;
      for (let i = 0; i < N; i++) {
        const iNext = (i + 1) % N;
        const q0 = outerGrid[s][i];
        const q1 = outerGrid[s][iNext];
        const q2 = outerGrid[s + 1][iNext];
        const q3 = outerGrid[s + 1][i];
        const out = { x: q1.y - q0.y, y: -(q1.x - q0.x), z: 0 };
        const isTip = prof[i].isTip && prof[iNext].isTip;
        const isRoot = !prof[i].isTip && !prof[iNext].isTip;
        pushSolidPoly(
          faces,
          [q0, q1, q2, q3],
          [s === 0 || isMidApexBack, prof[iNext].isCrease, s === zCount - 1 || isMidApexFront, prof[i].isCrease],
          out,
          isTip ? 'helicalTip' : isRoot ? 'helicalRoot' : 'helicalFlank'
        );
      }
    }

    for (let i = 0; i < N; i++) {
      const iNext = (i + 1) % N;
      pushSolidPoly(faces, [boreFront[i], boreFront[iNext], midFront[iNext], midFront[i]], [true, false, false, false], { x: 0, y: 0, z: 1 }, 'helicalCap');
      pushSolidPoly(faces, [midFront[i], midFront[iNext], outerGrid[zCount][iNext], outerGrid[zCount][i]], [false, false, true, false], { x: 0, y: 0, z: 1 }, 'helicalCap');
      pushSolidPoly(faces, [boreBack[i], boreBack[iNext], midBack[iNext], midBack[i]], [true, false, false, false], { x: 0, y: 0, z: -1 }, 'helicalCap');
      pushSolidPoly(faces, [midBack[i], midBack[iNext], outerGrid[0][iNext], outerGrid[0][i]], [false, false, true, false], { x: 0, y: 0, z: -1 }, 'helicalCap');
    }

    for (let i = 0; i < N; i++) {
      const iNext = (i + 1) % N;
      const aMid = (prof[i].a + prof[iNext].a) * 0.5;
      pushSolidPoly(
        faces,
        [boreBack[i], boreBack[iNext], boreFront[iNext], boreFront[i]],
        [true, false, true, false],
        { x: -Math.cos(aMid), y: -Math.sin(aMid), z: 0 },
        'helicalBore'
      );
    }

    return attachManifoldAdjacency(faces);
  }

  function getCachedHelicalSolid(psiDeg, herringbone, yCenter) {
    const key = `${Math.round(psiDeg * 2)}_${herringbone ? 1 : 0}_${yCenter}`;
    let solid = solidCache.get(key);
    if (!solid) {
      if (solidCache.size > 24) solidCache.clear();
      solid = buildHelicalGear3D(psiDeg, herringbone, yCenter);
      solidCache.set(key, solid);
    }
    return solid;
  }

  function draw3DArrow(p1, p2, color, width = 2.6, dashed = false) {
    const s1 = projectOrtho(p1);
    const s2 = projectOrtho(p2);
    const dist = Math.hypot(s2.x - s1.x, s2.y - s1.y);
    if (dist < 2) return { s1, s2 };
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
    drawArrowHead(ctx3d, s2.x, s2.y, ang, color, Math.min(dist * 0.45, 7.5 + width * 0.7));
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

  /* === HELICAL_OV3D_ENGINE_START === */
  const HEL_OV_T1  = 14;
  const HEL_OV_T2  = 20;
  const HEL_OV_MT  = 5.6;
  const HEL_OV_RP1 = (HEL_OV_T1 * HEL_OV_MT) / 2;
  const HEL_OV_RA1 = HEL_OV_RP1 + HEL_OV_MT;
  const HEL_OV_RF1 = HEL_OV_RP1 - 1.22 * HEL_OV_MT;
  const HEL_OV_RP2 = (HEL_OV_T2 * HEL_OV_MT) / 2;
  const HEL_OV_RA2 = HEL_OV_RP2 + HEL_OV_MT;
  const HEL_OV_RF2 = HEL_OV_RP2 - 1.22 * HEL_OV_MT;
  const HEL_OV_CD  = HEL_OV_RP1 + HEL_OV_RP2;
  const HEL_OV_X1  = -(HEL_OV_CD + HEL_OV_RA2 - HEL_OV_RA1) * 0.5;
  const HEL_OV_X2  = HEL_OV_X1 + HEL_OV_CD;
  const HEL_OV_FW  = 32;
  let helOvExploded = false;
  const helOvPairCache = new Map();

  const hSub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
  const hCross = (a, b) => ({
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  });

  function attachHelOvEdges(faces, creaseCos = 0.86) {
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

  function buildHelOvGearMesh(z, rP, rA, rF, rBore, fw, psiDeg, handSign, tintRgb) {
    const faces = [];
    const step = (Math.PI * 2) / z;
    const hBase = step * 0.30;
    const hTip  = step * 0.16;
    const zHalf = fw * 0.5;
    const zSlices = 4;
    const tanPsi = Math.tan((psiDeg * Math.PI) / 180);

    const twistAt = (zz) => handSign * (zz / rP) * tanPsi;
    const pt = (r, a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });
    const addPoly = (verts) => {
      const n = vNorm(hCross(hSub(verts[1], verts[0]), hSub(verts[2], verts[0])));
      faces.push({ verts, normal: n, tintRgb });
    };

    const twBack = twistAt(-zHalf);
    const twFront = twistAt(zHalf);

    for (let i = 0; i < z; i++) {
      const a = i * step;
      const a0 = a - step * 0.5;
      const a1 = a - hBase;
      const a2 = a - hTip;
      const a3 = a + hTip;
      const a4 = a + hBase;
      const a5 = a + step * 0.5;

      // Front & Back hub caps + inner bore (matching 3 sectors to eliminate T-junctions)
      const spans = [[a0, a1], [a1, a4], [a4, a5]];
      for (let s = 0; s < spans.length; s++) {
        const [sa, sb] = spans[s];
        addPoly([pt(rBore, sa + twFront, zHalf), pt(rF, sa + twFront, zHalf), pt(rF, sb + twFront, zHalf), pt(rBore, sb + twFront, zHalf)]);
        addPoly([pt(rBore, sb + twBack, -zHalf), pt(rF, sb + twBack, -zHalf), pt(rF, sa + twBack, -zHalf), pt(rBore, sa + twBack, -zHalf)]);
        addPoly([pt(rBore, sb + twBack, -zHalf), pt(rBore, sa + twBack, -zHalf), pt(rBore, sa + twFront, zHalf), pt(rBore, sb + twFront, zHalf)]);
      }

      // Front & Back tooth end caps
      addPoly([pt(rF, a1 + twFront, zHalf), pt(rA, a2 + twFront, zHalf), pt(rA, a3 + twFront, zHalf), pt(rF, a4 + twFront, zHalf)]);
      addPoly([pt(rF, a4 + twBack, -zHalf), pt(rA, a3 + twBack, -zHalf), pt(rA, a2 + twBack, -zHalf), pt(rF, a1 + twBack, -zHalf)]);

      // Multi-slice twisted helical outer tooth walls
      const ringPts = [[rF, a0], [rF, a1], [rA, a2], [rA, a3], [rF, a4], [rF, a5]];
      for (let sl = 0; sl < zSlices; sl++) {
        const za = -zHalf + (sl / zSlices) * fw;
        const zb = -zHalf + ((sl + 1) / zSlices) * fw;
        const twA = twistAt(za);
        const twB = twistAt(zb);
        for (let k = 0; k < ringPts.length - 1; k++) {
          const [ra, aa] = ringPts[k];
          const [rb, ab] = ringPts[k + 1];
          addPoly([
            pt(ra, aa + twA, za),
            pt(rb, ab + twA, za),
            pt(rb, ab + twB, zb),
            pt(ra, aa + twB, zb),
          ]);
        }
      }
    }
    return attachHelOvEdges(faces);
  }

  function buildHelOvShaftMesh(r, z0, z1, segs, tintRgb) {
    const faces = [];
    const pt = (a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });
    const cTop = { x: 0, y: 0, z: z1 };
    const cBot = { x: 0, y: 0, z: z0 };
    const addPoly = (verts) => {
      const n = vNorm(hCross(hSub(verts[1], verts[0]), hSub(verts[2], verts[0])));
      faces.push({ verts, normal: n, tintRgb });
    };
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      addPoly([pt(a0, z0), pt(a1, z0), pt(a1, z1), pt(a0, z1)]);
      addPoly([cTop, pt(a0, z1), pt(a1, z1)]);
      addPoly([cBot, pt(a1, z0), pt(a0, z0)]);
    }
    return attachHelOvEdges(faces);
  }

  const HEL_OV_SHAFT1_MESH = buildHelOvShaftMesh(10.5, -40, 40, 20, [212, 198, 246]);
  const HEL_OV_SHAFT2_MESH = buildHelOvShaftMesh(14.0, -40, 40, 20, [212, 198, 246]);

  function getCachedHelOvPair(psiDeg) {
    const key = Math.max(15, Math.min(40, Math.round(psiDeg || 25)));
    if (helOvPairCache.has(key)) return helOvPairCache.get(key);
    const pair = {
      psiDeg: key,
      pinMesh:  buildHelOvGearMesh(HEL_OV_T1, HEL_OV_RP1, HEL_OV_RA1, HEL_OV_RF1, 11.0, HEL_OV_FW, key, +1, [178, 214, 255]),
      gearMesh: buildHelOvGearMesh(HEL_OV_T2, HEL_OV_RP2, HEL_OV_RA2, HEL_OV_RF2, 14.5, HEL_OV_FW, key, -1, [174, 234, 210]),
    };
    helOvPairCache.set(key, pair);
    return pair;
  }

  function renderHelicalOverview3D() {
    resetLabelLayout();
    const isNarrow = viewW < 460;
    const div = (helOvExploded ? 320 : 258) + (isNarrow ? 24 : 0);
    const sc = Math.min(viewW, viewH) / div;
    const proj = (p) => {
      const r = rotateOrtho(p, yaw3D, pitch3D);
      return { x: viewW * 0.5 + r.x * sc, y: viewH * 0.5 + 8 - r.y * sc, z: r.z };
    };

    const pair = getCachedHelOvPair(helicalPsiDeg);
    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const phaseRad = (animPhase * Math.PI) / 180;
    const th1 = -phaseRad;
    const th2 = Math.PI + Math.PI / HEL_OV_T2 - th1 * (HEL_OV_T1 / HEL_OV_T2);

    const expX = helOvExploded ? 15 : 0;
    const expShaftZ = helOvExploded ? -24 : 0;
    const x1 = HEL_OV_X1 - expX;
    const x2 = HEL_OV_X2 + expX;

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

    pushMesh(HEL_OV_SHAFT1_MESH, th1, x1, 0, expShaftZ);
    pushMesh(HEL_OV_SHAFT2_MESH, th2, x2, 0, expShaftZ);
    pushMesh(pair.pinMesh,       th1, x1, 0, 0);
    pushMesh(pair.gearMesh,      th2, x2, 0, 0);

    visible.sort((a, b) => a.avgZ - b.avgZ);

    // Parallel shaft centerlines
    const drawAxis = (xPos, col) => {
      const a0 = proj({ x: xPos, y: 0, z: -60 + expShaftZ });
      const a1 = proj({ x: xPos, y: 0, z:  56 });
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
    drawAxis(x1, COL.blue);
    drawAxis(x2, COL.emerald);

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

    // Dashed pitch circles on front faces
    const zF = HEL_OV_FW * 0.5 + 0.6;
    const drawPitchRing = (xPos, rP, col) => {
      const segs = 40;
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
    drawPitchRing(x1, HEL_OV_RP1, COL.blue);
    drawPitchRing(x2, HEL_OV_RP2, COL.emerald);

    // Highlighted pitch-line contact segment across face width when assembled
    const xMesh = x1 + HEL_OV_RP1;
    const pMeshB = proj({ x: xMesh, y: 0, z: -HEL_OV_FW * 0.5 });
    const pMeshF = proj({ x: xMesh, y: 0, z:  HEL_OV_FW * 0.5 + 0.8 });
    if (!helOvExploded) {
      ctx3d.save();
      ctx3d.strokeStyle = COL.orange;
      ctx3d.lineWidth = 2.4;
      ctx3d.beginPath();
      ctx3d.moveTo(pMeshB.x, pMeshB.y);
      ctx3d.lineTo(pMeshF.x, pMeshF.y);
      ctx3d.stroke();
      ctx3d.restore();
      drawDot(ctx3d, pMeshF.x, pMeshF.y, COL.orange, 4.2);
    }

    // Clean top banner & callouts
    const ratioStr = (HEL_OV_T2 / HEL_OV_T1).toFixed(2);
    const hud = isNarrow
      ? `3D Helical Pair \u00B7 \u03B8h = ${pair.psiDeg}\u00B0`
      : `3D Helical Pair (Opposite Hand)   \u00B7   ${HEL_OV_T1}T RH : ${HEL_OV_T2}T LH   \u00B7   \u03B8h = ${pair.psiDeg}\u00B0   \u00B7   VR = ${ratioStr}:1`;
    drawLabelPill(ctx3d, viewW * 0.5, 18, hud, COL.ink, 'center', '#FFFFFF');

    if (typeof showLabels !== 'undefined' && !showLabels) return;

    const pPinTop = proj({ x: x1, y: HEL_OV_RA1 + 6, z: 0 });
    const pGearTop = proj({ x: x2, y: HEL_OV_RA2 + 6, z: 0 });
    drawLabelPill(ctx3d, pPinTop.x - 10, Math.max(42, pPinTop.y - 16), `Pinion (T1 = ${HEL_OV_T1} \u00B7 RH)`, COL.blue, 'right', COL.blueTint, pPinTop);
    drawLabelPill(ctx3d, pGearTop.x + 10, Math.max(42, pGearTop.y - 16), `Gear (T2 = ${HEL_OV_T2} \u00B7 LH)`, COL.emerald, 'left', COL.emeraldTint, pGearTop);
    if (!helOvExploded) {
      const pMeshMid = proj({ x: xMesh, y: -HEL_OV_RP1 * 0.78, z: HEL_OV_FW * 0.4 });
      drawLabelPill(ctx3d, pMeshMid.x, Math.min(viewH - 22, pMeshMid.y + 18), 'Opposite-Hand Mesh Line', COL.orange, 'center', COL.orangeTint, pMeshF);
    }
  }
  /* === HELICAL_OV3D_ENGINE_END === */

  function renderHelical3D(part) {
    /* === HELICAL_OV3D_DISPATCH === */ if (!part) { renderHelicalOverview3D(); return; }
    /* HELICAL_OVERVIEW_3D */ const isOverview3D = !part; if (!part) part = { id: '__overview3d__', color: COL.blue };
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'velocityRatio' });
    resetLabelLayout();
    const isPitch3D = PITCH_3D_IDS.includes(part.id);
    const isPrism = PRISM_IDS.includes(part.id) || part.id === 'helixAngle';
    const isHerringbone = part.id === 'herringboneGear';
    const yC = isPrism ? Y_PRISM_GEAR : Y_GEAR_3D;
    const solid = getCachedHelicalSolid(helicalPsiDeg, isHerringbone, yC);

    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const faces = solid.faces;
    const isFront = new Uint8Array(faces.length);
    const nRots = new Array(faces.length);

    for (let i = 0; i < faces.length; i++) {
      const nr = rotateOrtho(faces[i].normal, yaw3D, pitch3D);
      nRots[i] = nr;
      if (nr.z > 1e-4) isFront[i] = 1;
    }

    const visible = [];
    for (let i = 0; i < faces.length; i++) {
      if (!isFront[i]) continue;
      const f = faces[i];
      const proj = f.verts.map(projectOrtho);
      let zSum = 0;
      for (let k = 0; k < proj.length; k++) zSum += proj[k].z;
      const avgZ = zSum / proj.length;

      const ndl = Math.max(0, vDot(nRots[i], keyLight));
      const gray = Math.round(212 + (252 - 212) * (0.35 + 0.65 * ndl));
      let fill = `rgb(${gray}, ${gray}, ${gray})`;
      if (part.id === 'faceWidth' && (f.tag === 'helicalTip' || f.tag === 'helicalFlank')) {
        fill = '#E5EDFA';
      } else if (isHerringbone && f.tag === 'helicalTip') {
        fill = '#E4F2F0';
      }

      const edges = new Array(proj.length);
      for (let e = 0; e < proj.length; e++) {
        const opp = f.adj[e];
        edges[e] = f.creases[e] || (opp >= 0 && !isFront[opp]);
      }

      visible.push({ proj, avgZ, fill, edges });
    }

    visible.sort((a, b) => a.avgZ - b.avgZ);

    ctx3d.save();
    if (isPrism) ctx3d.globalAlpha = 0.20;
    else if (isPitch3D) ctx3d.globalAlpha = 0.42;
    for (let i = 0; i < visible.length; i++) {
      const f = visible[i];
      const pts = f.proj;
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
      ctx3d.lineWidth = 1.0;
      for (let e = 0; e < pts.length; e++) {
        if (!f.edges[e]) continue;
        const pA = pts[e], pB = pts[(e + 1) % pts.length];
        ctx3d.beginPath();
        ctx3d.moveTo(pA.x, pA.y);
        ctx3d.lineTo(pB.x, pB.y);
        ctx3d.stroke();
      }
    }
    ctx3d.restore();

    const ax1 = projectOrtho({ x: 0, y: yC, z: -56 });
    const ax2 = projectOrtho({ x: 0, y: yC, z: 56 });
    ctx3d.save();
    ctx3d.strokeStyle = COL.gray500;
    ctx3d.lineWidth = 1.05;
    ctx3d.setLineDash([7, 4, 2, 4]);
    ctx3d.beginPath();
    ctx3d.moveTo(ax1.x, ax1.y); ctx3d.lineTo(ax2.x, ax2.y);
    ctx3d.stroke();
    ctx3d.restore();

    // -------------------------------------------------------------------------
    // 0. 3D PITCH PLANES & PITCH CIRCLE ARC (Pc, Pcn, Pd, Pdn)
    //    - Pc / Pcn: Rotation Plane + Pitch Circle Arc vs 90 deg Normal Plane Arc
    //    - Pd / Pdn: Clean Cutting Planes only (NO misleading distance arrow!)
    // -------------------------------------------------------------------------
    if (isPitch3D) {
      const psiRad = (helicalPsiDeg * Math.PI) / 180;
      const cosP = Math.cos(psiRad);
      const sinP = Math.sin(psiRad);
      const tanP = Math.tan(psiRad);
      const pitchAng = (2 * Math.PI) / Z_3D;
      const rArc = RP_3D + 0.8;

      const isNormalFocus = part.id === 'normalCircularPitch' || part.id === 'normalDiametralPitch';
      const isDiaMode = DIA_PITCH_IDS.includes(part.id);
      const aTrans = isNormalFocus ? 0.30 : 1.0;
      const aNorm  = isNormalFocus ? 1.0 : 0.30;

      const cylPt = (a, z, rad = rArc) => ({
        x: rad * Math.cos(a),
        y: rad * Math.sin(a) + yC,
        z,
      });

      const drawPlaneQuad = (pts3d, fillCol, strokeCol, alpha) => {
        const sPts = pts3d.map(projectOrtho);
        ctx3d.save();
        ctx3d.globalAlpha = alpha;
        ctx3d.beginPath();
        ctx3d.moveTo(sPts[0].x, sPts[0].y);
        for (let k = 1; k < sPts.length; k++) ctx3d.lineTo(sPts[k].x, sPts[k].y);
        ctx3d.closePath();
        ctx3d.fillStyle = fillCol;
        ctx3d.fill();
        ctx3d.strokeStyle = strokeCol;
        ctx3d.lineWidth = 1.3;
        ctx3d.stroke();
        ctx3d.restore();
      };

      // 1. Translucent Rotation (Transverse) Plane at z = 0
      const tPlane = [
        { x: -24, y: yC + 46, z: 0 },
        { x:  52, y: yC + 46, z: 0 },
        { x:  52, y: yC + 88, z: 0 },
        { x: -24, y: yC + 88, z: 0 },
      ];
      drawPlaneQuad(tPlane, 'rgba(29, 78, 216, 0.12)', COL.blue, aTrans);

      // 2. Translucent Tilted 90-deg Normal Plane perpendicular to Tooth 0 helix
      const nSpan = (s, yVal) => ({ x: s * cosP, y: yC + yVal, z: s * sinP });
      const nPlane = [
        nSpan(-16, 46),
        nSpan(44, 46),
        nSpan(44, 88),
        nSpan(-16, 88),
      ];
      const normCol  = isDiaMode ? COL.orange : COL.emerald;
      const normTint = isDiaMode ? COL.orangeTint : COL.emeraldTint;
      const normFill = isDiaMode ? 'rgba(185, 28, 28, 0.15)' : 'rgba(15, 118, 110, 0.15)';
      drawPlaneQuad(nPlane, normFill, normCol, aNorm);

      // 3. Full Pitch Circle on Rotation Plane (z = 0)
      ctx3d.save();
      ctx3d.globalAlpha = Math.max(0.38, aTrans * 0.90);
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = isDiaMode && !isNormalFocus ? 2.2 : 1.45;
      ctx3d.setLineDash([6, 4]);
      ctx3d.beginPath();
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const p = projectOrtho(cylPt(a, 0, RP_3D));
        if (i === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
      }
      ctx3d.stroke();
      ctx3d.setLineDash([]);
      ctx3d.restore();

      // 4. Trace Tooth 0 helical crest (plus Tooth -1 for Pc/Pcn)
      const crestBases = isDiaMode ? [Math.PI / 2] : [Math.PI / 2, Math.PI / 2 - pitchAng];
      crestBases.forEach((aBase) => {
        ctx3d.save();
        ctx3d.strokeStyle = COL.ink;
        ctx3d.globalAlpha = 0.78;
        ctx3d.lineWidth = 1.7;
        ctx3d.setLineDash([4, 3]);
        ctx3d.beginPath();
        for (let s = 0; s <= 16; s++) {
          const z = -F_HALF_3D + (s / 16) * (F_HALF_3D * 2);
          const a = aBase + (z / RP_3D) * tanP;
          const p = projectOrtho(cylPt(a, z, rArc));
          if (s === 0) ctx3d.moveTo(p.x, p.y); else ctx3d.lineTo(p.x, p.y);
        }
        ctx3d.stroke();
        ctx3d.setLineDash([]);
        ctx3d.restore();
      });

      const A = cylPt(Math.PI / 2, 0);
      const sTPlane = projectOrtho({ x: 46, y: yC + 86, z: 0 });
      const sNPlane = projectOrtho(nSpan(40, 86));

      if (isDiaMode) {
        // Clean cutting-plane-only view for Pd / Pdn (no misleading distance arrow)
        const d1 = { x: -RP_3D, y: yC, z: 0 };
        const d2 = { x:  RP_3D, y: yC, z: 0 };
        ctx3d.save(); ctx3d.globalAlpha = aTrans;
        draw3DArrow(d1, d2, COL.blue, isNormalFocus ? 1.6 : 2.5, true);
        draw3DArrow(d2, d1, COL.blue, isNormalFocus ? 1.6 : 2.5, true);
        ctx3d.restore();

        // 3D right-angle mark where Normal Plane intersects Tooth 0 at 90 degrees
        if (helicalPsiDeg > 1) {
          ctx3d.save(); ctx3d.globalAlpha = Math.max(0.45, aNorm);
          draw3DRightAngle(A, { x: cosP, y: 0, z: sinP }, { x: -sinP, y: 0, z: cosP }, 7.0, COL.ink);
          ctx3d.restore();
        }

        const sA = projectOrtho(A);
        const sDiaMid = projectOrtho({ x: 0, y: yC, z: 0 });
        drawDot(ctx3d, sA.x, sA.y, normCol, 4.5);

        const pills = [
          { a: aNorm,  x: sNPlane.x + 10, y: sNPlane.y - 8,  t: 'Normal Cut Plane (Pdn)',   c: COL.orange, al: 'left',   bg: COL.orangeTint, an: sNPlane },
          { a: aTrans, x: sTPlane.x - 10, y: sTPlane.y - 8,  t: 'Rotation Cut Plane (Pd)',  c: COL.blue,   al: 'right',  bg: COL.blueTint,   an: sTPlane },
          { a: aTrans, x: sDiaMid.x,      y: sDiaMid.y + 18, t: 'd \u00B7 Pitch Diameter',  c: COL.blue,   al: 'center', bg: COL.blueTint,   an: sDiaMid },
        ];
        pills.sort((p, q) => q.a - p.a);
        pills.forEach((l) => drawFadedLabel(ctx3d, l.a, l.x, l.y, l.t, l.c, l.al, l.bg, l.an));
        return;
      }

      // Circular Pitch (Pc) & Normal Circular Pitch (Pcn): exact curved arcs on the 3D pitch cylinder
      const B = cylPt(Math.PI / 2 - pitchAng, 0);
      const pcArcLen = RP_3D * pitchAng;
      const pcnArcLen = pcArcLen * cosP;
      const zFoot = pcnArcLen * sinP;
      const aFoot = Math.PI / 2 - pitchAng * cosP * cosP;
      const Foot = cylPt(aFoot, zFoot);

      ctx3d.save();
      ctx3d.globalAlpha = aTrans;
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = isNormalFocus ? 2.1 : 3.4;
      ctx3d.beginPath();
      let sPrevB = null, sLastB = null, sFirstA = null, sNextA = null;
      for (let i = 0; i <= 12; i++) {
        const a = Math.PI / 2 - (i / 12) * pitchAng;
        const sp = projectOrtho(cylPt(a, 0));
        if (i === 0) { ctx3d.moveTo(sp.x, sp.y); sFirstA = sp; }
        else ctx3d.lineTo(sp.x, sp.y);
        if (i === 1) sNextA = sp;
        if (i === 11) sPrevB = sp;
        if (i === 12) sLastB = sp;
      }
      ctx3d.stroke();
      if (sPrevB && sLastB && Math.hypot(sLastB.x - sPrevB.x, sLastB.y - sPrevB.y) > 1) {
        drawArrowHead(ctx3d, sLastB.x, sLastB.y, Math.atan2(sLastB.y - sPrevB.y, sLastB.x - sPrevB.x), COL.blue, 8.5);
      }
      if (sFirstA && sNextA && Math.hypot(sNextA.x - sFirstA.x, sNextA.y - sFirstA.y) > 1) {
        drawArrowHead(ctx3d, sFirstA.x, sFirstA.y, Math.atan2(sFirstA.y - sNextA.y, sFirstA.x - sNextA.x), COL.blue, 8.5);
      }
      ctx3d.restore();

      ctx3d.save();
      ctx3d.globalAlpha = aNorm;
      ctx3d.strokeStyle = normCol;
      ctx3d.lineWidth = isNormalFocus ? 3.4 : 2.1;
      ctx3d.beginPath();
      let sPrevF = null, sLastF = null, sFirstN = null, sNextN = null;
      for (let i = 0; i <= 12; i++) {
        const sVal = (i / 12) * pcnArcLen;
        const a = Math.PI / 2 - (sVal * cosP) / RP_3D;
        const z = sVal * sinP;
        const sp = projectOrtho(cylPt(a, z));
        if (i === 0) { ctx3d.moveTo(sp.x, sp.y); sFirstN = sp; }
        else ctx3d.lineTo(sp.x, sp.y);
        if (i === 1) sNextN = sp;
        if (i === 11) sPrevF = sp;
        if (i === 12) sLastF = sp;
      }
      ctx3d.stroke();
      if (sPrevF && sLastF && Math.hypot(sLastF.x - sPrevF.x, sLastF.y - sPrevF.y) > 1) {
        drawArrowHead(ctx3d, sLastF.x, sLastF.y, Math.atan2(sLastF.y - sPrevF.y, sLastF.x - sPrevF.x), normCol, 8.5);
      }
      if (sFirstN && sNextN && Math.hypot(sNextN.x - sFirstN.x, sNextN.y - sFirstN.y) > 1) {
        drawArrowHead(ctx3d, sFirstN.x, sFirstN.y, Math.atan2(sFirstN.y - sNextN.y, sFirstN.x - sNextN.x), normCol, 8.5);
      }
      ctx3d.restore();

      if (helicalPsiDeg > 1) {
        const vBackN = { x: -Math.sin(aFoot) * cosP, y: Math.cos(aFoot) * cosP, z: -sinP };
        const vToB   = { x:  Math.sin(aFoot) * sinP, y: -Math.cos(aFoot) * sinP, z: -cosP };
        ctx3d.save(); ctx3d.globalAlpha = Math.max(0.45, aNorm);
        draw3DRightAngle(Foot, vBackN, vToB, 5.5, COL.ink);
        ctx3d.restore();
        draw3DAngleSector(A, { x: 1, y: 0, z: 0 }, { x: cosP, y: 0, z: sinP }, 14, COL.orange, 'rgba(185, 28, 28, 0.24)');
      }

      const sA = projectOrtho(A);
      const sB = projectOrtho(B);
      const sF = projectOrtho(Foot);
      const sPcMid  = projectOrtho(cylPt(Math.PI / 2 - pitchAng * 0.5, 0));
      const sPcnMid = projectOrtho(cylPt(Math.PI / 2 - (pcnArcLen * 0.5 * cosP) / RP_3D, pcnArcLen * 0.5 * sinP));

      drawDot(ctx3d, sA.x, sA.y, COL.ink, 4.4);
      drawDot(ctx3d, sB.x, sB.y, COL.blue, isNormalFocus ? 3.4 : 4.6);
      drawDot(ctx3d, sF.x, sF.y, normCol, isNormalFocus ? 4.8 : 3.4);

      const pills = [
        { a: aNorm,  x: sPcnMid.x + 12, y: sPcnMid.y + 18, t: 'Pcn \u00B7 Normal Pitch',    c: normCol,  al: 'left',   bg: normTint,     an: sPcnMid },
        { a: aTrans, x: sPcMid.x,       y: sPcMid.y - 22,  t: 'Pc \u00B7 Pitch Circle Arc', c: COL.blue, al: 'center', bg: COL.blueTint, an: sPcMid },
        { a: aNorm * 0.85,  x: sNPlane.x + 10, y: sNPlane.y - 8, t: 'Normal Plane (90\u00B0)', c: normCol,  al: 'left',  bg: normTint,     an: sNPlane },
        { a: aTrans * 0.85, x: sTPlane.x - 10, y: sTPlane.y - 8, t: 'Rotation Plane',          c: COL.blue, al: 'right', bg: COL.blueTint, an: sTPlane },
      ];
      pills.sort((p, q) => q.a - p.a);
      pills.forEach((l) => drawFadedLabel(ctx3d, l.a, l.x, l.y, l.t, l.c, l.al, l.bg, l.an));
      return;
    }
    if (part.id === 'faceWidth') {
      const yRim = yC + RA_3D;
      const pB = projectOrtho({ x: 0, y: yRim, z: -F_HALF_3D });
      const pF = projectOrtho({ x: 0, y: yRim, z:  F_HALF_3D });
      const dB = projectOrtho({ x: 0, y: yRim + 22, z: -F_HALF_3D });
      const dF = projectOrtho({ x: 0, y: yRim + 22, z:  F_HALF_3D });
      const dist = Math.hypot(dF.x - dB.x, dF.y - dB.y);

      if (dist < 8) {
        drawDot(ctx3d, pF.x, pF.y, COL.blue, 4.4);
        drawLabelPill(ctx3d, pF.x, pF.y - 28, 'F \u00B7 Face Width (Along Shaft)', COL.blue, 'center', COL.blueTint);
        return;
      }

      ctx3d.save();
      ctx3d.strokeStyle = COL.blue;
      ctx3d.lineWidth = 1.2;
      ctx3d.setLineDash([4, 3]);
      ctx3d.beginPath();
      ctx3d.moveTo(pB.x, pB.y); ctx3d.lineTo(dB.x, dB.y);
      ctx3d.moveTo(pF.x, pF.y); ctx3d.lineTo(dF.x, dF.y);
      ctx3d.stroke();
      ctx3d.restore();

      drawVector(ctx3d, dB.x, dB.y, dF.x, dF.y, COL.blue, 2.5, true);
      drawDot(ctx3d, dB.x, dB.y, COL.blue, 4.0);
      drawDot(ctx3d, dF.x, dF.y, COL.blue, 4.0);
      drawLabelPill(ctx3d, (dB.x + dF.x) * 0.5, (dB.y + dF.y) * 0.5 - 20, 'F \u00B7 Face Width', COL.blue, 'center', COL.blueTint);
      return;
    }

    if (isHerringbone) {
      const yTop = yC + RA_3D + 12;
      const pL1 = { x: 0, y: yTop, z: -F_HALF_HB - 22 };
      const pL2 = { x: 0, y: yTop, z: -4 };
      const pR1 = { x: 0, y: yTop, z:  F_HALF_HB + 22 };
      const pR2 = { x: 0, y: yTop, z:  4 };
      const sL1 = projectOrtho(pL1);
      const sR1 = projectOrtho(pR1);
      const sMid = projectOrtho({ x: 0, y: yTop, z: 0 });

      draw3DArrow(pL1, pL2, COL.emerald, 2.8);
      draw3DArrow(pR1, pR2, COL.emerald, 2.8);
      drawDot(ctx3d, sMid.x, sMid.y, COL.ink, 4.4);
      drawLabelPill(ctx3d, sL1.x - 8, sL1.y - 14, 'Wa,L \u00B7 Left Thrust', COL.emerald, 'right', COL.emeraldTint, sL1);
      drawLabelPill(ctx3d, sR1.x + 8, sR1.y - 14, 'Wa,R \u00B7 Right Thrust', COL.emerald, 'left', COL.emeraldTint, sR1);
      drawLabelPill(ctx3d, sMid.x, sMid.y - 26, 'Net Thrust = 0', COL.ink, 'center', COL.gray100);
      return;
    }

    if (isOverview3D) {
      if (typeof showLabels === 'undefined' || showLabels) {
        const pTop = projectOrtho({ x: 0, y: yC + RA_3D, z: 0 });
        const pFlank = projectOrtho({ x: RP_3D * 0.34, y: yC + RP_3D * 0.94, z: F_HALF_3D * 0.45 });
        const pBack = projectOrtho({ x: -RP_3D * 0.25, y: yC + RA_3D * 0.96, z: -F_HALF_3D });
        drawLabelPill(ctx3d, pTop.x, Math.max(20, pTop.y - 24), `Helical Gear 3D Solid (\u03B8h = ${helicalPsiDeg.toFixed(0)}\u00B0)`, COL.ink, 'center', '#FFFFFF');
        drawLabelPill(ctx3d, pFlank.x + 12, pFlank.y + 8, 'Slanted Helical Teeth', COL.blue, 'left', COL.blueTint, pFlank);
        drawLabelPill(ctx3d, pBack.x - 10, pBack.y - 10, 'Face Width (F)', COL.emerald, 'right', COL.emeraldTint, pBack);
      }
      return;
    }
        // 3D Rectangular Force & Angle Prism on Faded Helical Gear (focus/fade per active concept)
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const phiNRad = (helicalPhiNDeg * Math.PI) / 180;
    const phiTRad = Math.atan(Math.tan(phiNRad) / Math.cos(psiRad));
    const phiTDeg = (phiTRad * 180) / Math.PI;

    const Lt = 88;
    const La = Lt * Math.tan(psiRad);
    const Lr = Lt * Math.tan(phiTRad);
    const O = { x: -Lt * 0.48, y: yC + RP_3D + 10, z: -La * 0.45 };

    const Pt  = { x: O.x + Lt, y: O.y,      z: O.z };
    const Pa  = { x: O.x,      y: O.y,      z: O.z + La };
    const Pp  = { x: O.x + Lt, y: O.y,      z: O.z + La };
    const Pr  = { x: O.x,      y: O.y - Lr, z: O.z };
    const Ptr = { x: O.x + Lt, y: O.y - Lr, z: O.z };
    const Par = { x: O.x,      y: O.y - Lr, z: O.z + La };
    const Pn  = { x: O.x + Lt, y: O.y - Lr, z: O.z + La };

    const sO = projectOrtho(O),   sPt = projectOrtho(Pt),   sPa = projectOrtho(Pa),   sPp = projectOrtho(Pp);
    const sPr = projectOrtho(Pr), sPtr = projectOrtho(Ptr), sPar = projectOrtho(Par), sPn = projectOrtho(Pn);

    const PRISM_FOCUS = {
      pitchPlaneForce:         { Wt: 0.90, Wa: 0.90, Wr: 0.35, Wp: 1.00, Wtr: 0.20, Wn: 0.68, psi: 1.00, phit: 0.20, phin: 0.65 },
      normalPressureAngle:     { Wt: 0.24, Wa: 0.24, Wr: 1.00, Wp: 1.00, Wtr: 0.22, Wn: 1.00, psi: 0.24, phit: 0.24, phin: 1.00 },
      transversePressureAngle: { Wt: 1.00, Wa: 0.24, Wr: 1.00, Wp: 0.24, Wtr: 1.00, Wn: 0.24, psi: 0.24, phit: 1.00, phin: 0.24 },
      tangentialForce:         { Wt: 1.00, Wa: 0.28, Wr: 0.28, Wp: 0.42, Wtr: 0.24, Wn: 0.45, psi: 0.34, phit: 0.24, phin: 0.34 },
      radialForce:             { Wt: 0.46, Wa: 0.24, Wr: 1.00, Wp: 0.28, Wtr: 0.46, Wn: 0.46, psi: 0.24, phit: 0.62, phin: 0.46 },
      axialForce:              { Wt: 0.58, Wa: 1.00, Wr: 0.24, Wp: 0.78, Wtr: 0.22, Wn: 0.28, psi: 1.00, phit: 0.24, phin: 0.24 },
      helixAngle:              { Wt: 1.00, Wa: 1.00, Wr: 0.24, Wp: 0.88, Wtr: 0.22, Wn: 0.24, psi: 1.00, phit: 0.24, phin: 0.24 },
      normalForce:             { Wt: 0.68, Wa: 0.68, Wr: 0.68, Wp: 0.42, Wtr: 0.24, Wn: 1.00, psi: 0.42, phit: 0.30, phin: 0.55 },
    };
    const F = PRISM_FOCUS[part.id] || PRISM_FOCUS.normalForce;

    const fillTri = (a, b, c, color) => {
      ctx3d.save();
      ctx3d.beginPath();
      ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y); ctx3d.lineTo(c.x, c.y);
      ctx3d.closePath();
      ctx3d.fillStyle = color;
      ctx3d.fill();
      ctx3d.restore();
    };
    fillTri(sO, sPt, sPp,  F.psi  > 0.7 ? 'rgba(67, 56, 202, 0.16)' : 'rgba(15, 118, 110, 0.06)');
    fillTri(sO, sPt, sPtr, F.phit > 0.7 ? 'rgba(29, 78, 216, 0.17)' : 'rgba(29, 78, 216, 0.05)');
    fillTri(sO, sPp, sPn,  F.phin > 0.7 ? 'rgba(185, 28, 28, 0.18)' : 'rgba(185, 28, 28, 0.06)');

    const boxEdges = [
      [sO, sPt], [sO, sPa], [sPt, sPp], [sPa, sPp],
      [sPr, sPtr], [sPr, sPar], [sPtr, sPn], [sPar, sPn],
      [sO, sPr], [sPt, sPtr], [sPa, sPar], [sPp, sPn],
    ];
    ctx3d.save();
    ctx3d.strokeStyle = 'rgba(74, 74, 74, 0.48)';
    ctx3d.lineWidth = 1.05;
    ctx3d.setLineDash([5, 3.5]);
    boxEdges.forEach(([a, b]) => {
      ctx3d.beginPath();
      ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y);
      ctx3d.stroke();
    });
    ctx3d.restore();

    const sqSize = Math.min(10, Lr * 0.35, La * 0.42);
    ctx3d.save(); ctx3d.globalAlpha = Math.max(0.28, F.psi);
    draw3DRightAngle(Pt, { x: -1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, sqSize, COL.violet);
    ctx3d.restore();
    ctx3d.save(); ctx3d.globalAlpha = Math.max(0.28, F.phit);
    draw3DRightAngle(Pt, { x: -1, y: 0, z: 0 }, { x: 0, y: -1, z: 0 }, sqSize, COL.blue);
    ctx3d.restore();
    ctx3d.save(); ctx3d.globalAlpha = Math.max(0.28, F.phin);
    draw3DRightAngle(Pp, { x: -Lt, y: 0, z: -La }, { x: 0, y: -1, z: 0 }, sqSize, COL.orange);
    ctx3d.restore();

    ctx3d.save(); ctx3d.globalAlpha = F.psi;
    const psiMid  = draw3DAngleSector(O, { x: Lt, y: 0, z: 0 },  { x: Lt, y: 0, z: La },   36, COL.violet, 'rgba(67, 56, 202, 0.24)');
    ctx3d.restore();
    ctx3d.save(); ctx3d.globalAlpha = F.phit;
    const phitMid = draw3DAngleSector(O, { x: Lt, y: 0, z: 0 },  { x: Lt, y: -Lr, z: 0 },  44, COL.blue,   'rgba(29, 78, 216, 0.20)');
    ctx3d.restore();
    ctx3d.save(); ctx3d.globalAlpha = F.phin;
    const phinMid = draw3DAngleSector(O, { x: Lt, y: 0, z: La }, { x: Lt, y: -Lr, z: La }, 52, COL.orange, 'rgba(185, 28, 28, 0.26)');
    ctx3d.restore();

    const drawPrismVec = (a, b, col, alpha, dashed = false) => {
      ctx3d.save();
      ctx3d.globalAlpha = alpha;
      draw3DArrow(a, b, col, alpha > 0.85 ? 3.2 : 2.0, dashed);
      ctx3d.restore();
    };

    drawPrismVec(O,  Pt,  COL.blue,    F.Wt);
    drawPrismVec(O,  Pa,  COL.violet,  F.Wa);
    drawPrismVec(Pt, Pp,  COL.violet,  F.Wa * 0.8, true);
    drawPrismVec(O,  Pr,  COL.orange,  F.Wr);
    drawPrismVec(Pp, Pn,  COL.orange,  F.Wr * 0.8, true);
    drawPrismVec(O,  Pp,  COL.emerald, F.Wp);
    drawPrismVec(O,  Ptr, COL.blue,    F.Wtr, true);
    drawPrismVec(O,  Pn,  COL.orange,  F.Wn);
    drawDot(ctx3d, sO.x, sO.y, COL.ink, 5.0);

    // Midpoint/tip arrow-adjacent pills sorted by focus alpha so primary labels ALWAYS lock near their arrow
    const mPt = { x: (sO.x + sPt.x) * 0.5, y: (sO.y + sPt.y) * 0.5 };
    const mPa = { x: (sO.x + sPa.x) * 0.5, y: (sO.y + sPa.y) * 0.5 };
    const mPr = { x: (sO.x + sPr.x) * 0.5, y: (sO.y + sPr.y) * 0.5 };
    const mPn = { x: (sO.x + sPn.x) * 0.5, y: (sO.y + sPn.y) * 0.5 };

    const labels = [
      { a: F.Wt,   x: mPt.x,          y: mPt.y - 16,     t: 'Wt \u00B7 Tangential',      c: COL.blue,    al: 'center', bg: COL.blueTint,    an: mPt },
      { a: F.Wa,   x: mPa.x - 10,     y: mPa.y + 4,      t: 'Wa \u00B7 Axial Thrust',    c: COL.violet,  al: 'right',  bg: COL.violetTint,  an: mPa },
      { a: F.Wr,   x: mPr.x - 12,     y: mPr.y,          t: 'Wr \u00B7 Radial',          c: COL.orange,  al: 'right',  bg: COL.orangeTint,  an: mPr },
      { a: F.Wp,   x: sPp.x + 10,     y: sPp.y - 6,      t: 'Wp \u00B7 Pitch Plane',     c: COL.emerald, al: 'left',   bg: COL.emeraldTint, an: sPp },
      { a: F.Wn,   x: sPn.x + 10,     y: sPn.y + 12,     t: 'Wn \u00B7 Normal Force',    c: COL.orange,  al: 'left',   bg: COL.orangeTint,  an: mPn },
      { a: F.psi,  x: psiMid.x - 8,   y: psiMid.y - 16,  t: `\u03B8h = ${helicalPsiDeg.toFixed(1)}\u00B0`,  c: COL.violet, al: 'right',  bg: COL.violetTint, an: psiMid },
      { a: F.phit, x: phitMid.x + 10, y: phitMid.y - 14, t: `\u03B8p = ${phiTDeg.toFixed(1)}\u00B0`,       c: COL.blue,   al: 'left',   bg: COL.blueTint,   an: phitMid },
      { a: F.phin, x: phinMid.x,      y: phinMid.y + 20, t: `\u03B8n = ${helicalPhiNDeg.toFixed(1)}\u00B0`,c: COL.orange, al: 'center', bg: COL.orangeTint, an: phinMid },
    ];
    labels.sort((p, q) => q.a - p.a);
    labels.forEach((l) => drawFadedLabel(ctx3d, l.a, l.x, l.y, l.t, l.c, l.al, l.bg, l.an));
  }

  const HELICAL_CORE_IDS = [
    'velocityRatio', 'pitchLineVelocity',
    'centerDistance',
    'pitchDia',
    'outsideDia',
    'helixAngle',
    'normalDiametralPitch',
    'transverseDiametralPitch',
    'normalCircularPitch', 'equalPitch',
    'axialPitch',
    'normalPressureAngle', 'pitchPlaneForce',
    'transversePressureAngle',
    'addendum',
    'dedendum',
    'virtualTeeth',
    'overlapRatio',
    'axialForce',
    'normalForce',
  ];

  const HELICAL_3D_STATS = {
    single25: buildHelicalGear3D(25, false, Y_GEAR_3D),
    herring25: buildHelicalGear3D(25, true, Y_GEAR_3D),
    getLastPills: () => placedPills.slice(),
  };

  window.GEAR_REGISTRY.register({
    id: 'helical',
    name: 'Helical Gear',
    categories: HELICAL_CATEGORIES,
    parts: HELICAL_PARTS,
    coreIds: HELICAL_CORE_IDS,
    tableSubtitle: 'Parallel-Shaft Full-Depth',
    overview: HELICAL_OVERVIEW,
    render2D: renderHelical2D,
    render3D: renderHelical3D,
    renderContextBar: renderHelicalContextBar,
    isPart3D: isHelicalPart3D,
    _stats3d: HELICAL_3D_STATS,
  });
})();
