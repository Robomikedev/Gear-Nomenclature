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
  };

  const HELICAL_PARTS = [
    // -------------------------------------------------------------------------
    // 1. PITCH & SIZING
    // -------------------------------------------------------------------------
    {
      id: 'pitchDia', cat: 'geom2d', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'd', name: 'Pitch Diameter',
      takeaway: 'The reference rolling diameter of the helical gear measured in the transverse plane perpendicular to the shaft. It equals the number of teeth divided by the transverse diametral pitch and is always in inches when using diametral pitch.',
      terms: [
        { sym: 'd', def: 'Pitch circle diameter (in inches for Pt and Pn)' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'P<sub>t</sub>', def: 'Transverse diametral pitch', ref: 'transverseDiametralPitch' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('d')}${mop('=')}${frac(mv('T'), mv('P<sub>t</sub>'))}${mop('=')}${frac(mv('T'), `${mv('P<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'outsideDia', cat: 'geom2d', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'd<sub>a</sub>', name: 'Outside Diameter',
      takeaway: 'The full outer tip-to-tip diameter of the helical gear blank. It equals the pitch diameter plus two addendums sized from the normal diametral pitch.',
      terms: [
        { sym: 'd<sub>a</sub>', def: 'Outside (tip) diameter' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: 'h<sub>a</sub>', def: 'Addendum', ref: 'addendum' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('d<sub>a</sub>')}${mop('=')}${mv('d')}${mop('+')}${mu('2')}${mv('h<sub>a</sub>')}${mop('=')}${mv('d')}${mop('+')}${frac(mu('2'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.02 },
    },
    {
      id: 'rootDia', cat: 'geom2d', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'd<sub>f</sub>', name: 'Root Diameter',
      takeaway: 'The inner diameter measured across the bottoms of the tooth spaces. It equals the pitch diameter minus two dedendums sized from the normal diametral pitch.',
      terms: [
        { sym: 'd<sub>f</sub>', def: 'Root circle diameter' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: 'h<sub>f</sub>', def: 'Dedendum', ref: 'dedendum' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('d<sub>f</sub>')}${mop('=')}${mv('d')}${mop('&minus;')}${mu('2')}${mv('h<sub>f</sub>')}${mop('=')}${mv('d')}${mop('&minus;')}${frac(mu('2.5'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'numTeeth', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T', name: 'Number of Teeth',
      takeaway: 'The total whole count of helical teeth cut around the circumference of the gear. It equals the transverse diametral pitch multiplied by the pitch diameter.',
      terms: [
        { sym: 'T', def: 'Number of teeth' },
        { sym: 'P<sub>t</sub>', def: 'Transverse diametral pitch', ref: 'transverseDiametralPitch' },
        { sym: 'd', def: 'Pitch diameter in inches', ref: 'pitchDia' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('T')}${mop('=')}${mv('P<sub>t</sub>')}${mop('&middot;')}${mv('d')}${mop('=')}${mv('P<sub>n</sub>')}${mop('&middot;')}${mv('d')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 1.02 },
    },
    {
      id: 'normalDiametralPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'P<sub>n</sub>', name: 'Normal Diametral Pitch',
      takeaway: 'The standard cutter diametral pitch measured on the normal plane perpendicular to the helical teeth. Because the normal spacing is narrower than the transverse spacing, Pn is always larger than Pt by 1 divided by cos(psi).',
      terms: [
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch (hypotenuse of pitch triangle)' },
        { sym: 'P<sub>t</sub>', def: 'Transverse diametral pitch (adjacent leg)', ref: 'transverseDiametralPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'p<sub>n</sub>', def: 'Normal circular pitch', ref: 'normalCircularPitch' },
      ],
      formula: `${mv('P<sub>n</sub>')}${mop('=')}${frac(mv('P<sub>t</sub>'), `${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`)}${mop('=')}${frac(mu('&pi;'), mv('p<sub>n</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'transverseDiametralPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'P<sub>t</sub>', name: 'Transverse Diametral Pitch',
      takeaway: 'The diametral pitch measured in the transverse plane perpendicular to the gear shaft axis. It directly governs the pitch diameter d = T / Pt and equals Pn multiplied by cos(psi).',
      terms: [
        { sym: 'P<sub>t</sub>', def: 'Transverse diametral pitch (adjacent leg)' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch (hypotenuse)', ref: 'normalDiametralPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'd', def: 'Pitch diameter in inches', ref: 'pitchDia' },
      ],
      formula: `${mv('P<sub>t</sub>')}${mop('=')}${mv('P<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}${mop('=')}${frac(mv('T'), mv('d'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'normalCircularPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'p<sub>n</sub>', name: 'Normal Circular Pitch',
      takeaway: 'The shortest perpendicular distance across neighboring slanted teeth measured at 90 degrees to the tooth helix. On the top-down pitch right triangle it is the adjacent leg, equal to transverse circular pitch multiplied by cos(psi).',
      terms: [
        { sym: 'p<sub>n</sub>', def: 'Normal circular pitch (adjacent 90 deg crosswalk)' },
        { sym: 'p<sub>t</sub>', def: 'Transverse circular pitch (hypotenuse)', ref: 'transverseCircularPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('p<sub>n</sub>')}${mop('=')}${mv('p<sub>t</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}${mop('=')}${frac(mu('&pi;'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'transverseCircularPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'p<sub>t</sub>', name: 'Transverse Circular Pitch',
      takeaway: 'The tooth-to-tooth spacing measured along the pitch circle in the plane perpendicular to the gear shaft. It forms the hypotenuse of the normal-pitch right triangle and equals pn divided by cos(psi).',
      terms: [
        { sym: 'p<sub>t</sub>', def: 'Transverse circular pitch' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'p<sub>n</sub>', def: 'Normal circular pitch', ref: 'normalCircularPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('p<sub>t</sub>')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('d')}`, mv('T'))}${mop('=')}${frac(mv('p<sub>n</sub>'), `${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'axialPitch', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'p<sub>x</sub>', name: 'Axial Pitch',
      takeaway: 'The straight distance measured parallel to the gear shaft axis from a point on one tooth to the matching point on the next tooth. The gear face width must be at least one axial pitch to keep continuous helical overlap.',
      terms: [
        { sym: 'p<sub>x</sub>', def: 'Axial pitch along shaft axis' },
        { sym: 'p<sub>t</sub>', def: 'Transverse circular pitch', ref: 'transverseCircularPitch' },
        { sym: 'p<sub>n</sub>', def: 'Normal circular pitch', ref: 'normalCircularPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('p<sub>x</sub>')}${mop('=')}${frac(mv('p<sub>t</sub>'), `${mfn('tan')}${mu('(')}${mv('&psi;')}${mu(')')}`)}${mop('=')}${frac(mv('p<sub>n</sub>'), `${mfn('sin')}${mu('(')}${mv('&psi;')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'lead', cat: 'geom2d', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'L', name: 'Helical Lead',
      takeaway: 'The axial distance a single helical tooth would advance along the shaft if it wrapped one complete 360 degree turn around the pitch cylinder. It is the adjacent leg of the unwrapped pitch-cylinder right triangle.',
      terms: [
        { sym: 'L', def: 'Axial lead for one complete turn' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'T', def: 'Number of teeth', ref: 'numTeeth' },
        { sym: 'p<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mv('L')}${mop('=')}${frac(`${mu('&pi;')}${mop('&middot;')}${mv('d')}`, `${mfn('tan')}${mu('(')}${mv('&psi;')}${mu(')')}`)}${mop('=')}${mv('T')}${mop('&middot;')}${mv('p<sub>x</sub>')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 2. HELIX & PRESSURE ANGLES
    // -------------------------------------------------------------------------
    {
      id: 'helixAngle', cat: 'angles', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: '&psi;', name: 'Helix Angle',
      takeaway: 'The slant angle measured between the gear shaft axis and the helical tooth tangent on the pitch cylinder. On the unwrapped right triangle its tangent equals pitch circumference pi d divided by lead L.',
      terms: [
        { sym: '&psi;', def: 'Helix angle measured from shaft axis' },
        { sym: '&pi;d', def: 'Pitch circumference (opposite leg)', ref: 'pitchDia' },
        { sym: 'L', def: 'Helical lead (adjacent leg)', ref: 'lead' },
        { sym: 'p<sub>t</sub>', def: 'Transverse circular pitch', ref: 'transverseCircularPitch' },
        { sym: 'p<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&psi;')}${mu(')')}${mop('=')}${frac(`${mu('&pi;')}${mv('d')}`, mv('L'))}${mop('=')}${frac(mv('p<sub>t</sub>'), mv('p<sub>x</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'normalPressureAngle', cat: 'angles', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&phi;<sub>n</sub>', name: 'Normal Pressure Angle',
      takeaway: 'The tooth flank pressure angle measured inside the diagonal normal plane perpendicular to the slanted tooth. On the 3D rectangular force prism it sits between pitch-plane resultant Wp and total normal force Wn, giving tan(phi_n) = Wr / Wp = tan(phi_t) cos(psi).',
      terms: [
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle (diagonal normal plane)' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force (opposite leg)', ref: 'radialForce' },
        { sym: 'W<sub>p</sub>', def: 'Pitch-plane force resultant (adjacent leg)' },
        { sym: '&phi;<sub>t</sub>', def: 'Transverse pressure angle', ref: 'transversePressureAngle' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>p</sub>'))}${mop('=')}${mfn('tan')}${mu('(')}${mv('&phi;<sub>t</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'transversePressureAngle', cat: 'angles', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: '&phi;<sub>t</sub>', name: 'Transverse Pressure Angle',
      takeaway: 'The pressure angle seen on the flat front face perpendicular to the gear shaft. On the 3D rectangular force prism it lies on the front X-Y face between Wt and the transverse resultant, so tan(phi_t) = Wr / Wt = tan(phi_n) / cos(psi).',
      terms: [
        { sym: '&phi;<sub>t</sub>', def: 'Transverse pressure angle (front face plane)' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force (opposite leg)', ref: 'radialForce' },
        { sym: 'W<sub>t</sub>', def: 'Tangential force (adjacent leg)', ref: 'tangentialForce' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&phi;<sub>t</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>r</sub>'), mv('W<sub>t</sub>'))}${mop('=')}${frac(`${mfn('tan')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}`, `${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`)}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'baseHelixAngle', cat: 'angles', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: '&psi;<sub>b</sub>', name: 'Base Helix Angle',
      takeaway: 'The helix angle measured on the smaller base cylinder rather than the pitch cylinder. Because both cylinders share the exact same axial lead L while base circumference shrinks by cos(phi_t), tan(psi_b) equals tan(psi) multiplied by cos(phi_t).',
      terms: [
        { sym: '&psi;<sub>b</sub>', def: 'Base cylinder helix angle' },
        { sym: '&psi;', def: 'Pitch cylinder helix angle', ref: 'helixAngle' },
        { sym: '&phi;<sub>t</sub>', def: 'Transverse pressure angle', ref: 'transversePressureAngle' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&psi;<sub>b</sub>')}${mu(')')}${mop('=')}${mfn('tan')}${mu('(')}${mv('&psi;')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&phi;<sub>t</sub>')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 3. DEPTHS & VIRTUAL GEAR
    // -------------------------------------------------------------------------
    {
      id: 'addendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'h<sub>a</sub>', name: 'Addendum',
      takeaway: 'The radial tooth height projecting outward above the pitch circle to the tip circle. Standard full-depth helical gears use 1 divided by the normal diametral pitch Pn.',
      terms: [
        { sym: 'h<sub>a</sub>', def: 'Addendum height above pitch circle' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('h<sub>a</sub>')}${mop('=')}${frac(mu('1'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: -130, z: 3.15 },
    },
    {
      id: 'dedendum', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.violet, tint: COL.violetTint,
      sym: 'h<sub>f</sub>', name: 'Dedendum',
      takeaway: 'The radial depth of the tooth space cut inward below the pitch circle to the root circle. Standard full-depth helical gears use 1.25 divided by the normal diametral pitch Pn.',
      terms: [
        { sym: 'h<sub>f</sub>', def: 'Dedendum depth below pitch circle' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('h<sub>f</sub>')}${mop('=')}${frac(mu('1.25'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: -116, z: 3.15 },
    },
    {
      id: 'wholeDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'h', name: 'Whole Depth',
      takeaway: 'The total radial tooth height measured from root circle to tip circle. It equals the sum of addendum and dedendum, or 2.25 divided by Pn.',
      terms: [
        { sym: 'h', def: 'Whole depth of tooth' },
        { sym: 'h<sub>a</sub>', def: 'Addendum', ref: 'addendum' },
        { sym: 'h<sub>f</sub>', def: 'Dedendum', ref: 'dedendum' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('h')}${mop('=')}${mv('h<sub>a</sub>')}${mop('+')}${mv('h<sub>f</sub>')}${mop('=')}${frac(mu('2.25'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: -124, z: 3.0 },
    },
    {
      id: 'workingDepth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.blue, tint: COL.blueTint,
      sym: 'h<sub>w</sub>', name: 'Working Depth',
      takeaway: 'The radial engagement depth reached by a mating tooth inside the tooth space during meshing. It equals twice the addendum, or 2 divided by Pn.',
      terms: [
        { sym: 'h<sub>w</sub>', def: 'Working depth of engagement' },
        { sym: 'h<sub>a</sub>', def: 'Addendum', ref: 'addendum' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('h<sub>w</sub>')}${mop('=')}${mu('2')}${mv('h<sub>a</sub>')}${mop('=')}${frac(mu('2'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: -128, z: 3.1 },
    },
    {
      id: 'rootClearance', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.orange, tint: COL.orangeTint,
      sym: 'c', name: 'Root Clearance',
      takeaway: 'The radial bottom gap between the tip of a mating tooth and the root floor of the tooth space. It equals dedendum minus addendum, or 0.25 divided by Pn.',
      terms: [
        { sym: 'c', def: 'Root clearance gap' },
        { sym: 'h<sub>f</sub>', def: 'Dedendum', ref: 'dedendum' },
        { sym: 'h<sub>a</sub>', def: 'Addendum', ref: 'addendum' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
      ],
      formula: `${mv('c')}${mop('=')}${mv('h<sub>f</sub>')}${mop('&minus;')}${mv('h<sub>a</sub>')}${mop('=')}${frac(mu('0.25'), mv('P<sub>n</sub>'))}`,
      cam: { x: 0, y: -112, z: 3.8 },
    },
    {
      id: 'virtualTeeth', cat: 'depths', mode: '2d', spin: false, fixedPhase: 0, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T<sub>v</sub>', name: 'Virtual Number of Teeth',
      takeaway: 'The equivalent spur gear tooth count seen on the larger osculating circle fitted to the oblique normal-plane ellipse. It is always larger than actual tooth count T by 1 divided by cos cubed of psi and governs bending strength and minimum teeth against undercutting.',
      terms: [
        { sym: 'T<sub>v</sub>', def: 'Virtual (formative) number of teeth' },
        { sym: 'T', def: 'Actual number of helical teeth', ref: 'numTeeth' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('T<sub>v</sub>')}${mop('=')}${frac(mv('T'), `${mfn('cos')}<sup>3</sup>${mu('(')}${mv('&psi;')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 4. MESH, RATIO & OVERLAP
    // -------------------------------------------------------------------------
    {
      id: 'centerDistance', cat: 'mesh', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'C', name: 'Center Distance',
      takeaway: 'The perpendicular distance between the two parallel gear shaft centerlines. It equals half the sum of both pitch diameters and increases as helix angle increases for fixed Pn and tooth counts.',
      terms: [
        { sym: 'C', def: 'Center distance between parallel shafts' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Pitch diameters of mating gears', ref: 'pitchDia' },
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Tooth counts of mating gears', ref: 'numTeeth' },
        { sym: 'P<sub>n</sub>', def: 'Normal diametral pitch', ref: 'normalDiametralPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('C')}${mop('=')}${frac(`${mv('d<sub>1</sub>')}${mop('+')}${mv('d<sub>2</sub>')}`, mu('2'))}${mop('=')}${frac(`${mv('T<sub>1</sub>')}${mop('+')}${mv('T<sub>2</sub>')}`, `${mu('2')}${mv('P<sub>n</sub>')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`)}`,
      cam: { x: 0, y: -116, z: 0.88 },
    },
    {
      id: 'velocityRatio', cat: 'mesh', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'VR', name: 'Velocity Ratio',
      takeaway: 'The ratio of input pinion speed to output gear speed on parallel helical shafts. It equals the driven tooth count divided by the driving tooth count, or driven pitch diameter divided by driving pitch diameter.',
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
      id: 'overlapRatio', cat: 'mesh', mode: '2d', spin: false, fixedPhase: 0, color: COL.amber, tint: COL.amberTint,
      sym: 'm<sub>F</sub>', name: 'Face Contact Ratio',
      takeaway: 'How many axial pitches fit across the face width of a helical gear, also called the overlap ratio. Keeping mF at least 1.0 ensures a new tooth begins engaging before the previous tooth leaves contact across the face.',
      terms: [
        { sym: 'm<sub>F</sub>', def: 'Face contact (overlap) ratio' },
        { sym: 'F', def: 'Gear face width', ref: 'faceWidth' },
        { sym: 'p<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: 'p<sub>t</sub>', def: 'Transverse circular pitch', ref: 'transverseCircularPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('m<sub>F</sub>')}${mop('=')}${frac(mv('F'), mv('p<sub>x</sub>'))}${mop('=')}${frac(`${mv('F')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&psi;')}${mu(')')}`, mv('p<sub>t</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'handOfHelix', cat: 'mesh', mode: '2d', spin: false, fixedPhase: 0, color: COL.amber, tint: COL.amberTint,
      sym: 'RH / LH', name: 'Hand of Helix',
      takeaway: 'The slant direction of the helical teeth viewed looking along the shaft axis. External helical gears mounted on parallel shafts must have equal helix angles of opposite hand, pairing one right-hand gear with one left-hand gear.',
      terms: [
        { sym: '&psi;<sub>1</sub>, &psi;<sub>2</sub>', def: 'Helix angles of mating parallel gears (opposite signs)', ref: 'helixAngle' },
        { sym: 'RH', def: 'Right-hand helix (slants up and to the right)' },
        { sym: 'LH', def: 'Left-hand helix (slants up and to the left)' },
      ],
      formula: `${mv('&psi;<sub>1</sub>')}${mop('+')}${mv('&psi;<sub>2</sub>')}${mop('=')}${mu('0&deg;')}${mu(',&nbsp;&nbsp;')}${mu('|')}${mv('&psi;<sub>1</sub>')}${mu('|')}${mop('=')}${mu('|')}${mv('&psi;<sub>2</sub>')}${mu('|')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 5. 3D GEOMETRY & FORCES (WATER-TIGHT 3D SOLID + 3D FORCE PRISM)
    // -------------------------------------------------------------------------
    {
      id: 'faceWidth', cat: 'helical3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'F', name: 'Face Width',
      takeaway: 'The axial thickness of the helical gear teeth measured parallel to the shaft axis. Designers size F to exceed at least 1.15 axial pitches so multiple teeth share load smoothly across the gear face.',
      terms: [
        { sym: 'F', def: 'Face width parallel to shaft axis' },
        { sym: 'p<sub>x</sub>', def: 'Axial pitch', ref: 'axialPitch' },
        { sym: 'p<sub>t</sub>', def: 'Transverse circular pitch', ref: 'transverseCircularPitch' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('F')}${mop('&ge;')}${mu('1.15')}${mop('&middot;')}${mv('p<sub>x</sub>')}${mop('=')}${frac(`${mu('1.15')}${mop('&middot;')}${mv('p<sub>t</sub>')}`, `${mfn('tan')}${mu('(')}${mv('&psi;')}${mu(')')}`)}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'tangentialForce', cat: 'helical3d', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>t</sub>', name: 'Tangential Force',
      takeaway: 'The useful torque-transmitting force acting tangent to the pitch cylinder. On the 3D rectangular force prism it is the adjacent leg shared by both the pitch-plane helix triangle and the transverse pressure-angle triangle.',
      terms: [
        { sym: 'W<sub>t</sub>', def: 'Tangential (transmitted) force' },
        { sym: '&tau;', def: 'Shaft torque' },
        { sym: 'd', def: 'Pitch diameter', ref: 'pitchDia' },
        { sym: 'W<sub>n</sub>', def: 'Total normal contact force', ref: 'normalForce' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('W<sub>t</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;')}`, mv('d'))}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'radialForce', cat: 'helical3d', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>r</sub>', name: 'Radial Separating Force',
      takeaway: 'The inward force acting along the line of centers trying to push the two gear shafts apart. On the 3D rectangular prism it is the vertical leg opposite both transverse pressure angle phi_t and normal pressure angle phi_n.',
      terms: [
        { sym: 'W<sub>r</sub>', def: 'Radial separating force' },
        { sym: 'W<sub>t</sub>', def: 'Tangential force', ref: 'tangentialForce' },
        { sym: '&phi;<sub>t</sub>', def: 'Transverse pressure angle', ref: 'transversePressureAngle' },
        { sym: 'W<sub>n</sub>', def: 'Total normal force', ref: 'normalForce' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&phi;<sub>t</sub>')}${mu(')')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'axialForce', cat: 'helical3d', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'W<sub>a</sub>', name: 'Axial Thrust Force',
      takeaway: 'The sideways force pushing along the gear shaft axis caused by the slanted helical teeth. On the top pitch plane of the 3D prism it is the opposite leg to helix angle psi, requiring thrust bearings unless canceled by a herringbone gear.',
      terms: [
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force along shaft' },
        { sym: 'W<sub>t</sub>', def: 'Tangential force', ref: 'tangentialForce' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
        { sym: 'W<sub>n</sub>', def: 'Total normal force', ref: 'normalForce' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
      ],
      formula: `${mv('W<sub>a</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&psi;')}${mu(')')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&psi;')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'normalForce', cat: 'helical3d', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>n</sub>', name: 'Total Normal Force',
      takeaway: 'The true 3D contact force pressing straight perpendicular to the slanted tooth flank. It forms the full space diagonal of the rectangular force prism built from orthogonal components Wt, Wr, and Wa.',
      terms: [
        { sym: 'W<sub>n</sub>', def: 'Total 3D normal contact force (prism space diagonal)' },
        { sym: 'W<sub>t</sub>', def: 'Tangential force', ref: 'tangentialForce' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force', ref: 'radialForce' },
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force', ref: 'axialForce' },
        { sym: '&phi;<sub>n</sub>', def: 'Normal pressure angle', ref: 'normalPressureAngle' },
        { sym: '&psi;', def: 'Helix angle', ref: 'helixAngle' },
      ],
      formula: `${mv('W<sub>n</sub>')}${mop('=')}${frac(mv('W<sub>t</sub>'), `${mfn('cos')}${mu('(')}${mv('&phi;<sub>n</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&psi;')}${mu(')')}`)}${mop('=')}${mu('&radic;(')}${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>a</sub>')}<sup>2</sup>${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'herringboneGear', cat: 'helical3d', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&plusmn;&psi;', name: 'Double Helical (Herringbone)',
      takeaway: 'Two opposite-hand helical gear halves joined back to back in a V-shaped chevron pattern on one shaft. The left and right axial thrust forces push equally in opposite directions so the net thrust load on the bearings drops to zero.',
      terms: [
        { sym: 'W<sub>a,net</sub>', def: 'Net axial thrust load on shaft bearings' },
        { sym: 'W<sub>a,R</sub>, W<sub>a,L</sub>', def: 'Opposing axial thrust forces on right and left halves', ref: 'axialForce' },
        { sym: '&psi;', def: 'Matched opposite-hand helix angles', ref: 'helixAngle' },
      ],
      formula: `${mv('W<sub>a,net</sub>')}${mop('=')}${mv('W<sub>a,R</sub>')}${mop('&minus;')}${mv('W<sub>a,L</sub>')}${mop('=')}${mu('0')}`,
      preset3d: 'threeQuarter',
    },
  ];

  // ===========================================================================
  // 2. INTERACTIVE STATE & PARAMETRIC 2D INVOLUTE GEOMETRY
  // ===========================================================================
  let helicalPsiDeg = 25;    // 5..45 deg (live helix angle)
  let helicalPhiNDeg = 20;   // 14.5..25 deg (live normal pressure angle)

  const Z1 = 18;
  const Z2 = 14;
  const RP1 = 114;
  const MOD_2D = (RP1 * 2) / Z1; // 12.667
  const RP2 = (MOD_2D * Z2) / 2; // 88.667
  const CD_2D = RP1 + RP2;       // 202.667
  const HA_2D = MOD_2D * 0.92;
  const HF_2D = MOD_2D * 1.15;
  const RA1 = RP1 + HA_2D;
  const RF1 = RP1 - HF_2D;
  const RA2 = RP2 + HA_2D;
  const RF2 = RP2 - HF_2D;

  const PRISM_IDS = [
    'normalPressureAngle',
    'transversePressureAngle',
    'tangentialForce',
    'radialForce',
    'axialForce',
    'normalForce',
  ];

  const PSI_2D_IDS = [
    'normalDiametralPitch',
    'transverseDiametralPitch',
    'normalCircularPitch',
    'transverseCircularPitch',
    'axialPitch',
    'lead',
    'helixAngle',
    'baseHelixAngle',
    'virtualTeeth',
    'overlapRatio',
    'handOfHelix',
  ];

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
    if (!part) return false;

    if (PRISM_IDS.includes(part.id)) {
      bar.classList.remove('is-hidden');
      const phiTNow = getPhiTDeg();
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="ctx-slider-panel">
            <span class="ctx-label">&psi; = <span id="hPsiRead">${helicalPsiDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="8" max="42" step="0.5" value="${helicalPsiDeg}" class="flat-range" id="hPsiSlider" />
          </div>
          <div class="ctx-slider-panel">
            <span class="ctx-label">&phi;<sub>n</sub> = <span id="hPhiNRead">${helicalPhiNDeg.toFixed(1)}</span>&deg; (&phi;<sub>t</sub> = <span id="hPhiTRead">${phiTNow.toFixed(1)}</span>&deg;)</span>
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
            <span class="ctx-label">&psi; = <span id="h3dPsiRead">${helicalPsiDeg.toFixed(1)}</span>&deg;</span>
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

    if (PSI_2D_IDS.includes(part.id)) {
      bar.classList.remove('is-hidden');
      const minPsi = part.id === 'normalCircularPitch' || part.id === 'transverseCircularPitch' ? 0 : 8;
      const curPsi = Math.max(minPsi, helicalPsiDeg);
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="ctx-slider-panel">
            <span class="ctx-label">&psi; = <span id="h2dPsiRead">${curPsi.toFixed(1)}</span>&deg;</span>
            <input type="range" min="${minPsi}" max="45" step="0.5" value="${curPsi}" class="flat-range" id="h2dPsiSlider" />
          </div>
          <div class="seg-group">
            <button type="button" class="seg-btn ${Math.abs(curPsi - (minPsi === 0 ? 0 : 15)) < 0.2 ? 'active' : ''}" data-hpsi="${minPsi === 0 ? 0 : 15}">${minPsi === 0 ? '0&deg;' : '15&deg;'}</button>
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
        // Fine grid sweep fallback inside viewport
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

    // Subtle leader tick if solver moved pill noticeably away from its target anchor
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
  function renderPitchCylinderTriangle2D(part) {
    // Top-Down Shaded Helical Gear Cylinder (Vertical Shaft Axis)
    // Shows exact pitch right triangle: pt (horizontal transverse), pn (90 deg normal), px (vertical axial), angle psi
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const cosP = Math.cos(psiRad);
    const sinP = Math.sin(psiRad);
    const cx = viewW * 0.5;
    const cy = viewH * 0.51;

    const cylHalfW = Math.min(viewW * 0.36, 178);
    const cylHalfH = Math.min(viewH * 0.32, 114);
    const shaftHalfW = Math.max(14, cylHalfW * 0.20);
    const shaftH = Math.min(26, Math.max(14, (viewH * 0.5 - cylHalfH) - 18));

    const ptPx = Math.min(cylHalfW * 0.62, 108);
    const stripeHalf = ptPx * 0.16;

    // Helical tooth centerline slanted by psi from vertical shaft axis:
    // Unit tangent along tooth t = (sinP, -cosP); perpendicular normal n = (cosP, sinP)
    const tx = sinP, ty = -cosP;
    const nx = cosP, ny = sinP;

    ctx2d.save();
    // Vertical gear shaft stubs (top & bottom)
    ctx2d.fillStyle = COL.gray100;
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.25;
    ctx2d.fillRect(cx - shaftHalfW, cy - cylHalfH - shaftH, shaftHalfW * 2, shaftH);
    ctx2d.strokeRect(cx - shaftHalfW, cy - cylHalfH - shaftH, shaftHalfW * 2, shaftH);
    ctx2d.fillRect(cx - shaftHalfW, cy + cylHalfH, shaftHalfW * 2, shaftH);
    ctx2d.strokeRect(cx - shaftHalfW, cy + cylHalfH, shaftHalfW * 2, shaftH);

    // Shaded helical gear cylinder face
    const grad = ctx2d.createLinearGradient(cx - cylHalfW, 0, cx + cylHalfW, 0);
    grad.addColorStop(0, '#E4E4E9');
    grad.addColorStop(0.28, '#FFFFFF');
    grad.addColorStop(0.72, '#F7F7F9');
    grad.addColorStop(1, '#DCDCE2');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    // Clipped slanted helical tooth ridges
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);
    ctx2d.clip();

    const diagHalf = cylHalfH / Math.max(0.45, cosP) + 40;
    for (let k = -3; k <= 3; k++) {
      const xm = cx + (k - 0.5) * ptPx;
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
      ctx2d.lineWidth = isMain ? 1.25 : 0.95;
      ctx2d.stroke();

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

    // Cylinder border + vertical shaft axis centerline
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(cx - cylHalfW, cy - cylHalfH, cylHalfW * 2, cylHalfH * 2);

    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([7, 4, 2, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - cylHalfH - shaftH - 6);
    ctx2d.lineTo(cx, cy + cylHalfH + shaftH + 6);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Key points on Ridge 0 (A) and Ridge 1 (B horizontal = pt, Foot perpendicular = pn, C vertical = px)
    const A = { x: cx - ptPx * 0.5, y: cy - 12 };
    const B = { x: cx + ptPx * 0.5, y: cy - 12 };
    const pnLen = ptPx * cosP;
    const Foot = { x: A.x + nx * pnLen, y: A.y + ny * pnLen };

    const showPx = part.id === 'axialPitch' && helicalPsiDeg >= 6;
    const pxLen = showPx ? Math.min(cylHalfH * 1.45, ptPx / Math.max(0.14, Math.tan(psiRad))) : 0;
    const C = { x: A.x, y: A.y + pxLen };

    // Shaded right triangle
    if (helicalPsiDeg > 0.3) {
      ctx2d.beginPath();
      if (showPx) {
        // Right triangle A (90 deg) -> B (pt) -> C (px) with Tooth 1 as hypotenuse
        const trueC = { x: A.x, y: A.y + ptPx / Math.tan(psiRad) };
        const clamped = trueC.y <= cy + cylHalfH + 14;
        const cPt = clamped ? trueC : C;
        ctx2d.moveTo(A.x, A.y);
        ctx2d.lineTo(B.x, B.y);
        ctx2d.lineTo(cPt.x, cPt.y);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(67, 56, 202, 0.14)';
        ctx2d.fill();
      } else {
        // Right triangle A -> B (Hyp = pt) -> Foot (90 deg, Adj = pn)
        ctx2d.moveTo(A.x, A.y);
        ctx2d.lineTo(B.x, B.y);
        ctx2d.lineTo(Foot.x, Foot.y);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(15, 118, 110, 0.20)';
        ctx2d.fill();
      }

      // Angle psi arc at A (between horizontal pt and normal pn)
      const arcR = Math.min(36, pnLen * 0.45);
      ctx2d.beginPath();
      ctx2d.moveTo(A.x, A.y);
      ctx2d.arc(A.x, A.y, arcR, 0, psiRad, false);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(185, 28, 28, 0.24)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.7;
      ctx2d.stroke();

      // Closing dashed leg along Ridge 1
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.6;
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

    // Primary arrows
    const isPt = part.id === 'transverseCircularPitch';
    const isPn = part.id === 'normalCircularPitch';
    drawVector(ctx2d, A.x, A.y, B.x, B.y, COL.blue, isPt ? 3.0 : 2.3, true);
    drawVector(ctx2d, A.x, A.y, Foot.x, Foot.y, COL.emerald, isPn ? 3.0 : 2.4, true);

    if (showPx) {
      const cY = Math.min(cy + cylHalfH - 4, A.y + ptPx / Math.tan(psiRad));
      drawRightAngleMark(ctx2d, A.x, A.y, 1, 0, 0, 1, 10, COL.violet);
      drawVector(ctx2d, A.x, A.y, A.x, cY, COL.violet, 3.0, true);
      drawDot(ctx2d, A.x, cY, COL.violet, 4.4);
      drawLabelPill(ctx2d, A.x - 14, (A.y + cY) * 0.5, 'px = pt / tan(\u03C8)', COL.violet, 'right', COL.violetTint, { x: A.x, y: (A.y + cY) * 0.5 });
    }

    drawDot(ctx2d, A.x, A.y, COL.ink, 4.2);
    drawDot(ctx2d, B.x, B.y, COL.blue, 4.2);
    drawDot(ctx2d, Foot.x, Foot.y, COL.emerald, 4.5);

    const ptLabel = isPt
      ? 'pt \u00B7 Transverse Pitch (Hyp = pn / cos \u03C8)'
      : 'pt \u00B7 Transverse Pitch (Hypotenuse)';
    const pnLabel = helicalPsiDeg < 0.3
      ? 'pn = pt (Zero Helix Angle)'
      : 'pn \u00B7 Normal Pitch (90\u00B0 Gap \u2022 Adj = pt cos \u03C8)';

    drawLabelPill(ctx2d, cx, cy - cylHalfH - shaftH - 12, ptLabel, COL.blue, 'center', COL.blueTint);
    drawLabelPill(ctx2d, cx, cy + cylHalfH + shaftH + 14, pnLabel, COL.emerald, 'center', COL.emeraldTint);
    if (helicalPsiDeg >= 0.3) {
      drawLabelPill(ctx2d, B.x + 14, A.y + 18, `\u03C8 = ${helicalPsiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint);
    }
  }

  function renderDiametralPitchTriangle2D(part) {
    // Right Triangle showing cos(psi) = Pt / Pn (Hyp = Pn, Adj = Pt)
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const cosP = Math.cos(psiRad);
    const sinP = Math.sin(psiRad);
    const cx = viewW * 0.5;
    const hyp = Math.min(viewW * 0.54, viewH * 0.62, 240);
    const adj = hyp * cosP;
    const opp = hyp * sinP;

    const xL = cx - adj * 0.5;
    const xR = xL + adj;
    const yBot = Math.min(viewH - 54, viewH * 0.54 + opp * 0.45);
    const yTop = yBot - opp;

    const isPn = part.id === 'normalDiametralPitch';

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.lineTo(xR, yBot);
    ctx2d.lineTo(xR, yTop);
    ctx2d.closePath();
    ctx2d.fillStyle = isPn ? COL.orangeTint : COL.blueTint;
    ctx2d.fill();

    // Angle psi sector at bottom-left
    const arcR = Math.min(54, adj * 0.36);
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yBot);
    ctx2d.arc(xL, yBot, arcR, 0, -psiRad, true);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(185, 28, 28, 0.20)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.9;
    ctx2d.stroke();

    // Dashed vertical closing leg (Pn sin psi)
    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.5;
    ctx2d.setLineDash([5, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(xR, yBot);
    ctx2d.lineTo(xR, yTop);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    drawRightAngleMark(ctx2d, xR, yBot, -1, 0, 0, -1, Math.min(14, opp * 0.35), COL.ink);

    // Adjacent = Pt (horizontal), Hypotenuse = Pn (slanted)
    drawVector(ctx2d, xL, yBot, xR, yBot, COL.blue, isPn ? 2.4 : 3.1, true);
    drawVector(ctx2d, xL, yBot, xR, yTop, COL.orange, isPn ? 3.1 : 2.4, true);

    drawDot(ctx2d, xL, yBot, COL.ink, 4.4);
    drawDot(ctx2d, xR, yBot, COL.blue, 4.4);
    drawDot(ctx2d, xR, yTop, COL.orange, 4.4);

    drawLabelPill(ctx2d, (xL + xR) * 0.5, yBot + 24, 'Adj = Pt (Transverse \u2022 Pt = Pn cos \u03C8)', COL.blue, 'center', COL.blueTint);
    drawLabelPill(ctx2d, (xL + xR) * 0.5 - 10, (yBot + yTop) * 0.5 - 24, 'Hyp = Pn (Normal \u2022 Pn = Pt / cos \u03C8)', COL.orange, 'center', COL.orangeTint);
    drawLabelPill(ctx2d, xL + arcR + 10, yBot - Math.max(16, arcR * Math.sin(psiRad * 0.5)), `\u03C8 = ${helicalPsiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint);
    drawLabelPill(ctx2d, cx, Math.max(20, yTop - 28), 'Narrower Normal Pitch (pn < pt) Means Larger Pn > Pt', COL.ink, 'center', COL.gray100);
  }

  function renderHelixLeadTriangle2D(part) {
    // Unwrapped Pitch Cylinder Right Triangle (tan psi = pi*d / L)
    // Vertical leg (Shaft Axis) = L (Adjacent to psi); Horizontal leg = pi*d (Opposite to psi)
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const tanP = Math.tan(psiRad);
    const maxW = Math.min(viewW * 0.56, 250);
    const maxH = Math.min(viewH * 0.58, 210);

    let legL = maxH;
    let legCirc = legL * tanP;
    if (legCirc > maxW) {
      legCirc = maxW;
      legL = legCirc / Math.max(0.14, tanP);
    }
    legL = Math.max(48, legL);
    legCirc = Math.max(42, legCirc);

    const xL = viewW * 0.5 - legCirc * 0.5;
    const xR = xL + legCirc;
    const yTop = viewH * 0.5 - legL * 0.5 - 4;
    const yBot = yTop + legL;

    const isLead = part.id === 'lead';

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.lineTo(xL, yBot);
    ctx2d.lineTo(xR, yBot);
    ctx2d.closePath();
    ctx2d.fillStyle = isLead ? COL.emeraldTint : COL.orangeTint;
    ctx2d.fill();

    // Helix angle psi sector at top-left between vertical shaft axis (L) and helix hypotenuse
    const arcR = Math.min(54, legL * 0.45);
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.arc(xL, yTop, arcR, Math.PI / 2 - psiRad, Math.PI / 2, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(185, 28, 28, 0.22)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();

    // Hypotenuse (Unwrapped Tooth Helix)
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 2.6;
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.lineTo(xR, yBot);
    ctx2d.stroke();
    ctx2d.restore();

    drawRightAngleMark(ctx2d, xL, yBot, 1, 0, 0, -1, Math.min(14, legCirc * 0.28, legL * 0.28), COL.ink);

    // Adjacent = L (vertical shaft axis), Opposite = pi*d (horizontal pitch circumference)
    drawVector(ctx2d, xL, yTop, xL, yBot, COL.emerald, isLead ? 3.0 : 2.3, true);
    drawVector(ctx2d, xL, yBot, xR, yBot, COL.blue, 2.4, true);

    drawDot(ctx2d, xL, yTop, COL.orange, 4.5);
    drawDot(ctx2d, xL, yBot, COL.ink, 4.2);
    drawDot(ctx2d, xR, yBot, COL.blue, 4.5);

    drawLabelPill(ctx2d, xL - 14, (yTop + yBot) * 0.5, 'Adj = L (Lead)', COL.emerald, 'right', COL.emeraldTint);
    drawLabelPill(ctx2d, (xL + xR) * 0.5, yBot + 24, 'Opp = \u03C0d (Pitch Circumference)', COL.blue, 'center', COL.blueTint);
    drawLabelPill(ctx2d, (xL + xR) * 0.5 + 16, (yTop + yBot) * 0.5 - 12, 'Tooth Helix (Hyp)', COL.orange, 'left', COL.orangeTint);
    drawLabelPill(ctx2d, xL + 14, yTop - 16, `\u03C8 = ${helicalPsiDeg.toFixed(1)}\u00B0 (tan \u03C8 = \u03C0d / L)`, COL.orange, 'left', COL.orangeTint);
  }

  function renderBaseHelixAngle2D() {
    // Shared-Lead Right Triangles comparing Pitch Cylinder (pi*d, psi) vs Base Cylinder (pi*db = pi*d*cos(phi_t), psi_b)
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const phiTRad = (getPhiTDeg() * Math.PI) / 180;
    const psiBRad = Math.atan(Math.tan(psiRad) * Math.cos(phiTRad));
    const psiBDeg = (psiBRad * 180) / Math.PI;

    const maxW = Math.min(viewW * 0.54, 240);
    const maxH = Math.min(viewH * 0.56, 200);
    let legL = maxH;
    let legPitch = legL * Math.tan(psiRad);
    if (legPitch > maxW) {
      legPitch = maxW;
      legL = legPitch / Math.max(0.14, Math.tan(psiRad));
    }
    const legBase = legPitch * Math.cos(phiTRad);

    const xL = viewW * 0.5 - legPitch * 0.5;
    const xBase = xL + legBase;
    const xPitch = xL + legPitch;
    const yTop = viewH * 0.5 - legL * 0.5 - 2;
    const yBot = yTop + legL;

    ctx2d.save();
    // Outer Pitch Cylinder triangle
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xL, yBot); ctx2d.lineTo(xPitch, yBot);
    ctx2d.closePath();
    ctx2d.fillStyle = COL.orangeTint;
    ctx2d.fill();

    // Inner Base Cylinder triangle (same Lead L, narrower base circumference pi*db)
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xL, yBot); ctx2d.lineTo(xBase, yBot);
    ctx2d.closePath();
    ctx2d.fillStyle = COL.violetTint;
    ctx2d.fill();

    // Angle sectors at top-left
    const rOuter = Math.min(62, legL * 0.50);
    const rInner = Math.min(40, legL * 0.34);
    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.arc(xL, yTop, rOuter, Math.PI / 2 - psiRad, Math.PI / 2, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(185, 28, 28, 0.14)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.6;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(xL, yTop);
    ctx2d.arc(xL, yTop, rInner, Math.PI / 2 - psiBRad, Math.PI / 2, false);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(67, 56, 202, 0.24)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();

    // Hypotenuses
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 2.0;
    ctx2d.setLineDash([5, 4]);
    ctx2d.beginPath(); ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xPitch, yBot); ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = COL.violet;
    ctx2d.lineWidth = 2.8;
    ctx2d.beginPath(); ctx2d.moveTo(xL, yTop); ctx2d.lineTo(xBase, yBot); ctx2d.stroke();
    ctx2d.restore();

    drawRightAngleMark(ctx2d, xL, yBot, 1, 0, 0, -1, 12, COL.ink);
    drawVector(ctx2d, xL, yTop, xL, yBot, COL.emerald, 2.3, true);
    drawVector(ctx2d, xL, yBot, xBase, yBot, COL.violet, 2.6, true);
    drawVector(ctx2d, xL, yBot + 16, xPitch, yBot + 16, COL.orange, 1.8, true);

    drawDot(ctx2d, xL, yTop, COL.ink, 4.4);
    drawDot(ctx2d, xBase, yBot, COL.violet, 4.4);
    drawDot(ctx2d, xPitch, yBot, COL.orange, 4.2);

    drawLabelPill(ctx2d, xL - 12, (yTop + yBot) * 0.5, 'Shared Lead L', COL.emerald, 'right', COL.emeraldTint);
    drawLabelPill(ctx2d, (xL + xBase) * 0.5, yBot - 16, '\u03C0db = \u03C0d cos \u03C6t', COL.violet, 'center', COL.violetTint);
    drawLabelPill(ctx2d, (xL + xPitch) * 0.5, yBot + 36, 'Pitch Circumference (\u03C0d)', COL.orange, 'center', COL.orangeTint);
    drawLabelPill(ctx2d, xL + 14, yTop - 16, `\u03C8b = ${psiBDeg.toFixed(1)}\u00B0 (< \u03C8 = ${helicalPsiDeg.toFixed(1)}\u00B0)`, COL.violet, 'left', COL.violetTint);
  }

  function renderVirtualTeeth2D() {
    // Oblique Normal-Plane Ellipse cut across pitch cylinder + Osculating Virtual Circle of radius rv = r / cos^2(psi)
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const cosP = Math.cos(psiRad);
    const factor = 1 / (cosP * cosP * cosP);
    const cx = viewW * 0.5;
    const cy = viewH * 0.54;

    const rPitch = Math.min(viewW * 0.22, viewH * 0.26, 78);
    const semiA = rPitch / cosP; // Semi-major axis of oblique cut ellipse
    const rVirt = Math.min(rPitch / (cosP * cosP), viewH * 1.4);

    // Top vertex P of both pitch circle & ellipse is at (cx, cy - rPitch)
    // Wait: at minor-axis vertex (top), curvature radius is a^2 / b = (r/cosP)^2 / r = r / cos^2(psi)!
    const yTop = cy - rPitch;
    const yVirtCenter = yTop + rVirt;

    ctx2d.save();
    // Clip osculating virtual circle cleanly to canvas
    ctx2d.beginPath();
    ctx2d.arc(cx, yVirtCenter, rVirt, -Math.PI * 0.82, -Math.PI * 0.18, false);
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 2.8;
    ctx2d.stroke();

    // Oblique Normal-Plane Ellipse (semi-major = a horizontal, semi-minor = r vertical)
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, semiA, rPitch, 0, 0, Math.PI * 2);
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.08)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.8;
    ctx2d.setLineDash([6, 4]);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Actual Pitch Circle (radius rPitch)
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rPitch, 0, Math.PI * 2);
    ctx2d.fillStyle = 'rgba(29, 78, 216, 0.07)';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();

    // Centerlines
    ctx2d.strokeStyle = COL.gray300;
    ctx2d.lineWidth = 1.0;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - semiA - 14, cy); ctx2d.lineTo(cx + semiA + 14, cy);
    ctx2d.moveTo(cx, yTop - 16); ctx2d.lineTo(cx, cy + rPitch + 16);
    ctx2d.stroke();
    ctx2d.restore();

    drawVector(ctx2d, cx, cy, cx, yTop, COL.blue, 2.2);
    drawVector(ctx2d, cx, cy, cx + semiA, cy, COL.orange, 2.2);
    drawDot(ctx2d, cx, cy, COL.ink, 4.2);
    drawDot(ctx2d, cx, yTop, COL.emerald, 5.0);

    drawLabelPill(ctx2d, cx, yTop - 22, `Virtual Circle (rv = r / cos\u00B2\u03C8 \u2022 Tv = ${factor.toFixed(2)} \u00B7 T)`, COL.emerald, 'center', COL.emeraldTint);
    drawLabelPill(ctx2d, cx + semiA * 0.5, cy + 20, 'Normal Ellipse (a = r / cos \u03C8)', COL.orange, 'center', COL.orangeTint);
    drawLabelPill(ctx2d, cx - 14, (cy + yTop) * 0.5, 'Actual r', COL.blue, 'right', COL.blueTint);
    drawLabelPill(ctx2d, cx, cy + rPitch + 24, 'Flatter Normal Curvature Acts Like Larger Spur Gear', COL.ink, 'center', COL.gray100);
  }

  function renderOverlapRatio2D() {
    // Top-Down Helical Gear Face showing Face Width F vs Axial Pitch px (mF = F / px)
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const tanP = Math.tan(psiRad);
    const cx = viewW * 0.5;
    const cy = viewH * 0.52;

    const gearHalfW = Math.min(viewW * 0.34, 165);
    const faceH = Math.min(viewH * 0.44, 150);
    const yTop = cy - faceH * 0.5;
    const yBot = cy + faceH * 0.5;
    const ptPx = Math.min(gearHalfW * 0.54, 78);
    const pxPx = ptPx / Math.max(0.14, tanP);
    const mF = faceH / pxPx;
    const ok = mF >= 1.0;

    ctx2d.save();
    ctx2d.fillStyle = ok ? 'rgba(15, 118, 110, 0.06)' : 'rgba(185, 28, 28, 0.06)';
    ctx2d.fillRect(cx - gearHalfW, yTop, gearHalfW * 2, faceH);

    // Clip slanted helical tooth lines inside face width F
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(cx - gearHalfW, yTop, gearHalfW * 2, faceH);
    ctx2d.clip();

    const shiftX = faceH * tanP;
    for (let k = -5; k <= 5; k++) {
      const xBot = cx + k * ptPx;
      const xTop = xBot + shiftX;
      const isHighlight = k === 0 || k === -1;
      ctx2d.strokeStyle = isHighlight ? COL.ink : COL.gray500;
      ctx2d.lineWidth = isHighlight ? 2.4 : 1.3;
      ctx2d.beginPath();
      ctx2d.moveTo(xBot, yBot);
      ctx2d.lineTo(xTop, yTop);
      ctx2d.stroke();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.6;
    ctx2d.strokeRect(cx - gearHalfW, yTop, gearHalfW * 2, faceH);

    // Right triangle inside face showing Face Advance = F * tan(psi) vs pt
    const x0 = cx - ptPx * 0.5;
    const xAdv = x0 + Math.min(gearHalfW * 1.35, shiftX);
    ctx2d.strokeStyle = COL.amber;
    ctx2d.lineWidth = 1.4;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(x0, yBot); ctx2d.lineTo(x0, yTop);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    drawRightAngleMark(ctx2d, x0, yTop, 1, 0, 0, 1, 10, COL.ink);

    // Dimension arrows for F (left) and px (right)
    const xDimL = cx - gearHalfW - 18;
    const xDimR = cx + gearHalfW + 18;
    drawVector(ctx2d, xDimL, yTop, xDimL, yBot, COL.blue, 2.3, true);
    const pxShow = Math.min(faceH * 1.15, pxPx);
    drawVector(ctx2d, xDimR, yBot, xDimR, yBot - pxShow, COL.violet, 2.3, true);
    drawVector(ctx2d, x0, yTop - 12, Math.min(cx + gearHalfW, xAdv), yTop - 12, COL.amber, 2.2, true);

    drawLabelPill(ctx2d, xDimL - 8, cy, 'F (Face)', COL.blue, 'right', COL.blueTint);
    drawLabelPill(ctx2d, xDimR + 8, yBot - pxShow * 0.5, 'px (Axial)', COL.violet, 'left', COL.violetTint);
    const statusCol = ok ? COL.emerald : COL.orange;
    const statusTint = ok ? COL.emeraldTint : COL.orangeTint;
    drawLabelPill(ctx2d, cx, yTop - 32, `mF = F / px = ${mF.toFixed(2)} (${ok ? 'Continuous Overlap' : 'Needs Wider F or Larger \u03C8'})`, statusCol, 'center', statusTint);
    drawLabelPill(ctx2d, cx, yBot + 24, 'Helical Advance = F tan(\u03C8)  |  mF \u2265 1.0 Recommended', COL.ink, 'center', COL.gray100);
  }

  function renderHandOfHelix2D() {
    // Dual Parallel-Shaft Helical Cylinders showing Opposite Hand Pairing (RH + LH)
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

      // Shaft stubs
      const sw = 20;
      const sx = x0 + wBox / 2 - sw / 2;
      ctx2d.fillStyle = COL.gray100;
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.2;
      ctx2d.fillRect(sx, yT - 20, sw, 20);
      ctx2d.strokeRect(sx, yT - 20, sw, 20);
      ctx2d.fillRect(sx, yB, sw, 20);
      ctx2d.strokeRect(sx, yB, sw, 20);

      // Slanted teeth (RH slopes up-right: +1; LH slopes up-left: -1)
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

      // Opposite axial thrust arrows on shafts
      const midX = x0 + wBox / 2;
      if (handSign > 0) {
        drawVector(ctx2d, midX, yT - 6, midX, yT - 34, accent, 2.2);
      } else {
        drawVector(ctx2d, midX, yB + 6, midX, yB + 34, accent, 2.2);
      }

      drawLabelPill(ctx2d, midX, yT - 48, title, accent, 'center', tint);
    };

    drawCyl(xL,  1, COL.blue,    COL.blueTint,    `Right-Hand (+\u03C8 = ${helicalPsiDeg.toFixed(0)}\u00B0)`);
    drawCyl(xR, -1, COL.emerald, COL.emeraldTint, `Left-Hand (-\u03C8 = ${helicalPsiDeg.toFixed(0)}\u00B0)`);

    drawDot(ctx2d, cx, cy, COL.orange, 4.8);
    drawLabelPill(ctx2d, cx, yB + 48, 'Parallel Shafts Require Opposite Hands (RH + LH)', COL.amber, 'center', COL.amberTint);
  }

  // ===========================================================================
  // 7. MAIN 2D HELICAL GEAR RENDERER
  // ===========================================================================
  function renderHelical2D(part) {
    resetLabelLayout();

    if (part) {
      if (part.id === 'normalCircularPitch' || part.id === 'transverseCircularPitch' || part.id === 'axialPitch') {
        renderPitchCylinderTriangle2D(part);
        return;
      }
      if (part.id === 'normalDiametralPitch' || part.id === 'transverseDiametralPitch') {
        renderDiametralPitchTriangle2D(part);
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
    const rot1 = !part || part.spin ? (animPhase * Math.PI) / 180 : 0;
    // Exact involute meshing phase: gear 1 has tooth at top (-PI/2); gear 2 sits at y = -CD_2D with tooth space at bottom (+PI/2)
    const rot2 = Math.PI + Math.PI / Z2 - (rot1 * Z1) / Z2;

    const isMeshPart = !part || part.id === 'velocityRatio' || part.id === 'centerDistance' || part.id === 'workingDepth' || part.id === 'rootClearance';
    const isDepthPart = part && part.cat === 'depths';

    ctx2d.save();
    ctx2d.translate(viewW / 2 - cam.x * sc, viewH / 2 - cam.y * sc);
    ctx2d.scale(sc, sc);

    // Top Mating Pinion (Z2)
    if (isMeshPart || isDepthPart) {
      ctx2d.save();
      ctx2d.globalAlpha = isMeshPart ? 0.92 : 0.45;
      traceInvoluteGear(ctx2d, 0, -CD_2D, Z2, RP2, RA2, RF2, rot2);
      ctx2d.fillStyle = '#FAFAFB';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.15 / sc;
      ctx2d.stroke();

      // Pinion bore & pitch circle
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

    // Main Helical Gear (Z1, centered at 0,0)
    ctx2d.save();
    ctx2d.globalAlpha = isDepthPart ? 0.65 : 0.96;
    traceInvoluteGear(ctx2d, 0, 0, Z1, RP1, RA1, RF1, rot1);
    ctx2d.fillStyle = part && part.id === 'pitchDia' ? COL.blueTint : '#FAFAFB';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.2 / sc;
    ctx2d.stroke();

    // Faint back-face helical tooth offset ghost to visually distinguish helical gears in 2D transverse view
    ctx2d.save();
    ctx2d.globalAlpha = 0.16;
    traceInvoluteGear(ctx2d, 0, 0, Z1, RP1, RA1, RF1, rot1 + 0.11);
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 0.85 / sc;
    ctx2d.setLineDash([3 / sc, 3 / sc]);
    ctx2d.stroke();
    ctx2d.restore();

    // Hub & bore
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

    // Pitch / Outside / Root reference circles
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
        const activeIdx = Math.floor((animPhase / 360) * Z1) % Z1;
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
        const lbl = part.id === 'addendum' ? 'ha = 1 / Pn (Addendum)' : part.id === 'dedendum' ? 'hf = 1.25 / Pn (Dedendum)' : 'h = 2.25 / Pn (Whole Depth)';
        drawLabelPill(ctx2d, p2.x + 20, (p1.y + p2.y) * 0.5, lbl, col, 'left', part.tint);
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
        drawLabelPill(ctx2d, pTop.x + 20, (pTop.y + pBot.y) * 0.5, 'hw = 2 / Pn (Working Depth)', COL.blue, 'left', COL.blueTint);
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
        drawLabelPill(ctx2d, pRoot.x + 20, (pTip.y + pRoot.y) * 0.5, 'c = 0.25 / Pn (Clearance)', COL.orange, 'left', COL.orangeTint);
        break;
      }

      case 'centerDistance': {
        const o1 = w2s(0, 0);
        const o2 = w2s(0, -CD_2D);
        drawVector(ctx2d, o1.x, o1.y, o2.x, o2.y, COL.emerald, 2.4, true, true, -animPhase * 0.4);
        drawDot(ctx2d, o1.x, o1.y, COL.emerald, 4.5);
        drawDot(ctx2d, o2.x, o2.y, COL.emerald, 4.5);
        drawLabelPill(ctx2d, o1.x + 18, (o1.y + o2.y) * 0.5, 'C = (d1 + d2) / 2', COL.emerald, 'left', COL.emeraldTint);
        break;
      }

      case 'velocityRatio': {
        const o1 = w2s(0, 0);
        const o2 = w2s(0, -CD_2D);
        drawCurvedDirArrow(ctx2d, o1.x, o1.y, 62 * sc, -2.2, -0.8, false, COL.blue, 2.5);
        drawCurvedDirArrow(ctx2d, o2.x, o2.y, 48 * sc, 0.8, 2.2, false, COL.emerald, 2.5);
        drawLabelPill(ctx2d, o2.x + (RA2 + 12) * sc, o2.y, 'Pinion (T1 \u00B7 \u03C91)', COL.emerald, 'left', COL.emeraldTint);
        drawLabelPill(ctx2d, o1.x + (RA1 + 12) * sc, o1.y, 'Gear (T2 \u00B7 \u03C92)', COL.blue, 'left', COL.blueTint);
        break;
      }
    }
  }

  // ===========================================================================
  // 8. WATERTIGHT 2-MANIFOLD 3D HELICAL GEAR ENGINE + 3D FORCE/ANGLE PRISM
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
    const zCount = herringbone ? 8 : 6; // Even slices ensure exact chevron apex at z = 0
    const rRings = 2;

    const pitchAng = (2 * Math.PI) / Z_3D;
    const halfP = pitchAng * 0.25;
    const halfT = halfP * 0.54;
    const halfR = halfP * 1.24;

    // 4 clean profile nodes per tooth (72 circumferential vertices -> 100% closed periodic loop)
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

    // Precompute exact shared vertex rings so adjacency is 100% bitwise exact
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

    // 1. Outer helical toothed cylinder (zCount slices)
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

    // 2. Front & back gear faces (2 radial rings, exact vertex match with outerGrid & bore)
    for (let i = 0; i < N; i++) {
      const iNext = (i + 1) % N;
      // Front face (+Z)
      pushSolidPoly(faces, [boreFront[i], boreFront[iNext], midFront[iNext], midFront[i]], [true, false, false, false], { x: 0, y: 0, z: 1 }, 'helicalCap');
      pushSolidPoly(faces, [midFront[i], midFront[iNext], outerGrid[zCount][iNext], outerGrid[zCount][i]], [false, false, true, false], { x: 0, y: 0, z: 1 }, 'helicalCap');
      // Back face (-Z)
      pushSolidPoly(faces, [boreBack[i], boreBack[iNext], midBack[iNext], midBack[i]], [true, false, false, false], { x: 0, y: 0, z: -1 }, 'helicalCap');
      pushSolidPoly(faces, [midBack[i], midBack[iNext], outerGrid[0][iNext], outerGrid[0][i]], [false, false, true, false], { x: 0, y: 0, z: -1 }, 'helicalCap');
    }

    // 3. Inner cylindrical bore wall (1 axial span matching front & back caps)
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

  function renderHelical3D(part) {
    resetLabelLayout();
    const isPrism = PRISM_IDS.includes(part.id);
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

    // Gear shaft centerline along Z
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
    // A. FACE WIDTH (F)
    // -------------------------------------------------------------------------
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
      drawLabelPill(ctx3d, (dB.x + dF.x) * 0.5, (dB.y + dF.y) * 0.5 - 20, `F \u00B7 Face Width (\u03C8 = ${helicalPsiDeg.toFixed(0)}\u00B0)`, COL.blue, 'center', COL.blueTint);
      return;
    }

    // -------------------------------------------------------------------------
    // B. DOUBLE HELICAL (HERRINGBONE) CANCELED AXIAL THRUST
    // -------------------------------------------------------------------------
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
      drawLabelPill(ctx3d, sL1.x - 8, sL1.y - 14, 'Wa,L (Opposing Thrust)', COL.emerald, 'right', COL.emeraldTint, sL1);
      drawLabelPill(ctx3d, sR1.x + 8, sR1.y - 14, 'Wa,R (Opposing Thrust)', COL.emerald, 'left', COL.emeraldTint, sR1);
      drawLabelPill(ctx3d, sMid.x, sMid.y - 26, 'Net Axial Thrust = 0 (V-Chevron)', COL.ink, 'center', COL.gray100);
      return;
    }

    // -------------------------------------------------------------------------
    // C. 3D RECTANGULAR FORCE & ANGLE PRISM ON FADED HELICAL GEAR
    //    Unifies Wt, Wr, Wa, Wp, Wn with psi, phi_n, phi_t & all 3 right triangles
    // -------------------------------------------------------------------------
    const psiRad = (helicalPsiDeg * Math.PI) / 180;
    const phiNRad = (helicalPhiNDeg * Math.PI) / 180;
    const phiTRad = Math.atan(Math.tan(phiNRad) / Math.cos(psiRad));
    const phiTDeg = (phiTRad * 180) / Math.PI;

    // Contact pitch point O on top pitch cylinder of faded helical gear
    const Lt = 88;
    const La = Lt * Math.tan(psiRad);
    const Lr = Lt * Math.tan(phiTRad);
    const O = { x: -Lt * 0.48, y: yC + RP_3D + 10, z: -La * 0.45 };

    // 8 vertices of the exact 3D Rectangular Prism
    const Pt  = { x: O.x + Lt, y: O.y,      z: O.z };       // Tangential Wt (+X)
    const Pa  = { x: O.x,      y: O.y,      z: O.z + La };  // Axial Wa (+Z)
    const Pp  = { x: O.x + Lt, y: O.y,      z: O.z + La };  // Pitch-plane resultant Wp
    const Pr  = { x: O.x,      y: O.y - Lr, z: O.z };       // Radial Wr (-Y)
    const Ptr = { x: O.x + Lt, y: O.y - Lr, z: O.z };       // Transverse-plane resultant
    const Par = { x: O.x,      y: O.y - Lr, z: O.z + La };
    const Pn  = { x: O.x + Lt, y: O.y - Lr, z: O.z + La };  // Total Normal Force Wn

    const sO = projectOrtho(O),   sPt = projectOrtho(Pt),   sPa = projectOrtho(Pa),   sPp = projectOrtho(Pp);
    const sPr = projectOrtho(Pr), sPtr = projectOrtho(Ptr), sPar = projectOrtho(Par), sPn = projectOrtho(Pn);

    // 1. Tinted right-triangle planes inside the rectangular prism
    const fillTri = (a, b, c, color) => {
      ctx3d.save();
      ctx3d.beginPath();
      ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y); ctx3d.lineTo(c.x, c.y);
      ctx3d.closePath();
      ctx3d.fillStyle = color;
      ctx3d.fill();
      ctx3d.restore();
    };
    const isFocus = (...ids) => ids.includes(part.id);

    fillTri(sO, sPt, sPp,  isFocus('axialForce', 'normalForce') ? 'rgba(67, 56, 202, 0.16)' : 'rgba(15, 118, 110, 0.11)');
    fillTri(sO, sPt, sPtr, isFocus('transversePressureAngle', 'tangentialForce') ? 'rgba(29, 78, 216, 0.17)' : 'rgba(29, 78, 216, 0.09)');
    fillTri(sO, sPp, sPn,  isFocus('normalPressureAngle', 'radialForce', 'normalForce') ? 'rgba(185, 28, 28, 0.18)' : 'rgba(185, 28, 28, 0.10)');

    // 2. All 12 wireframe edges of the rectangular prism
    const boxEdges = [
      [sO, sPt], [sO, sPa], [sPt, sPp], [sPa, sPp],
      [sPr, sPtr], [sPr, sPar], [sPtr, sPn], [sPar, sPn],
      [sO, sPr], [sPt, sPtr], [sPa, sPar], [sPp, sPn],
    ];
    ctx3d.save();
    ctx3d.strokeStyle = COL.gray600;
    ctx3d.lineWidth = 1.15;
    ctx3d.setLineDash([5, 3.5]);
    boxEdges.forEach(([a, b]) => {
      ctx3d.beginPath();
      ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y);
      ctx3d.stroke();
    });
    ctx3d.restore();

    // 3. True 3D right-angle corner squares on all 3 planes
    const sqSize = Math.min(10, Lr * 0.35, La * 0.42);
    draw3DRightAngle(Pt, { x: -1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, sqSize, COL.violet);  // Pitch plane (psi)
    draw3DRightAngle(Pt, { x: -1, y: 0, z: 0 }, { x: 0, y: -1, z: 0 }, sqSize, COL.blue);   // Transverse plane (phi_t)
    draw3DRightAngle(Pp, { x: -Lt, y: 0, z: -La }, { x: 0, y: -1, z: 0 }, sqSize, COL.orange); // Normal plane (phi_n)

    // 4. Projected 3D angle sectors for psi, phi_t, and phi_n
    const psiMid  = draw3DAngleSector(O, { x: Lt, y: 0, z: 0 },   { x: Lt, y: 0, z: La },   36, COL.violet, 'rgba(67, 56, 202, 0.24)');
    const phitMid = draw3DAngleSector(O, { x: Lt, y: 0, z: 0 },   { x: Lt, y: -Lr, z: 0 },  44, COL.blue,   'rgba(29, 78, 216, 0.20)');
    const phinMid = draw3DAngleSector(O, { x: Lt, y: 0, z: La },  { x: Lt, y: -Lr, z: La }, 52, COL.orange, 'rgba(185, 28, 28, 0.26)');

    // 5. All force arrows forming the rectangular prism & its diagonals
    const wFor = (active) => (active ? 3.3 : 2.1);
    const aFor = (active) => (active ? 1.0 : 0.62);

    ctx3d.save(); ctx3d.globalAlpha = aFor(isFocus('tangentialForce', 'transversePressureAngle', 'axialForce', 'normalForce'));
    draw3DArrow(O, Pt, COL.blue, wFor(isFocus('tangentialForce')));
    ctx3d.restore();

    ctx3d.save(); ctx3d.globalAlpha = aFor(isFocus('axialForce', 'normalForce'));
    draw3DArrow(O, Pa, COL.violet, wFor(isFocus('axialForce')));
    draw3DArrow(Pt, Pp, COL.violet, isFocus('axialForce') ? 2.4 : 1.5, true);
    ctx3d.restore();

    ctx3d.save(); ctx3d.globalAlpha = aFor(isFocus('radialForce', 'normalPressureAngle', 'transversePressureAngle', 'normalForce'));
    draw3DArrow(O, Pr, COL.orange, wFor(isFocus('radialForce')));
    draw3DArrow(Pp, Pn, COL.orange, isFocus('radialForce', 'normalPressureAngle') ? 2.4 : 1.5, true);
    ctx3d.restore();

    ctx3d.save(); ctx3d.globalAlpha = aFor(isFocus('normalPressureAngle', 'axialForce', 'normalForce'));
    draw3DArrow(O, Pp, COL.emerald, wFor(isFocus('normalPressureAngle')));
    ctx3d.restore();

    ctx3d.save(); ctx3d.globalAlpha = aFor(isFocus('transversePressureAngle', 'radialForce'));
    draw3DArrow(O, Ptr, COL.blue, isFocus('transversePressureAngle') ? 2.6 : 1.7, true);
    ctx3d.restore();

    ctx3d.save(); ctx3d.globalAlpha = aFor(isFocus('normalForce', 'normalPressureAngle', 'radialForce'));
    draw3DArrow(O, Pn, COL.orange, wFor(isFocus('normalForce', 'normalPressureAngle')));
    ctx3d.restore();

    drawDot(ctx3d, sO.x, sO.y, COL.ink, 5.0);

    // 6. Clean collision-free labels around the 3D rectangular prism
    drawLabelPill(ctx3d, sPt.x + 12,  sPt.y - 12,  'Wt (Tangential)', COL.blue,    'left',  COL.blueTint,    sPt);
    drawLabelPill(ctx3d, sPa.x - 12,  sPa.y + 4,   'Wa (Axial Thrust)', COL.violet, 'right', COL.violetTint,  sPa);
    drawLabelPill(ctx3d, sPr.x - 12,  sPr.y + 12,  'Wr (Radial)',      COL.orange, 'right', COL.orangeTint,  sPr);
    drawLabelPill(ctx3d, sPp.x + 12,  sPp.y - 4,   'Wp (Pitch Plane)', COL.emerald,'left',  COL.emeraldTint, sPp);
    drawLabelPill(ctx3d, sPn.x + 12,  sPn.y + 14,  'Wn (Normal Force)',COL.orange, 'left',  COL.orangeTint,  sPn);

    drawLabelPill(ctx3d, psiMid.x - 10,  psiMid.y - 18,  `\u03C8 = ${helicalPsiDeg.toFixed(1)}\u00B0`,  COL.violet, 'right',  COL.violetTint, psiMid);
    drawLabelPill(ctx3d, phitMid.x + 12, phitMid.y - 16, `\u03C6t = ${phiTDeg.toFixed(1)}\u00B0`,       COL.blue,   'left',   COL.blueTint,   phitMid);
    drawLabelPill(ctx3d, phinMid.x,      phinMid.y + 22, `\u03C6n = ${helicalPhiNDeg.toFixed(1)}\u00B0`,COL.orange, 'center', COL.orangeTint, phinMid);
  }

  const HELICAL_CORE_IDS = [
    'velocityRatio',
    'centerDistance',
    'pitchDia',
    'outsideDia',
    'helixAngle',
    'normalDiametralPitch',
    'transverseDiametralPitch',
    'normalCircularPitch',
    'axialPitch',
    'normalPressureAngle',
    'transversePressureAngle',
    'addendum',
    'dedendum',
    'virtualTeeth',
    'axialForce',
    'normalForce',
  ];

  const HELICAL_3D_STATS = {
    single25: buildHelicalGear3D(25, false, Y_GEAR_3D),
    herring25: buildHelicalGear3D(25, true, Y_GEAR_3D),
    getLastPills: () => placedPills.slice(),
  };

  // Register Helical Gear into Multi-Gear Catalog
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
    _stats3d: HELICAL_3D_STATS,
  });
})();
