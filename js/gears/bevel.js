'use strict';

(() => {
  // ===========================================================================
  // 1. BEVEL GEAR CATEGORIES & 24 NOMENCLATURE TERMS
  // ===========================================================================
  const BEVEL_CATEGORIES = [
    { id: 'cones',     title: '1. Pitch & Cone Geometry',     color: COL.blue },
    { id: 'diameters', title: '2. Diameters & Back-Cone',     color: COL.emerald },
    { id: 'depths',    title: '3. Tooth Proportions & Taper', color: COL.amber },
    { id: 'forces',    title: '4. 3D Force Components',       color: COL.orange },
    { id: 'strength',  title: '5. Lewis Strength & 3D Solid', color: COL.violet },
  ];

  const BEVEL_OVERVIEW = {
    badge: 'OVERVIEW \u00B7 BEVEL GEAR',
    title: 'Straight Bevel Gearset (90\u00B0 Shafts)',
    formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${mfn('tan')}${mu('(')}${mv('&gamma;<sub>2</sub>')}${mu(')')}`,
    takeaway: 'Conical gears mounted on intersecting shafts whose pitch surfaces roll together without slipping along a common cone apex. For standard 90 degree shafts, the pitch cone angles sum to 90 degrees and set both the speed ratio and the axial-to-radial force split.',
    terms: [
      { sym: '&gamma;<sub>1</sub>, &gamma;<sub>2</sub>', def: 'Pitch cone angles of pinion and gear', ref: 'pitchConeAngle' },
      { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Tooth counts of pinion and gear', ref: 'pitchDia' },
      { sym: 'A<sub>o</sub>', def: 'Outer cone distance from apex to pitch circle', ref: 'coneDistance' },
      { sym: '&Sigma;', def: 'Shaft angle between intersecting axes', ref: 'shaftAngle' },
    ],
    defaultCam: { x: 0, y: 0, z: 0.94 },
  };

  const BEVEL_PARTS = [
    // -------------------------------------------------------------------------
    // 1. PITCH & CONE GEOMETRY
    // -------------------------------------------------------------------------
    {
      id: 'pitchConeAngle', cat: 'cones', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: '&gamma;', name: 'Pitch Cone Angle',
      takeaway: 'The half-apex angle of a bevel gear pitch cone measured from its shaft centerline to the pitch line of contact. For 90 degree intersecting shafts, tan(gamma_1) equals T1 divided by T2 and gamma_2 equals 90 degrees minus gamma_1.',
      terms: [
        { sym: '&gamma;<sub>1</sub>, &gamma;<sub>2</sub>', def: 'Pitch cone angles of pinion and gear' },
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on pinion and gear', ref: 'pitchDia' },
        { sym: '&Sigma;', def: 'Shaft angle between axes', ref: 'shaftAngle' },
      ],
      formula: `${mfn('tan')}${mu('(')}${mv('&gamma;<sub>1</sub>')}${mu(')')}${mop('=')}${frac(mv('T<sub>1</sub>'), mv('T<sub>2</sub>'))}${mu('&nbsp;(at 90&deg;)')}<span style="flex-basis:100%;height:0"></span>${mfn('tan')}${mu('(')}${mv('&gamma;<sub>1</sub>')}${mu(')')}${mop('=')}${frac(`${mfn('sin')}${mu('(')}${mv('&Sigma;')}${mu(')')}`, `${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('+')}${mfn('cos')}${mu('(')}${mv('&Sigma;')}${mu(')')}`)}`,
      cam: { x: 0, y: 0, z: 0.96 },
    },
    {
      id: 'shaftAngle', cat: 'cones', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: '&Sigma;', name: 'Shaft Angle',
      takeaway: 'The angle between the intersecting axes of the pinion and gear shafts measured in the plane containing both centerlines. It equals the sum of both pitch cone angles and is 90 degrees for standard right-angle bevel drives.',
      terms: [
        { sym: '&Sigma;', def: 'Angle between intersecting shaft centerlines' },
        { sym: '&gamma;<sub>1</sub>', def: 'Pinion pitch cone angle', ref: 'pitchConeAngle' },
        { sym: '&gamma;<sub>2</sub>', def: 'Gear pitch cone angle', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('&Sigma;')}${mop('=')}${mv('&gamma;<sub>1</sub>')}${mop('+')}${mv('&gamma;<sub>2</sub>')}${mop('=')}${mu('90&deg; (standard)')}`,
      cam: { x: 0, y: 0, z: 0.94 },
    },
    {
      id: 'coneDistance', cat: 'cones', mode: '2d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'A<sub>o</sub>', name: 'Outer Cone Distance',
      takeaway: 'The slant length measured along the pitch cone element from the cone apex to the outer back-cone pitch circle. Because both gears share the same apex and pitch line, Ao is identical for the pinion and the mating gear.',
      terms: [
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance (pitch cone radius)' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Outer pitch diameters of pinion and gear', ref: 'pitchDia' },
        { sym: '&gamma;<sub>1</sub>, &gamma;<sub>2</sub>', def: 'Pitch cone angles', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('A<sub>o</sub>')}${mop('=')}${frac(mv('d<sub>1</sub>'), `${mu('2')}${mfn('sin')}${mu('(')}${mv('&gamma;<sub>1</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('d<sub>2</sub>'), `${mu('2')}${mfn('sin')}${mu('(')}${mv('&gamma;<sub>2</sub>')}${mu(')')}`)}${mop('=')}${frac(msqrt(`${mv('d<sub>1</sub>')}<sup>2</sup>${mop('+')}${mv('d<sub>2</sub>')}<sup>2</sup>`), mu('2'))}`,
      cam: { x: 0, y: 0, z: 0.96 },
    },
    {
      id: 'meanConeDistance', cat: 'cones', mode: '2d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'A<sub>m</sub>', name: 'Mean Cone Distance',
      takeaway: 'The slant distance from the cone apex to the midpoint of the tooth face width. Gear tooth loads and mean pitch diameters are evaluated at Am because the resultant tooth force acts near the center of the face.',
      terms: [
        { sym: 'A<sub>m</sub>', def: 'Mean cone distance to mid-face' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
        { sym: 'F', def: 'Tooth face width along pitch cone', ref: 'faceWidth' },
      ],
      formula: `${mv('A<sub>m</sub>')}${mop('=')}${mv('A<sub>o</sub>')}${mop('&minus;')}${frac(mv('F'), mu('2'))}`,
      cam: { x: 0, y: 0, z: 0.98 },
    },
    {
      id: 'faceAngle', cat: 'cones', mode: '2d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&gamma;<sub>o</sub>', name: 'Face Angle',
      takeaway: 'The angle between the gear shaft axis and the top tip cone of the bevel teeth. It equals the pitch cone angle plus the addendum angle whose tangent is outer addendum divided by outer cone distance.',
      terms: [
        { sym: '&gamma;<sub>o</sub>', def: 'Face (tip) cone angle from shaft axis' },
        { sym: '&gamma;', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: '&alpha;<sub>a</sub>', def: 'Addendum angle' },
        { sym: 'h<sub>a</sub>, A<sub>o</sub>', def: 'Outer addendum and outer cone distance', ref: 'addendum' },
      ],
      formula: `${mv('&gamma;<sub>o</sub>')}${mop('=')}${mv('&gamma;')}${mop('+')}${mv('&alpha;<sub>a</sub>')}${mu(',  ')}${mfn('tan')}${mu('(')}${mv('&alpha;<sub>a</sub>')}${mu(')')}${mop('=')}${frac(mv('h<sub>a</sub>'), mv('A<sub>o</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.98 },
    },
    {
      id: 'rootAngle', cat: 'cones', mode: '2d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&gamma;<sub>r</sub>', name: 'Root Angle',
      takeaway: 'The angle between the gear shaft axis and the bottom root cone of the tooth spaces. It equals the pitch cone angle minus the dedendum angle whose tangent is outer dedendum divided by outer cone distance.',
      terms: [
        { sym: '&gamma;<sub>r</sub>', def: 'Root cone angle from shaft axis' },
        { sym: '&gamma;', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: '&alpha;<sub>f</sub>', def: 'Dedendum angle' },
        { sym: 'h<sub>f</sub>, A<sub>o</sub>', def: 'Outer dedendum and outer cone distance', ref: 'dedendum' },
      ],
      formula: `${mv('&gamma;<sub>r</sub>')}${mop('=')}${mv('&gamma;')}${mop('&minus;')}${mv('&alpha;<sub>f</sub>')}${mu(',  ')}${mfn('tan')}${mu('(')}${mv('&alpha;<sub>f</sub>')}${mu(')')}${mop('=')}${frac(mv('h<sub>f</sub>'), mv('A<sub>o</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.98 },
    },

    // -------------------------------------------------------------------------
    // 2. DIAMETERS & BACK-CONE
    // -------------------------------------------------------------------------
    {
      id: 'pitchDia', cat: 'diameters', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'd', name: 'Outer Pitch Diameter',
      takeaway: 'The reference pitch circle diameter measured at the large outer heel of the bevel gear. Standard bevel module and diametral pitch are always specified at this outer back-cone circle.',
      terms: [
        { sym: 'd', def: 'Outer pitch diameter at large end' },
        { sym: 'T', def: 'Number of teeth on the bevel gear' },
        { sym: 'm, P<sub>d</sub>', def: 'Outer module and outer diametral pitch' },
        { sym: 'A<sub>o</sub>, &gamma;', def: 'Outer cone distance and pitch cone angle', ref: 'coneDistance' },
      ],
      formula: `${mv('d')}${mop('=')}${mv('m')}${mop('&middot;')}${mv('T')}${mop('=')}${frac(mv('T'), mv('P<sub>d</sub>'))}${mop('=')}${mu('2')}${mv('A<sub>o</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&gamma;')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 0.95 },
    },
    {
      id: 'meanPitchDia', cat: 'diameters', mode: '2d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'd<sub>m</sub>', name: 'Mean Pitch Diameter',
      takeaway: 'The pitch circle diameter measured halfway along the tooth face width at mean cone distance Am. Tangential force and pitch-line velocity in power calculations use this mean diameter rather than the outer diameter.',
      terms: [
        { sym: 'd<sub>m</sub>', def: 'Mean pitch diameter at mid-face' },
        { sym: 'd', def: 'Outer pitch diameter', ref: 'pitchDia' },
        { sym: 'F', def: 'Face width', ref: 'faceWidth' },
        { sym: '&gamma;', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: 'A<sub>m</sub>', def: 'Mean cone distance', ref: 'meanConeDistance' },
      ],
      formula: `${mv('d<sub>m</sub>')}${mop('=')}${mv('d')}${mop('&minus;')}${mv('F')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&gamma;')}${mu(')')}${mop('=')}${mu('2')}${mv('A<sub>m</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&gamma;')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 0.98 },
    },
    {
      id: 'outsideDia', cat: 'diameters', mode: '2d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'd<sub>a</sub>', name: 'Outside (Crown) Diameter',
      takeaway: 'The maximum outer diameter measured across the sharp crown tips of a bevel gear. Because the addendum projects perpendicular to the pitch cone along the back cone, two radial projections 2 ha cos(gamma) are added to the outer pitch diameter.',
      terms: [
        { sym: 'd<sub>a</sub>', def: 'Outside diameter at the tooth crown' },
        { sym: 'd', def: 'Outer pitch diameter', ref: 'pitchDia' },
        { sym: 'h<sub>a</sub>', def: 'Outer addendum', ref: 'addendum' },
        { sym: '&gamma;', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('d<sub>a</sub>')}${mop('=')}${mv('d')}${mop('+')}${mu('2')}${mv('h<sub>a</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&gamma;')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 0.96 },
    },
    {
      id: 'crownBacking', cat: 'diameters', mode: '2d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'X<sub>o</sub>', name: 'Crown-to-Crossing Distance',
      takeaway: 'The axial distance measured parallel to the gear shaft from the cone apex crossing point to the outer crown tip plane. Machinists and housing designers use Xo to locate the bevel gear axially during assembly.',
      terms: [
        { sym: 'X<sub>o</sub>', def: 'Axial distance from apex crossing to crown plane' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
        { sym: 'h<sub>a</sub>', def: 'Outer addendum', ref: 'addendum' },
        { sym: '&gamma;', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('X<sub>o</sub>')}${mop('=')}${mv('A<sub>o</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&gamma;')}${mu(')')}${mop('&minus;')}${mv('h<sub>a</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&gamma;')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 0.96 },
    },
    {
      id: 'backConeRadius', cat: 'diameters', mode: '2d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'r<sub>v</sub>', name: 'Back-Cone Distance (Tredgold)',
      takeaway: 'The slant length of the complementary back cone measured perpendicular to the pitch cone from the outer pitch circle to the shaft centerline. Unfolding this back cone gives the pitch radius of Tredgold equivalent spur gear.',
      terms: [
        { sym: 'r<sub>v</sub>', def: 'Back-cone radius (equivalent spur pitch radius)' },
        { sym: 'd', def: 'Outer pitch diameter', ref: 'pitchDia' },
        { sym: '&gamma;', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
      ],
      formula: `${mv('r<sub>v</sub>')}${mop('=')}${frac(mv('d'), `${mu('2')}${mfn('cos')}${mu('(')}${mv('&gamma;')}${mu(')')}`)}${mop('=')}${mv('A<sub>o</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&gamma;')}${mu(')')}`,
      cam: { x: 0, y: 0, z: 0.96 },
    },
    {
      id: 'virtualTeeth', cat: 'diameters', mode: '2d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T<sub>v</sub>', name: 'Virtual (Formative) Teeth',
      takeaway: 'The number of teeth on Tredgold equivalent spur gear of radius rv having the same outer module or diametral pitch. Designers use Tv to look up the Lewis bending form factor Y and check undercutting limits.',
      terms: [
        { sym: 'T<sub>v</sub>', def: 'Formative (virtual) spur tooth count' },
        { sym: 'T', def: 'Actual number of bevel gear teeth', ref: 'pitchDia' },
        { sym: '&gamma;', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: 'r<sub>v</sub>', def: 'Back-cone radius', ref: 'backConeRadius' },
      ],
      formula: `${mv('T<sub>v</sub>')}${mop('=')}${frac(mv('T'), `${mfn('cos')}${mu('(')}${mv('&gamma;')}${mu(')')}`)}${mop('=')}${mu('2')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('r<sub>v</sub>')}`,
      cam: { x: 0, y: 0, z: 0.96 },
    },

    // -------------------------------------------------------------------------
    // 3. TOOTH PROPORTIONS & TAPER
    // -------------------------------------------------------------------------
    {
      id: 'addendum', cat: 'depths', mode: '2d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'h<sub>a</sub>', name: 'Outer Addendum',
      takeaway: 'The radial height of the bevel tooth above the pitch cone measured along the outer back cone. For equal-addendum full-depth teeth it equals one outer module or 1 divided by outer diametral pitch.',
      terms: [
        { sym: 'h<sub>a</sub>', def: 'Outer addendum at large end' },
        { sym: 'm', def: 'Outer module (metric)', ref: 'pitchDia' },
        { sym: 'P<sub>d</sub>', def: 'Outer diametral pitch (US customary)', ref: 'pitchDia' },
      ],
      formula: `${mv('h<sub>a</sub>')}${mop('=')}${mu('1.0')}${mv('m')}${mop('=')}${frac(mu('1.0'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'dedendum', cat: 'depths', mode: '2d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'h<sub>f</sub>', name: 'Outer Dedendum',
      takeaway: 'The radial depth of the tooth space below the pitch cone measured along the outer back cone. Standard 20 degree full-depth teeth use 1.25 divided by Pd while 14.5 degree full-depth teeth use 1.157 divided by Pd.',
      terms: [
        { sym: 'h<sub>f</sub>', def: 'Outer dedendum at large end' },
        { sym: 'm', def: 'Outer module', ref: 'pitchDia' },
        { sym: 'P<sub>d</sub>', def: 'Outer diametral pitch', ref: 'pitchDia' },
      ],
      formula: `${mv('h<sub>f</sub>')}${mop('=')}${mu('1.25')}${mv('m')}${mop('=')}${frac(mu('1.25'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('h<sub>f</sub>')}${mop('=')}${mu('1.157')}${mv('m')}${mop('=')}${frac(mu('1.157'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'wholeDepth', cat: 'depths', mode: '2d', spin: false, color: COL.ink, tint: COL.gray100,
      sym: 'h', name: 'Whole Depth',
      takeaway: 'The total radial tooth height from the outer tip cone to the root cone along the back cone. It equals the sum of outer addendum and outer dedendum.',
      terms: [
        { sym: 'h', def: 'Outer whole depth' },
        { sym: 'h<sub>a</sub>', def: 'Outer addendum', ref: 'addendum' },
        { sym: 'h<sub>f</sub>', def: 'Outer dedendum', ref: 'dedendum' },
      ],
      formula: `${mv('h')}${mop('=')}${mv('h<sub>a</sub>')}${mop('+')}${mv('h<sub>f</sub>')}${mop('=')}${mu('2.25')}${mv('m')}${mop('=')}${frac(mu('2.25'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('h')}${mop('=')}${mv('h<sub>a</sub>')}${mop('+')}${mv('h<sub>f</sub>')}${mop('=')}${mu('2.157')}${mv('m')}${mop('=')}${frac(mu('2.157'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'workingDepth', cat: 'depths', mode: '2d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'h<sub>w</sub>', name: 'Working Depth',
      takeaway: 'The depth of engagement of the mating bevel teeth measured along the outer back cone. For standard full-depth teeth it equals twice the outer addendum, leaving root clearance c at the bottom of the space.',
      terms: [
        { sym: 'h<sub>w</sub>', def: 'Outer working depth' },
        { sym: 'h<sub>a</sub>', def: 'Outer addendum', ref: 'addendum' },
        { sym: 'm, P<sub>d</sub>', def: 'Outer module and diametral pitch', ref: 'pitchDia' },
      ],
      formula: `${mv('h<sub>w</sub>')}${mop('=')}${mu('2')}${mv('h<sub>a</sub>')}${mop('=')}${mu('2.0')}${mv('m')}${mop('=')}${frac(mu('2.0'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'faceWidth', cat: 'depths', mode: '2d', spin: false, color: COL.amber, tint: COL.amberTint,
      sym: 'F', name: 'Face Width Limit',
      takeaway: 'The length of the bevel gear teeth measured along the pitch cone element. Because teeth taper toward the apex, AGMA limits face width F to the smaller of one-third the outer cone distance or 10 times the module to prevent load concentration at the small toe.',
      terms: [
        { sym: 'F', def: 'Bevel tooth face width along pitch cone' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
        { sym: 'm, P<sub>d</sub>', def: 'Outer module and diametral pitch', ref: 'pitchDia' },
      ],
      formula: `${mv('F')}${mop('&le;')}${mfn('min')}${mu('(')}${frac(mv('A<sub>o</sub>'), mu('3'))}${mu(', ')}${mu('10')}${mv('m')}${mu(')')}${mop('=')}${mfn('min')}${mu('(')}${frac(mv('A<sub>o</sub>'), mu('3'))}${mu(', ')}${frac(mu('10'), mv('P<sub>d</sub>'))}${mu(')')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'meanModule', cat: 'depths', mode: '2d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'm<sub>m</sub>', name: 'Mean Module & Pitch',
      takeaway: 'The effective tooth module and diametral pitch at the midpoint of the face width. Because tooth cross-sections scale linearly with cone distance from the apex, mean module equals outer module multiplied by Am over Ao.',
      terms: [
        { sym: 'm<sub>m</sub>', def: 'Mean module at mid-face' },
        { sym: 'P<sub>dm</sub>', def: 'Mean diametral pitch at mid-face' },
        { sym: 'A<sub>m</sub>, A<sub>o</sub>', def: 'Mean and outer cone distances', ref: 'meanConeDistance' },
        { sym: 'F', def: 'Face width', ref: 'faceWidth' },
      ],
      formula: `${mv('m<sub>m</sub>')}${mop('=')}${mv('m')}${mu('(')}${frac(mv('A<sub>m</sub>'), mv('A<sub>o</sub>'))}${mu(')')}${mop('=')}${mv('m')}${mu('(')}${mu('1')}${mop('&minus;')}${frac(mv('F'), `${mu('2')}${mv('A<sub>o</sub>')}`)}${mu(')')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },

    // -------------------------------------------------------------------------
    // 4. 3D FORCE COMPONENTS
    // -------------------------------------------------------------------------
    {
      id: 'tangentialForce', cat: 'forces', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>t</sub>', name: 'Tangential Force (Mean Circle)',
      takeaway: 'The power-transmitting force acting tangent to the mean pitch circle of radius rm at mid-face. It equals transmitted shaft torque divided by mean pitch radius rm, or 2 times torque divided by mean pitch diameter dm.',
      terms: [
        { sym: 'W<sub>t</sub>', def: 'Mean tangential transmitted force' },
        { sym: '&tau;', def: 'Transmitted shaft torque' },
        { sym: 'd<sub>m</sub>, r<sub>m</sub>', def: 'Mean pitch diameter and mean pitch radius', ref: 'meanPitchDia' },
      ],
      formula: `${mv('W<sub>t</sub>')}${mop('=')}${frac(`${mu('2')}${mv('&tau;')}`, mv('d<sub>m</sub>'))}${mop('=')}${frac(mv('&tau;'), mv('r<sub>m</sub>'))}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'axialThrustForce', cat: 'forces', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>a</sub>', name: 'Axial (Thrust) Force',
      takeaway: 'The force component pushing the bevel gear axially away from the cone apex along its own shaft centerline. On 90 degree shafts, the pinion axial thrust equals the mating gear radial separating force.',
      terms: [
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force along shaft axis' },
        { sym: 'W<sub>t</sub>', def: 'Mean tangential force', ref: 'tangentialForce' },
        { sym: '&phi;', def: 'Tooth pressure angle' },
        { sym: '&gamma;', def: 'Pitch cone angle of the member', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('W<sub>a</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&phi;')}${mu(')')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&gamma;')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'radialSeparatingForce', cat: 'forces', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'W<sub>r</sub>', name: 'Radial (Separating) Force',
      takeaway: 'The force component pushing radially inward perpendicular to the gear shaft centerline to separate the meshing cones. On 90 degree shafts, the pinion radial force equals the mating gear axial thrust.',
      terms: [
        { sym: 'W<sub>r</sub>', def: 'Radial separating force perpendicular to shaft' },
        { sym: 'W<sub>t</sub>', def: 'Mean tangential force', ref: 'tangentialForce' },
        { sym: '&phi;', def: 'Tooth pressure angle' },
        { sym: '&gamma;', def: 'Pitch cone angle of the member', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&phi;')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&gamma;')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'normalForce', cat: 'forces', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'W<sub>n</sub>', name: 'Total Normal Tooth Load',
      takeaway: 'The resultant 3D contact force acting perpendicular to the straight bevel tooth flank at the mean pitch point. Its orthogonal components are Wt, Wa, and Wr, and its magnitude equals Wt divided by cos(phi).',
      terms: [
        { sym: 'W<sub>n</sub>', def: 'Resultant normal tooth load' },
        { sym: 'W<sub>t</sub>', def: 'Tangential force', ref: 'tangentialForce' },
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force', ref: 'axialThrustForce' },
        { sym: 'W<sub>r</sub>', def: 'Radial separating force', ref: 'radialSeparatingForce' },
        { sym: '&phi;', def: 'Tooth pressure angle' },
      ],
      formula: `${mv('W<sub>n</sub>')}${mop('=')}${frac(mv('W<sub>t</sub>'), `${mfn('cos')}${mu('(')}${mv('&phi;')}${mu(')')}`)}${mop('=')}${msqrt(`${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>a</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`)}`,
      preset3d: 'threeQuarter',
    },

    // -------------------------------------------------------------------------
    // 5. LEWIS STRENGTH & 3D SOLID
    // -------------------------------------------------------------------------
    {
      id: 'lewisBendingStrength', cat: 'strength', mode: '2d', spin: false, color: COL.amber, tint: COL.amberTint,
      sym: 'F<sub>b</sub>', name: 'Lewis Bending Strength',
      takeaway: 'The allowable tangential beam load of a straight bevel tooth using Tredgold virtual tooth form factor Y and the bevel taper factor (Ao minus F) over Ao. The taper factor accounts for the narrowing tooth thickness from heel to toe.',
      terms: [
        { sym: 'F<sub>b</sub>', def: 'Allowable tangential bending load' },
        { sym: 'S<sub>d</sub>', def: 'Dynamic allowable bending stress (S_o K_v)' },
        { sym: 'F', def: 'Face width', ref: 'faceWidth' },
        { sym: 'Y, y', def: 'Lewis form factor evaluated at virtual teeth Tv', ref: 'virtualTeeth' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
      ],
      formula: `${mv('F<sub>b</sub>')}${mop('=')}${frac(`${mv('S<sub>d</sub>')}${mop('&middot;')}${mv('F')}${mop('&middot;')}${mv('Y')}`, mv('P<sub>d</sub>'))}${mu('(')}${mu('1')}${mop('&minus;')}${frac(mv('F'), mv('A<sub>o</sub>'))}${mu(')')}${mop('=')}${mv('S<sub>d</sub>')}${mop('&middot;')}${mv('F')}${mop('&middot;')}${mv('y')}${mop('&middot;')}${mv('m')}${mu('(')}${frac(`${mv('A<sub>o</sub>')}${mop('&minus;')}${mv('F')}`, mv('A<sub>o</sub>'))}${mu(')')}`,
      cam: { x: 0, y: 0, z: 1.0 },
    },
    {
      id: 'bevel3D', cat: 'strength', mode: '3d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: '3D', name: '3D Intersecting Bevel Pair',
      takeaway: 'Strict orthographic 3D solid assembly showing the straight bevel pinion and mating bevel gear meshing along a shared pitch cone generator at 90 degrees. Toggle Exploded View to separate both conical members along their intersecting shaft centerlines.',
      terms: [
        { sym: 'T<sub>1</sub>', def: 'Bevel pinion on horizontal input shaft (16T)', ref: 'pitchConeAngle' },
        { sym: 'T<sub>2</sub>', def: 'Bevel gear on vertical output shaft (32T)', ref: 'pitchConeAngle' },
        { sym: 'O', def: 'Common cone apex where shaft axes intersect', ref: 'shaftAngle' },
        { sym: 'A<sub>o</sub>', def: 'Shared outer cone distance', ref: 'coneDistance' },
      ],
      formula: `${mv('T<sub>1</sub>')}${mop('=')}${mu('16, ')}${mv('T<sub>2</sub>')}${mop('=')}${mu('32, ')}${mv('&gamma;<sub>1</sub>')}${mop('=')}${mu('26.57&deg;, ')}${mv('&gamma;<sub>2</sub>')}${mop('=')}${mu('63.43&deg;')}`,
      preset3d: 'threeQuarter',
    },
  ];

  const BEVEL_CORE_IDS = [
    'pitchConeAngle',
    'shaftAngle',
    'coneDistance',
    'meanConeDistance',
    'pitchDia',
    'meanPitchDia',
    'outsideDia',
    'backConeRadius',
    'virtualTeeth',
    'addendum',
    'dedendum',
    'wholeDepth',
    'faceWidth',
    'tangentialForce',
    'axialThrustForce',
    'radialSeparatingForce',
    'normalForce',
    'lewisBendingStrength',
    'bevel3D',
  ];

  // ===========================================================================
  // 2. INTERACTIVE STATE & CONTEXT BAR CONTROLS
  // ===========================================================================
  let bevelShaftDeg = 90;     // 60, 90, 110 deg for 2D cone angle view
  let bevelPhiDeg = 20;       // 14.5, 20, 25 deg for 3D force prism
  let bevelGammaDeg = 26.57;  // 18..45 deg for 3D force prism
  let exploded3D = false;

  const FORCE_3D_IDS = ['tangentialForce', 'axialThrustForce', 'radialSeparatingForce', 'normalForce'];

  function isBevelPart3D(part) {
    if (!part) return false;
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
        renderBevelContextBar(part, bar, refreshView);
      });
    });
  }

  function renderBevelContextBar(part, bar, refreshView) {
    if (!part) return false;

    if (part.id === 'pitchConeAngle' || part.id === 'shaftAngle') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Shaft angle">
            <button type="button" class="seg-btn ${bevelShaftDeg === 60 ? 'active' : ''}" data-bsigma="60">&Sigma; = 60&deg;</button>
            <button type="button" class="seg-btn ${bevelShaftDeg === 90 ? 'active' : ''}" data-bsigma="90">&Sigma; = 90&deg; (Std)</button>
            <button type="button" class="seg-btn ${bevelShaftDeg === 110 ? 'active' : ''}" data-bsigma="110">&Sigma; = 110&deg;</button>
          </div>
        </div>
        <span class="hint-chip">T\u2081 = 16 &bull; T\u2082 = 32 &bull; &Sigma; = &gamma;\u2081 + &gamma;\u2082</span>
      `;
      bar.querySelectorAll('[data-bsigma]').forEach((b) => {
        b.addEventListener('click', () => {
          bevelShaftDeg = parseInt(b.dataset.bsigma, 10) || 90;
          renderBevelContextBar(part, bar, refreshView);
        });
      });
      return true;
    }

    if (FORCE_3D_IDS.includes(part.id)) {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="seg-group" role="group" aria-label="Pressure angle">
            <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 14.5) < 0.1 ? 'active' : ''}" data-bphi="14.5">14.5&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 20) < 0.1 ? 'active' : ''}" data-bphi="20">20&deg;</button>
            <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 25) < 0.1 ? 'active' : ''}" data-bphi="25">25&deg;</button>
          </div>
          <div class="ctx-slider-panel">
            <span class="ctx-label">&gamma; = <span id="bGamRead">${bevelGammaDeg.toFixed(1)}</span>&deg;</span>
            <input type="range" min="18" max="45" step="0.5" value="${bevelGammaDeg}" class="flat-range" id="bGamSlider" />
          </div>
        </div>
      `;
      bindPresetButtons(bar, part, refreshView);
      bar.querySelectorAll('[data-bphi]').forEach((b) => {
        b.addEventListener('click', () => {
          bevelPhiDeg = parseFloat(b.dataset.bphi) || 20;
          renderBevelContextBar(part, bar, refreshView);
        });
      });
      const sG = document.getElementById('bGamSlider');
      const rG = document.getElementById('bGamRead');
      if (sG && rG) {
        const setG = (v) => {
          bevelGammaDeg = Math.max(18, Math.min(45, parseFloat(v)));
          sG.value = String(bevelGammaDeg);
          rG.textContent = bevelGammaDeg.toFixed(1);
        };
        sG.addEventListener('input', (e) => setG(e.target.value));
        sG.addEventListener('change', (e) => setG(e.target.value));
      }
      return true;
    }

    if (part.id === 'bevel3D') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="seg-group" role="group" aria-label="Assembly layout">
            <button type="button" class="seg-btn ${!exploded3D ? 'active' : ''}" data-bexp="0">Assembled</button>
            <button type="button" class="seg-btn ${exploded3D ? 'active' : ''}" data-bexp="1">Exploded</button>
          </div>
        </div>
        <span class="hint-chip">Drag to orbit 3D solid</span>
      `;
      bindPresetButtons(bar, part, refreshView);
      bar.querySelectorAll('[data-bexp]').forEach((b) => {
        b.addEventListener('click', () => {
          exploded3D = b.dataset.bexp === '1';
          renderBevelContextBar(part, bar, refreshView);
        });
      });
      return true;
    }

    return false;
  }

  // ===========================================================================
  // 3. SHARED 2D DRAWING PRIMITIVES & COLLISION-FREE LABEL PLACER
  // ===========================================================================
  let placedPills = [];

  function resetLabelLayout() {
    placedPills = [];
  }

  function pillCollides(rx, ry, w, h, pad = 3) {
    for (let i = 0; i < placedPills.length; i++) {
      const p = placedPills[i];
      if (rx < p.x + p.w + pad && rx + w + pad > p.x && ry < p.y + p.h + pad && ry + h + pad > p.y) return true;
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
    const w = Math.min(viewW - 14, tw + padX * 2);

    const minX = 6, maxX = Math.max(6, viewW - w - 6);
    const minY = 6, maxY = Math.max(6, viewH - h - 6);

    let baseX = sx - w / 2;
    if (align === 'left') baseX = sx;
    if (align === 'right') baseX = sx - w;
    let baseY = sy - h / 2;

    baseX = Math.max(minX, Math.min(maxX, baseX));
    baseY = Math.max(minY, Math.min(maxY, baseY));
    let rx = baseX, ry = baseY;

    if (pillCollides(rx, ry, w, h, 3)) {
      const stepY = h + 5;
      const stepX = Math.max(24, Math.round(w * 0.42));
      let best = null, bestD2 = Infinity;
      const trySlot = (cx, cy) => {
        const tx = Math.max(minX, Math.min(maxX, cx));
        const ty = Math.max(minY, Math.min(maxY, cy));
        if (!pillCollides(tx, ty, w, h, 3)) {
          const d2 = (tx - baseX) * (tx - baseX) + (ty - baseY) * (ty - baseY);
          if (d2 < bestD2) { bestD2 = d2; best = { x: tx, y: ty }; }
        }
      };
      for (let ring = 1; ring <= 8 && !best; ring++) {
        for (let dy = -ring; dy <= ring; dy++) {
          for (let dx = -ring; dx <= ring; dx++) {
            if (Math.abs(dx) !== ring && Math.abs(dy) !== ring) continue;
            trySlot(baseX + dx * stepX, baseY + dy * stepY);
          }
        }
      }
      if (best) { rx = best.x; ry = best.y; }
    }

    placedPills.push({ x: rx, y: ry, w, h, text });

    if (anchor && Number.isFinite(anchor.x) && Number.isFinite(anchor.y)) {
      const cx = Math.max(rx, Math.min(rx + w, anchor.x));
      const cy = Math.max(ry, Math.min(ry + h, anchor.y));
      if (Math.hypot(cx - anchor.x, cy - anchor.y) > 4) {
        ctx.beginPath();
        ctx.moveTo(anchor.x, anchor.y);
        ctx.lineTo(cx, cy);
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 1.05;
        ctx.stroke();
      }
    }

    ctx.fillStyle = fillBg;
    ctx.fillRect(rx, ry, w, h);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(rx, ry, w, h);

    ctx.fillStyle = borderColor === COL.ink ? COL.ink : borderColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, rx + w / 2, ry + h / 2 + 0.5);
    ctx.restore();
  }

  function drawDot(ctx, x, y, col, r = 4) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.restore();
  }

  function drawArrowHead(ctx, x, y, ang, col, sz = 8) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-sz, -sz * 0.44);
    ctx.lineTo(-sz * 0.72, 0);
    ctx.lineTo(-sz, sz * 0.44);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.restore();
  }

  function drawVector(ctx, x1, y1, x2, y2, col, lw = 2.0, both = false, dashed = false) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 2) return;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.beginPath();
    if (dashed) ctx.setLineDash([5, 3.5]);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.stroke();
    ctx.setLineDash([]);
    const head = Math.min(dist * 0.45, 7 + lw);
    drawArrowHead(ctx, x2, y2, ang, col, head);
    if (both) drawArrowHead(ctx, x1, y1, ang + Math.PI, col, head);
    ctx.restore();
  }

  function drawRightAngleMark(ctx, vx, vy, u1x, u1y, u2x, u2y, sz = 9, col = COL.ink) {
    const m1 = Math.hypot(u1x, u1y) || 1;
    const m2 = Math.hypot(u2x, u2y) || 1;
    const ax = (u1x / m1) * sz, ay = (u1y / m1) * sz;
    const bx = (u2x / m2) * sz, by = (u2y / m2) * sz;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(vx + ax, vy + ay);
    ctx.lineTo(vx + ax + bx, vy + ay + by);
    ctx.lineTo(vx + bx, vy + by);
    ctx.stroke();
    ctx.restore();
  }

  // ===========================================================================
  // 4. 2D BEVEL GEAR RENDERER (SOLID AXIAL CUTAWAY, TREDGOLD & TOOTH TAPER)
  // ===========================================================================
  const DEPTH_IDS = ['addendum', 'dedendum', 'wholeDepth', 'workingDepth', 'faceWidth', 'meanModule'];
  const TREDGOLD_IDS = ['backConeRadius', 'virtualTeeth'];

  function renderTredgold2D(part) {
    const isNarrow = viewW < 460;
    const gamma = Math.atan(0.5);
    const cg = Math.cos(gamma), sg = Math.sin(gamma);

    const ao = 100, fw = 32, ai = ao - fw, ha = 5.4, hf = 6.8;
    const rv = ao * Math.tan(gamma);
    const vX = ao / cg;

    // Fit entire cone + apex + back-cone vertex + unfolded arc inside viewport
    const minX = -8, maxX = vX + 18;
    const minY = -(ao * sg + ha * cg + rv * 0.42);
    const maxY = ao * sg + ha * cg + 16;

    const padL = isNarrow ? 28 : 54, padR = isNarrow ? 34 : 74;
    const padT = isNarrow ? 28 : 40, padB = isNarrow ? 30 : 40;
    const sc = Math.min((viewW - padL - padR) / (maxX - minX), (viewH - padT - padB) / (maxY - minY));
    const ox = padL + ((viewW - padL - padR) - (maxX - minX) * sc) * 0.5 - minX * sc;
    const oy = padT + ((viewH - padT - padB) - (maxY - minY) * sc) * 0.5 - minY * sc;
    const w2s = (x, y) => ({ x: ox + x * sc, y: oy + y * sc });

    const conePt = (dist, dh, side) => {
      const k = dist / ao;
      const s = dist * cg - (dh * k) * sg;
      const r = dist * sg + (dh * k) * cg;
      return w2s(s, side * r);
    };

    const O = w2s(0, 0);
    const V = w2s(vX, 0);
    const pOut = conePt(ao, 0, -1);
    const pBot = conePt(ao, 0,  1);
    const pHubOut = ao * cg + hf * sg;
    const pHubIn  = ai * cg + hf * (ai / ao) * sg;
    const rShaft = 9;

    ctx2d.save();
    // Solid bevel pinion body + hub
    const bTopIn  = conePt(ai, -hf, -1), bTopOut = conePt(ao, -hf, -1);
    const bBotOut = conePt(ao, -hf,  1), bBotIn  = conePt(ai, -hf,  1);
    const hTopBack = w2s(pHubOut + 12, -16), hBotBack = w2s(pHubOut + 12, 16);
    const hTopStep = w2s(pHubOut, -16), hBotStep = w2s(pHubOut, 16);

    ctx2d.fillStyle = '#EDF3FC';
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.moveTo(bTopIn.x, bTopIn.y);
    ctx2d.lineTo(bTopOut.x, bTopOut.y);
    ctx2d.lineTo(hTopStep.x, hTopStep.y);
    ctx2d.lineTo(hTopBack.x, hTopBack.y);
    ctx2d.lineTo(hBotBack.x, hBotBack.y);
    ctx2d.lineTo(hBotStep.x, hBotStep.y);
    ctx2d.lineTo(bBotOut.x, bBotOut.y);
    ctx2d.lineTo(bBotIn.x, bBotIn.y);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    // Top & bottom tooth bands (strictly perpendicular back/front cones)
    for (const side of [-1, 1]) {
      const t1 = conePt(ai, -hf, side), t2 = conePt(ai, ha, side);
      const t3 = conePt(ao, ha, side),  t4 = conePt(ao, -hf, side);
      ctx2d.fillStyle = '#DCE9FB';
      ctx2d.strokeStyle = COL.blue;
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(t1.x, t1.y); ctx2d.lineTo(t2.x, t2.y);
      ctx2d.lineTo(t3.x, t3.y); ctx2d.lineTo(t4.x, t4.y);
      ctx2d.closePath();
      ctx2d.fill(); ctx2d.stroke();
    }

    // Central shaft
    const sh1 = w2s(pHubIn - 6, -rShaft), sh2 = w2s(vX + 12, -rShaft);
    const sh3 = w2s(vX + 12, rShaft),     sh4 = w2s(pHubIn - 6, rShaft);
    ctx2d.fillStyle = '#F7F7F9';
    ctx2d.strokeStyle = COL.gray600;
    ctx2d.lineWidth = 1.25;
    ctx2d.beginPath();
    ctx2d.moveTo(sh1.x, sh1.y); ctx2d.lineTo(sh2.x, sh2.y);
    ctx2d.lineTo(sh3.x, sh3.y); ctx2d.lineTo(sh4.x, sh4.y);
    ctx2d.closePath();
    ctx2d.fill(); ctx2d.stroke();

    // Shaded Tredgold right triangle (O -> pOut -> V)
    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.10)';
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pOut.x, pOut.y); ctx2d.lineTo(V.x, V.y);
    ctx2d.closePath();
    ctx2d.fill();

    // Shaft centerline
    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.2;
    ctx2d.setLineDash([7, 4, 2, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(O.x - 14, O.y); ctx2d.lineTo(V.x + 18, O.y);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Pitch cone lines from apex O
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.4;
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pOut.x, pOut.y);
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pBot.x, pBot.y);
    ctx2d.stroke();

    // Back-cone radius rv vector & unfolded Tredgold virtual spur gear arc
    drawVector(ctx2d, V.x, V.y, pOut.x, pOut.y, COL.emerald, 2.5, true);

    const rvPx = rv * sc;
    const aBack = Math.atan2(pOut.y - V.y, pOut.x - V.x);
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 2.0;
    ctx2d.setLineDash([5, 3]);
    ctx2d.beginPath();
    ctx2d.arc(V.x, V.y, rvPx, aBack - 0.56, aBack + 0.44);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Unfolded virtual spur tooth profiles along arc of radius rv
    for (let k = -2; k <= 2; k++) {
      const aC = aBack + k * 0.21;
      const rIn = rvPx - hf * sc * 0.85, rOut = rvPx + ha * sc * 0.85;
      const dB = 0.055, dT = 0.030;
      ctx2d.fillStyle = 'rgba(15, 118, 110, 0.18)';
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 1.35;
      ctx2d.beginPath();
      ctx2d.moveTo(V.x + rIn * Math.cos(aC - dB),  V.y + rIn * Math.sin(aC - dB));
      ctx2d.lineTo(V.x + rOut * Math.cos(aC - dT), V.y + rOut * Math.sin(aC - dT));
      ctx2d.lineTo(V.x + rOut * Math.cos(aC + dT), V.y + rOut * Math.sin(aC + dT));
      ctx2d.lineTo(V.x + rIn * Math.cos(aC + dB),  V.y + rIn * Math.sin(aC + dB));
      ctx2d.closePath();
      ctx2d.fill(); ctx2d.stroke();
    }
    ctx2d.restore();

    drawRightAngleMark(ctx2d, pOut.x, pOut.y, O.x - pOut.x, O.y - pOut.y, V.x - pOut.x, V.y - pOut.y, 10, COL.ink);
    drawDot(ctx2d, O.x, O.y, COL.ink, 4.2);
    drawDot(ctx2d, V.x, V.y, COL.emerald, 4.6);
    drawDot(ctx2d, pOut.x, pOut.y, COL.blue, 4.2);

    drawLabelPill(ctx2d, O.x, O.y + 22, 'O \u00B7 Apex', COL.ink, 'center', '#FFFFFF', O);
    drawLabelPill(ctx2d, V.x, V.y + 24, 'Back-Cone Vertex', COL.emerald, 'center', COL.emeraldTint, V);
    drawLabelPill(ctx2d, (V.x + pOut.x) * 0.5 + 12, (V.y + pOut.y) * 0.5 - 8, 'rv = d / (2 cos \u03B3)', COL.emerald, 'left', COL.emeraldTint);
    drawLabelPill(ctx2d, pOut.x - 14, pOut.y - 26, part.id === 'virtualTeeth' ? 'Tv = T / cos \u03B3' : 'Tredgold Virtual Spur Teeth', COL.blue, 'right', COL.blueTint, pOut);
  }

  function renderToothTaper2D(part) {
    const isNarrow = viewW < 460;
    const gamma = 0.44;
    const cg = Math.cos(gamma), sg = Math.sin(gamma);

    const ao = 100, fw = 36, ai = ao - fw, am = ao - fw * 0.5;
    const ha = 8.5, hf = ha * 1.25;

    const minX = -6, maxX = ao * cg + hf * sg + 26;
    const minY = -(ao * sg + ha * cg + 14), maxY = 14;
    const padL = isNarrow ? 26 : 56, padR = isNarrow ? 44 : 90;
    const padT = isNarrow ? 28 : 42, padB = isNarrow ? 34 : 44;
    const sc = Math.min((viewW - padL - padR) / (maxX - minX), (viewH - padT - padB) / (maxY - minY));
    const ox = padL + ((viewW - padL - padR) - (maxX - minX) * sc) * 0.5 - minX * sc;
    const oy = padT + ((viewH - padT - padB) - (maxY - minY) * sc) * 0.5 - minY * sc;
    const w2s = (x, y) => ({ x: ox + x * sc, y: oy + y * sc });

    const ptCone = (s, dh) => {
      const k = s / ao;
      return w2s(s * cg - (dh * k) * sg, -(s * sg + (dh * k) * cg));
    };

    const O = w2s(0, 0);
    const pPitchIn  = ptCone(ai, 0);
    const pPitchMid = ptCone(am, 0);
    const pPitchOut = ptCone(ao, 0);
    const pTipIn    = ptCone(ai, ha);
    const pTipOut   = ptCone(ao, ha);
    const pRootIn   = ptCone(ai, -hf);
    const pRootOut  = ptCone(ao, -hf);
    const pWorkIn   = ptCone(ai, -ha);
    const pWorkOut  = ptCone(ao, -ha);
    const pAxisIn   = w2s(ai * cg + hf * (ai / ao) * sg, 0);
    const pAxisOut  = w2s(ao * cg + hf * sg, 0);

    ctx2d.save();
    // Solid gear body below root cone down to shaft centerline
    ctx2d.fillStyle = '#F3F5FA';
    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.25;
    ctx2d.beginPath();
    ctx2d.moveTo(pAxisIn.x, pAxisIn.y);
    ctx2d.lineTo(pRootIn.x, pRootIn.y);
    ctx2d.lineTo(pRootOut.x, pRootOut.y);
    ctx2d.lineTo(pAxisOut.x, pAxisOut.y);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    // Tapered bevel tooth frustum (strictly 90 deg back & front cones)
    ctx2d.fillStyle = '#DCE9FB';
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.7;
    ctx2d.beginPath();
    ctx2d.moveTo(pRootIn.x, pRootIn.y);
    ctx2d.lineTo(pTipIn.x, pTipIn.y);
    ctx2d.lineTo(pTipOut.x, pTipOut.y);
    ctx2d.lineTo(pRootOut.x, pRootOut.y);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    // Shaft axis + pitch cone + cone extensions to apex O
    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.2;
    ctx2d.setLineDash([7, 4, 2, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(O.x - 10, O.y); ctx2d.lineTo(pAxisOut.x + 18, O.y);
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.6;
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pPitchOut.x + 10 * cg, pPitchOut.y - 10 * sg);
    ctx2d.stroke();

    // Faint tip & root cone projection rays back to apex O
    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.25)';
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pTipIn.x, pTipIn.y);
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pRootIn.x, pRootIn.y);
    ctx2d.stroke();

    // Working depth reference line
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 1.3;
    ctx2d.beginPath();
    ctx2d.moveTo(pWorkIn.x, pWorkIn.y); ctx2d.lineTo(pWorkOut.x, pWorkOut.y);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.restore();

    drawRightAngleMark(ctx2d, pPitchOut.x, pPitchOut.y, -cg, sg, -sg, -cg, 9, COL.ink);
    drawDot(ctx2d, O.x, O.y, COL.ink, 4.2);
    drawDot(ctx2d, pPitchMid.x, pPitchMid.y, COL.violet, 4.4);
    drawDot(ctx2d, pPitchOut.x, pPitchOut.y, COL.blue, 4.2);

    const offX = 14 * cg, offY = -14 * sg;
    if (part.id === 'addendum') {
      drawVector(ctx2d, pPitchOut.x + offX, pPitchOut.y + offY, pTipOut.x + offX, pTipOut.y + offY, COL.blue, 2.4, true);
      drawLabelPill(ctx2d, pTipOut.x + 24, pTipOut.y - 6, 'ha = m = 1/Pd', COL.blue, 'left', COL.blueTint, pTipOut);
    } else if (part.id === 'dedendum') {
      drawVector(ctx2d, pPitchOut.x + offX, pPitchOut.y + offY, pRootOut.x + offX, pRootOut.y + offY, COL.orange, 2.4, true);
      drawLabelPill(ctx2d, pRootOut.x + 24, pRootOut.y + 8, formulaStd === '14_5' ? 'hf = 1.157m' : 'hf = 1.25m', COL.orange, 'left', COL.orangeTint, pRootOut);
    } else if (part.id === 'workingDepth') {
      drawVector(ctx2d, pWorkOut.x + offX, pWorkOut.y + offY, pTipOut.x + offX, pTipOut.y + offY, COL.emerald, 2.4, true);
      drawLabelPill(ctx2d, pPitchOut.x + 26, pPitchOut.y, 'hw = 2 ha = 2m', COL.emerald, 'left', COL.emeraldTint, pPitchOut);
    } else if (part.id === 'lewisBendingStrength') {
      drawVector(ctx2d, pRootOut.x + offX, pRootOut.y + offY, pTipOut.x + offX, pTipOut.y + offY, COL.amber, 2.4, true);
      drawLabelPill(ctx2d, pPitchOut.x + 24, pPitchOut.y, 'Taper Factor (Ao \u2212 F)/Ao', COL.amber, 'left', COL.amberTint, pPitchMid);
    } else {
      drawVector(ctx2d, pRootOut.x + offX, pRootOut.y + offY, pTipOut.x + offX, pTipOut.y + offY, COL.ink, 2.3, true);
      drawLabelPill(ctx2d, pPitchOut.x + 26, pPitchOut.y - 4, 'h = ha + hf', COL.ink, 'left', '#FFFFFF', pPitchOut);
    }

    drawVector(ctx2d, pTipIn.x - 10 * sg, pTipIn.y - 10 * cg, pTipOut.x - 10 * sg, pTipOut.y - 10 * cg, COL.amber, 2.3, true);
    drawLabelPill(ctx2d, (pTipIn.x + pTipOut.x) * 0.5 - 12, (pTipIn.y + pTipOut.y) * 0.5 - 24, 'F \u2264 Ao / 3', COL.amber, 'center', COL.amberTint);

    drawLabelPill(ctx2d, O.x, O.y + 20, 'O \u00B7 Cone Apex', COL.ink, 'center', '#FFFFFF', O);
    drawLabelPill(ctx2d, pPitchMid.x, pAxisIn.y + 20, 'Am = Ao \u2212 F/2 \u00B7 mm', COL.violet, 'center', COL.violetTint, pPitchMid);
  }

  function renderBevel2D(part) {
    resetLabelLayout();
    const id = part ? part.id : null;

    if (TREDGOLD_IDS.includes(id)) {
      renderTredgold2D(part);
      return;
    }
    if (DEPTH_IDS.includes(id) || id === 'lewisBendingStrength') {
      renderToothTaper2D(part);
      return;
    }

    const isNarrow = viewW < 460;
    const sigmaDeg = id === 'pitchConeAngle' || id === 'shaftAngle' ? bevelShaftDeg : 90;
    const sigmaRad = (sigmaDeg * Math.PI) / 180;
    const ratio = 2.0;
    const gamma1 = Math.atan2(Math.sin(sigmaRad), ratio + Math.cos(sigmaRad));
    const gamma2 = sigmaRad - gamma1;

    // World coordinates centered at common cone apex (0, 0)
    const ao = 100.0;
    const fw = 32.0;
    const ai = ao - fw;
    const am = ao - fw * 0.5;
    const ha = 4.8;
    const hf = 6.0;
    const rShaftP = 8.5;
    const rShaftG = 10.5;
    const hubExt = 24.0;

    const uP = { x: 1, y: 0 };
    const uG = { x: Math.cos(sigmaRad), y: -Math.sin(sigmaRad) };
    const pTop = { x: 0, y: -1 };
    const pBot = { x: 0, y: 1 };
    const gRight = { x: Math.sin(sigmaRad), y: Math.cos(sigmaRad) };
    const gLeft  = { x: -Math.sin(sigmaRad), y: -Math.cos(sigmaRad) };

    const ptW = (uAx, uPerp, s, r) => ({
      x: s * uAx.x + r * uPerp.x,
      y: s * uAx.y + r * uPerp.y,
    });

    // Exact perpendicular back-cone & front-cone coordinates:
    // +dh (addendum outward) moves -dh*sin(gamma) axially toward apex, +dh*cos(gamma) radially
    const conePtW = (uAx, uPerp, gam, dist, dh) => {
      const k = dist / ao;
      const sg = Math.sin(gam), cg = Math.cos(gam);
      const s = dist * cg - (dh * k) * sg;
      const r = dist * sg + (dh * k) * cg;
      return ptW(uAx, uPerp, s, r);
    };

    // Compute exact bounding box of whole assembly (pinion + gear + hubs + shafts + apex)
    const bbPts = [{ x: 0, y: 0 }];
    const addGearBB = (uAx, uP1, uP2, gam, rSh) => {
      for (const up of [uP1, uP2]) {
        bbPts.push(conePtW(uAx, up, gam, ao, ha));
        bbPts.push(conePtW(uAx, up, gam, ao, -hf));
        bbPts.push(conePtW(uAx, up, gam, ai, ha));
        bbPts.push(conePtW(uAx, up, gam, ai, -hf));
      }
      const sEnd = ao * Math.cos(gam) + hubExt + 10;
      bbPts.push(ptW(uAx, uP1, sEnd, rSh + 6));
      bbPts.push(ptW(uAx, uP2, sEnd, rSh + 6));
    };
    addGearBB(uP, pTop, pBot, gamma1, rShaftP);
    addGearBB(uG, gRight, gLeft, gamma2, rShaftG);

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of bbPts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }

    const padL = isNarrow ? 28 : 74;
    const padR = isNarrow ? 34 : 96;
    const padT = isNarrow ? 36 : 52;
    const padB = isNarrow ? 32 : 48;
    const sc = Math.min((viewW - padL - padR) / (maxX - minX), (viewH - padT - padB) / (maxY - minY));
    const ox = padL + ((viewW - padL - padR) - (maxX - minX) * sc) * 0.5 - minX * sc;
    const oy = padT + ((viewH - padT - padB) - (maxY - minY) * sc) * 0.5 - minY * sc;
    const w2s = (p) => ({ x: ox + p.x * sc, y: oy + p.y * sc });

    // Draw a complete solid bevel gear in orthographic axial cutaway + animated front tooth lines
    const drawSolidBevel2D = (uAx, uP1, uP2, gam, rSh, zCount, phaseShift, bodyFill, toothFill, strokeCol, drawMeshTooth) => {
      const sg = Math.sin(gam), cg = Math.cos(gam);
      const sBack = ao * cg + hf * sg;
      const sFront = ai * cg + hf * (ai / ao) * sg;
      const rHubBoss = Math.min(ao * sg * 0.58, rSh + 12);

      // 1. Connected solid gear body & stepped rear hub boss (eliminates floating slivers)
      const bodyVerts = [
        conePtW(uAx, uP1, gam, ai, -hf),
        conePtW(uAx, uP1, gam, ao, -hf),
        ptW(uAx, uP1, sBack, rHubBoss),
        ptW(uAx, uP1, sBack + 13, rHubBoss),
        ptW(uAx, uP2, sBack + 13, rHubBoss),
        ptW(uAx, uP2, sBack, rHubBoss),
        conePtW(uAx, uP2, gam, ao, -hf),
        conePtW(uAx, uP2, gam, ai, -hf),
      ].map(w2s);

      ctx2d.save();
      ctx2d.fillStyle = bodyFill;
      ctx2d.strokeStyle = strokeCol;
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(bodyVerts[0].x, bodyVerts[0].y);
      for (let i = 1; i < bodyVerts.length; i++) ctx2d.lineTo(bodyVerts[i].x, bodyVerts[i].y);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();

      // 2. Animated projected straight bevel tooth lines across visible conical face
      const nVis = Math.max(4, Math.round(zCount / 2));
      ctx2d.strokeStyle = strokeCol;
      ctx2d.lineWidth = 0.85;
      ctx2d.globalAlpha = 0.34;
      for (let k = 0; k < nVis; k++) {
        const phi = ((k + phaseShift) / nVis) * Math.PI - Math.PI * 0.5;
        const proj = Math.sin(phi);
        const rInP = ai * sg * proj;
        const rOutP = ao * sg * proj;
        const pA = w2s(ptW(uAx, uP1, ai * cg, rInP));
        const pB = w2s(ptW(uAx, uP1, ao * cg, rOutP));
        ctx2d.beginPath();
        ctx2d.moveTo(pA.x, pA.y);
        ctx2d.lineTo(pB.x, pB.y);
        ctx2d.stroke();
      }
      ctx2d.globalAlpha = 1.0;

      // 3. Upper (meshing) and lower (outer) cutaway tooth profiles with perpendicular back/front cones
      const sides = drawMeshTooth ? [uP1, uP2] : [uP2];
      for (const up of sides) {
        const tVerts = [
          conePtW(uAx, up, gam, ai, -hf),
          conePtW(uAx, up, gam, ai,  ha),
          conePtW(uAx, up, gam, ao,  ha),
          conePtW(uAx, up, gam, ao, -hf),
        ].map(w2s);
        ctx2d.fillStyle = toothFill;
        ctx2d.strokeStyle = strokeCol;
        ctx2d.lineWidth = 1.6;
        ctx2d.beginPath();
        ctx2d.moveTo(tVerts[0].x, tVerts[0].y);
        ctx2d.lineTo(tVerts[1].x, tVerts[1].y);
        ctx2d.lineTo(tVerts[2].x, tVerts[2].y);
        ctx2d.lineTo(tVerts[3].x, tVerts[3].y);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.stroke();
      }
      // On gear meshing side, draw faint dashed mating tooth addendum so clearance gap is clearly visible
      if (!drawMeshTooth) {
        const mVerts = [
          conePtW(uAx, uP1, gam, ai, -hf),
          conePtW(uAx, uP1, gam, ai,  ha),
          conePtW(uAx, uP1, gam, ao,  ha),
          conePtW(uAx, uP1, gam, ao, -hf),
        ].map(w2s);
        ctx2d.strokeStyle = strokeCol;
        ctx2d.lineWidth = 1.1;
        ctx2d.setLineDash([4, 3]);
        ctx2d.beginPath();
        ctx2d.moveTo(mVerts[1].x, mVerts[1].y);
        ctx2d.lineTo(mVerts[2].x, mVerts[2].y);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
      }

      // 4. Shaft passing cleanly through central bore
      const shVerts = [
        ptW(uAx, uP1, sFront - 3, rSh),
        ptW(uAx, uP1, sBack + hubExt, rSh),
        ptW(uAx, uP2, sBack + hubExt, rSh),
        ptW(uAx, uP2, sFront - 3, rSh),
      ].map(w2s);
      ctx2d.fillStyle = '#F7F7F9';
      ctx2d.strokeStyle = COL.gray600;
      ctx2d.lineWidth = 1.25;
      ctx2d.beginPath();
      ctx2d.moveTo(shVerts[0].x, shVerts[0].y);
      for (let i = 1; i < 4; i++) ctx2d.lineTo(shVerts[i].x, shVerts[i].y);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.restore();
    };

    const phaseTurns = (animPhase % 360) / 360;
    const gearShift = (phaseTurns * 1.0) % 1.0;
    const pinionShift = (1.0 - ((phaseTurns * 2.0) % 1.0)) % 1.0;

    // Draw Gear first, then Pinion so Pinion's solid meshing tooth sits cleanly in Gear's root space
    drawSolidBevel2D(uG, gRight, gLeft, gamma2, rShaftG, 32, gearShift, '#EBF7F5', '#D2EFE9', COL.emerald, false);
    drawSolidBevel2D(uP, pTop, pBot, gamma1, rShaftP, 16, pinionShift, '#EDF3FC', '#D6E6FB', COL.blue, true);

    const O = w2s({ x: 0, y: 0 });
    const pContactOut = w2s(conePtW(uP, pTop, gamma1, ao, 0));
    const pContactMid = w2s(conePtW(uP, pTop, gamma1, am, 0));
    const pPinBotOut  = w2s(conePtW(uP, pBot, gamma1, ao, 0));
    const pGearOutL   = w2s(conePtW(uG, gLeft, gamma2, ao, 0));
    const pPinTipOut  = w2s(conePtW(uP, pTop, gamma1, ao, ha));
    const pPinRootOut = w2s(conePtW(uP, pTop, gamma1, ao, -hf));

    // Shaft centerlines & pitch cone rays from common apex O
    const axPEnd = w2s(ptW(uP, pTop, ao * Math.cos(gamma1) + hubExt + 10, 0));
    const axGEnd = w2s(ptW(uG, gRight, ao * Math.cos(gamma2) + hubExt + 10, 0));
    ctx2d.save();
    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.25;
    ctx2d.setLineDash([7, 4, 2, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(O.x - 16, O.y); ctx2d.lineTo(axPEnd.x, axPEnd.y);
    ctx2d.moveTo(O.x - 14 * uG.x, O.y - 14 * uG.y); ctx2d.lineTo(axGEnd.x, axGEnd.y);
    ctx2d.stroke();

    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.65;
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pContactOut.x, pContactOut.y);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.35)';
    ctx2d.lineWidth = 1.1;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pPinBotOut.x, pPinBotOut.y);
    ctx2d.moveTo(O.x, O.y); ctx2d.lineTo(pGearOutL.x, pGearOutL.y);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Pitch cone angle sector arcs (gamma1 & gamma2)
    const rArc1 = Math.min(46, ai * sc * 0.62);
    const rArc2 = Math.min(58, ai * sc * 0.78);
    ctx2d.fillStyle = 'rgba(29, 78, 216, 0.16)';
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.arc(O.x, O.y, rArc1, 0, -gamma1, true); ctx2d.closePath();
    ctx2d.fill(); ctx2d.strokeStyle = COL.blue; ctx2d.lineWidth = 1.6; ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.16)';
    ctx2d.beginPath();
    ctx2d.moveTo(O.x, O.y); ctx2d.arc(O.x, O.y, rArc2, -gamma1, -sigmaRad, true); ctx2d.closePath();
    ctx2d.fill(); ctx2d.strokeStyle = COL.emerald; ctx2d.lineWidth = 1.6; ctx2d.stroke();
    ctx2d.restore();

    drawDot(ctx2d, O.x, O.y, COL.ink, 4.6);
    drawDot(ctx2d, pContactOut.x, pContactOut.y, COL.ink, 3.8);

    const g1Deg = (gamma1 * 180) / Math.PI;
    const g2Deg = (gamma2 * 180) / Math.PI;

    // Context-specific highlighted dimensions
    if (id === 'coneDistance' || id === 'meanConeDistance') {
      drawVector(ctx2d, O.x, O.y, pContactOut.x, pContactOut.y, COL.emerald, 2.6, true);
      if (id === 'meanConeDistance') {
        drawDot(ctx2d, pContactMid.x, pContactMid.y, COL.violet, 4.8);
        drawLabelPill(ctx2d, pContactMid.x + 12, pContactMid.y - 26, 'Am = Ao \u2212 F/2', COL.violet, 'left', COL.violetTint, pContactMid);
      }
      drawLabelPill(ctx2d, pContactOut.x + 12, pContactOut.y - 12, 'Ao \u00B7 Cone Distance', COL.emerald, 'left', COL.emeraldTint, pContactOut);
    } else if (id === 'pitchDia' || id === 'meanPitchDia' || id === 'outsideDia') {
      const xDim = axPEnd.x + 8;
      if (id === 'outsideDia') {
        const pCrownBot = w2s(conePtW(uP, pBot, gamma1, ao, ha));
        drawVector(ctx2d, xDim, pPinTipOut.y, xDim, pCrownBot.y, COL.orange, 2.3, true);
        drawLabelPill(ctx2d, xDim + 8, O.y, 'da = d + 2ha cos \u03B3', COL.orange, 'left', COL.orangeTint);
      } else if (id === 'meanPitchDia') {
        const pMidBot = w2s(conePtW(uP, pBot, gamma1, am, 0));
        drawVector(ctx2d, pContactMid.x, pContactMid.y, pMidBot.x, pMidBot.y, COL.emerald, 2.3, true);
        drawLabelPill(ctx2d, pContactMid.x + 12, O.y + 18, 'dm = d \u2212 F sin \u03B3', COL.emerald, 'left', COL.emeraldTint, pContactMid);
      } else {
        drawVector(ctx2d, xDim, pContactOut.y, xDim, pPinBotOut.y, COL.blue, 2.3, true);
        drawLabelPill(ctx2d, xDim + 8, O.y, 'd\u2081 \u00B7 Outer Pitch Dia.', COL.blue, 'left', COL.blueTint);
      }
    } else if (id === 'crownBacking') {
      const yDim = pPinBotOut.y + 22;
      drawVector(ctx2d, O.x, yDim, pPinTipOut.x, yDim, COL.violet, 2.4, true);
      drawDot(ctx2d, pPinTipOut.x, pPinTipOut.y, COL.violet, 4.4);
      drawLabelPill(ctx2d, (O.x + pPinTipOut.x) * 0.5, yDim + 18, 'Xo = Ao cos \u03B3 \u2212 ha sin \u03B3', COL.violet, 'center', COL.violetTint);
    } else if (id === 'faceAngle' || id === 'rootAngle') {
      const targetPt = id === 'faceAngle' ? pPinTipOut : pPinRootOut;
      drawVector(ctx2d, O.x, O.y, targetPt.x, targetPt.y, COL.orange, 2.3);
      drawLabelPill(ctx2d, targetPt.x + 12, targetPt.y - 12, id === 'faceAngle' ? '\u03B3o = \u03B3 + \u03B1a' : '\u03B3r = \u03B3 \u2212 \u03B1f', COL.orange, 'left', COL.orangeTint, targetPt);
    }

    drawLabelPill(ctx2d, O.x - 14, O.y + 20, 'O \u00B7 Apex', COL.ink, 'right', '#FFFFFF', O);
    drawLabelPill(ctx2d, O.x + rArc1 + 14, O.y - 14, `\u03B3\u2081 = ${g1Deg.toFixed(1)}\u00B0`, COL.blue, 'left', COL.blueTint);
    drawLabelPill(ctx2d, O.x + 16, O.y - rArc2 - 14, `\u03B3\u2082 = ${g2Deg.toFixed(1)}\u00B0`, COL.emerald, 'left', COL.emeraldTint);
    if (id === 'shaftAngle' || !id) {
      drawLabelPill(ctx2d, viewW * 0.5, isNarrow ? 16 : 20, `\u03A3 = ${sigmaDeg}\u00B0 \u00B7 Straight Bevel Mesh (T\u2081=16, T\u2082=32)`, COL.violet, 'center', COL.violetTint);
    }
  }

  // ===========================================================================
  // 5. 3D ORTHOGRAPHIC PROJECTION & WATERTIGHT 2-MANIFOLD BEVEL SOLIDS
  // ===========================================================================
  function vNorm(v) {
    const m = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / m, y: v.y / m, z: v.z / m };
  }

  function vCross(a, b) {
    return {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x,
    };
  }

  function vDot(a, b) {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }

  function computeSignedVolume(faces) {
    let vol = 0;
    for (let i = 0; i < faces.length; i++) {
      const vs = faces[i].verts;
      for (let k = 1; k < vs.length - 1; k++) {
        vol += vDot(vs[0], vCross(vs[k], vs[k + 1]));
      }
    }
    return vol / 6;
  }

  function rotateOrtho(p, yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = p.x * cy - p.z * sy;
    const z1 = p.x * sy + p.z * cy;
    const y2 = p.y * cp - z1 * sp;
    const z2 = p.y * sp + z1 * cp;
    return { x: x1, y: y2, z: z2 };
  }

  function getOrthoScale() {
    return Math.min(viewW, viewH) / 290;
  }

  function projectOrtho(p) {
    const r = rotateOrtho(p, yaw3D, pitch3D);
    const sc = getOrthoScale();
    return { x: viewW / 2 + r.x * sc, y: viewH / 2 - r.y * sc + 8, z: r.z };
  }

  let totalOpenEdges = 0;
  let totalNonManifold = 0;

  function attachMeshEdges(faces, creaseCos = 0.86) {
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
        totalOpenEdges++;
        faces[lst[0].fi].creases[lst[0].e] = true;
      } else {
        totalNonManifold++;
      }
    });
    return faces;
  }

  function concatMeshes(a, b) {
    const offset = a.length;
    const shifted = b.map((f) => ({
      ...f,
      adj: f.adj.map((idx) => (idx >= 0 ? idx + offset : -1)),
    }));
    return a.concat(shifted);
  }

  function buildBevelGearMesh3D(z, gammaRad, ao, faceW, ha, hf, rBore, tintRgb) {
    const faces = [];
    const sg = Math.sin(gammaRad);
    const cg = Math.cos(gammaRad);
    const ai = ao - faceW;
    const scaleIn = ai / ao;

    const addPoly = (verts) => {
      const e1 = { x: verts[1].x - verts[0].x, y: verts[1].y - verts[0].y, z: verts[1].z - verts[0].z };
      const e2 = { x: verts[2].x - verts[0].x, y: verts[2].y - verts[0].y, z: verts[2].z - verts[0].z };
      faces.push({ verts, normal: vNorm(vCross(e1, e2)), tintRgb });
    };

    const ringPt = (sScale, deltaH, theta) => {
      const s = ao * sScale;
      const dh = deltaH * sScale;
      const r = Math.max(rBore + 1.5, s * sg + dh * cg);
      const y = s * cg - dh * sg;
      return { x: r * Math.cos(theta), y, z: r * Math.sin(theta) };
    };

    const borePt = (sScale, theta) => {
      const y = sScale < 1.0 ? (ai * cg + hf * scaleIn * sg) : (ao * cg + hf * sg);
      return { x: rBore * Math.cos(theta), y, z: rBore * Math.sin(theta) };
    };

    const step = (Math.PI * 2) / z;
    const hBase = step * 0.30;
    const hTip  = step * 0.16;

    for (let i = 0; i < z; i++) {
      const a = i * step;
      const a0 = a - step * 0.5;
      const a1 = a - hBase;
      const a2 = a - hTip;
      const a3 = a + hTip;
      const a4 = a + hBase;
      const a5 = a + step * 0.5;

      // Outward-facing winding (verified positive signed volume, 0 open edges)
      const spans = [[a0, a1], [a1, a4], [a4, a5]];
      for (let s = 0; s < spans.length; s++) {
        const [sa, sb] = spans[s];
        addPoly([borePt(1.0, sb), ringPt(1.0, -hf, sb), ringPt(1.0, -hf, sa), borePt(1.0, sa)]);
        addPoly([borePt(scaleIn, sa), ringPt(scaleIn, -hf, sa), ringPt(scaleIn, -hf, sb), borePt(scaleIn, sb)]);
        addPoly([borePt(scaleIn, sb), borePt(1.0, sb), borePt(1.0, sa), borePt(scaleIn, sa)]);
      }

      addPoly([ringPt(1.0, -hf, a4), ringPt(1.0, ha, a3), ringPt(1.0, ha, a2), ringPt(1.0, -hf, a1)]);
      addPoly([ringPt(scaleIn, -hf, a1), ringPt(scaleIn, ha, a2), ringPt(scaleIn, ha, a3), ringPt(scaleIn, -hf, a4)]);

      const prof = [[-hf, a0], [-hf, a1], [ha, a2], [ha, a3], [-hf, a4], [-hf, a5]];
      for (let k = 0; k < prof.length - 1; k++) {
        const [dha, aa] = prof[k];
        const [dhb, ab] = prof[k + 1];
        addPoly([ringPt(1.0, dha, aa), ringPt(1.0, dhb, ab), ringPt(scaleIn, dhb, ab), ringPt(scaleIn, dha, aa)]);
      }
    }
    return attachMeshEdges(faces);
  }

  function buildShaftMesh3D(r, y0, y1, segs, tintRgb) {
    const faces = [];
    const addPoly = (verts) => {
      const e1 = { x: verts[1].x - verts[0].x, y: verts[1].y - verts[0].y, z: verts[1].z - verts[0].z };
      const e2 = { x: verts[2].x - verts[0].x, y: verts[2].y - verts[0].y, z: verts[2].z - verts[0].z };
      faces.push({ verts, normal: vNorm(vCross(e1, e2)), tintRgb });
    };
    const pt = (rr, a, yy) => ({ x: rr * Math.cos(a), y: yy, z: rr * Math.sin(a) });
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      addPoly([pt(r, a0, y0), pt(r, a0, y1), pt(r, a1, y1), pt(r, a1, y0)]);
      addPoly([{ x: 0, y: y1, z: 0 }, pt(r, a1, y1), pt(r, a0, y1)]);
      addPoly([{ x: 0, y: y0, z: 0 }, pt(r, a0, y0), pt(r, a1, y0)]);
    }
    return attachMeshEdges(faces);
  }

  const T1_3D = 16;
  const T2_3D = 32;
  const GAM1_3D = Math.atan(T1_3D / T2_3D);
  const GAM2_3D = Math.PI / 2 - GAM1_3D;
  const AO_3D = 104;
  const FW_3D = 32;

  const PINION_3D_MESH = concatMeshes(
    buildBevelGearMesh3D(T1_3D, GAM1_3D, AO_3D, FW_3D, 5.2, 6.5, 9.5, [178, 214, 255]),
    buildShaftMesh3D(9.2, (AO_3D - FW_3D) * Math.cos(GAM1_3D) + 3, AO_3D * Math.cos(GAM1_3D) + 34, 24, [212, 198, 246])
  );
  const GEAR_3D_MESH = concatMeshes(
    buildBevelGearMesh3D(T2_3D, GAM2_3D, AO_3D, FW_3D, 5.2, 6.5, 11.0, [174, 234, 210]),
    buildShaftMesh3D(10.8, (AO_3D - FW_3D) * Math.cos(GAM2_3D) + 4, AO_3D * Math.cos(GAM2_3D) + 34, 24, [212, 198, 246])
  );

  function transformBevelFaces(mesh, rotY, tiltToX, tx, ty, tz, outList, keyLight, alpha = 1.0) {
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const n = mesh.length;
    const isFront = new Uint8Array(n);
    const nCams = new Array(n);

    const mapVec = (v) => {
      const rx = v.x * cy + v.z * sy;
      const ry = v.y;
      const rz = -v.x * sy + v.z * cy;
      if (!tiltToX) return { x: rx, y: ry, z: rz };
      return { x: ry, y: -rx, z: rz };
    };

    for (let i = 0; i < n; i++) {
      const f = mesh[i];
      const nrWorld = mapVec(f.normal);
      const nrCam = rotateOrtho(nrWorld, yaw3D, pitch3D);
      nCams[i] = nrCam;
      if (nrCam.z > 1e-4) isFront[i] = 1;
    }

    for (let i = 0; i < n; i++) {
      if (!isFront[i]) continue;
      const f = mesh[i];
      const kLen = f.verts.length;
      const proj = new Array(kLen);
      let avgZ = 0;
      for (let k = 0; k < kLen; k++) {
        const wv = mapVec(f.verts[k]);
        wv.x += tx; wv.y += ty; wv.z += tz;
        const p = projectOrtho(wv);
        proj[k] = p;
        avgZ += p.z;
      }
      const edges = new Array(kLen);
      for (let e = 0; e < kLen; e++) {
        const opp = f.adj[e];
        edges[e] = f.creases[e] || (opp >= 0 && !isFront[opp]);
      }
      const shade = 0.68 + 0.32 * Math.max(0, vDot(nCams[i], keyLight));
      const [r0, g0, b0] = f.tintRgb;
      const fill = `rgb(${Math.round(r0 * shade)},${Math.round(g0 * shade)},${Math.round(b0 * shade)})`;
      outList.push({ proj, avgZ: avgZ / kLen, fill, edges, alpha });
    }
  }

  function draw3DArrow(p1, p2, col, lw = 2.6, dashed = false) {
    const s1 = projectOrtho(p1);
    const s2 = projectOrtho(p2);
    drawVector(ctx3d, s1.x, s1.y, s2.x, s2.y, col, lw, false, dashed);
  }

  function draw3DAngleSector(V, vA, vB, radius, strokeCol, fillCol) {
    const uA = vNorm(vA), uB = vNorm(vB);
    const dot = Math.max(-1, Math.min(1, vDot(uA, uB)));
    const ang = Math.acos(dot);
    if (ang < 0.02) return projectOrtho(V);
    const steps = 14;
    const pts = [projectOrtho(V)];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const wA = Math.sin((1 - t) * ang) / Math.sin(ang);
      const wB = Math.sin(t * ang) / Math.sin(ang);
      pts.push(projectOrtho({
        x: V.x + (uA.x * wA + uB.x * wB) * radius,
        y: V.y + (uA.y * wA + uB.y * wB) * radius,
        z: V.z + (uA.z * wA + uB.z * wB) * radius,
      }));
    }
    ctx3d.save();
    ctx3d.beginPath();
    ctx3d.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx3d.lineTo(pts[i].x, pts[i].y);
    ctx3d.closePath();
    ctx3d.fillStyle = fillCol;
    ctx3d.fill();
    ctx3d.strokeStyle = strokeCol;
    ctx3d.lineWidth = 1.6;
    ctx3d.stroke();
    ctx3d.restore();
    return pts[Math.floor(pts.length / 2)];
  }

  function renderBevel3D(part) {
    resetLabelLayout();
    ctx3d.clearRect(0, 0, viewW, viewH);

    const isForceView = part && FORCE_3D_IDS.includes(part.id);
    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const visible = [];

    const phaseRad = (animPhase * Math.PI) / 180;
    const thG = isForceView ? 0 : phaseRad * 0.5;
    const thP = isForceView ? (Math.PI + Math.PI / T1_3D) : (Math.PI + Math.PI / T1_3D - thG * (T2_3D / T1_3D));

    const ox = -34, oy = -28, oz = 0;
    const expX = !isForceView && exploded3D ? 34 : 0;
    const expY = !isForceView && exploded3D ? 34 : 0;

    if (!isForceView) {
      transformBevelFaces(GEAR_3D_MESH, thG, false, ox, oy + expY, oz, visible, keyLight, 1.0);
    }
    transformBevelFaces(PINION_3D_MESH, thP, true, ox + expX, oy, oz, visible, keyLight, isForceView ? 0.24 : 1.0);

    visible.sort((a, b) => a.avgZ - b.avgZ);

    const cO = projectOrtho({ x: ox, y: oy, z: oz });
    const cX = projectOrtho({ x: ox + 150, y: oy, z: oz });
    const cY = projectOrtho({ x: ox, y: oy + 145, z: oz });
    ctx3d.save();
    ctx3d.strokeStyle = 'rgba(20, 20, 20, 0.35)';
    ctx3d.lineWidth = 1.2;
    ctx3d.setLineDash([7, 4, 2, 4]);
    ctx3d.beginPath();
    ctx3d.moveTo(cO.x, cO.y); ctx3d.lineTo(cX.x, cX.y);
    if (!isForceView) { ctx3d.moveTo(cO.x, cO.y); ctx3d.lineTo(cY.x, cY.y); }
    ctx3d.stroke();
    ctx3d.setLineDash([]);
    ctx3d.restore();

    for (let i = 0; i < visible.length; i++) {
      const f = visible[i];
      const pts = f.proj;
      ctx3d.save();
      ctx3d.globalAlpha = f.alpha;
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
      ctx3d.lineWidth = 0.9;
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

    if (isForceView) {
      const phiR = (bevelPhiDeg * Math.PI) / 180;
      const gamR = (bevelGammaDeg * Math.PI) / 180;
      const am = AO_3D - FW_3D * 0.5;
      const M = { x: ox + am * Math.cos(gamR), y: oy + am * Math.sin(gamR), z: oz };

      const Lt = 88;
      const Ls = Lt * Math.tan(phiR);
      const La = Ls * Math.sin(gamR);
      const Lr = Ls * Math.cos(gamR);

      const Pt  = { x: M.x,      y: M.y,      z: M.z + Lt };
      const Pa  = { x: M.x + La, y: M.y,      z: M.z };
      const Pr  = { x: M.x,      y: M.y - Lr, z: M.z };
      const Par = { x: M.x + La, y: M.y - Lr, z: M.z };
      const Pta = { x: M.x + La, y: M.y,      z: M.z + Lt };
      const Ptr = { x: M.x,      y: M.y - Lr, z: M.z + Lt };
      const Pn  = { x: M.x + La, y: M.y - Lr, z: M.z + Lt };

      const sM = projectOrtho(M), sPt = projectOrtho(Pt), sPa = projectOrtho(Pa), sPr = projectOrtho(Pr);
      const sPar = projectOrtho(Par), sPta = projectOrtho(Pta), sPtr = projectOrtho(Ptr), sPn = projectOrtho(Pn);

      const boxEdges = [
        [sM, sPt], [sM, sPa], [sM, sPr],
        [sPa, sPar], [sPr, sPar], [sPt, sPta], [sPt, sPtr],
        [sPa, sPta], [sPr, sPtr], [sPar, sPn], [sPta, sPn], [sPtr, sPn],
      ];
      ctx3d.save();
      ctx3d.strokeStyle = COL.gray600;
      ctx3d.lineWidth = 1.1;
      ctx3d.setLineDash([4.5, 3]);
      boxEdges.forEach(([a, b]) => {
        ctx3d.beginPath(); ctx3d.moveTo(a.x, a.y); ctx3d.lineTo(b.x, b.y); ctx3d.stroke();
      });
      ctx3d.restore();

      const focus = part.id;
      draw3DAngleSector(M, { x: 0, y: 0, z: Lt }, { x: La, y: -Lr, z: Lt }, 44, COL.violet, 'rgba(67, 56, 202, 0.16)');
      draw3DAngleSector(M, { x: 0, y: -Lr, z: 0 }, { x: La, y: -Lr, z: 0 }, 34, COL.orange, 'rgba(185, 28, 28, 0.16)');

      draw3DArrow(M, Pt,  COL.blue,    focus === 'tangentialForce'       ? 3.4 : 2.3);
      draw3DArrow(M, Pa,  COL.orange,  focus === 'axialThrustForce'      ? 3.4 : 2.3);
      draw3DArrow(M, Pr,  COL.emerald, focus === 'radialSeparatingForce' ? 3.4 : 2.3);
      draw3DArrow(M, Par, COL.gray600, 1.8, true);
      draw3DArrow(M, Pn,  COL.violet,  focus === 'normalForce'           ? 3.5 : 2.5);

      drawDot(ctx3d, sM.x, sM.y, COL.ink, 5.0);

      drawLabelPill(ctx3d, sPt.x - 10,  sPt.y + 12,  'Wt \u00B7 Tangential', COL.blue,    'right', COL.blueTint,    sPt);
      drawLabelPill(ctx3d, sPa.x + 12,  sPa.y - 10,  'Wa = Wt tan\u03C6 sin\u03B3', COL.orange,  'left',  COL.orangeTint,  sPa);
      drawLabelPill(ctx3d, sPr.x - 12,  sPr.y - 8,   'Wr = Wt tan\u03C6 cos\u03B3', COL.emerald, 'right', COL.emeraldTint, sPr);
      drawLabelPill(ctx3d, sPn.x + 12,  sPn.y + 12,  'Wn = Wt / cos\u03C6', COL.violet,  'left',  COL.violetTint,  sPn);
      return;
    }

    const pPin = projectOrtho({ x: ox + expX + AO_3D * Math.cos(GAM1_3D) + 22, y: oy + 14, z: oz });
    const pGear = projectOrtho({ x: ox - 18, y: oy + expY + AO_3D * Math.cos(GAM2_3D) + 22, z: oz });
    drawDot(ctx3d, cO.x, cO.y, COL.ink, 4.6);
    drawLabelPill(ctx3d, cO.x - 12, cO.y + 14, 'O \u00B7 Common Apex', COL.ink, 'right', '#FFFFFF', cO);
    drawLabelPill(ctx3d, pPin.x + 10, pPin.y - 12, 'Bevel Pinion (T\u2081=16)', COL.blue, 'left', COL.blueTint, pPin);
    drawLabelPill(ctx3d, pGear.x - 10, pGear.y - 14, 'Bevel Gear (T\u2082=32)', COL.emerald, 'right', COL.emeraldTint, pGear);
  }

  const BEVEL_STATS = {
    getLastPills: () => placedPills.slice(),
    meshFaceCount: PINION_3D_MESH.length + GEAR_3D_MESH.length,
    openEdges: totalOpenEdges,
    nonManifold: totalNonManifold,
    pinionVol: computeSignedVolume(PINION_3D_MESH),
    gearVol: computeSignedVolume(GEAR_3D_MESH),
  };

  window.GEAR_REGISTRY.register({
    id: 'bevel',
    name: 'Bevel Gear',
    categories: BEVEL_CATEGORIES,
    parts: BEVEL_PARTS,
    coreIds: BEVEL_CORE_IDS,
    tableSubtitle: '90\u00B0 Intersecting Straight Bevel',
    tableSubtitles: {
      '20_25': '20\u00B0/25\u00B0 Full-Depth Straight Bevel',
      '14_5':  '14.5\u00B0 Full-Depth Straight Bevel',
    },
    overview: BEVEL_OVERVIEW,
    render2D: renderBevel2D,
    render3D: renderBevel3D,
    renderContextBar: renderBevelContextBar,
    isPart3D: isBevelPart3D,
    _stats3d: BEVEL_STATS,
  });
})();