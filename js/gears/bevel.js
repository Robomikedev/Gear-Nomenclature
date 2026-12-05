'use strict';

(() => {
  // ===========================================================================
  // 1. BEVEL GEAR CATEGORIES & 26 NOMENCLATURE TERMS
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
    title: 'Straight Bevel Gearset',
    formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>1</sub>'), mv('&omega;<sub>2</sub>'))}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('d<sub>1</sub>'))}${mop('=')}${frac(`${mfn('sin')}${mu('(')}${mv('&theta;<sub>c2</sub>')}${mu(')')}`, `${mfn('sin')}${mu('(')}${mv('&theta;<sub>c1</sub>')}${mu(')')}`)}`,
    takeaway: 'Conical gears mounted on intersecting shafts whose pitch cones roll together along a common apex. Most industrial drives use a 90&deg; shaft angle (where equal-tooth miter gears have 45&deg; pitch cones and pinions typically use at least 16 teeth to avoid undercutting), while angular bevel pairs handle acute or obtuse shaft angles.',
    terms: [
      { sym: '&theta;<sub>c1</sub>, &theta;<sub>c2</sub>', def: 'Pitch cone angles of pinion and gear', ref: 'pitchConeAngle' },
      { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Tooth counts of pinion and gear', ref: 'pitchDia' },
      { sym: 'A<sub>o</sub>', def: 'Outer cone distance from apex to pitch circle', ref: 'coneDistance' },
      { sym: '&theta;<sub>s</sub>', def: 'Shaft angle between intersecting axes (commonly 90&deg;)', ref: 'shaftAngle' },
    ],
    defaultCam: { x: 0, y: 0, z: 0.94 },
    preset3d: 'threeQuarter',
    spin2d: false,
    spin3d: true,
  };

  // Dynamic formulas for Pitch Cone Angle (cleanly separated rows for 90 deg vs oblique Sigma)
  const FORMULA_CONE_90 = fstack([
    {
      tag: 'Pinion (90&deg; Shafts)',
      expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>c1</sub>')}${mu(')')}${mop('=')}${frac(mv('T<sub>1</sub>'), mv('T<sub>2</sub>'))}`,
    },
    {
      tag: 'Gear (90&deg; Shafts)',
      expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>c2</sub>')}${mu(')')}${mop('=')}${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mu(',&nbsp;&nbsp;')}${mv('&theta;<sub>c2</sub>')}${mop('=')}${mu('90&deg;')}${mop('&minus;')}${mv('&theta;<sub>c1</sub>')}`,
    },
    {
      tag: 'Force Prism (Straight Bevel)',
      expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>a</sub>'), mv('W<sub>r</sub>'))}${mu(',&nbsp;&nbsp;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>a</sub>'), mv('W<sub>s</sub>'))}`,
    },
  ]);

  const FORMULA_CONE_OBLIQUE = fstack([
    {
      tag: 'Pinion (Any Shaft Angle &theta;<sub>s</sub>)',
      expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>c1</sub>')}${mu(')')}${mop('=')}${frac(`${mfn('sin')}${mu('(')}${mu('&theta;<sub>s</sub>')}${mu(')')}`, `${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('+')}${mfn('cos')}${mu('(')}${mu('&theta;<sub>s</sub>')}${mu(')')}`)}`,
    },
    {
      tag: 'Gear (Any Shaft Angle &theta;<sub>s</sub>)',
      expr: `${mv('&theta;<sub>c2</sub>')}${mop('=')}${mu('&theta;<sub>s</sub>')}${mop('&minus;')}${mv('&theta;<sub>c1</sub>')}`,
    },
    {
      tag: 'Force Prism (Straight Bevel)',
      expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>a</sub>'), mv('W<sub>r</sub>'))}${mu(',&nbsp;&nbsp;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>a</sub>'), mv('W<sub>s</sub>'))}`,
    },
  ]);

  const BEVEL_PARTS = [
    // -------------------------------------------------------------------------
    // 1. PITCH & CONE GEOMETRY
    // -------------------------------------------------------------------------
    {
      id: 'pitchSurfaceCone', cat: 'cones', mode: '3d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'PC', name: 'Pitch Surface & Pitch Cone',
      takeaway: 'Imagine two smooth, toothless friction cones placed tip-to-tip at one shared apex ($O$) on intersecting shafts so their slanted sides touch and roll without slipping. Those two imaginary cones are the <strong>pitch cones</strong>, and their conical outer skins across the face width ($F$) are the <strong>pitch surfaces</strong>. Real bevel gear teeth are machined half outward above the pitch surface (addendum $a$) and half inward below it (dedendum $b$). Switch between <strong>Surface + Teeth</strong>, <strong>Friction Cones</strong>, and <strong>Cutaway</strong> above to inspect how the teeth straddle the conical surface.',
      terms: [
        { sym: '&theta;<sub>c1</sub>, &theta;<sub>c2</sub>', def: 'Half-apex angles defining each pitch cone from its shaft axis', ref: 'pitchConeAngle' },
        { sym: 'A<sub>o</sub>, A<sub>m</sub>', def: 'Outer and mean cone distances measured from common apex $O$', ref: 'coneDistance' },
        { sym: 'd<sub>m</sub>', def: 'Mean pitch circle diameter on the pitch surface ($d_m = 2 A_m \\sin\\theta_c$)', ref: 'meanPitchDia' },
        { sym: 'F', def: 'Face width band of the conical pitch surface carrying the teeth', ref: 'faceWidth' },
        { sym: 'a, b', def: 'Tooth addendum (above pitch surface) and dedendum (below pitch surface)', ref: 'addendum' },
      ],
      formula: fstack([
        { tag: 'Pitch Cone Radius', expr: `${mv('r')}${mu('(')}${mv('L')}${mu(')')}${mop('=')}${mv('L')}${mop('&middot;')}${mfn('sin')}${mv('&theta;<sub>c</sub>')}` },
        { tag: 'Pitch Surface Area', expr: `${mv('A<sub>p</sub>')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('d<sub>m</sub>')}${mop('&middot;')}${mv('F')}` },
        { tag: 'Zero-Slip Rolling', expr: `${mv('&omega;<sub>1</sub>')}${mfn('sin')}${mv('&theta;<sub>c1</sub>')}${mop('=')}${mv('&omega;<sub>2</sub>')}${mfn('sin')}${mv('&theta;<sub>c2</sub>')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'pitchConeAngle', dualView: true, cat: 'cones', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: '&theta;<sub>c</sub>', name: 'Pitch Cone Angle',
      takeaway: 'The half-apex angle of a bevel gear pitch cone measured from its shaft centerline to the shared pitch contact line. Switch between 90&deg; and oblique shaft angles above to compare the right-angle and general equations.',
      terms: [
        { sym: '&theta;<sub>c1</sub>, &theta;<sub>c2</sub>', def: 'Pitch cone angles of pinion and gear' },
        { sym: 'T<sub>1</sub>, T<sub>2</sub>', def: 'Number of teeth on pinion and gear', ref: 'pitchDia' },
        { sym: '&theta;<sub>s</sub>', def: 'Shaft angle between intersecting axes', ref: 'shaftAngle' },
        { sym: 'W<sub>a</sub>, W<sub>r</sub>', def: 'Axial thrust and radial force components', ref: 'axialThrustForce' },
        { sym: 'W<sub>s</sub>', def: 'Total separating force perpendicular to pitch cone', ref: 'separatingForce' },
      ],
      formula: FORMULA_CONE_90,
      preset3d: 'front',
    },
    {
      id: 'shaftAngle', dualView: true, cat: 'cones', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: '&theta;<sub>s</sub>', name: 'Shaft Angle',
      takeaway: 'The angle between the intersecting axes of the pinion and gear shafts measured in the plane containing both centerlines. It equals the sum of both pitch cone angles and is commonly 90&deg; for right-angle drives.',
      terms: [
        { sym: '&theta;<sub>s</sub>', def: 'Angle between intersecting shaft centerlines (commonly 90&deg;)' },
        { sym: '&theta;<sub>c1</sub>', def: 'Pinion pitch cone angle', ref: 'pitchConeAngle' },
        { sym: '&theta;<sub>c2</sub>', def: 'Gear pitch cone angle', ref: 'pitchConeAngle' },
      ],
      formula: fstack([
        { tag: 'Any Intersecting Pair', expr: `${mu('&theta;<sub>s</sub>')}${mop('=')}${mv('&theta;<sub>c1</sub>')}${mop('+')}${mv('&theta;<sub>c2</sub>')}` },
      ]),
      preset3d: 'front',
    },
    {
      id: 'coneDistance', cat: 'cones', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'A<sub>o</sub>', name: 'Outer Cone Distance',
      takeaway: 'The slant hypotenuse measured along the pitch cone element from the common apex to the outer pitch point. On 90&deg; shafts, the pinion and gear outer pitch radii form the two perpendicular legs of this shared right triangle.',
      terms: [
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance (pitch cone hypotenuse)' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>', def: 'Outer pitch diameters of pinion and gear', ref: 'pitchDia' },
        { sym: '&theta;<sub>c1</sub>, &theta;<sub>c2</sub>', def: 'Pitch cone angles', ref: 'pitchConeAngle' },
      ],
      formula: fstack([
        { tag: 'From Pitch Cone Angle', expr: `${mv('A<sub>o</sub>')}${mop('=')}${frac(mv('d<sub>1</sub>'), `${mu('2')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c1</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('d<sub>2</sub>'), `${mu('2')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c2</sub>')}${mu(')')}`)}` },
        { tag: 'Right-Angle (90&deg; Shafts)', expr: `${mv('A<sub>o</sub>')}${mop('=')}${frac(msqrt(`${mv('d<sub>1</sub>')}<sup>2</sup>${mop('+')}${mv('d<sub>2</sub>')}<sup>2</sup>`), mu('2'))}` },
      ]),
      preset3d: 'front',
    },
    {
      id: 'meanConeDistance', cat: 'cones', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'A<sub>m</sub>', name: 'Mean Cone Distance',
      takeaway: 'The slant distance from the cone apex to the midpoint of the tooth face width. Tooth loads and mean pitch diameters are evaluated here because the resultant mesh force acts near mid-face.',
      terms: [
        { sym: 'A<sub>m</sub>', def: 'Mean cone distance to mid-face' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
        { sym: 'F', def: 'Tooth face width along pitch cone', ref: 'faceWidth' },
      ],
      formula: `${mv('A<sub>m</sub>')}${mop('=')}${mv('A<sub>o</sub>')}${mop('&minus;')}${frac(mv('F'), mu('2'))}`,
      preset3d: 'front',
    },
    {
      id: 'faceAngle', dualView: true, cat: 'cones', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>f</sub>', name: 'Face Angle',
      takeaway: 'The angle between the gear shaft axis and the outer tip cone of the bevel teeth. At the outer back cone, the addendum rises perpendicular to the pitch cone, forming a narrow right triangle at the apex.',
      terms: [
        { sym: '&theta;<sub>f</sub>', def: 'Face (tip) cone angle from shaft axis' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: '&theta;<sub>a</sub>', def: 'Addendum angle (opposite outer addendum)' },
        { sym: 'a, A<sub>o</sub>', def: 'Outer addendum and outer cone distance', ref: 'addendum' },
      ],
      formula: fstack([
        { tag: 'Tip Cone Angle', expr: `${mv('&theta;<sub>f</sub>')}${mop('=')}${mv('&theta;<sub>c</sub>')}${mop('+')}${mv('&theta;<sub>a</sub>')}` },
        { tag: 'Addendum Angle', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>a</sub>')}${mu(')')}${mop('=')}${frac(mv('a'), mv('A<sub>o</sub>'))}` },
      ]),
      preset3d: 'front',
    },
    {
      id: 'rootAngle', dualView: true, cat: 'cones', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>r</sub>', name: 'Root Angle',
      takeaway: 'The angle between the gear shaft axis and the bottom root cone of the tooth spaces. At the outer back cone, the dedendum drops perpendicular to the pitch cone, forming a narrow right triangle below the pitch line.',
      terms: [
        { sym: '&theta;<sub>r</sub>', def: 'Root cone angle from shaft axis' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: '&alpha;<sub>f</sub>', def: 'Dedendum angle (opposite outer dedendum)' },
        { sym: 'b, A<sub>o</sub>', def: 'Outer dedendum and outer cone distance', ref: 'dedendum' },
      ],
      formula: fstack([
        { tag: 'Root Cone Angle', expr: `${mv('&theta;<sub>r</sub>')}${mop('=')}${mv('&theta;<sub>c</sub>')}${mop('&minus;')}${mv('&alpha;<sub>f</sub>')}` },
        { tag: 'Dedendum Angle',  expr: `${mfn('tan')}${mu('(')}${mv('&alpha;<sub>f</sub>')}${mu(')')}${mop('=')}${frac(mv('b'), mv('A<sub>o</sub>'))}` },
      ]),
      preset3d: 'front',
    },

    // -------------------------------------------------------------------------
    // 2. DIAMETERS & BACK-CONE
    // -------------------------------------------------------------------------
    {
      id: 'pitchDia', cat: 'diameters', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'd', name: 'Outer Pitch Diameter',
      takeaway: 'The reference pitch circle diameter measured at the large outer heel of the bevel gear. Standard bevel module and diametral pitch are always specified at this outer back-cone circle.',
      terms: [
        { sym: 'd', def: 'Outer pitch diameter at large end' },
        { sym: 'T', def: 'Number of teeth on the bevel gear' },
        { sym: 'm, P<sub>d</sub>', def: 'Outer module and outer diametral pitch' },
        { sym: 'A<sub>o</sub>, &theta;<sub>c</sub>', def: 'Outer cone distance and pitch cone angle', ref: 'coneDistance' },
      ],
      formula: `${mv('d')}${mop('=')}${mv('m')}${mop('&middot;')}${mv('T')}${mop('=')}${frac(mv('T'), mv('P<sub>d</sub>'))}${mop('=')}${mu('2')}${mv('A<sub>o</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'equalPitch', cat: 'diameters', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'P<sub>d1</sub>=P<sub>d2</sub>', name: 'Equal Pitch Condition',
      takeaway: 'Mating bevel gears share a common cone apex and must have identical diametral pitch, module, and circular pitch at their outer back-cone pitch circles as well as at every matching cone distance along the tooth face.',
      terms: [
        { sym: 'P<sub>d1</sub>, P<sub>d2</sub>', def: 'Outer diametral pitch of bevel pinion and gear' },
        { sym: 'm<sub>1</sub>, m<sub>2</sub>', def: 'Outer metric module of bevel pinion and gear' },
        { sym: 'P<sub>c1</sub>, P<sub>c2</sub>', def: 'Circular pitch along the matching back-cone pitch circles' },
        { sym: 'A<sub>o1</sub>, A<sub>o2</sub>', def: 'Equal outer cone distance from apex to heel' },
        { sym: 'd<sub>1</sub>, d<sub>2</sub>, T<sub>1</sub>, T<sub>2</sub>', def: 'Outer pitch diameters and tooth counts', ref: 'pitchDia' },
        { sym: '&theta;<sub>p1</sub>, &theta;<sub>p2</sub>', def: 'Matching tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'Back-Cone Pitch Match', expr: `${mv('P<sub>d1</sub>')}${mop('=')}${mv('P<sub>d2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('m<sub>1</sub>')}${mop('=')}${mv('m<sub>2</sub>')}${mu(',&nbsp;&nbsp;')}${mv('P<sub>c1</sub>')}${mop('=')}${mv('P<sub>c2</sub>')}` },
        { tag: 'Common Apex & Ratios', expr: `${mv('A<sub>o1</sub>')}${mop('=')}${mv('A<sub>o2</sub>')}${mu(',&nbsp;&nbsp;')}${frac(mv('d<sub>1</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(mv('d<sub>2</sub>'), mv('T<sub>2</sub>'))}` },
      ]),
    },
    {
      id: 'meanPitchDia', cat: 'diameters', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'd<sub>m</sub>', name: 'Mean Pitch Diameter',
      takeaway: 'The pitch circle diameter measured halfway along the tooth face width at the mean cone distance. Tangential force and pitch-line velocity in power calculations use this mid-face diameter rather than the outer diameter.',
      terms: [
        { sym: 'd<sub>m</sub>', def: 'Mean pitch diameter at mid-face' },
        { sym: 'd', def: 'Outer pitch diameter', ref: 'pitchDia' },
        { sym: 'F', def: 'Face width', ref: 'faceWidth' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: 'A<sub>m</sub>', def: 'Mean cone distance', ref: 'meanConeDistance' },
      ],
      formula: `${mv('d<sub>m</sub>')}${mop('=')}${mv('d')}${mop('&minus;')}${mv('F')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}${mop('=')}${mu('2')}${mv('A<sub>m</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'pitchLineVelocity', cat: 'diameters', mode: '3d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'v<sub>m</sub>', name: 'Pitch Line Velocity',
      takeaway: 'The tangential linear speed evaluated at the mean pitch circle halfway along the bevel tooth face width. Mating bevel gears share the exact same mean pitch line velocity where their pitch cones roll together.',
      terms: [
        { sym: 'v<sub>m</sub>', def: 'Mean pitch line velocity at mid-face' },
        { sym: 'd<sub>m</sub>, r<sub>m</sub>', def: 'Mean pitch diameter and mean pitch radius', ref: 'meanPitchDia' },
        { sym: 'N', def: 'Rotational speed (revolutions per unit time)' },
        { sym: '&omega;', def: 'Angular velocity (radians per unit time)' },
      ],
      formula: `${mv('v<sub>m</sub>')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('d<sub>m</sub>')}${mop('&middot;')}${mv('N')}${mop('=')}${mv('&omega;')}${mop('&middot;')}${mv('r<sub>m</sub>')}${mop('=')}${frac(`${mv('&omega;')}${mop('&middot;')}${mv('d<sub>m</sub>')}`, mu('2'))}`,
      preset3d: 'threeQuarter',
    },
    {
      id: 'outsideDia', cat: 'diameters', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'd<sub>a</sub>', name: 'Outside (Crown) Diameter',
      takeaway: 'The maximum outer diameter measured across the sharp crown tips of a bevel gear. Because the addendum projects perpendicular to the tilted pitch cone, only its radial component adds to the outer pitch diameter on each side.',
      terms: [
        { sym: 'd<sub>a</sub>', def: 'Outside diameter at the tooth crown' },
        { sym: 'd', def: 'Outer pitch diameter', ref: 'pitchDia' },
        { sym: 'a', def: 'Outer addendum', ref: 'addendum' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('d<sub>a</sub>')}${mop('=')}${mv('d')}${mop('+')}${mu('2')}${mv('a')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}`,
      preset3d: 'front',
    },
    {
      id: 'crownBacking', cat: 'diameters', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'X<sub>o</sub>', name: 'Crown-to-Crossing Distance',
      takeaway: 'The axial distance measured parallel to the gear shaft from the apex crossing point to the outer crown tip plane. Machinists use this mounting dimension to position the bevel gear axially so both cones meet at one apex.',
      terms: [
        { sym: 'X<sub>o</sub>', def: 'Axial distance from apex crossing to crown plane' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
        { sym: 'a', def: 'Outer addendum', ref: 'addendum' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
      ],
      formula: `${mv('X<sub>o</sub>')}${mop('=')}${mv('A<sub>o</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}${mop('&minus;')}${mv('a')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}`,
      preset3d: 'front',
    },
    {
      id: 'backConeRadius', cat: 'diameters', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'r<sub>v</sub>', name: 'Back-Cone Distance (Tredgold)',
      takeaway: 'The slant length of the complementary back cone measured perpendicular to the pitch cone from the outer pitch circle to the shaft centerline. Unfolding this back cone produces the pitch radius of Tredgold equivalent spur gear.',
      terms: [
        { sym: 'r<sub>v</sub>', def: 'Back-cone radius (equivalent spur pitch radius)' },
        { sym: 'd', def: 'Outer pitch diameter', ref: 'pitchDia' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
      ],
      formula: `${mv('r<sub>v</sub>')}${mop('=')}${frac(mv('d'), `${mu('2')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}`)}${mop('=')}${mv('A<sub>o</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}`,
      preset3d: 'front',
    },
    {
      id: 'virtualTeeth', cat: 'diameters', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T<sub>v</sub>', name: 'Virtual (Formative) Teeth',
      takeaway: 'The tooth count of Tredgold equivalent spur gear built on the unfolded back cone with the same outer pitch. Engineers use this larger formative tooth count to look up the Lewis bending factor and check undercutting limits.',
      terms: [
        { sym: 'T<sub>v</sub>', def: 'Formative (virtual) spur tooth count' },
        { sym: 'T', def: 'Actual number of bevel gear teeth', ref: 'pitchDia' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle', ref: 'pitchConeAngle' },
        { sym: 'r<sub>v</sub>', def: 'Back-cone radius', ref: 'backConeRadius' },
      ],
      formula: `${mv('T<sub>v</sub>')}${mop('=')}${frac(mv('T'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}`)}${mop('=')}${mu('2')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('r<sub>v</sub>')}`,
      preset3d: 'front',
    },

    // -------------------------------------------------------------------------
    // 3. TOOTH PROPORTIONS & TAPER
    // -------------------------------------------------------------------------
    {
      id: 'addendum', cat: 'depths', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'a', name: 'Outer Addendum',
      takeaway: 'The height of the bevel tooth above the pitch cone measured perpendicular to the pitch line along the outer back cone. Equal-addendum full-depth bevel gears size it directly from the outer module or diametral pitch.',
      terms: [
        { sym: 'a', def: 'Outer addendum at large end' },
        { sym: 'm', def: 'Outer module (metric)', ref: 'pitchDia' },
        { sym: 'P<sub>d</sub>', def: 'Outer diametral pitch (US customary)', ref: 'pitchDia' },
      ],
      formula: `${mv('a')}${mop('=')}${mu('1.0')}${mv('m')}${mop('=')}${frac(mu('1.0'), mv('P<sub>d</sub>'))}`,
      preset3d: 'front',
    },
    {
      id: 'dedendum', cat: 'depths', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'b', name: 'Outer Dedendum',
      takeaway: 'The depth of the tooth space below the pitch cone measured along the outer back cone. Standard 20&deg; full-depth bevel gears use a slightly deeper root cut than 14.5&deg; gears to provide extra clearance and fillet room.',
      terms: [
        { sym: 'b', def: 'Outer dedendum at large end' },
        { sym: 'm', def: 'Outer module', ref: 'pitchDia' },
        { sym: 'P<sub>d</sub>', def: 'Outer diametral pitch', ref: 'pitchDia' },
      ],
      formula: `${mv('b')}${mop('=')}${mu('1.25')}${mv('m')}${mop('=')}${frac(mu('1.25'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('b')}${mop('=')}${mu('1.157')}${mv('m')}${mop('=')}${frac(mu('1.157'), mv('P<sub>d</sub>'))}`,
      preset3d: 'front',
    },
    {
      id: 'wholeDepth', cat: 'depths', mode: '3d', spin: false, color: COL.ink, tint: COL.gray100,
      sym: 'h', name: 'Whole Depth',
      takeaway: 'The total tooth height from the outer tip cone to the root cone measured along the back cone. It combines the outer addendum and outer dedendum heights.',
      terms: [
        { sym: 'h', def: 'Outer whole depth' },
        { sym: 'a', def: 'Outer addendum', ref: 'addendum' },
        { sym: 'b', def: 'Outer dedendum', ref: 'dedendum' },
      ],
      formula: `${mv('h')}${mop('=')}${mv('a')}${mop('+')}${mv('b')}${mop('=')}${mu('2.25')}${mv('m')}${mop('=')}${frac(mu('2.25'), mv('P<sub>d</sub>'))}`,
      formula145: `${mv('h')}${mop('=')}${mv('a')}${mop('+')}${mv('b')}${mop('=')}${mu('2.157')}${mv('m')}${mop('=')}${frac(mu('2.157'), mv('P<sub>d</sub>'))}`,
      preset3d: 'front',
    },
    {
      id: 'workingDepth', cat: 'depths', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'h<sub>w</sub>', name: 'Working Depth',
      takeaway: 'The depth of engagement of the mating bevel teeth measured along the outer back cone. Standard full-depth teeth leave a small root clearance gap beneath this working depth.',
      terms: [
        { sym: 'h<sub>w</sub>', def: 'Outer working depth' },
        { sym: 'a', def: 'Outer addendum', ref: 'addendum' },
        { sym: 'm, P<sub>d</sub>', def: 'Outer module and diametral pitch', ref: 'pitchDia' },
      ],
      formula: `${mv('h<sub>w</sub>')}${mop('=')}${mu('2')}${mv('a')}${mop('=')}${mu('2.0')}${mv('m')}${mop('=')}${frac(mu('2.0'), mv('P<sub>d</sub>'))}`,
      preset3d: 'front',
    },
    {
      id: 'faceWidth', cat: 'depths', mode: '3d', spin: false, color: COL.amber, tint: COL.amberTint,
      sym: 'F', name: 'Face Width Limit',
      takeaway: 'The length of the bevel gear teeth measured along the pitch cone element. Because teeth taper narrower toward the apex, AGMA caps the face width so the thin inner toe does not overload or chip.',
      terms: [
        { sym: 'F', def: 'Bevel tooth face width along pitch cone' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
        { sym: 'm, P<sub>d</sub>', def: 'Outer module and diametral pitch', ref: 'pitchDia' },
      ],
      formula: `${mv('F')}${mop('&le;')}${mfn('min')}${mu('(')}${frac(mv('A<sub>o</sub>'), mu('3'))}${mu(', ')}${mu('10')}${mv('m')}${mu(')')}${mop('=')}${mfn('min')}${mu('(')}${frac(mv('A<sub>o</sub>'), mu('3'))}${mu(', ')}${frac(mu('10'), mv('P<sub>d</sub>'))}${mu(')')}`,
      preset3d: 'front',
    },
    {
      id: 'meanModule', cat: 'depths', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'm<sub>m</sub>', name: 'Mean Module & Pitch',
      takeaway: 'The effective tooth module at the midpoint of the face width. Because bevel tooth profiles shrink linearly toward the apex, the mid-face tooth cross-section scales directly with the ratio of mean to outer cone distance.',
      terms: [
        { sym: 'm<sub>m</sub>', def: 'Mean module at mid-face' },
        { sym: 'P<sub>dm</sub>', def: 'Mean diametral pitch at mid-face' },
        { sym: 'A<sub>m</sub>, A<sub>o</sub>', def: 'Mean and outer cone distances', ref: 'meanConeDistance' },
        { sym: 'F', def: 'Face width', ref: 'faceWidth' },
      ],
      formula: `${mv('m<sub>m</sub>')}${mop('=')}${mv('m')}${mu('(')}${frac(mv('A<sub>m</sub>'), mv('A<sub>o</sub>'))}${mu(')')}${mop('=')}${mv('m')}${mu('(')}${mu('1')}${mop('&minus;')}${frac(mv('F'), `${mu('2')}${mv('A<sub>o</sub>')}`)}${mu(')')}`,
      preset3d: 'front',
    },

    // -------------------------------------------------------------------------
    // 4. 3D FORCE COMPONENTS
    // -------------------------------------------------------------------------
    {
      id: 'pressureAngle', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: '&theta;<sub>p</sub>', name: 'Pressure Angle',
      takeaway: 'The tooth flank inclination measured in the transverse plane at the mean pitch point (typically 20&deg; on modern straight bevel gears, with 14.5&deg; on older drives and 25&deg; for heavy loads). On the 3D force prism it sits between tangential load W<sub>t</sub> and normal tooth load W<sub>n</sub>, with the separating resultant W<sub>s</sub> acting perpendicular to the pitch cone.',
      terms: [
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle (commonly 20&deg;, 14.5&deg;, or 25&deg;)' },
        { sym: 'W<sub>s</sub>', def: 'Total separating force perpendicular to pitch cone', ref: 'separatingForce' },
        { sym: 'W<sub>t</sub>', def: 'Mean tangential transmitted force (adjacent leg)', ref: 'tangentialForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load (hypotenuse)', ref: 'normalForce' },
        { sym: 'W<sub>a</sub>, W<sub>r</sub>', def: 'Axial thrust and radial forces', ref: 'axialThrustForce' },
      ],
      formula: fstack([
        { tag: 'Tangent', expr: `${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>s</sub>'), mv('W<sub>t</sub>'))}${mop('=')}${frac(msqrt(`${mv('W<sub>a</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`), mv('W<sub>t</sub>'))}` },
        { tag: 'Cosine',  expr: `${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${frac(mv('W<sub>t</sub>'), mv('W<sub>n</sub>'))}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'tangentialForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>t</sub>', name: 'Tangential Force (Mean Circle)',
      takeaway: 'The power-transmitting force acting tangent to the mean pitch circle at mid-face. It creates shaft torque and serves as the reference leg for resolving the axial, radial, and normal loads.',
      terms: [
        { sym: 'W<sub>t</sub>', def: 'Mean tangential transmitted force' },
        { sym: '&tau;', def: 'Transmitted shaft torque' },
        { sym: 'd<sub>m</sub>, r<sub>m</sub>', def: 'Mean pitch diameter and mean pitch radius', ref: 'meanPitchDia' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load', ref: 'normalForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'From Torque', expr: `${mv('W<sub>t</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;')}`, mv('d<sub>m</sub>'))}${mop('=')}${frac(mv('&tau;'), mv('r<sub>m</sub>'))}` },
        { tag: 'Force Triangle (&theta;<sub>p</sub>)', expr: `${mv('W<sub>t</sub>')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'separatingForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.ink, tint: COL.gray100,
      sym: 'W<sub>s</sub>', name: 'Separating Force',
      takeaway: 'The resultant separating load pushing straight into the pitch cone perpendicular to its slanted surface. Unlike a spur gear where this force acts purely radially, the tilted bevel cone splits W<sub>s</sub> into both radial load W<sub>r</sub> and axial thrust W<sub>a</sub>.',
      terms: [
        { sym: 'W<sub>s</sub>', def: 'Total separating force perpendicular to pitch cone' },
        { sym: 'W<sub>t</sub>', def: 'Mean tangential transmitted force', ref: 'tangentialForce' },
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load', ref: 'normalForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
        { sym: 'W<sub>r</sub>', def: 'Radial force perpendicular to shaft', ref: 'radialSeparatingForce' },
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force along shaft', ref: 'axialThrustForce' },
      ],
      formula: fstack([
        { tag: 'Pressure Triangle (&theta;<sub>p</sub>)', expr: `${mv('W<sub>s</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('=')}${mv('W<sub>n</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}` },
        { tag: 'Pitch Cone Components', expr: `${mv('W<sub>s</sub>')}${mop('=')}${msqrt(`${mv('W<sub>r</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>a</sub>')}<sup>2</sup>`)}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'axialThrustForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'W<sub>a</sub>', name: 'Axial (Thrust) Force',
      takeaway: 'The force component pushing the bevel gear axially away from the cone apex along its own shaft centerline. Because separating force W<sub>s</sub> acts perpendicular to the pitch cone, W<sub>a</sub> is the opposite leg of the &theta;<sub>c</sub> right triangle, and on 90&deg; shafts pinion thrust equals the mating gear radial load.',
      terms: [
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force along shaft axis (opposite leg of &theta;<sub>c</sub> triangle)' },
        { sym: 'W<sub>s</sub>', def: 'Total separating force perpendicular to pitch cone', ref: 'separatingForce' },
        { sym: 'W<sub>t</sub>', def: 'Mean tangential force', ref: 'tangentialForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle of the member', ref: 'pitchConeAngle' },
      ],
      formula: fstack([
        { tag: 'Pitch Cone Triangle (&theta;<sub>c</sub>)', expr: `${mv('W<sub>a</sub>')}${mop('=')}${mv('W<sub>s</sub>')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}` },
        { tag: 'From Tangential Load', expr: `${mv('W<sub>a</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('&middot;')}${mfn('sin')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'radialSeparatingForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'W<sub>r</sub>', name: 'Radial Force',
      takeaway: 'The force component pushing radially inward perpendicular to the gear shaft centerline. Because total separating force W<sub>s</sub> acts perpendicular to the pitch cone, W<sub>r</sub> is the adjacent leg of the &theta;<sub>c</sub> right triangle, and on 90&deg; shafts pinion radial load equals the mating gear axial thrust.',
      terms: [
        { sym: 'W<sub>r</sub>', def: 'Radial force perpendicular to shaft (adjacent leg of &theta;<sub>c</sub> triangle)' },
        { sym: 'W<sub>s</sub>', def: 'Total separating force perpendicular to pitch cone', ref: 'separatingForce' },
        { sym: 'W<sub>t</sub>', def: 'Mean tangential force', ref: 'tangentialForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
        { sym: '&theta;<sub>c</sub>', def: 'Pitch cone angle of the member', ref: 'pitchConeAngle' },
      ],
      formula: fstack([
        { tag: 'Pitch Cone Triangle (&theta;<sub>c</sub>)', expr: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>s</sub>')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}` },
        { tag: 'From Tangential Load', expr: `${mv('W<sub>r</sub>')}${mop('=')}${mv('W<sub>t</sub>')}${mop('&middot;')}${mfn('tan')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}${mop('&middot;')}${mfn('cos')}${mu('(')}${mv('&theta;<sub>c</sub>')}${mu(')')}` },
      ]),
      preset3d: 'threeQuarter',
    },
    {
      id: 'normalForce', dualView: true, cat: 'forces', mode: '3d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'W<sub>n</sub>', name: 'Total Normal Force',
      takeaway: 'The resultant 3D contact force acting perpendicular to the straight bevel tooth flank at the mean pitch point. It forms the full space diagonal of the orthogonal W<sub>t</sub>, W<sub>a</sub>, and W<sub>r</sub> force prism.',
      terms: [
        { sym: 'W<sub>n</sub>', def: 'Total normal tooth load perpendicular to bevel flank' },
        { sym: 'W<sub>t</sub>', def: 'Mean tangential transmitted force', ref: 'tangentialForce' },
        { sym: 'W<sub>s</sub>', def: 'Total separating force perpendicular to pitch cone', ref: 'separatingForce' },
        { sym: 'W<sub>a</sub>', def: 'Axial thrust force', ref: 'axialThrustForce' },
        { sym: 'W<sub>r</sub>', def: 'Radial force', ref: 'radialSeparatingForce' },
        { sym: '&theta;<sub>p</sub>', def: 'Tooth pressure angle', ref: 'pressureAngle' },
      ],
      formula: fstack([
        { tag: 'Orthogonal Components', expr: `${mv('W<sub>n</sub>')}${mop('=')}${msqrt(`${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>a</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>r</sub>')}<sup>2</sup>`)}${mop('=')}${msqrt(`${mv('W<sub>t</sub>')}<sup>2</sup>${mop('+')}${mv('W<sub>s</sub>')}<sup>2</sup>`)}` },
        { tag: 'Pressure Triangle (&theta;<sub>p</sub>)', expr: `${mv('W<sub>n</sub>')}${mop('=')}${frac(mv('W<sub>t</sub>'), `${mfn('cos')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`)}${mop('=')}${frac(mv('W<sub>s</sub>'), `${mfn('sin')}${mu('(')}${mv('&theta;<sub>p</sub>')}${mu(')')}`)}` },
      ]),
      preset3d: 'threeQuarter',
    },

    // -------------------------------------------------------------------------
    // 5. LEWIS STRENGTH & 3D SOLID
    // -------------------------------------------------------------------------
    {
      id: 'lewisBendingStrength', cat: 'strength', mode: '3d', spin: false, color: COL.amber, tint: COL.amberTint,
      sym: 'F<sub>b</sub>', name: 'Lewis Bending Strength',
      takeaway: 'The allowable tangential beam load of a straight bevel tooth evaluated with Tredgold virtual tooth form factor and a bevel taper factor. The taper factor reduces the outer-end beam capacity to account for the narrowing tooth profile from heel to toe.',
      terms: [
        { sym: 'F<sub>b</sub>', def: 'Allowable tangential bending load' },
        { sym: 'S<sub>d</sub>', def: 'Dynamic allowable bending stress' },
        { sym: 'F', def: 'Face width', ref: 'faceWidth' },
        { sym: 'Y, y', def: 'Lewis form factor evaluated at virtual teeth T<sub>v</sub>', ref: 'virtualTeeth' },
        { sym: 'A<sub>o</sub>', def: 'Outer cone distance', ref: 'coneDistance' },
      ],
      formula: fstack([
        { tag: 'US Customary (P<sub>d</sub>)', expr: `${mv('F<sub>b</sub>')}${mop('=')}${frac(`${mv('S<sub>d</sub>')}${mop('&middot;')}${mv('F')}${mop('&middot;')}${mv('Y')}`, mv('P<sub>d</sub>'))}${mu('(')}${mu('1')}${mop('&minus;')}${frac(mv('F'), mv('A<sub>o</sub>'))}${mu(')')}` },
        { tag: 'Metric (m)', expr: `${mv('F<sub>b</sub>')}${mop('=')}${mv('S<sub>d</sub>')}${mop('&middot;')}${mv('F')}${mop('&middot;')}${mv('y')}${mop('&middot;')}${mv('m')}${mu('(')}${frac(`${mv('A<sub>o</sub>')}${mop('&minus;')}${mv('F')}`, mv('A<sub>o</sub>'))}${mu(')')}` },
      ]),
      preset3d: 'front',
    },
    {
      id: 'bevel3D', cat: 'strength', mode: '3d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: '3D', name: '3D Intersecting Bevel Pair',
      takeaway: 'Strict orthographic 3D solid assembly showing a straight bevel pinion and mating bevel gear meshing along a shared pitch cone generator. Switch between acute, standard 90&deg;, and obtuse shaft angles, or fade into the axial cross-section to inspect the cone triangles inside.',
      terms: [
        { sym: 'T<sub>1</sub>', def: 'Bevel pinion tooth count on input shaft (typically at least 16 teeth)', ref: 'pitchConeAngle' },
        { sym: 'T<sub>2</sub>', def: 'Bevel gear tooth count on intersecting output shaft', ref: 'pitchConeAngle' },
        { sym: '&theta;<sub>c1</sub>, &theta;<sub>c2</sub>', def: 'Pinion and gear pitch cone angles (45&deg; each for miter gears)', ref: 'pitchConeAngle' },
        { sym: 'O', def: 'Common cone apex where shaft axes intersect', ref: 'shaftAngle' },
        { sym: 'A<sub>o</sub>', def: 'Shared outer cone distance', ref: 'coneDistance' },
      ],
      formula: fstack([
        { tag: 'Shaft Angle', expr: `${mu('&theta;<sub>s</sub>')}${mop('=')}${mv('&theta;<sub>c1</sub>')}${mop('+')}${mv('&theta;<sub>c2</sub>')}` },
        { tag: 'Tooth Ratio', expr: `${frac(mv('T<sub>2</sub>'), mv('T<sub>1</sub>'))}${mop('=')}${frac(`${mfn('sin')}${mu('(')}${mv('&theta;<sub>c2</sub>')}${mu(')')}`, `${mfn('sin')}${mu('(')}${mv('&theta;<sub>c1</sub>')}${mu(')')}`)}` },
      ]),
      preset3d: 'threeQuarter',
    },
  ];

  const BEVEL_CORE_IDS = [
    'pitchConeAngle',
    'shaftAngle',
    'coneDistance',
    'meanConeDistance',
    'pitchDia', 'equalPitch',
    'meanPitchDia', 'pitchLineVelocity',
    'outsideDia',
    'backConeRadius',
    'virtualTeeth',
    'addendum',
    'dedendum',
    'wholeDepth',
    'faceWidth',
    'pressureAngle',
    'tangentialForce',
    'separatingForce',
    'axialThrustForce',
    'radialSeparatingForce',
    'normalForce',
    'lewisBendingStrength',
    'bevel3D',
  ];

  // ===========================================================================
  // 2. INTERACTIVE STATE, DYNAMIC FORMULA HOOK & CLEAN CONTEXT BAR
  // ===========================================================================
  let bevelShaftDeg = 90;
  let bevelPhiDeg = 20;
  let bevelGammaDeg = 30;
  let exploded3D = false;
  let solidAlpha = 1.0;
  let showSection = false;
  let lastAutoPartKey = '__init__';
  /* === BEVEL_PITCH_SURFACE_STATE === */ let pitchConeViewMode = 'overlay';

  const FORCE_3D_IDS = ['pressureAngle', 'tangentialForce', 'separatingForce', 'axialThrustForce', 'radialSeparatingForce', 'normalForce'];
  const DEPTH_IDS = ['addendum', 'dedendum', 'wholeDepth', 'workingDepth', 'faceWidth', 'meanModule', 'lewisBendingStrength'];
  const TREDGOLD_IDS = ['backConeRadius', 'virtualTeeth'];
  const DIA_IDS = ['pitchDia', 'meanPitchDia', 'pitchLineVelocity', 'outsideDia', 'crownBacking'];
  const ANGLE_CONES_IDS = ['faceAngle', 'rootAngle'];
  const PINION_FOCUS_IDS = [...FORCE_3D_IDS, ...DEPTH_IDS, ...TREDGOLD_IDS, ...DIA_IDS, ...ANGLE_CONES_IDS];

  function isBevelPart3D(part) {
    if (!part) return false;
    if (part.mode === '2d') return false;
    return true;
  }

  function getBevelFormula(part) {
    if (!part) return null;
    if (part.id === 'pitchConeAngle') {
      return bevelShaftDeg === 90 ? FORMULA_CONE_90 : FORMULA_CONE_OBLIQUE;
    }
    return null;
  }

  function applyFadeMode(mode) {
    if (mode === 'solid') {
      solidAlpha = 1.0;
      showSection = false;
    } else if (mode === 'fade') {
      solidAlpha = 0.20;
      showSection = true;
    } else {
      solidAlpha = 0.0;
      showSection = true;
    }
  }

  function getFadeMode() {
    if (!showSection && solidAlpha >= 0.95) return 'solid';
    if (solidAlpha <= 0.03) return 'section';
    return 'fade';
  }

  function syncDefaultFadeForPart(part) {
    const key = part ? part.id : '__overview__';
    if (key === lastAutoPartKey) return;
    lastAutoPartKey = key;
    if (!part || part.id === 'bevel3D') {
      applyFadeMode('solid');
    } else {
      applyFadeMode('fade');
    }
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

  function fadeControlsHtml() {
    const fm = getFadeMode();
    const pct = Math.round(solidAlpha * 100);
    return `
      <div class="seg-group" role="group" aria-label="Cross section fade mode">
        <button type="button" class="seg-btn ${fm === 'solid' ? 'active' : ''}" data-bfade="solid">3D Solid</button>
        <button type="button" class="seg-btn ${fm === 'fade' ? 'active' : ''}" data-bfade="fade">Fade Section</button>
        <button type="button" class="seg-btn ${fm === 'section' ? 'active' : ''}" data-bfade="section">Section</button>
      </div>
      ${fm === 'fade' ? `
        <div class="ctx-slider-panel">
          <span class="ctx-label">3D <span id="bFadeRead">${pct}</span>%</span>
          <input type="range" min="0" max="100" step="5" value="${pct}" class="flat-range" id="bFadeSlider" />
        </div>
      ` : ''}
    `;
  }

  function bindCommonBevelControls(bar, part, refreshView) {
    bar.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const key = b.dataset.preset;
        activePreset3D = key;
        targetYaw3D = PRESETS_3D[key].yaw;
        targetPitch3D = PRESETS_3D[key].pitch;
        renderBevelContextBar(part, bar, refreshView);
      });
    });

    bar.querySelectorAll('[data-bfade]').forEach((b) => {
      b.addEventListener('click', () => {
        const mode = b.dataset.bfade;
        applyFadeMode(mode);
        if (mode === 'section') {
          activePreset3D = 'front';
          targetYaw3D = PRESETS_3D.front.yaw;
          targetPitch3D = PRESETS_3D.front.pitch;
        } else if (mode === 'solid' && activePreset3D === 'front') {
          activePreset3D = 'threeQuarter';
          targetYaw3D = PRESETS_3D.threeQuarter.yaw;
          targetPitch3D = PRESETS_3D.threeQuarter.pitch;
        }
        renderBevelContextBar(part, bar, refreshView);
      });
    });

    const sFade = document.getElementById('bFadeSlider');
    const rFade = document.getElementById('bFadeRead');
    if (sFade && rFade) {
      const setFade = (v) => {
        const pct = Math.max(0, Math.min(100, parseInt(v, 10) || 0));
        solidAlpha = pct / 100;
        showSection = pct < 98;
        sFade.value = String(pct);
        rFade.textContent = String(pct);
      };
      sFade.addEventListener('input', (e) => setFade(e.target.value));
      sFade.addEventListener('change', (e) => setFade(e.target.value));
    }
  }

  function renderBevelContextBar(part, bar, refreshView) {
    syncDefaultFadeForPart(part);
    /* === BEVEL_2D_DUAL_CTX_START === */
    if (part && typeof isPart3D === 'function' && !isPart3D(getActiveGear(), part)) {
      const pid = part.id;
      if (pid === 'pitchConeAngle' || pid === 'shaftAngle') {
        bar.classList.remove('is-hidden');
        bar.innerHTML = `
          <div class="ctx-cluster">
            <div class="seg-group" role="group" aria-label="Shaft angle">
              <button type="button" class="seg-btn ${bevelShaftDeg === 60 ? 'active' : ''}" data-bsigma="60">&theta;<sub>s</sub> 60&deg;</button>
              <button type="button" class="seg-btn ${bevelShaftDeg === 90 ? 'active' : ''}" data-bsigma="90">&theta;<sub>s</sub> 90&deg;</button>
              <button type="button" class="seg-btn ${bevelShaftDeg === 110 ? 'active' : ''}" data-bsigma="110">&theta;<sub>s</sub> 110&deg;</button>
            </div>
          </div>
        `;
        bar.querySelectorAll('[data-bsigma]').forEach((b) => {
          b.addEventListener('click', () => {
            bevelShaftDeg = parseInt(b.dataset.bsigma, 10) || 90;
            if (typeof refreshView === 'function') refreshView(part, false);
            else renderBevelContextBar(part, bar, refreshView);
          });
        });
        return true;
      }
      if (FORCE_3D_IDS.includes(pid) && pid !== 'tangentialForce') {
        const showGamma = pid === 'axialThrustForce' || pid === 'radialSeparatingForce';
        bar.classList.remove('is-hidden');
        bar.innerHTML = `
          <div class="ctx-cluster">
            <div class="seg-group" role="group" aria-label="Pressure angle">
              <span class="pa-toggle-label" title="Tooth Pressure Angle">Pressure Angle (&alpha;)</span>
              <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 14.5) < 0.1 ? 'active' : ''}" data-bphi="14.5">14.5&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 20) < 0.1 ? 'active' : ''}" data-bphi="20">20&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 25) < 0.1 ? 'active' : ''}" data-bphi="25">25&deg;</button>
            </div>
            ${showGamma ? `
              <div class="ctx-slider-panel">
                <span class="ctx-label">&theta;<sub>c</sub> = <span id="bGamRead">${bevelGammaDeg.toFixed(0)}</span>&deg;</span>
                <input type="range" min="18" max="45" step="1" value="${bevelGammaDeg}" class="flat-range" id="bGamSlider" />
              </div>
            ` : ''}
          </div>
        `;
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
            bevelGammaDeg = Math.max(18, Math.min(45, Math.round(parseFloat(v) || 30)));
            sG.value = String(bevelGammaDeg);
            rG.textContent = bevelGammaDeg.toFixed(0);
          };
          sG.addEventListener('input', (e) => setG(e.target.value));
          sG.addEventListener('change', (e) => setG(e.target.value));
        }
        return true;
      }
      bar.classList.add('is-hidden');
      return true;
    }
    /* === BEVEL_2D_DUAL_CTX_END === */
    /* === BEVEL_PITCH_SURFACE_CTX_START === */
    if (part && part.id === 'pitchSurfaceCone') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="seg-group" role="group" aria-label="Pitch surface view">
            <button type="button" class="seg-btn ${pitchConeViewMode === 'overlay' ? 'active' : ''}" data-psmode="overlay">Surface + Teeth</button>
            <button type="button" class="seg-btn ${pitchConeViewMode === 'cones' ? 'active' : ''}" data-psmode="cones">Friction Cones</button>
            <button type="button" class="seg-btn ${pitchConeViewMode === 'cutaway' ? 'active' : ''}" data-psmode="cutaway">Cutaway</button>
          </div>
          <div class="seg-group" role="group" aria-label="Shaft angle">
            <button type="button" class="seg-btn ${bevelShaftDeg === 60 ? 'active' : ''}" data-bsigma="60">&theta;<sub>s</sub> 60&deg;</button>
            <button type="button" class="seg-btn ${bevelShaftDeg === 90 ? 'active' : ''}" data-bsigma="90">&theta;<sub>s</sub> 90&deg;</button>
            <button type="button" class="seg-btn ${bevelShaftDeg === 110 ? 'active' : ''}" data-bsigma="110">&theta;<sub>s</sub> 110&deg;</button>
          </div>
        </div>
      `;
      bindCommonBevelControls(bar, part, refreshView);
      bar.querySelectorAll('[data-psmode]').forEach((b) => {
        b.addEventListener('click', () => {
          pitchConeViewMode = b.dataset.psmode || 'overlay';
          if (typeof refreshView === 'function') refreshView(part, false);
          else renderBevelContextBar(part, bar, refreshView);
        });
      });
      bar.querySelectorAll('[data-bsigma]').forEach((b) => {
        b.addEventListener('click', () => {
          bevelShaftDeg = parseInt(b.dataset.bsigma, 10) || 90;
          if (typeof refreshView === 'function') refreshView(part, false);
          else renderBevelContextBar(part, bar, refreshView);
        });
      });
      return true;
    }
    /* === BEVEL_PITCH_SURFACE_CTX_END === */
    /* BEVEL_OVERVIEW_2D_CTX */
    if (!part && typeof isPart3D === 'function' && !isPart3D(getActiveGear(), null)) {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          <div class="seg-group" role="group" aria-label="Shaft angle">
            <button type="button" class="seg-btn ${bevelShaftDeg === 60 ? 'active' : ''}" data-bsigma="60">&theta;<sub>s</sub> 60&deg;</button>
            <button type="button" class="seg-btn ${bevelShaftDeg === 90 ? 'active' : ''}" data-bsigma="90">&theta;<sub>s</sub> 90&deg;</button>
            <button type="button" class="seg-btn ${bevelShaftDeg === 110 ? 'active' : ''}" data-bsigma="110">&theta;<sub>s</sub> 110&deg;</button>
          </div>
        </div>
      `;
      bar.querySelectorAll('[data-bsigma]').forEach((b) => {
        b.addEventListener('click', () => {
          bevelShaftDeg = parseInt(b.dataset.bsigma, 10) || 90;
          if (typeof refreshView === 'function') refreshView(part, false);
          else renderBevelContextBar(part, bar, refreshView);
        });
      });
      return true;
    }
    bar.classList.remove('is-hidden');
    const id = part ? part.id : null;

    if (id && FORCE_3D_IDS.includes(id)) {
      const showForceControls = id !== 'tangentialForce';
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          ${showForceControls ? `
            <div class="seg-group" role="group" aria-label="Pressure angle">
              <span class="pa-toggle-label" title="Tooth Pressure Angle">Pressure Angle (&alpha;)</span><button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 14.5) < 0.1 ? 'active' : ''}" data-bphi="14.5">14.5&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 20) < 0.1 ? 'active' : ''}" data-bphi="20">20&deg;</button>
              <button type="button" class="seg-btn ${Math.abs(bevelPhiDeg - 25) < 0.1 ? 'active' : ''}" data-bphi="25">25&deg;</button>
            </div>
            <div class="ctx-slider-panel">
              <span class="ctx-label">&theta;<sub>c</sub> = <span id="bGamRead">${bevelGammaDeg.toFixed(0)}</span>&deg;</span>
              <input type="range" min="18" max="45" step="1" value="${bevelGammaDeg}" class="flat-range" id="bGamSlider" />
            </div>
          ` : ''}
        </div>
      `;
      bindCommonBevelControls(bar, part, refreshView);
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
          bevelGammaDeg = Math.max(18, Math.min(45, Math.round(parseFloat(v) || 30)));
          sG.value = String(bevelGammaDeg);
          rG.textContent = bevelGammaDeg.toFixed(0);
        };
        sG.addEventListener('input', (e) => setG(e.target.value));
        sG.addEventListener('change', (e) => setG(e.target.value));
      }
      return true;
    }

    let extraHtml = '';
    if (!part || id === 'bevel3D') {
      extraHtml = `
        <div class="seg-group" role="group" aria-label="Shaft angle">
          <button type="button" class="seg-btn ${bevelShaftDeg === 60 ? 'active' : ''}" data-bsigma="60">&theta;<sub>s</sub> 60&deg;</button>
          <button type="button" class="seg-btn ${bevelShaftDeg === 90 ? 'active' : ''}" data-bsigma="90">&theta;<sub>s</sub> 90&deg;</button>
          <button type="button" class="seg-btn ${bevelShaftDeg === 110 ? 'active' : ''}" data-bsigma="110">&theta;<sub>s</sub> 110&deg;</button>
        </div>
        <div class="seg-group" role="group" aria-label="Assembly layout">
          <button type="button" class="seg-btn ${!exploded3D ? 'active' : ''}" data-bexp="0">Assembled</button>
          <button type="button" class="seg-btn ${exploded3D ? 'active' : ''}" data-bexp="1">Exploded</button>
        </div>
      `;
    } else if (id === 'pitchConeAngle' || id === 'shaftAngle') {
      extraHtml = `
        <div class="seg-group" role="group" aria-label="Shaft angle">
          <button type="button" class="seg-btn ${bevelShaftDeg === 60 ? 'active' : ''}" data-bsigma="60">&theta;<sub>s</sub> 60&deg;</button>
          <button type="button" class="seg-btn ${bevelShaftDeg === 90 ? 'active' : ''}" data-bsigma="90">&theta;<sub>s</sub> 90&deg;</button>
          <button type="button" class="seg-btn ${bevelShaftDeg === 110 ? 'active' : ''}" data-bsigma="110">&theta;<sub>s</sub> 110&deg;</button>
        </div>
      `;
    }

    bar.innerHTML = `
      <div class="ctx-cluster">
        ${presetButtonsHtml()}
        ${fadeControlsHtml()}
        ${extraHtml}
      </div>
    `;

    bindCommonBevelControls(bar, part, refreshView);
    bar.querySelectorAll('[data-bexp]').forEach((b) => {
      b.addEventListener('click', () => {
        exploded3D = b.dataset.bexp === '1';
        renderBevelContextBar(part, bar, refreshView);
      });
    });
    bar.querySelectorAll('[data-bsigma]').forEach((b) => {
      b.addEventListener('click', () => {
        bevelShaftDeg = parseInt(b.dataset.bsigma, 10) || 90;
        if (typeof refreshView === 'function') refreshView(part, false);
        else renderBevelContextBar(part, bar, refreshView);
      });
    });
    return true;
  }

  // ===========================================================================
  // 3. SHARED DRAWING PRIMITIVES & COLLISION-FREE LABEL PLACER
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

  // ===========================================================================
  // 4. 3D MATH & WATERTIGHT 2-MANIFOLD BEVEL SOLIDS (PAIR + STANDALONE PINION)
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

  let activeOrthoDiv = 250;
  let activeScreenOffX = 0;
  let activeScreenOffY = 8;

  function projectOrtho(p) {
    const r = rotateOrtho(p, yaw3D, pitch3D);
    const sc = Math.min(viewW, viewH) / activeOrthoDiv;
    return {
      x: viewW * 0.5 + activeScreenOffX * sc + r.x * sc,
      y: viewH * 0.5 + activeScreenOffY - r.y * sc,
      z: r.z,
    };
  }

  function attachMeshEdges(faces, stats, creaseCos = 0.86) {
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
        stats.openEdges++;
        faces[lst[0].fi].creases[lst[0].e] = true;
      } else {
        stats.nonManifold++;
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

  function buildBevelGearMesh3D(z, gammaRad, ao, faceW, ha, hf, rBore, tintRgb, stats) {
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
      const r = Math.max(rBore + 2.0, s * sg + dh * cg);
      const y = s * cg - dh * sg;
      return { x: r * Math.cos(theta), y, z: r * Math.sin(theta) };
    };

    const ptCyl = (r, y, theta) => ({ x: r * Math.cos(theta), y, z: r * Math.sin(theta) });

    const rOutRoot = Math.max(rBore + 2.0, ao * sg - hf * cg);
    const rInRoot  = Math.max(rBore + 2.0, ai * sg - hf * scaleIn * cg);
    const yOutRoot = ao * cg + hf * sg;
    const yBack    = yOutRoot + 6.0;
    const yFront   = ai * cg + hf * scaleIn * sg;

    const backRadii = [
      rBore,
      rBore + (rInRoot - rBore) * 0.35,
      rBore + (rInRoot - rBore) * 0.70,
      rInRoot,
      rInRoot + (rOutRoot - rInRoot) * 0.33,
      rInRoot + (rOutRoot - rInRoot) * 0.67,
      rOutRoot,
    ];
    const frontRadii = [
      rBore,
      rBore + (rInRoot - rBore) * 0.33,
      rBore + (rInRoot - rBore) * 0.67,
      rInRoot,
    ];

    const step = (Math.PI * 2) / z;
    const hBase = step * 0.30;
    const hTip  = step * 0.16;
    const s1 = scaleIn + (1.0 - scaleIn) * (1 / 3);
    const s2 = scaleIn + (1.0 - scaleIn) * (2 / 3);
    const toothSlices = [[1.0, s2], [s2, s1], [s1, scaleIn]];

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
        for (let ri = 0; ri < backRadii.length - 1; ri++) {
          const rA = backRadii[ri], rB = backRadii[ri + 1];
          addPoly([ptCyl(rA, yBack, sb), ptCyl(rB, yBack, sb), ptCyl(rB, yBack, sa), ptCyl(rA, yBack, sa)]);
        }
        addPoly([ptCyl(rOutRoot, yOutRoot, sa), ptCyl(rOutRoot, yBack, sa), ptCyl(rOutRoot, yBack, sb), ptCyl(rOutRoot, yOutRoot, sb)]);
        for (let ri = 0; ri < frontRadii.length - 1; ri++) {
          const rA = frontRadii[ri], rB = frontRadii[ri + 1];
          addPoly([ptCyl(rA, yFront, sa), ptCyl(rB, yFront, sa), ptCyl(rB, yFront, sb), ptCyl(rA, yFront, sb)]);
        }
        addPoly([ptCyl(rBore, yFront, sb), ptCyl(rBore, yBack, sb), ptCyl(rBore, yBack, sa), ptCyl(rBore, yFront, sa)]);
      }

      addPoly([ringPt(1.0, -hf, a4), ringPt(1.0, ha, a3), ringPt(1.0, ha, a2), ringPt(1.0, -hf, a1)]);
      addPoly([ringPt(scaleIn, -hf, a1), ringPt(scaleIn, ha, a2), ringPt(scaleIn, ha, a3), ringPt(scaleIn, -hf, a4)]);

      const prof = [[-hf, a0], [-hf, a1], [ha, a2], [ha, a3], [-hf, a4], [-hf, a5]];
      for (let sl = 0; sl < toothSlices.length; sl++) {
        const [sHi, sLo] = toothSlices[sl];
        for (let k = 0; k < prof.length - 1; k++) {
          const [dha, aa] = prof[k];
          const [dhb, ab] = prof[k + 1];
          addPoly([ringPt(sHi, dha, aa), ringPt(sHi, dhb, ab), ringPt(sLo, dhb, ab), ringPt(sLo, dha, aa)]);
        }
      }
    }
    return attachMeshEdges(faces, stats);
  }

  function buildShaftMesh3D(r, y0, y1, segs, tintRgb, stats) {
    const faces = [];
    const addPoly = (verts) => {
      const e1 = { x: verts[1].x - verts[0].x, y: verts[1].y - verts[0].y, z: verts[1].z - verts[0].z };
      const e2 = { x: verts[2].x - verts[0].x, y: verts[2].y - verts[0].y, z: verts[2].z - verts[0].z };
      faces.push({ verts, normal: vNorm(vCross(e1, e2)), tintRgb });
    };
    const pt = (rr, a, yy) => ({ x: rr * Math.cos(a), y: yy, z: rr * Math.sin(a) });
    const yMid = (y0 + y1) * 0.5;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      addPoly([pt(r, a0, y0), pt(r, a0, yMid), pt(r, a1, yMid), pt(r, a1, y0)]);
      addPoly([pt(r, a0, yMid), pt(r, a0, y1), pt(r, a1, y1), pt(r, a1, yMid)]);
      addPoly([{ x: 0, y: y1, z: 0 }, pt(r, a1, y1), pt(r, a0, y1)]);
      addPoly([{ x: 0, y: y0, z: 0 }, pt(r, a0, y0), pt(r, a1, y0)]);
    }
    return attachMeshEdges(faces, stats);
  }

  const T1_3D = 16;
  const T2_3D = 32;
  const AO_3D = 104;
  const FW_3D = 32;
  const HA_3D = 5.2;
  const HF_3D = 6.5;

  const pairCache = new Map();
  const singleCache = new Map();

  function getSingleBevel3D(gammaDeg) {
    const key = Math.max(18, Math.min(45, Math.round(gammaDeg)));
    if (singleCache.has(key)) return singleCache.get(key);
    const gam = (key * Math.PI) / 180;
    const stats = { openEdges: 0, nonManifold: 0 };
    const rBore = Math.max(7.0, Math.min(11.0, (AO_3D - FW_3D) * Math.sin(gam) * 0.38));
    const gear = buildBevelGearMesh3D(18, gam, AO_3D, FW_3D, HA_3D, HF_3D, rBore, [178, 214, 255], stats);
    const shaft = buildShaftMesh3D(rBore - 0.3, (AO_3D - FW_3D) * Math.cos(gam) + 2, AO_3D * Math.cos(gam) + 32, 24, [212, 198, 246], stats);
    const mesh = concatMeshes(gear, shaft);
    const entry = {
      gammaDeg: key, gam, rBore, mesh,
      openEdges: stats.openEdges,
      nonManifold: stats.nonManifold,
      vol: computeSignedVolume(mesh),
    };
    singleCache.set(key, entry);
    return entry;
  }

  function getBevelPair3D(sigmaDeg) {
    if (pairCache.has(sigmaDeg)) return pairCache.get(sigmaDeg);
    const sigRad = (sigmaDeg * Math.PI) / 180;
    const gam1 = Math.atan2(Math.sin(sigRad), (T2_3D / T1_3D) + Math.cos(sigRad));
    const gam2 = sigRad - gam1;
    const stats = { openEdges: 0, nonManifold: 0 };

    const rBore1 = Math.max(6.5, Math.min(9.5, (AO_3D - FW_3D) * Math.sin(gam1) * 0.42));
    const rBore2 = Math.max(8.5, Math.min(11.0, (AO_3D - FW_3D) * Math.sin(gam2) * 0.32));

    const pinGear = buildBevelGearMesh3D(T1_3D, gam1, AO_3D, FW_3D, HA_3D, HF_3D, rBore1, [178, 214, 255], stats);
    const pinShaft = buildShaftMesh3D(rBore1 - 0.3, (AO_3D - FW_3D) * Math.cos(gam1) + 2, AO_3D * Math.cos(gam1) + 32, 24, [212, 198, 246], stats);
    const pinionMesh = concatMeshes(pinGear, pinShaft);

    const wheelGear = buildBevelGearMesh3D(T2_3D, gam2, AO_3D, FW_3D, HA_3D, HF_3D, rBore2, [174, 234, 210], stats);
    const wheelShaft = buildShaftMesh3D(rBore2 - 0.3, (AO_3D - FW_3D) * Math.cos(gam2) + 3, AO_3D * Math.cos(gam2) + 34, 24, [212, 198, 246], stats);
    const gearMesh = concatMeshes(wheelGear, wheelShaft);

    const entry = {
      sigmaDeg, sigRad, gam1, gam2, rBore1, rBore2,
      pinionMesh, gearMesh,
      openEdges: stats.openEdges,
      nonManifold: stats.nonManifold,
      pinionVol: computeSignedVolume(pinionMesh),
      gearVol: computeSignedVolume(gearMesh),
    };
    pairCache.set(sigmaDeg, entry);
    return entry;
  }

  function transformBevelFaces(mesh, rotY, tiltZ, tx, ty, tz, outList, keyLight, alpha, neutralGray = false) {
    if (alpha <= 0.01) return;
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cz = Math.cos(tiltZ), sz = Math.sin(tiltZ);
    const n = mesh.length;
    const isFront = new Uint8Array(n);
    const nCams = new Array(n);

    const mapVec = (v) => {
      const rx = v.x * cy + v.z * sy;
      const ry = v.y;
      const rz = -v.x * sy + v.z * cy;
      return { x: rx * cz - ry * sz, y: rx * sz + ry * cz, z: rz };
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
      const ndl = Math.max(0, vDot(nCams[i], keyLight));
      let fill;
      if (neutralGray) {
        const g = Math.round(212 + 40 * (0.35 + 0.65 * ndl));
        fill = `rgb(${g},${g},${g})`;
      } else {
        const shade = 0.68 + 0.32 * ndl;
        const [r0, g0, b0] = f.tintRgb;
        fill = `rgb(${Math.round(r0 * shade)},${Math.round(g0 * shade)},${Math.round(b0 * shade)})`;
      }
      outList.push({ proj, avgZ: avgZ / kLen, fill, edges, alpha });
    }
  }

  // ===========================================================================
  // 5. 3D GEOMETRY & AXIAL CROSS-SECTION OVERLAY HELPERS (Z = 0 PLANE)
  // ===========================================================================
  function draw3DLine(p1, p2, col, lw = 1.6, dash = []) {
    const s1 = projectOrtho(p1), s2 = projectOrtho(p2);
    ctx3d.save();
    ctx3d.strokeStyle = col;
    ctx3d.lineWidth = lw;
    ctx3d.setLineDash(dash);
    ctx3d.beginPath();
    ctx3d.moveTo(s1.x, s1.y);
    ctx3d.lineTo(s2.x, s2.y);
    ctx3d.stroke();
    ctx3d.restore();
  }

  function draw3DArrow(p1, p2, col, lw = 2.4, both = false, dashed = false) {
    const s1 = projectOrtho(p1);
    const s2 = projectOrtho(p2);
    drawVector(ctx3d, s1.x, s1.y, s2.x, s2.y, col, lw, both, dashed);
  }

  function draw3DPoly(pts3, fillCol, strokeCol, lw = 1.5, dash = []) {
    const pts = pts3.map(projectOrtho);
    ctx3d.save();
    ctx3d.beginPath();
    ctx3d.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx3d.lineTo(pts[i].x, pts[i].y);
    ctx3d.closePath();
    if (fillCol) {
      ctx3d.fillStyle = fillCol;
      ctx3d.fill();
    }
    if (strokeCol) {
      ctx3d.strokeStyle = strokeCol;
      ctx3d.lineWidth = lw;
      ctx3d.setLineDash(dash);
      ctx3d.stroke();
    }
    ctx3d.restore();
  }

  function draw3DCircleYZ(xCenter, yCenter, radius, strokeCol, lw = 2.2, dash = []) {
    const segs = 44;
    ctx3d.save();
    ctx3d.strokeStyle = strokeCol;
    ctx3d.lineWidth = lw;
    ctx3d.setLineDash(dash);
    ctx3d.beginPath();
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const p = projectOrtho({ x: xCenter, y: yCenter + radius * Math.cos(a), z: radius * Math.sin(a) });
      if (i === 0) ctx3d.moveTo(p.x, p.y);
      else ctx3d.lineTo(p.x, p.y);
    }
    ctx3d.stroke();
    ctx3d.restore();
  }

  function draw3DRightAngle(V, vA, vB, size, color = COL.ink) {
    const uA = vNorm(vA), uB = vNorm(vB);
    const p1 = projectOrtho({ x: V.x + uA.x * size, y: V.y + uA.y * size, z: V.z + uA.z * size });
    const p2 = projectOrtho({ x: V.x + (uA.x + uB.x) * size, y: V.y + (uA.y + uB.y) * size, z: V.z + (uA.z + uB.z) * size });
    const p3 = projectOrtho({ x: V.x + uB.x * size, y: V.y + uB.y * size, z: V.z + uB.z * size });
    ctx3d.save();
    ctx3d.strokeStyle = color;
    ctx3d.lineWidth = 1.35;
    ctx3d.beginPath();
    ctx3d.moveTo(p1.x, p1.y); ctx3d.lineTo(p2.x, p2.y); ctx3d.lineTo(p3.x, p3.y);
    ctx3d.stroke();
    ctx3d.restore();
  }

  function draw3DAngleSector(V, vA, vB, radius, strokeCol, fillCol, arcOnly = false) {
    const uA = vNorm(vA), uB = vNorm(vB);
    const dot = Math.max(-1, Math.min(1, vDot(uA, uB)));
    const ang = Math.acos(dot);
    if (ang < 0.02) return projectOrtho(V);
    const steps = 18;
    const arcPts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const wA = Math.sin((1 - t) * ang) / Math.sin(ang);
      const wB = Math.sin(t * ang) / Math.sin(ang);
      arcPts.push(projectOrtho({
        x: V.x + (uA.x * wA + uB.x * wB) * radius,
        y: V.y + (uA.y * wA + uB.y * wB) * radius,
        z: V.z + (uA.z * wA + uB.z * wB) * radius,
      }));
    }
    ctx3d.save();
    if (arcOnly) {
      ctx3d.beginPath();
      ctx3d.moveTo(arcPts[0].x, arcPts[0].y);
      for (let i = 1; i < arcPts.length; i++) ctx3d.lineTo(arcPts[i].x, arcPts[i].y);
      ctx3d.strokeStyle = strokeCol;
      ctx3d.lineWidth = 2.0;
      ctx3d.stroke();
    } else {
      const sV = projectOrtho(V);
      ctx3d.beginPath();
      ctx3d.moveTo(sV.x, sV.y);
      for (let i = 0; i < arcPts.length; i++) ctx3d.lineTo(arcPts[i].x, arcPts[i].y);
      ctx3d.closePath();
      ctx3d.fillStyle = fillCol;
      ctx3d.fill();
      ctx3d.strokeStyle = strokeCol;
      ctx3d.lineWidth = 1.6;
      ctx3d.stroke();
    }
    ctx3d.restore();
    return arcPts[Math.floor(arcPts.length / 2)];
  }

  function drawAxialCrossSection3D(O, axisAng, gam, rBore, bodyFill, toothFill, strokeCol, drawMeshTooth) {
    const uAx = { x: Math.cos(axisAng), y: Math.sin(axisAng) };
    const uP1 = { x: -Math.sin(axisAng), y: Math.cos(axisAng) };
    const uP2 = { x: Math.sin(axisAng), y: -Math.cos(axisAng) };
    const sg = Math.sin(gam), cg = Math.cos(gam);
    const ai = AO_3D - FW_3D;

    const ptAx = (uP, s, r) => ({
      x: O.x + s * uAx.x + r * uP.x,
      y: O.y + s * uAx.y + r * uP.y,
      z: O.z,
    });
    const ptC = (uP, dist, dh) => {
      const k = dist / AO_3D;
      const s = dist * cg - (dh * k) * sg;
      const r = dist * sg + (dh * k) * cg;
      return ptAx(uP, s, r);
    };

    const sInBore  = ai * cg + HF_3D * (ai / AO_3D) * sg;
    const sOutRoot = AO_3D * cg + HF_3D * sg;
    const sBack    = sOutRoot + 6.0;
    const rOutRoot = Math.max(rBore + 2.0, AO_3D * sg - HF_3D * cg);

    for (const uP of [uP1, uP2]) {
      draw3DPoly([
        ptAx(uP, sInBore, rBore),
        ptC(uP, ai, -HF_3D),
        ptC(uP, AO_3D, -HF_3D),
        ptAx(uP, sBack, rOutRoot),
        ptAx(uP, sBack, rBore),
      ], bodyFill, strokeCol, 1.15);
    }

    draw3DPoly([
      ptAx(uP1, sInBore - 2, rBore - 0.5),
      ptAx(uP1, sBack + 26, rBore - 0.5),
      ptAx(uP2, sBack + 26, rBore - 0.5),
      ptAx(uP2, sInBore - 2, rBore - 0.5),
    ], 'rgba(212, 198, 246, 0.22)', COL.gray500, 1.0);

    const meshSide = axisAng === 0 ? uP1 : uP2;
    const outerSide = axisAng === 0 ? uP2 : uP1;
    draw3DPoly([
      ptC(outerSide, ai, -HF_3D), ptC(outerSide, ai, HA_3D),
      ptC(outerSide, AO_3D, HA_3D), ptC(outerSide, AO_3D, -HF_3D),
    ], toothFill, strokeCol, 1.35);

    if (drawMeshTooth) {
      draw3DPoly([
        ptC(meshSide, ai, -HF_3D), ptC(meshSide, ai, HA_3D),
        ptC(meshSide, AO_3D, HA_3D), ptC(meshSide, AO_3D, -HF_3D),
      ], toothFill, strokeCol, 1.4);
    } else {
      draw3DLine(ptC(meshSide, ai, HA_3D), ptC(meshSide, AO_3D, HA_3D), strokeCol, 1.05, [4, 3]);
    }
  }

  // ===========================================================================
  // 6. MAIN 3D BEVEL RENDERER (STRICT FORMULA-ONLY HIGHLIGHTS)
  // ===========================================================================
  const PRISM_FOCUS = {
    pressureAngle:         { Wt: 1.00, Ws: 1.00, Wn: 1.00, Wa: 0.22, Wr: 0.22, phi: 1.00, gam: 0.00 },
    separatingForce:       { Wt: 0.78, Ws: 1.00, Wn: 0.42, Wa: 0.78, Wr: 0.78, phi: 0.85, gam: 0.85 },
    axialThrustForce:      { Wt: 0.38, Ws: 0.92, Wn: 0.26, Wa: 1.00, Wr: 0.45, phi: 0.26, gam: 1.00 },
    radialSeparatingForce: { Wt: 0.38, Ws: 0.92, Wn: 0.26, Wa: 0.45, Wr: 1.00, phi: 0.26, gam: 1.00 },
    normalForce:           { Wt: 0.80, Ws: 0.35, Wn: 1.00, Wa: 0.80, Wr: 0.80, phi: 0.85, gam: 0.00 },
  };

  /* === BEVEL_PITCH_SURFACE_HELPER_START === */
  function buildPitchConeSurfaceFaces(O, axisAng, gam, l0, l1, segs, spinPhase, baseRgb, surfaceAlpha, keyLight, isBand) {
    const ca = Math.cos(axisAng), sa = Math.sin(axisAng);
    const uAx = { x: ca, y: sa, z: 0 };
    const uN1 = { x: -sa, y: ca, z: 0 };
    const cg = Math.cos(gam), sg = Math.sin(gam);

    const conePt = (L, phi) => {
      const r = L * sg;
      const ax = L * cg;
      const cp = Math.cos(phi), sp = Math.sin(phi);
      return {
        x: O.x + ax * uAx.x + r * cp * uN1.x,
        y: O.y + ax * uAx.y + r * cp * uN1.y,
        z: O.z + r * sp,
      };
    };

    const coneNorm = (phi) => {
      const cp = Math.cos(phi), sp = Math.sin(phi);
      return {
        x: cg * cp * uN1.x - sg * uAx.x,
        y: cg * cp * uN1.y - sg * uAx.y,
        z: cg * sp,
      };
    };

    const faces = [];
    for (let i = 0; i < segs; i++) {
      const phi0 = spinPhase + (i / segs) * Math.PI * 2;
      const phi1 = spinPhase + ((i + 1) / segs) * Math.PI * 2;
      const phiMid = (phi0 + phi1) * 0.5;
      const nWorld = coneNorm(phiMid);
      const nCam = rotateOrtho(nWorld, yaw3D, pitch3D);
      const front = nCam.z >= -0.02;

      const pts3 = l0 <= 0.01
        ? [O, conePt(l1, phi0), conePt(l1, phi1)]
        : [conePt(l0, phi0), conePt(l1, phi0), conePt(l1, phi1), conePt(l0, phi1)];

      const proj = pts3.map(projectOrtho);
      let avgZ = 0;
      for (let k = 0; k < proj.length; k++) avgZ += proj[k].z;
      avgZ /= proj.length;

      const ndl = Math.max(0.15, Math.abs(vDot(nCam, keyLight)));
      const shade = 0.68 + 0.36 * ndl;
      const stripe = isBand && (i % 4 === 0) ? 0.86 : 1.0;
      const rC = Math.min(255, Math.round(baseRgb[0] * shade * stripe));
      const gC = Math.min(255, Math.round(baseRgb[1] * shade * stripe));
      const bC = Math.min(255, Math.round(baseRgb[2] * shade * stripe));

      faces.push({
        proj,
        avgZ,
        fill: `rgba(${rC},${gC},${bC},${(front ? surfaceAlpha : surfaceAlpha * 0.42).toFixed(3)})`,
        stroke: isBand && (i % 4 === 0) ? `rgba(${baseRgb[0]},${baseRgb[1]},${baseRgb[2]},${front ? '0.45' : '0.16'})` : null,
      });
    }
    return faces;
  }

  function drawPitchConeRing3D(O, axisAng, gam, L, strokeCol, lw, dash) {
    const ca = Math.cos(axisAng), sa = Math.sin(axisAng);
    const cg = Math.cos(gam), sg = Math.sin(gam);
    const r = L * sg;
    const ax = L * cg;
    const segs = 40;
    ctx3d.save();
    ctx3d.strokeStyle = strokeCol;
    ctx3d.lineWidth = lw;
    ctx3d.setLineDash(dash || []);
    ctx3d.beginPath();
    for (let i = 0; i <= segs; i++) {
      const phi = (i / segs) * Math.PI * 2;
      const cp = Math.cos(phi), sp = Math.sin(phi);
      const pt = projectOrtho({
        x: O.x + ax * ca - r * cp * sa,
        y: O.y + ax * sa + r * cp * ca,
        z: O.z + r * sp,
      });
      if (i === 0) ctx3d.moveTo(pt.x, pt.y);
      else ctx3d.lineTo(pt.x, pt.y);
    }
    ctx3d.stroke();
    ctx3d.restore();
  }

  function renderPitchSurfaceAndCone3D(O, sigRad, gam1, gam2, ai, am, rBore1, rBore2, thP, thG, keyLight, isNarrow) {
    const isConesOnly = pitchConeViewMode === 'cones';
    const isCutaway = pitchConeViewMode === 'cutaway';

    if (isCutaway) {
      drawAxialCrossSection3D(O, sigRad, gam2, rBore2, 'rgba(15,118,110,0.08)', 'rgba(15,118,110,0.22)', 'rgba(15,118,110,0.75)', false);
      drawAxialCrossSection3D(O, 0, gam1, rBore1, 'rgba(29,78,216,0.08)', 'rgba(29,78,216,0.22)', 'rgba(29,78,216,0.75)', true);
    }

    const coneAlpha = isConesOnly ? 0.30 : (isCutaway ? 0.08 : 0.14);
    const bandAlpha = isConesOnly ? 0.54 : (isCutaway ? 0.24 : 0.42);
    const pinSpin = thP;
    const gearSpin = -thG;

    const coneFaces = [
      ...buildPitchConeSurfaceFaces(O, 0, gam1, 0, ai, 32, pinSpin, [37, 99, 235], coneAlpha, keyLight, false),
      ...buildPitchConeSurfaceFaces(O, sigRad, gam2, 0, ai, 36, gearSpin, [13, 148, 136], coneAlpha, keyLight, false),
      ...buildPitchConeSurfaceFaces(O, 0, gam1, ai, AO_3D, 32, pinSpin, [37, 99, 235], bandAlpha, keyLight, true),
      ...buildPitchConeSurfaceFaces(O, sigRad, gam2, ai, AO_3D, 36, gearSpin, [13, 148, 136], bandAlpha, keyLight, true),
    ];
    coneFaces.sort((a, b) => a.avgZ - b.avgZ);

    for (let i = 0; i < coneFaces.length; i++) {
      const f = coneFaces[i];
      ctx3d.save();
      ctx3d.beginPath();
      ctx3d.moveTo(f.proj[0].x, f.proj[0].y);
      for (let k = 1; k < f.proj.length; k++) ctx3d.lineTo(f.proj[k].x, f.proj[k].y);
      ctx3d.closePath();
      ctx3d.fillStyle = f.fill;
      ctx3d.fill();
      if (f.stroke) {
        ctx3d.strokeStyle = f.stroke;
        ctx3d.lineWidth = 0.9;
        ctx3d.stroke();
      }
      ctx3d.restore();
    }

    drawPitchConeRing3D(O, 0, gam1, ai, COL.blue, 1.35, [4, 3]);
    drawPitchConeRing3D(O, 0, gam1, AO_3D, COL.blue, 2.0, []);
    drawPitchConeRing3D(O, sigRad, gam2, ai, COL.emerald, 1.35, [4, 3]);
    drawPitchConeRing3D(O, sigRad, gam2, AO_3D, COL.emerald, 2.0, []);

    const pContactOut = { x: O.x + AO_3D * Math.cos(gam1), y: O.y + AO_3D * Math.sin(gam1), z: O.z };
    const pContactIn = { x: O.x + ai * Math.cos(gam1), y: O.y + ai * Math.sin(gam1), z: O.z };
    const pPinBot = { x: O.x + AO_3D * Math.cos(gam1), y: O.y - AO_3D * Math.sin(gam1), z: O.z };
    const pGearOuter = { x: O.x + AO_3D * Math.cos(sigRad + gam2), y: O.y + AO_3D * Math.sin(sigRad + gam2), z: O.z };

    draw3DLine(O, pPinBot, COL.blue, 1.2, [4, 3]);
    draw3DLine(O, pGearOuter, COL.emerald, 1.2, [4, 3]);

    draw3DLine(O, pContactIn, COL.orange, 1.8, [5, 3]);
    draw3DLine(pContactIn, pContactOut, COL.orange, 3.2, []);

    const uPin = { x: 1, y: 0, z: 0 };
    const uContact = { x: Math.cos(gam1), y: Math.sin(gam1), z: 0 };
    const uGear = { x: Math.cos(sigRad), y: Math.sin(sigRad), z: 0 };
    draw3DAngleSector(O, uPin, uContact, 34, COL.blue, 'rgba(37, 99, 235, 0.16)');
    draw3DAngleSector(O, uContact, uGear, 28, COL.emerald, 'rgba(13, 148, 136, 0.16)');

    const sO = projectOrtho(O);
    const sContactMid = projectOrtho({ x: O.x + am * Math.cos(gam1), y: O.y + am * Math.sin(gam1), z: O.z });
    drawDot(ctx3d, sO.x, sO.y, COL.red, 4.6);
    drawDot(ctx3d, sContactMid.x, sContactMid.y, COL.orange, 4.2);


    if (typeof showLabels !== 'undefined' && !showLabels) return;

    drawLabelPill(ctx3d, sO.x - 14, sO.y + 18, 'Common Apex (O)', COL.red, 'right', COL.orangeTint, sO);
    drawLabelPill(ctx3d, sContactMid.x + 14, sContactMid.y - 16, 'Shared Rolling Contact Line', COL.orange, 'left', COL.orangeTint, sContactMid);

    const pConePin = projectOrtho({ x: O.x + ai * 0.52 * Math.cos(gam1), y: O.y - ai * 0.52 * Math.sin(gam1), z: 0 });
    drawLabelPill(ctx3d, pConePin.x - 10, pConePin.y + 22, 'Pinion Pitch Cone', COL.blue, 'right', COL.blueTint, pConePin);

    const pSurfPin = projectOrtho({ x: O.x + am * Math.cos(gam1), y: O.y - am * Math.sin(gam1), z: 0 });
    drawLabelPill(ctx3d, pSurfPin.x + 14, pSurfPin.y + 24, 'Pitch Surface (Face Band F)', COL.blue, 'left', COL.blueTint, pSurfPin);

    const pSurfGear = projectOrtho({ x: O.x + am * Math.cos(sigRad + gam2), y: O.y + am * Math.sin(sigRad + gam2), z: 0 });
    drawLabelPill(ctx3d, pSurfGear.x - 12, Math.max(38, pSurfGear.y - 12), 'Gear Pitch Cone & Surface', COL.emerald, 'right', COL.emeraldTint, pSurfGear);
  }
  /* === BEVEL_PITCH_SURFACE_HELPER_END === */

  function renderBevel3D(part) {
    resetLabelLayout();
    ctx3d.clearRect(0, 0, viewW, viewH);
    syncDefaultFadeForPart(part);

    const id = part ? part.id : null;
    const isForceView = Boolean(id && FORCE_3D_IDS.includes(id));
    const isPinionFocus = Boolean(id && PINION_FOCUS_IDS.includes(id));
    const isAngleView = !part || id === 'bevel3D' || id === 'pitchConeAngle' || id === 'shaftAngle' || id === 'pitchSurfaceCone';
    const sigmaDeg = isAngleView ? bevelShaftDeg : 90;

    const allowExplode = !part || id === 'bevel3D';
    const expDist = allowExplode && exploded3D ? 34 : 0;
    const isNarrow = viewW < 460;

    const ai = AO_3D - FW_3D;
    const am = AO_3D - FW_3D * 0.5;
    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const visible = [];

    const phaseRad = (animPhase * Math.PI) / 180;
    const thG = (!part || part.spin) ? phaseRad * 0.5 : 0;
    const thP = Math.PI + Math.PI / T1_3D - thG * (T2_3D / T1_3D);

    let O, O_pin, O_gear, gam1, gam2, rBore1, rBore2, sigRad, uPinAx, uGearAx;
    uPinAx = { x: 1, y: 0, z: 0 };

    if (isPinionFocus) {
      const single = getSingleBevel3D(isForceView && id !== 'tangentialForce' ? bevelGammaDeg : 27);
      gam1 = single.gam;
      gam2 = Math.PI / 2 - gam1;
      sigRad = Math.PI / 2;
      rBore1 = single.rBore;
      rBore2 = 10;
      uGearAx = { x: 0, y: 1, z: 0 };

      const cg1 = Math.cos(gam1);
      if (isForceView) {
        activeOrthoDiv = isNarrow ? 245 : 222;
        activeScreenOffX = -6;
        activeScreenOffY = 10;
        O = { x: -am * cg1, y: 0, z: 0 };
      } else if (TREDGOLD_IDS.includes(id)) {
        activeOrthoDiv = isNarrow ? 225 : 200;
        activeScreenOffX = 0;
        activeScreenOffY = 14;
        O = { x: -0.5 * (AO_3D / cg1), y: -8, z: 0 };
      } else if (ANGLE_CONES_IDS.includes(id) || id === 'crownBacking') {
        activeOrthoDiv = isNarrow ? 220 : 196;
        activeScreenOffX = 0;
        activeScreenOffY = 8;
        O = { x: -0.54 * AO_3D * cg1, y: 0, z: 0 };
      } else {
        activeOrthoDiv = isNarrow ? 225 : 200;
        activeScreenOffX = 0;
        activeScreenOffY = 8;
        O = { x: -am * cg1, y: 0, z: 0 };
      }
      O_pin = O;
      O_gear = O;

      const meshAlpha = isForceView ? 0.20 : solidAlpha;
      const useNeutralGray = isForceView || showSection;
      transformBevelFaces(single.mesh, Math.PI, -Math.PI / 2, O_pin.x, O_pin.y, O_pin.z, visible, keyLight, meshAlpha, useNeutralGray);
    } else {
      const pair = getBevelPair3D(sigmaDeg);
      gam1 = pair.gam1;
      gam2 = pair.gam2;
      sigRad = pair.sigRad;
      rBore1 = pair.rBore1;
      rBore2 = pair.rBore2;
      uGearAx = { x: Math.cos(sigRad), y: Math.sin(sigRad), z: 0 };

      activeOrthoDiv = (expDist > 0 ? 310 : 258) + (isNarrow ? 22 : 0);
      activeScreenOffX = 0;
      activeScreenOffY = 8;

      const pMidX = am * Math.cos(gam1);
      const gMidX = am * Math.cos(gam2) * uGearAx.x;
      const gMidY = am * Math.cos(gam2) * uGearAx.y;
      O = {
        x: -0.39 * (pMidX + gMidX),
        y: -0.39 * gMidY,
        z: 0,
      };
      O_pin  = { x: O.x + expDist * uPinAx.x,  y: O.y + expDist * uPinAx.y,  z: O.z };
      O_gear = { x: O.x + expDist * uGearAx.x, y: O.y + expDist * uGearAx.y, z: O.z };

      const isPitchSurf = id === 'pitchSurfaceCone';
      const pairAlpha = isPitchSurf
        ? (pitchConeViewMode === 'cones' ? 0.0 : (pitchConeViewMode === 'cutaway' ? 0.08 : 0.24))
        : solidAlpha;
      const useNeutralGray = isPitchSurf ? (pitchConeViewMode === 'cutaway') : (Boolean(part) && id !== 'bevel3D' && showSection);
      transformBevelFaces(pair.gearMesh, thG, sigRad - Math.PI / 2, O_gear.x, O_gear.y, O_gear.z, visible, keyLight, pairAlpha, useNeutralGray);
      transformBevelFaces(pair.pinionMesh, thP, -Math.PI / 2, O_pin.x, O_pin.y, O_pin.z, visible, keyLight, pairAlpha, useNeutralGray);
    }

    visible.sort((a, b) => a.avgZ - b.avgZ);

    // Shaft centerlines
    draw3DLine(
      { x: O.x - 14, y: O.y, z: O.z },
      { x: O_pin.x + 142, y: O_pin.y, z: O.z },
      'rgba(20, 20, 20, 0.34)', 1.15, [7, 4, 2, 4]
    );
    if (!isPinionFocus) {
      draw3DLine(
        { x: O.x - 14 * uGearAx.x, y: O.y - 14 * uGearAx.y, z: O.z },
        { x: O_gear.x + 142 * uGearAx.x, y: O_gear.y + 142 * uGearAx.y, z: O.z },
        'rgba(20, 20, 20, 0.34)', 1.15, [7, 4, 2, 4]
      );
    }

    // Render 3D solid faces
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

    const sO = projectOrtho(O);
    const cg1 = Math.cos(gam1), sg1 = Math.sin(gam1);

    const ptPinCone = (dist, dh, side = 1, baseO = O) => {
      const k = dist / AO_3D;
      return {
        x: baseO.x + dist * cg1 - (dh * k) * sg1,
        y: baseO.y + side * (dist * sg1 + (dh * k) * cg1),
        z: baseO.z,
      };
    };

    const pOutTop = ptPinCone(AO_3D, 0, 1);
    const pMidTop = ptPinCone(am, 0, 1);
    const pInTop  = ptPinCone(ai, 0, 1);
    const pOutBot = ptPinCone(AO_3D, 0, -1);
    const pMidBot = ptPinCone(am, 0, -1);
    const pTipOut = ptPinCone(AO_3D, HA_3D, 1);
    const pTipIn  = ptPinCone(ai, HA_3D, 1);
    const pTipBot = ptPinCone(AO_3D, HA_3D, -1);
    const pRootOut = ptPinCone(AO_3D, -HF_3D, 1);
    const pWorkOut = ptPinCone(AO_3D, -HA_3D, 1);
    const pWorkIn  = ptPinCone(ai, -HA_3D, 1);

    /* === BEVEL_PITCH_SURFACE_3D_START === */
    if (id === 'pitchSurfaceCone') {
      renderPitchSurfaceAndCone3D(O, sigRad, gam1, gam2, ai, am, rBore1, rBore2, thP, thG, keyLight, isNarrow);
      return;
    }
    /* === BEVEL_PITCH_SURFACE_3D_END === */

    // -------------------------------------------------------------------------
    // A. 3D FORCE VIEWS ? STRICTLY HIGHLIGHTING ONLY FORMULA VARIABLES
    // -------------------------------------------------------------------------
    if (isForceView) {
      const M = pMidTop;
      const sM = projectOrtho(M);

      // Tangential Force: Wt = 2*tau / dm = tau / rm -> ONLY show mean circle, rm, and Wt!
      if (id === 'tangentialForce') {
        const pAxM = { x: M.x, y: O.y, z: O.z };
        const Pt = { x: M.x, y: M.y, z: M.z - 96 };
        draw3DCircleYZ(M.x, O.y, am * sg1, COL.blue, 2.0, [5, 3]);
        draw3DArrow(pAxM, M, COL.emerald, 2.4, true);
        draw3DArrow(M, Pt, COL.blue, 3.4);
        drawDot(ctx3d, sM.x, sM.y, COL.ink, 4.8);
        const sPt = projectOrtho(Pt);
        const sRm = projectOrtho({ x: M.x, y: (O.y + M.y) * 0.5, z: O.z });
        drawLabelPill(ctx3d, sPt.x - 10, sPt.y - 10, 'Wt \u00B7 Tangential Force', COL.blue, 'right', COL.blueTint, sPt);
        drawLabelPill(ctx3d, sRm.x + 14, sRm.y, 'rm = dm/2', COL.emerald, 'left', COL.emeraldTint, sRm);
        return;
      }

      const F = PRISM_FOCUS[id] || PRISM_FOCUS.normalForce;
      const phiR = (bevelPhiDeg * Math.PI) / 180;
      const gamR = gam1;

      draw3DLine(O, pOutTop, 'rgba(20, 20, 20, 0.50)', 1.35, [5, 3]);

      const Lt = 96;
      const Ls = Lt * Math.tan(phiR);
      const La = Ls * Math.sin(gamR);
      const Lr = Ls * Math.cos(gamR);

      const Pt  = { x: M.x,      y: M.y,      z: M.z - Lt };
      const Pa  = { x: M.x + La, y: M.y,      z: M.z };
      const Pr  = { x: M.x,      y: M.y - Lr, z: M.z };
      const Ps  = { x: M.x + La, y: M.y - Lr, z: M.z };
      const Pta = { x: M.x + La, y: M.y,      z: M.z - Lt };
      const Ptr = { x: M.x,      y: M.y - Lr, z: M.z - Lt };
      const Pn  = { x: M.x + La, y: M.y - Lr, z: M.z - Lt };

      if (F.phi > 0.7) draw3DPoly([M, Pt, Pn], 'rgba(185, 28, 28, 0.15)', null);
      if (F.gam > 0.7) draw3DPoly([M, Pr, Ps], 'rgba(15, 118, 110, 0.16)', null);

      const boxEdges = [
        [M, Pt], [M, Pa], [M, Pr],
        [Pa, Ps], [Pr, Ps], [Pt, Pta], [Pt, Ptr],
        [Pa, Pta], [Pr, Ptr], [Ps, Pn], [Pta, Pn], [Ptr, Pn],
      ];
      boxEdges.forEach(([a, b]) => draw3DLine(a, b, 'rgba(74, 74, 82, 0.38)', 1.0, [4.5, 3]));

      const sq = Math.min(9.5, Lr * 0.35, La * 0.45);
      if (F.phi > 0.2) {
        ctx3d.save(); ctx3d.globalAlpha = Math.max(0.32, F.phi);
        draw3DRightAngle(Pt, { x: 0, y: 0, z: Lt }, { x: La, y: -Lr, z: 0 }, sq, COL.orange);
        ctx3d.restore();
      }
      if (F.gam > 0.2) {
        ctx3d.save(); ctx3d.globalAlpha = Math.max(0.32, F.gam);
        draw3DRightAngle(Pr, { x: 0, y: Lr, z: 0 }, { x: La, y: 0, z: 0 }, sq, COL.emerald);
        draw3DRightAngle(M, { x: Math.cos(gamR), y: Math.sin(gamR), z: 0 }, { x: La, y: -Lr, z: 0 }, sq * 0.9, COL.ink);
        // Matching pitch cone angle gamma at Apex O so mutually-perpendicular angle proof is obvious!
        draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 34, COL.emerald, 'rgba(15, 118, 110, 0.18)');
        ctx3d.restore();
      }

      let phiMid = sM, gamMid = sM;
      if (F.phi > 0.1) {
        ctx3d.save(); ctx3d.globalAlpha = F.phi;
        phiMid = draw3DAngleSector(M, { x: 0, y: 0, z: -Lt }, { x: La, y: -Lr, z: -Lt }, 48, COL.orange, 'rgba(185, 28, 28, 0.24)');
        ctx3d.restore();
      }
      if (F.gam > 0.1) {
        ctx3d.save(); ctx3d.globalAlpha = F.gam;
        gamMid = draw3DAngleSector(M, { x: 0, y: -Lr, z: 0 }, { x: La, y: -Lr, z: 0 }, Math.min(34, Ls * 0.72), COL.emerald, 'rgba(15, 118, 110, 0.24)');
        ctx3d.restore();
      }

      const drawPrismVec = (a, b, col, alpha, dashed = false) => {
        if (alpha <= 0.05) return;
        ctx3d.save();
        ctx3d.globalAlpha = alpha;
        draw3DArrow(a, b, col, alpha > 0.85 ? 3.2 : 1.9, false, dashed);
        ctx3d.restore();
      };

      drawPrismVec(M,  Pt, COL.blue,    F.Wt);
      drawPrismVec(M,  Pa, COL.orange,  F.Wa);
      drawPrismVec(Pr, Ps, COL.orange,  F.Wa * 0.85, true);
      drawPrismVec(M,  Pr, COL.emerald, F.Wr);
      drawPrismVec(M,  Ps, COL.ink,     F.Ws, false);
      drawPrismVec(Pt, Pn, COL.ink,     F.Ws * 0.85, true);
      drawPrismVec(M,  Pn, COL.violet,  F.Wn);

      const sPt = projectOrtho(Pt), sPa = projectOrtho(Pa), sPr = projectOrtho(Pr);
      const sPs = projectOrtho(Ps), sPn = projectOrtho(Pn);
      drawDot(ctx3d, sM.x, sM.y, COL.ink, 5.0);

      // Push pills outward away from M so they never sit on top of the gamma/phi triangle!
      const pushOut = (pt, dist, fallX = 0, fallY = 1) => {
        const dx = pt.x - sM.x, dy = pt.y - sM.y;
        const m = Math.hypot(dx, dy);
        const ux = m > 4 ? dx / m : fallX;
        const uy = m > 4 ? dy / m : fallY;
        return {
          x: pt.x + ux * (dist + 34),
          y: pt.y + uy * (dist + 10),
          align: 'center',
        };
      };

      if (id === 'pressureAngle') {
        const sWsMid = projectOrtho({ x: (Pt.x + Pn.x) * 0.5, y: (Pt.y + Pn.y) * 0.5, z: (Pt.z + Pn.z) * 0.5 });
        const oPt = pushOut(sPt, 18), oPn = pushOut(sPn, 18), oWs = pushOut(sWsMid, 22);
        drawLabelPill(ctx3d, oPt.x, oPt.y, 'Wt \u00B7 Tangential', COL.blue, oPt.align, COL.blueTint, sPt);
        drawLabelPill(ctx3d, oWs.x, oWs.y, 'Ws \u00B7 Separating', COL.ink, oWs.align, '#FFFFFF', sWsMid);
        drawLabelPill(ctx3d, oPn.x, oPn.y, 'Wn \u00B7 Normal Load', COL.violet, oPn.align, COL.violetTint, sPn);
        drawLabelPill(ctx3d, phiMid.x + 14, phiMid.y - 18, `\u03B8p = ${bevelPhiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint, phiMid);
      } else if (id === 'separatingForce') {
        const oPs = pushOut(sPs, 26), oPt = pushOut(sPt, 18), oPa = pushOut(sPa, 22), oPr = pushOut(sPr, 22);
        drawLabelPill(ctx3d, oPs.x, oPs.y, 'Ws \u00B7 Separating Force', COL.ink, oPs.align, '#FFFFFF', sPs);
        drawLabelPill(ctx3d, oPt.x, oPt.y, 'Wt', COL.blue, oPt.align, COL.blueTint, sPt);
        drawLabelPill(ctx3d, oPa.x, oPa.y, 'Wa', COL.orange, oPa.align, COL.orangeTint, sPa);
        drawLabelPill(ctx3d, oPr.x, oPr.y, 'Wr', COL.emerald, oPr.align, COL.emeraldTint, sPr);
        drawLabelPill(ctx3d, phiMid.x + 14, phiMid.y - 18, `\u03B8p = ${bevelPhiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint, phiMid);
      } else if (id === 'axialThrustForce') {
        const oPa = pushOut(sPa, 26), oPs = pushOut(sPs, 26), oPt = pushOut(sPt, 18);
        drawLabelPill(ctx3d, oPa.x, oPa.y, 'Wa \u00B7 Axial Thrust', COL.orange, oPa.align, COL.orangeTint, sPa);
        drawLabelPill(ctx3d, oPs.x, oPs.y, 'Ws = Wt tan\u03B8p', COL.ink, oPs.align, '#FFFFFF', sPs);
        drawLabelPill(ctx3d, oPt.x, oPt.y, 'Wt', COL.blue, oPt.align, COL.blueTint, sPt);
        drawLabelPill(ctx3d, sO.x - 14, sO.y + 18, `\u03B8c = ${bevelGammaDeg.toFixed(0)}\u00B0`, COL.emerald, 'right', COL.emeraldTint, sO);
      } else if (id === 'radialSeparatingForce') {
        const oPr = pushOut(sPr, 26), oPs = pushOut(sPs, 26), oPt = pushOut(sPt, 18);
        drawLabelPill(ctx3d, oPr.x, oPr.y, 'Wr \u00B7 Radial Force', COL.emerald, oPr.align, COL.emeraldTint, sPr);
        drawLabelPill(ctx3d, oPs.x, oPs.y, 'Ws = Wt tan\u03B8p', COL.ink, oPs.align, '#FFFFFF', sPs);
        drawLabelPill(ctx3d, oPt.x, oPt.y, 'Wt', COL.blue, oPt.align, COL.blueTint, sPt);
        drawLabelPill(ctx3d, sO.x - 14, sO.y + 18, `\u03B8c = ${bevelGammaDeg.toFixed(0)}\u00B0`, COL.emerald, 'right', COL.emeraldTint, sO);
      } else {
        const oPt = pushOut(sPt, 18), oPa = pushOut(sPa, 22), oPr = pushOut(sPr, 22), oPn = pushOut(sPn, 20);
        drawLabelPill(ctx3d, oPt.x, oPt.y, 'Wt', COL.blue, oPt.align, COL.blueTint, sPt);
        drawLabelPill(ctx3d, oPa.x, oPa.y, 'Wa', COL.orange, oPa.align, COL.orangeTint, sPa);
        drawLabelPill(ctx3d, oPr.x, oPr.y, 'Wr', COL.emerald, oPr.align, COL.emeraldTint, sPr);
        drawLabelPill(ctx3d, oPn.x, oPn.y, 'Wn \u00B7 Normal Load', COL.violet, oPn.align, COL.violetTint, sPn);
      }
      return;
    }

    // -------------------------------------------------------------------------
    // B. QUIET AXIAL CROSS-SECTION BASE (ONLY DRAWS SOFT SECTION OUTLINE)
    // -------------------------------------------------------------------------
    if (showSection) {
      if (!isPinionFocus) {
        drawAxialCrossSection3D(O_gear, sigRad, gam2, rBore2, 'rgba(15,118,110,0.06)', 'rgba(15,118,110,0.13)', 'rgba(15,118,110,0.65)', false);
      }
      drawAxialCrossSection3D(O_pin, 0, gam1, rBore1, 'rgba(29,78,216,0.06)', 'rgba(29,78,216,0.14)', 'rgba(29,78,216,0.65)', true);

      if (expDist === 0) {
        draw3DLine(O, pOutTop, 'rgba(20,20,20,0.65)', 1.5);
        draw3DLine(O, pOutBot, 'rgba(20,20,20,0.22)', 1.0, [4, 3]);
        if (!isPinionFocus) {
          const gOpp = {
            x: O.x + AO_3D * Math.cos(sigRad + gam2),
            y: O.y + AO_3D * Math.sin(sigRad + gam2),
            z: O.z,
          };
          draw3DLine(O, gOpp, 'rgba(20,20,20,0.22)', 1.0, [4, 3]);
        }
      } else {
        draw3DLine(O_pin, ptPinCone(AO_3D, 0, 1, O_pin), COL.blue, 1.25, [5, 3]);
        draw3DLine(O_pin, ptPinCone(AO_3D, 0, -1, O_pin), COL.blue, 1.0, [4, 3]);
        if (!isPinionFocus) {
          draw3DLine(O_gear, { x: O_gear.x + AO_3D * Math.cos(gam1), y: O_gear.y + AO_3D * Math.sin(gam1), z: O.z }, COL.emerald, 1.25, [5, 3]);
          draw3DLine(O_gear, { x: O_gear.x + AO_3D * Math.cos(sigRad + gam2), y: O_gear.y + AO_3D * Math.sin(sigRad + gam2), z: O.z }, COL.emerald, 1.0, [4, 3]);
        }
      }
    }

    // -------------------------------------------------------------------------
    // C. STRICT FORMULA-ONLY HIGHLIGHTS PER PART
    // -------------------------------------------------------------------------
    drawDot(ctx3d, sO.x, sO.y, COL.ink, 4.2);

    if (!part || id === 'bevel3D') {
      const gearDist = AO_3D * Math.cos(gam2) + 22;
      const pPinLbl = projectOrtho({ x: O_pin.x + AO_3D * cg1 + 26, y: O_pin.y - 16, z: O.z });
      const pGearLbl = projectOrtho({
        x: O_gear.x + uGearAx.x * gearDist - uGearAx.y * 16,
        y: O_gear.y + uGearAx.y * gearDist + uGearAx.x * 16,
        z: O.z,
      });
      drawLabelPill(ctx3d, sO.x - 12, sO.y + 16, 'Apex (O)', COL.ink, 'right', '#FFFFFF', sO);
      drawLabelPill(ctx3d, pPinLbl.x + 10, pPinLbl.y + 8, 'Pinion (T\u2081)', COL.blue, 'left', COL.blueTint, pPinLbl);
      drawLabelPill(ctx3d, pGearLbl.x - 10, pGearLbl.y - 12, 'Gear (T\u2082)', COL.emerald, 'right', COL.emeraldTint, pGearLbl);
      if (showSection && expDist === 0) {
        const m1 = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 42, COL.blue, 'rgba(29, 78, 216, 0.20)');
        const m2 = draw3DAngleSector(O, { x: cg1, y: sg1, z: 0 }, uGearAx, 52, COL.emerald, 'rgba(15, 118, 110, 0.20)');
        drawLabelPill(ctx3d, m1.x + 14, m1.y + 8, '\u03B8c\u2081', COL.blue, 'left', COL.blueTint, m1);
        drawLabelPill(ctx3d, m2.x - 10, m2.y - 14, '\u03B8c\u2082', COL.emerald, 'right', COL.emeraldTint, m2);
      }
      return;
    }

    // Pitch Cone Angle: ONLY gamma1, gamma2, T1, T2 (+ Sigma arc ONLY when oblique!)
    if (id === 'pitchConeAngle') {
      const m1 = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 44, COL.blue, 'rgba(29, 78, 216, 0.22)');
      const m2 = draw3DAngleSector(O, { x: cg1, y: sg1, z: 0 }, uGearAx, 54, COL.emerald, 'rgba(15, 118, 110, 0.22)');
      if (sigmaDeg === 90) {
        draw3DRightAngle(O, uPinAx, uGearAx, 11, COL.ink);
      } else {
        const mSig = draw3DAngleSector(O, uPinAx, uGearAx, 70, COL.violet, 'transparent', true);
        drawLabelPill(ctx3d, mSig.x + 10, mSig.y - 18, '\u03B8s', COL.violet, 'left', COL.violetTint, mSig);
      }
      const pPinTag = projectOrtho({ x: O.x + AO_3D * cg1 + 20, y: O.y - AO_3D * sg1 * 0.55, z: 0 });
      const pGearTag = projectOrtho({
        x: O.x + uGearAx.x * (AO_3D * Math.cos(gam2) + 18) - uGearAx.y * 44,
        y: O.y + uGearAx.y * (AO_3D * Math.cos(gam2) + 18) + uGearAx.x * 44,
        z: 0,
      });
      drawLabelPill(ctx3d, m1.x + 16, m1.y + 10, '\u03B8c\u2081', COL.blue, 'left', COL.blueTint, m1);
      drawLabelPill(ctx3d, m2.x - 10, m2.y - 18, '\u03B8c\u2082', COL.emerald, 'right', COL.emeraldTint, m2);
      drawLabelPill(ctx3d, pPinTag.x + 10, pPinTag.y, 'Pinion (T\u2081)', COL.blue, 'left', COL.blueTint, pPinTag);
      drawLabelPill(ctx3d, pGearTag.x - 10, pGearTag.y, 'Gear (T\u2082)', COL.emerald, 'right', COL.emeraldTint, pGearTag);
      return;
    }

    // Shaft Angle: ONLY Sigma = gamma1 + gamma2
    if (id === 'shaftAngle') {
      const m1 = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 42, COL.blue, 'rgba(29, 78, 216, 0.20)');
      const m2 = draw3DAngleSector(O, { x: cg1, y: sg1, z: 0 }, uGearAx, 52, COL.emerald, 'rgba(15, 118, 110, 0.20)');
      const mSig = draw3DAngleSector(O, uPinAx, uGearAx, 70, COL.violet, 'transparent', true);
      if (sigmaDeg === 90) draw3DRightAngle(O, uPinAx, uGearAx, 11, COL.violet);
      drawLabelPill(ctx3d, m1.x + 14, m1.y + 10, '\u03B8c\u2081', COL.blue, 'left', COL.blueTint, m1);
      drawLabelPill(ctx3d, m2.x - 10, m2.y - 16, '\u03B8c\u2082', COL.emerald, 'right', COL.emeraldTint, m2);
      drawLabelPill(ctx3d, mSig.x + 12, mSig.y - 16, '\u03B8s = \u03B8c\u2081 + \u03B8c\u2082', COL.violet, 'left', COL.violetTint, mSig);
      return;
    }

    // Outer Cone Distance: ONLY Ao, d1/2, d2/2, gamma1 right triangle
    if (id === 'coneDistance') {
      const pFoot = { x: pOutTop.x, y: O.y, z: O.z };
      draw3DPoly([O, pFoot, pOutTop], 'rgba(15, 118, 110, 0.14)', null);
      draw3DRightAngle(pFoot, { x: -1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, 8.5, COL.ink);
      const m1 = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 34, COL.blue, 'rgba(29, 78, 216, 0.22)');
      draw3DArrow(pFoot, pOutTop, COL.blue, 2.2, true);
      draw3DArrow(O, pFoot, COL.emerald, 2.2, true);
      draw3DArrow(O, pOutTop, COL.emerald, 2.9, true);

      const sOut = projectOrtho(pOutTop);
      const sD1 = projectOrtho({ x: pFoot.x, y: (O.y + pOutTop.y) * 0.5, z: 0 });
      const sD2 = projectOrtho({ x: (O.x + pFoot.x) * 0.5, y: O.y, z: 0 });
      drawDot(ctx3d, sOut.x, sOut.y, COL.emerald, 4.4);
      drawLabelPill(ctx3d, sOut.x + 12, sOut.y - 16, 'Ao', COL.emerald, 'left', COL.emeraldTint, sOut);
      drawLabelPill(ctx3d, sD1.x + 14, sD1.y, 'd\u2081/2', COL.blue, 'left', COL.blueTint, sD1);
      drawLabelPill(ctx3d, sD2.x, sD2.y + 20, 'd\u2082/2', COL.emerald, 'center', COL.emeraldTint, sD2);
      drawLabelPill(ctx3d, m1.x - 10, m1.y - 18, '\u03B8c\u2081', COL.blue, 'right', COL.blueTint, m1);
      return;
    }

    // Mean Cone Distance: ONLY Ao, Am, F/2 along pitch cone
    if (id === 'meanConeDistance') {
      draw3DArrow(O, pMidTop, COL.violet, 2.9, true);
      draw3DArrow(pMidTop, pOutTop, COL.amber, 2.6, true);
      const sMid = projectOrtho(pMidTop), sOut = projectOrtho(pOutTop);
      const sAm = projectOrtho({ x: (O.x + pMidTop.x) * 0.5, y: (O.y + pMidTop.y) * 0.5, z: 0 });
      const sF2 = projectOrtho({ x: (pMidTop.x + pOutTop.x) * 0.5, y: (pMidTop.y + pOutTop.y) * 0.5, z: 0 });
      drawDot(ctx3d, sMid.x, sMid.y, COL.violet, 4.8);
      drawDot(ctx3d, sOut.x, sOut.y, COL.emerald, 4.4);
      drawLabelPill(ctx3d, sAm.x - 12, sAm.y - 16, 'Am', COL.violet, 'right', COL.violetTint, sAm);
      drawLabelPill(ctx3d, sF2.x + 12, sF2.y - 16, 'F/2', COL.amber, 'left', COL.amberTint, sF2);
      drawLabelPill(ctx3d, sOut.x + 12, sOut.y + 14, 'Ao (Full Cone)', COL.emerald, 'left', COL.emeraldTint, sOut);
      return;
    }

    // Face Angle / Root Angle: ONLY gamma, alpha_a/alpha_f, gamma_o/gamma_r, ha/hf, Ao
    if (id === 'faceAngle' || id === 'rootAngle') {
      const isFace = id === 'faceAngle';
      const targetPt = isFace ? pTipOut : pRootOut;
      draw3DPoly([O, pOutTop, targetPt], 'rgba(185, 28, 28, 0.16)', null);
      draw3DRightAngle(pOutTop, { x: O.x - pOutTop.x, y: O.y - pOutTop.y, z: 0 }, { x: targetPt.x - pOutTop.x, y: targetPt.y - pOutTop.y, z: 0 }, 7, COL.ink);
      draw3DArrow(O, targetPt, COL.orange, 2.6);
      draw3DArrow(pOutTop, targetPt, COL.blue, 2.4, true);
      const mGam = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 36, COL.blue, 'rgba(29, 78, 216, 0.14)');
      const mOut = draw3DAngleSector(O, uPinAx, { x: targetPt.x - O.x, y: targetPt.y - O.y, z: 0 }, 54, COL.orange, 'transparent', true);
      const sT = projectOrtho(targetPt), sAo = projectOrtho({ x: (O.x + pOutTop.x) * 0.5, y: (O.y + pOutTop.y) * 0.5, z: 0 });
      drawDot(ctx3d, sT.x, sT.y, COL.orange, 4.4);
      drawLabelPill(ctx3d, mGam.x + 14, mGam.y + 12, '\u03B8c', COL.blue, 'left', COL.blueTint, mGam);
      drawLabelPill(ctx3d, mOut.x + 16, mOut.y - 12, isFace ? '\u03B8f' : '\u03B8r', COL.orange, 'left', COL.orangeTint, mOut);
      drawLabelPill(ctx3d, sT.x + 14, sT.y - 12, isFace ? 'ha' : 'b', COL.blue, 'left', COL.blueTint, sT);
      drawLabelPill(ctx3d, sAo.x - 10, sAo.y - 18, 'Ao', COL.ink, 'right', '#FFFFFF', sAo);
      return;
    }

    // Outer Pitch Dia / Mean Pitch Dia / Outside Dia: ONLY formula variables
    if (id === 'pitchDia' || id === 'meanPitchDia' || id === 'outsideDia') {
      if (id === 'outsideDia') {
        const pRiseFoot = { x: pOutTop.x, y: pTipOut.y, z: O.z };
        draw3DPoly([pOutTop, pRiseFoot, pTipOut], 'rgba(185, 28, 28, 0.22)', COL.orange, 1.3);
        draw3DArrow(pTipBot, pTipOut, COL.orange, 2.6, true);
        draw3DArrow(pOutBot, pOutTop, COL.blue, 2.0, true, true);
        const mG = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 32, COL.ink, 'rgba(20, 20, 20, 0.08)');
        const sTop = projectOrtho(pTipOut), sOut = projectOrtho(pOutTop);
        drawLabelPill(ctx3d, sTop.x + 16, sTop.y - 12, 'da', COL.orange, 'left', COL.orangeTint, sTop);
        drawLabelPill(ctx3d, sOut.x + 16, sOut.y + 14, 'd', COL.blue, 'left', COL.blueTint, sOut);
        drawLabelPill(ctx3d, sTop.x - 14, sTop.y - 14, 'a', COL.orange, 'right', COL.orangeTint, sTop);
        drawLabelPill(ctx3d, mG.x + 12, mG.y + 8, '\u03B8c', COL.ink, 'left', '#FFFFFF', mG);
      } else if (id === 'meanPitchDia') {
        draw3DCircleYZ(O.x + am * cg1, O.y, am * sg1, COL.emerald, 2.4, [5, 3]);
        draw3DArrow(pMidBot, pMidTop, COL.emerald, 2.6, true);
        draw3DArrow(pInTop, pOutTop, COL.amber, 2.2, true);
        const mG = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 32, COL.ink, 'rgba(20, 20, 20, 0.08)');
        const sMid = projectOrtho(pMidTop), sOut = projectOrtho(pOutTop);
        drawLabelPill(ctx3d, sMid.x + 16, sMid.y - 12, 'dm', COL.emerald, 'left', COL.emeraldTint, sMid);
        drawLabelPill(ctx3d, sOut.x + 14, sOut.y - 14, 'F', COL.amber, 'left', COL.amberTint, sOut);
        drawLabelPill(ctx3d, mG.x + 12, mG.y + 8, '\u03B8c', COL.ink, 'left', '#FFFFFF', mG);
      } else {
        draw3DCircleYZ(O.x + AO_3D * cg1, O.y, AO_3D * sg1, COL.blue, 2.4, [5, 3]);
        draw3DArrow(pOutBot, pOutTop, COL.blue, 2.6, true);
        draw3DArrow(O, pOutTop, COL.emerald, 2.2, true);
        const mG = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 34, COL.ink, 'rgba(20, 20, 20, 0.08)');
        const sTop = projectOrtho(pOutTop), sAo = projectOrtho({ x: (O.x + pOutTop.x) * 0.5, y: (O.y + pOutTop.y) * 0.5, z: 0 });
        drawLabelPill(ctx3d, sTop.x + 16, sTop.y - 12, 'd', COL.blue, 'left', COL.blueTint, sTop);
        drawLabelPill(ctx3d, sAo.x - 10, sAo.y - 16, 'Ao', COL.emerald, 'right', COL.emeraldTint, sAo);
        drawLabelPill(ctx3d, mG.x + 12, mG.y + 8, '\u03B8c', COL.ink, 'left', '#FFFFFF', mG);
      }
      return;
    }

    // Crown Backing: ONLY Xo, Ao, ha, gamma
    if (id === 'crownBacking') {
      const pAxCrown = { x: pTipOut.x, y: O.y, z: O.z };
      draw3DLine(pTipOut, pAxCrown, COL.violet, 1.5, [4, 3]);
      draw3DArrow(O, pAxCrown, COL.violet, 2.8, true);
      draw3DArrow(O, pOutTop, COL.emerald, 2.1, true);
      draw3DArrow(pOutTop, pTipOut, COL.orange, 2.2, true);
      const mG = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 32, COL.ink, 'rgba(20, 20, 20, 0.08)');
      const sTop = projectOrtho(pTipOut), sMid = projectOrtho({ x: (O.x + pAxCrown.x) * 0.5, y: O.y, z: O.z });
      const sAo = projectOrtho({ x: (O.x + pOutTop.x) * 0.5, y: (O.y + pOutTop.y) * 0.5, z: 0 });
      drawDot(ctx3d, sTop.x, sTop.y, COL.violet, 4.4);
      drawLabelPill(ctx3d, sMid.x, sMid.y + 22, 'Xo', COL.violet, 'center', COL.violetTint, sMid);
      drawLabelPill(ctx3d, sAo.x - 10, sAo.y - 16, 'Ao', COL.emerald, 'right', COL.emeraldTint, sAo);
      drawLabelPill(ctx3d, sTop.x + 14, sTop.y - 12, 'a', COL.orange, 'left', COL.orangeTint, sTop);
      drawLabelPill(ctx3d, mG.x + 12, mG.y - 10, '\u03B8c', COL.ink, 'left', '#FFFFFF', mG);
      return;
    }

    // Back-Cone Radius & Virtual Teeth (Tredgold)
    if (TREDGOLD_IDS.includes(id)) {
      const V = { x: O.x + AO_3D / cg1, y: O.y, z: O.z };
      const rv = AO_3D * Math.tan(gam1);
      draw3DPoly([O, pOutTop, V], 'rgba(15, 118, 110, 0.14)', null);
      draw3DArrow(V, pOutTop, COL.emerald, 2.7, true);
      draw3DRightAngle(pOutTop, { x: O.x - pOutTop.x, y: O.y - pOutTop.y, z: 0 }, { x: V.x - pOutTop.x, y: V.y - pOutTop.y, z: 0 }, 9, COL.ink);
      const mG = draw3DAngleSector(O, uPinAx, { x: cg1, y: sg1, z: 0 }, 32, COL.blue, 'rgba(29, 78, 216, 0.18)');

      if (id === 'virtualTeeth') {
        const aBack = Math.atan2(pOutTop.y - V.y, pOutTop.x - V.x);
        ctx3d.save();
        ctx3d.strokeStyle = COL.emerald;
        ctx3d.lineWidth = 2.0;
        ctx3d.setLineDash([5, 3]);
        ctx3d.beginPath();
        for (let i = 0; i <= 22; i++) {
          const a = aBack - 0.52 + (i / 22) * 0.92;
          const p = projectOrtho({ x: V.x + rv * Math.cos(a), y: V.y + rv * Math.sin(a), z: O.z });
          if (i === 0) ctx3d.moveTo(p.x, p.y);
          else ctx3d.lineTo(p.x, p.y);
        }
        ctx3d.stroke();
        ctx3d.restore();

        for (let k = -2; k <= 1; k++) {
          const aC = aBack + k * 0.20;
          const rIn = rv - HF_3D * 0.75, rOut = rv + HA_3D * 0.75;
          const dB = 0.052, dT = 0.028;
          draw3DPoly([
            { x: V.x + rIn * Math.cos(aC - dB),  y: V.y + rIn * Math.sin(aC - dB),  z: O.z },
            { x: V.x + rOut * Math.cos(aC - dT), y: V.y + rOut * Math.sin(aC - dT), z: O.z },
            { x: V.x + rOut * Math.cos(aC + dT), y: V.y + rOut * Math.sin(aC + dT), z: O.z },
            { x: V.x + rIn * Math.cos(aC + dB),  y: V.y + rIn * Math.sin(aC + dB),  z: O.z },
          ], 'rgba(15, 118, 110, 0.22)', COL.emerald, 1.25);
        }
      } else {
        const pFoot = { x: pOutTop.x, y: O.y, z: O.z };
        draw3DArrow(pFoot, pOutTop, COL.blue, 2.2, true);
        const sD = projectOrtho({ x: pFoot.x, y: (O.y + pOutTop.y) * 0.5, z: 0 });
        drawLabelPill(ctx3d, sD.x - 10, sD.y + 8, 'd/2', COL.blue, 'right', COL.blueTint, sD);
      }

      const sV = projectOrtho(V), sOut = projectOrtho(pOutTop);
      drawDot(ctx3d, sV.x, sV.y, COL.emerald, 4.6);
      drawDot(ctx3d, sOut.x, sOut.y, COL.blue, 4.4);
      drawLabelPill(ctx3d, (sV.x + sOut.x) * 0.5 + 14, (sV.y + sOut.y) * 0.5 - 8, 'rv', COL.emerald, 'left', COL.emeraldTint);
      drawLabelPill(ctx3d, mG.x + 12, mG.y + 12, '\u03B8c', COL.blue, 'left', COL.blueTint, mG);
      if (id === 'virtualTeeth') {
        drawLabelPill(ctx3d, sOut.x - 14, sOut.y - 26, 'Tv \u00B7 Virtual Teeth', COL.emerald, 'right', COL.emeraldTint, sOut);
      } else {
        const sAo = projectOrtho({ x: (O.x + pOutTop.x) * 0.5, y: (O.y + pOutTop.y) * 0.5, z: 0 });
        drawLabelPill(ctx3d, sAo.x - 10, sAo.y - 16, 'Ao', COL.ink, 'right', '#FFFFFF', sAo);
      }
      return;
    }

    // Tooth Proportions & Taper ? ONLY highlight the exact dimension in the active formula!
    if (DEPTH_IDS.includes(id)) {
      const offB = { x: cg1 * 9, y: sg1 * 9, z: 0 };
      const offN = { x: -sg1 * 9, y: cg1 * 9, z: 0 };
      const sOut = projectOrtho(pOutTop), sMid = projectOrtho(pMidTop), sTip = projectOrtho(pTipOut);

      if (id === 'addendum') {
        draw3DRightAngle(pOutTop, { x: O.x - pOutTop.x, y: O.y - pOutTop.y, z: 0 }, { x: pTipOut.x - pOutTop.x, y: pTipOut.y - pOutTop.y, z: 0 }, 7, COL.blue);
        draw3DArrow({ x: pOutTop.x + offB.x, y: pOutTop.y + offB.y, z: 0 }, { x: pTipOut.x + offB.x, y: pTipOut.y + offB.y, z: 0 }, COL.blue, 2.8, true);
        drawLabelPill(ctx3d, sTip.x + 20, sTip.y - 10, 'a \u00B7 Addendum', COL.blue, 'left', COL.blueTint, sTip);
        return;
      }

      if (id === 'dedendum') {
        draw3DRightAngle(pOutTop, { x: O.x - pOutTop.x, y: O.y - pOutTop.y, z: 0 }, { x: pRootOut.x - pOutTop.x, y: pRootOut.y - pOutTop.y, z: 0 }, 7, COL.orange);
        draw3DArrow({ x: pOutTop.x + offB.x, y: pOutTop.y + offB.y, z: 0 }, { x: pRootOut.x + offB.x, y: pRootOut.y + offB.y, z: 0 }, COL.orange, 2.8, true);
        drawLabelPill(ctx3d, sOut.x + 20, sOut.y + 14, 'b \u00B7 Dedendum', COL.orange, 'left', COL.orangeTint, sOut);
        return;
      }

      if (id === 'wholeDepth') {
        draw3DArrow({ x: pOutTop.x + offB.x * 0.6, y: pOutTop.y + offB.y * 0.6, z: 0 }, { x: pTipOut.x + offB.x * 0.6, y: pTipOut.y + offB.y * 0.6, z: 0 }, COL.blue, 2.0, true);
        draw3DArrow({ x: pOutTop.x + offB.x * 0.6, y: pOutTop.y + offB.y * 0.6, z: 0 }, { x: pRootOut.x + offB.x * 0.6, y: pRootOut.y + offB.y * 0.6, z: 0 }, COL.orange, 2.0, true);
        draw3DArrow({ x: pRootOut.x + offB.x * 1.6, y: pRootOut.y + offB.y * 1.6, z: 0 }, { x: pTipOut.x + offB.x * 1.6, y: pTipOut.y + offB.y * 1.6, z: 0 }, COL.ink, 2.7, true);
        drawLabelPill(ctx3d, sTip.x + 24, sTip.y - 14, 'a', COL.blue, 'left', COL.blueTint);
        drawLabelPill(ctx3d, sOut.x + 28, sOut.y + 2, 'h = a + b', COL.ink, 'left', '#FFFFFF', sOut);
        drawLabelPill(ctx3d, sOut.x + 24, sOut.y + 24, 'b', COL.orange, 'left', COL.orangeTint);
        return;
      }

      if (id === 'workingDepth') {
        draw3DLine(pWorkIn, pWorkOut, COL.emerald, 1.6, [4, 3]);
        draw3DArrow({ x: pWorkOut.x + offB.x, y: pWorkOut.y + offB.y, z: 0 }, { x: pTipOut.x + offB.x, y: pTipOut.y + offB.y, z: 0 }, COL.emerald, 2.8, true);
        drawLabelPill(ctx3d, sOut.x + 20, sOut.y - 6, 'hw = 2a', COL.emerald, 'left', COL.emeraldTint, sOut);
        return;
      }

      if (id === 'faceWidth' || id === 'lewisBendingStrength') {
        draw3DArrow(O, pOutTop, COL.emerald, 2.2, true);
        draw3DArrow({ x: pTipIn.x + offN.x, y: pTipIn.y + offN.y, z: 0 }, { x: pTipOut.x + offN.x, y: pTipOut.y + offN.y, z: 0 }, COL.amber, 2.8, true);
        const sF = projectOrtho({ x: (pTipIn.x + pTipOut.x) * 0.5 + offN.x, y: (pTipIn.y + pTipOut.y) * 0.5 + offN.y, z: 0 });
        const sAo = projectOrtho({ x: (O.x + pInTop.x) * 0.5, y: (O.y + pInTop.y) * 0.5, z: 0 });
        drawLabelPill(ctx3d, sF.x - 10, sF.y - 20, 'F \u00B7 Face Width', COL.amber, 'right', COL.amberTint, sF);
        drawLabelPill(ctx3d, sAo.x - 10, sAo.y + 18, 'Ao \u00B7 Cone Dist.', COL.emerald, 'right', COL.emeraldTint, sAo);
        return;
      }

      // Mean Module: ONLY Ao, Am, F
      draw3DArrow(O, pMidTop, COL.violet, 2.7, true);
      draw3DArrow({ x: pTipIn.x + offN.x, y: pTipIn.y + offN.y, z: 0 }, { x: pTipOut.x + offN.x, y: pTipOut.y + offN.y, z: 0 }, COL.amber, 2.5, true);
      drawDot(ctx3d, sMid.x, sMid.y, COL.violet, 4.8);
      const sF = projectOrtho({ x: (pTipIn.x + pTipOut.x) * 0.5 + offN.x, y: (pTipIn.y + pTipOut.y) * 0.5 + offN.y, z: 0 });
      drawLabelPill(ctx3d, sF.x - 10, sF.y - 20, 'F', COL.amber, 'right', COL.amberTint, sF);
      drawLabelPill(ctx3d, sMid.x + 14, sMid.y + 20, 'Am (mm)', COL.violet, 'left', COL.violetTint, sMid);
      drawLabelPill(ctx3d, sOut.x + 14, sOut.y - 8, 'Ao (m)', COL.ink, 'left', '#FFFFFF', sOut);
    }
  }

  function renderBevelOverview2D() {
    resetLabelLayout();
    ctx2d.clearRect(0, 0, viewW, viewH);

    const sigRad = (bevelShaftDeg * Math.PI) / 180;
    const g1 = Math.atan2(Math.sin(sigRad), (T2_3D / T1_3D) + Math.cos(sigRad));
    const g2 = sigRad - g1;
    const g1Deg = (g1 * 180) / Math.PI;
    const g2Deg = (g2 * 180) / Math.PI;

    const aGear = 0;
    const aPin = -sigRad;
    const aContact = -g2;
    const aPinOuter = -sigRad - g1;
    const aGearOuter = g2;

    const Ao = AO_3D;
    const Ai = AO_3D - FW_3D;
    const rAddOut = HA_3D;
    const rDedOut = HF_3D;

    const ptRay = (L, ang, perp = 0) => ({
      x: L * Math.cos(ang) - perp * Math.sin(ang),
      y: L * Math.sin(ang) + perp * Math.cos(ang),
    });

    const samplePts = [{ x: 0, y: 0 }];
    [aPinOuter, aPin, aContact, aGear, aGearOuter].forEach((a) => {
      samplePts.push(ptRay(Ao + 22, a, 0));
      samplePts.push(ptRay(Ao + 12, a, rAddOut + 8));
      samplePts.push(ptRay(Ao + 12, a, -(rAddOut + 8)));
    });
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of samplePts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }

    const compact = viewW < 460;
    const topHud = compact ? 14 : 20;
    const padX = compact ? 22 : 52;
    const padY = compact ? 22 : 34;
    const sc = Math.min((viewW - padX * 2) / Math.max(40, maxX - minX), (viewH - topHud - padY * 2) / Math.max(40, maxY - minY));
    const ox = viewW * 0.5 - ((minX + maxX) * 0.5) * sc;
    const oy = topHud + (viewH - topHud) * 0.5 - ((minY + maxY) * 0.5) * sc;
    const toS = (p) => ({ x: ox + p.x * sc, y: oy + p.y * sc });

    const sO = toS({ x: 0, y: 0 });
    const sContact = toS(ptRay(Ao, aContact));
    const sPinOut = toS(ptRay(Ao, aPinOuter));
    const sGearOut = toS(ptRay(Ao, aGearOuter));

    ctx2d.save();

    ctx2d.fillStyle = 'rgba(29, 78, 216, 0.08)';
    ctx2d.beginPath();
    ctx2d.moveTo(sO.x, sO.y);
    ctx2d.lineTo(sContact.x, sContact.y);
    ctx2d.lineTo(sPinOut.x, sPinOut.y);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(15, 118, 110, 0.08)';
    ctx2d.beginPath();
    ctx2d.moveTo(sO.x, sO.y);
    ctx2d.lineTo(sContact.x, sContact.y);
    ctx2d.lineTo(sGearOut.x, sGearOut.y);
    ctx2d.closePath();
    ctx2d.fill();

    const drawToothSection = (rayAng, inwardSign, fillCol, strokeCol) => {
      const kIn = Ai / Ao;
      const p1 = toS(ptRay(Ai, rayAng, inwardSign * rDedOut * kIn));
      const p2 = toS(ptRay(Ao, rayAng, inwardSign * rDedOut));
      const p3 = toS(ptRay(Ao, rayAng, -inwardSign * rAddOut));
      const p4 = toS(ptRay(Ai, rayAng, -inwardSign * rAddOut * kIn));
      ctx2d.fillStyle = fillCol;
      ctx2d.strokeStyle = strokeCol;
      ctx2d.lineWidth = 1.4;
      ctx2d.beginPath();
      ctx2d.moveTo(p1.x, p1.y);
      ctx2d.lineTo(p2.x, p2.y);
      ctx2d.lineTo(p3.x, p3.y);
      ctx2d.lineTo(p4.x, p4.y);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    };

    drawToothSection(aContact, -1, COL.blueTint, COL.blue);
    drawToothSection(aPinOuter, 1, COL.blueTint, COL.blue);
    drawToothSection(aContact, 1, COL.emeraldTint, COL.emerald);
    drawToothSection(aGearOuter, -1, COL.emeraldTint, COL.emerald);

    const drawBackWeb = (a1, s1, a2, s2, fillCol, strokeCol) => {
      const kIn = Ai / Ao;
      const q1 = toS(ptRay(Ai, a1, s1 * rDedOut * kIn));
      const q2 = toS(ptRay(Ao, a1, s1 * rDedOut));
      const q3 = toS(ptRay(Ao, a2, s2 * rDedOut));
      const q4 = toS(ptRay(Ai, a2, s2 * rDedOut * kIn));
      ctx2d.fillStyle = fillCol;
      ctx2d.strokeStyle = strokeCol;
      ctx2d.lineWidth = 1.1;
      ctx2d.beginPath();
      ctx2d.moveTo(q1.x, q1.y);
      ctx2d.lineTo(q2.x, q2.y);
      ctx2d.lineTo(q3.x, q3.y);
      ctx2d.lineTo(q4.x, q4.y);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    };
    drawBackWeb(aContact, -1, aPinOuter, 1, 'rgba(29, 78, 216, 0.14)', COL.blue);
    drawBackWeb(aContact, 1, aGearOuter, -1, 'rgba(15, 118, 110, 0.14)', COL.emerald);

    const drawCenterline = (ang, col) => {
      const a0 = toS(ptRay(-14, ang));
      const a1 = toS(ptRay(Ao + 24, ang));
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 1.25;
      ctx2d.setLineDash([8, 4, 2, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(a0.x, a0.y);
      ctx2d.lineTo(a1.x, a1.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    };
    drawCenterline(aPin, COL.blue);
    drawCenterline(aGear, COL.emerald);

    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.3;
    ctx2d.setLineDash([5, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(sO.x, sO.y); ctx2d.lineTo(sPinOut.x, sPinOut.y);
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.emerald;
    ctx2d.beginPath();
    ctx2d.moveTo(sO.x, sO.y); ctx2d.lineTo(sGearOut.x, sGearOut.y);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 2.4;
    ctx2d.beginPath();
    ctx2d.moveTo(sO.x, sO.y); ctx2d.lineTo(sContact.x, sContact.y);
    ctx2d.stroke();

    const rArc1 = Math.max(24, Ai * 0.44 * sc);
    const rArc2 = Math.max(20, Ai * 0.36 * sc);
    const rArcS = Math.max(32, Ai * 0.60 * sc);

    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.7;
    ctx2d.beginPath();
    ctx2d.arc(sO.x, sO.y, rArc1, aPin, aContact, false);
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 1.7;
    ctx2d.beginPath();
    ctx2d.arc(sO.x, sO.y, rArc2, aContact, aGear, false);
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.amber;
    ctx2d.lineWidth = 1.4;
    ctx2d.setLineDash([3, 3]);
    ctx2d.beginPath();
    ctx2d.arc(sO.x, sO.y, rArcS, aPin, aGear, false);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    drawDot(ctx2d, sO.x, sO.y, COL.red, 4.4);
    ctx2d.restore();


    if (typeof showLabels !== 'undefined' && !showLabels) return;

    drawLabelPill(ctx2d, sO.x - 12, sO.y + 18, 'Common Apex (O)', COL.red, 'right', COL.orangeTint, sO);
    const pMidC = toS(ptRay(Ao * 0.56, aContact));
    drawLabelPill(ctx2d, pMidC.x + 14, pMidC.y - 16, 'Pitch Contact Line (Ao)', COL.orange, 'left', COL.orangeTint, pMidC);

    const pPinLbl = toS(ptRay(Ao * 0.85, aPin));
    drawLabelPill(ctx2d, pPinLbl.x - 10, Math.max(topHud + 16, pPinLbl.y - 18), `Pinion (\u03B8c1 = ${g1Deg.toFixed(1)}\u00B0)`, COL.blue, 'right', COL.blueTint, pPinLbl);

    const pGearLbl = toS(ptRay(Ao * 0.84, aGear + g2 * 0.48));
    drawLabelPill(ctx2d, Math.min(viewW - 12, pGearLbl.x + 10), Math.min(viewH - 22, pGearLbl.y + 16), `Gear (\u03B8c2 = ${g2Deg.toFixed(1)}\u00B0)`, COL.emerald, 'left', COL.emeraldTint, pGearLbl);
  }

  /* === BEVEL_2D_DUAL_HELPERS_START === */
  function renderBevelCone2D(part) {
    resetLabelLayout();
    ctx2d.clearRect(0, 0, viewW, viewH);

    const id = part.id;
    const isAnglePair = id === 'pitchConeAngle' || id === 'shaftAngle';
    const sigDeg = isAnglePair ? bevelShaftDeg : 90;
    const sigRad = (sigDeg * Math.PI) / 180;
    const g1 = Math.atan2(Math.sin(sigRad), (T2_3D / T1_3D) + Math.cos(sigRad));
    const g2 = sigRad - g1;
    const g1Deg = (g1 * 180) / Math.PI;
    const g2Deg = (g2 * 180) / Math.PI;
    const addAng = (6.2 * Math.PI) / 180;
    const dedAng = (7.0 * Math.PI) / 180;

    const aPin = 0;
    const aPitch = -g1;
    const aGear = -sigRad;
    const aFace = -(g1 + addAng);
    const aRoot = -(g1 - dedAng);

    const Ao = AO_3D;
    const Ai = AO_3D - FW_3D;
    const Am = (Ao + Ai) * 0.5;
    const ptR = (L, ang) => ({ x: L * Math.cos(ang), y: L * Math.sin(ang) });

    const samplePts = [{ x: 0, y: 0 }];
    [aPin, aPitch, aGear, aFace, aRoot, g1 * 0.52].forEach((a) => samplePts.push(ptR(Ao + 20, a)));
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of samplePts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }

    const compact = viewW < 460;
    const padX = compact ? 26 : 56;
    const padY = compact ? 24 : 38;
    const sc = Math.min((viewW - padX * 2) / Math.max(40, maxX - minX), (viewH - padY * 2) / Math.max(40, maxY - minY));
    const ox = viewW * 0.5 - ((minX + maxX) * 0.5) * sc;
    const oy = viewH * 0.5 - ((minY + maxY) * 0.5) * sc;
    const toS = (p) => ({ x: ox + p.x * sc, y: oy + p.y * sc });

    const sO = toS({ x: 0, y: 0 });
    const sPinEnd = toS(ptR(Ao + 18, aPin));
    const sGearEnd = toS(ptR(Ao + 16, aGear));
    const sPitchOut = toS(ptR(Ao, aPitch));
    const sFaceOut = toS(ptR(Ao, aFace));
    const sRootOut = toS(ptR(Ao, aRoot));

    ctx2d.save();

    const t1 = toS(ptR(Ai, aRoot));
    const t2 = toS(ptR(Ao, aRoot));
    const t3 = toS(ptR(Ao, aFace));
    const t4 = toS(ptR(Ai, aFace));
    ctx2d.fillStyle = 'rgba(29, 78, 216, 0.13)';
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.4;
    ctx2d.beginPath();
    ctx2d.moveTo(t1.x, t1.y); ctx2d.lineTo(t2.x, t2.y);
    ctx2d.lineTo(t3.x, t3.y); ctx2d.lineTo(t4.x, t4.y);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    const b1 = toS(ptR(Ai, g1 * 0.45));
    const b2 = toS(ptR(Ao, g1 * 0.45));
    ctx2d.fillStyle = 'rgba(29, 78, 216, 0.06)';
    ctx2d.beginPath();
    ctx2d.moveTo(t1.x, t1.y); ctx2d.lineTo(t2.x, t2.y);
    ctx2d.lineTo(b2.x, b2.y); ctx2d.lineTo(b1.x, b1.y);
    ctx2d.closePath();
    ctx2d.fill();

    const drawRay = (pA, pB, col, lw, dash) => {
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = lw;
      ctx2d.setLineDash(dash || []);
      ctx2d.beginPath();
      ctx2d.moveTo(pA.x, pA.y);
      ctx2d.lineTo(pB.x, pB.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    };

    const sPinBack = toS(ptR(-12, aPin));
    drawRay(sPinBack, sPinEnd, id === 'shaftAngle' ? COL.blue : COL.gray600, id === 'shaftAngle' ? 2.1 : 1.4, [8, 4, 2, 4]);
    drawRay(sO, sGearEnd, id === 'shaftAngle' ? COL.violet : COL.gray500, id === 'shaftAngle' ? 2.1 : 1.3, [8, 4, 2, 4]);
    drawRay(sO, sPitchOut, id === 'pitchConeAngle' ? COL.blue : COL.emerald, id === 'pitchConeAngle' ? 2.6 : 1.7, id === 'faceAngle' || id === 'rootAngle' ? [5, 3] : []);

    if (id === 'faceAngle') {
      drawRay(sO, sFaceOut, COL.orange, 2.7, []);
      drawRay(sO, sRootOut, COL.gray400, 1.0, [3, 3]);
    } else if (id === 'rootAngle') {
      drawRay(sO, sRootOut, COL.orange, 2.7, []);
      drawRay(sO, sFaceOut, COL.gray400, 1.0, [3, 3]);
    }

    const drawSector = (rPx, aStart, aEnd, strokeCol, fillRgba) => {
      ctx2d.fillStyle = fillRgba;
      ctx2d.beginPath();
      ctx2d.moveTo(sO.x, sO.y);
      ctx2d.arc(sO.x, sO.y, rPx, aStart, aEnd, true);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = strokeCol;
      ctx2d.lineWidth = 2.0;
      ctx2d.beginPath();
      ctx2d.arc(sO.x, sO.y, rPx, aStart, aEnd, true);
      ctx2d.stroke();
    };

    const rBase = Math.max(28, Ai * 0.50 * sc);
    if (id === 'pitchConeAngle') {
      drawSector(rBase * 1.15, aPin, aPitch, COL.blue, 'rgba(29, 78, 216, 0.16)');
      drawSector(rBase * 0.88, aPitch, aGear, COL.emerald, 'rgba(15, 118, 110, 0.15)');
    } else if (id === 'shaftAngle') {
      drawSector(rBase * 1.22, aPin, aGear, COL.violet, 'rgba(109, 40, 217, 0.14)');
      drawSector(rBase * 0.80, aPin, aPitch, COL.blue, 'rgba(29, 78, 216, 0.10)');
      if (sigDeg === 90) {
        const sq = Math.max(10, Math.min(16, rBase * 0.28));
        ctx2d.strokeStyle = COL.violet;
        ctx2d.lineWidth = 1.5;
        ctx2d.strokeRect(sO.x, sO.y - sq, sq, sq);
      }
    } else if (id === 'faceAngle') {
      drawSector(rBase * 1.32, aPin, aFace, COL.orange, 'rgba(194, 65, 12, 0.16)');
      drawSector(rBase * 0.86, aPin, aPitch, COL.emerald, 'rgba(15, 118, 110, 0.10)');
    } else if (id === 'rootAngle') {
      drawSector(rBase * 1.28, aPin, aRoot, COL.orange, 'rgba(194, 65, 12, 0.17)');
      drawSector(rBase * 0.90, aPin, aPitch, COL.emerald, 'rgba(15, 118, 110, 0.10)');
    }

    drawDot(ctx2d, sO.x, sO.y, COL.red, 4.4);
    ctx2d.restore();

    if (typeof showLabels !== 'undefined' && !showLabels) return;

    drawLabelPill(ctx2d, sO.x - 10, sO.y + 18, 'Apex (O)', COL.red, 'right', COL.orangeTint, sO);
    drawLabelPill(ctx2d, sPinEnd.x - 4, sPinEnd.y + 16, 'Pinion Axis', COL.ink, 'right', '#FFFFFF', sPinEnd);

    if (id === 'pitchConeAngle') {
      const p1 = toS(ptR(Ai * 0.65, aPitch * 0.5));
      const p2 = toS(ptR(Ai * 0.60, (aPitch + aGear) * 0.5));
      drawLabelPill(ctx2d, p1.x + 12, p1.y + 8, `\u03B8c1 = ${g1Deg.toFixed(1)}\u00B0`, COL.blue, 'left', COL.blueTint, p1);
      drawLabelPill(ctx2d, p2.x + 10, p2.y - 14, `\u03B8c2 = ${g2Deg.toFixed(1)}\u00B0`, COL.emerald, 'left', COL.emeraldTint, p2);
      drawLabelPill(ctx2d, sGearEnd.x + 10, sGearEnd.y + 6, 'Gear Axis', COL.gray600, 'left', '#FFFFFF', sGearEnd);
    } else if (id === 'shaftAngle') {
      const pS = toS(ptR(Ai * 0.72, aGear * 0.5));
      drawLabelPill(ctx2d, pS.x + 14, pS.y - 12, `\u03B8s = ${sigDeg}\u00B0 (\u03B8c1 + \u03B8c2)`, COL.violet, 'left', COL.violetTint, pS);
      drawLabelPill(ctx2d, sGearEnd.x + 10, sGearEnd.y + 6, 'Gear Axis', COL.violet, 'left', COL.violetTint, sGearEnd);
    } else if (id === 'faceAngle') {
      const pF = toS(ptR(Am, aFace));
      const pP = toS(ptR(Ai * 0.62, aPitch * 0.45));
      drawLabelPill(ctx2d, pF.x + 12, pF.y - 18, '\u03B8f = \u03B8c + \u03B8a (Face Cone)', COL.orange, 'left', COL.orangeTint, pF);
      drawLabelPill(ctx2d, pP.x + 12, pP.y + 10, `\u03B8c = ${g1Deg.toFixed(1)}\u00B0 (Pitch)`, COL.emerald, 'left', COL.emeraldTint, pP);
    } else if (id === 'rootAngle') {
      const pR = toS(ptR(Am, aRoot));
      const pP = toS(ptR(Ao * 0.92, aPitch));
      drawLabelPill(ctx2d, pR.x + 12, pR.y + 16, '\u03B8r = \u03B8c \u2212 \u03B8d (Root Cone)', COL.orange, 'left', COL.orangeTint, pR);
      drawLabelPill(ctx2d, pP.x + 10, pP.y - 16, `\u03B8c = ${g1Deg.toFixed(1)}\u00B0 (Pitch)`, COL.emerald, 'left', COL.emeraldTint, pP);
    }
  }

  function renderBevelForce2D(part) {
    resetLabelLayout();
    ctx2d.clearRect(0, 0, viewW, viewH);

    const id = part.id;
    const compact = viewW < 460;
    const phiDeg = bevelPhiDeg || 20;
    const phi = (phiDeg * Math.PI) / 180;
    const gamDeg = bevelGammaDeg || 30;
    const gam = (gamDeg * Math.PI) / 180;

    if (id === 'tangentialForce') {
      const rPx = Math.min(viewW * 0.25, viewH * 0.29, 108);
      const cx = viewW * 0.44;
      const cy = viewH * 0.56;
      const topPt = { x: cx, y: cy - rPx };
      const wtLen = Math.min(viewW * 0.34, rPx * 1.45);
      const wsLen = wtLen * Math.tan(phi);
      const endWt = { x: topPt.x + wtLen, y: topPt.y };
      const endWn = { x: topPt.x + wtLen, y: topPt.y + wsLen };

      ctx2d.save();
      ctx2d.fillStyle = 'rgba(29, 78, 216, 0.06)';
      ctx2d.strokeStyle = COL.blue;
      ctx2d.lineWidth = 1.8;
      ctx2d.setLineDash([6, 4]);
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rPx, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.3;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rPx * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();

      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 1.7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(topPt.x, topPt.y);
      ctx2d.stroke();

      const rTau = rPx * 0.48;
      ctx2d.strokeStyle = COL.violet;
      ctx2d.lineWidth = 2.0;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rTau, Math.PI * 0.85, Math.PI * 1.45, false);
      ctx2d.stroke();
      const tauEndA = Math.PI * 1.45;
      drawArrowHead(ctx2d, cx + rTau * Math.cos(tauEndA), cy + rTau * Math.sin(tauEndA), tauEndA + Math.PI * 0.5, COL.violet, 7.5);

      ctx2d.globalAlpha = 0.42;
      drawVector(ctx2d, topPt.x, topPt.y, endWn.x, endWn.y, COL.violet, 1.8, false, true);
      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.1;
      ctx2d.setLineDash([3, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(endWt.x, endWt.y);
      ctx2d.lineTo(endWn.x, endWn.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.globalAlpha = 1.0;

      drawVector(ctx2d, topPt.x, topPt.y, endWt.x, endWt.y, COL.blue, 3.0);
      drawDot(ctx2d, cx, cy, COL.ink, 3.5);
      drawDot(ctx2d, topPt.x, topPt.y, COL.blue, 4.5);
      ctx2d.restore();

      if (typeof showLabels !== 'undefined' && !showLabels) return;
      drawLabelPill(ctx2d, endWt.x + 8, endWt.y - 12, 'Wt = 2\u03C4 / dm', COL.blue, 'left', COL.blueTint, endWt);
      drawLabelPill(ctx2d, cx - 10, cy - rPx * 0.52, 'rm = dm / 2', COL.emerald, 'right', COL.emeraldTint, { x: cx, y: cy - rPx * 0.5 });
      drawLabelPill(ctx2d, cx - rTau - 10, cy + 12, '\u03C4 (Torque)', COL.violet, 'right', COL.violetTint);
      drawLabelPill(ctx2d, endWn.x + 8, endWn.y + 10, 'Wn (Normal)', COL.violet, 'left', COL.violetTint, endWn);
      return;
    }

    if (id === 'axialThrustForce' || id === 'radialSeparatingForce') {
      const isWa = id === 'axialThrustForce';
      const padX = compact ? 30 : 62;
      const coneLen = Math.min(viewW - padX * 2, viewH * 0.72, 260);
      const ox = viewW * 0.22;
      const oy = viewH * 0.66;
      const cg = Math.cos(gam), sg = Math.sin(gam);
      const pConeEnd = { x: ox + coneLen * cg, y: oy - coneLen * sg };
      const M = { x: ox + coneLen * 0.64 * cg, y: oy - coneLen * 0.64 * sg };

      const wsLen = Math.min(viewW * 0.30, viewH * 0.38, 128);
      const waLen = wsLen * sg;
      const wrLen = wsLen * cg;
      const pWa = { x: M.x + waLen, y: M.y };
      const pWr = { x: M.x, y: M.y + wrLen };
      const pWs = { x: M.x + waLen, y: M.y + wrLen };

      ctx2d.save();
      ctx2d.fillStyle = 'rgba(29, 78, 216, 0.08)';
      ctx2d.beginPath();
      ctx2d.moveTo(ox, oy);
      ctx2d.lineTo(pConeEnd.x, pConeEnd.y);
      ctx2d.lineTo(pConeEnd.x, oy);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.4;
      ctx2d.setLineDash([8, 4, 2, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(ox - 16, oy);
      ctx2d.lineTo(ox + coneLen * 1.05, oy);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      ctx2d.strokeStyle = COL.blue;
      ctx2d.lineWidth = 2.1;
      ctx2d.beginPath();
      ctx2d.moveTo(ox, oy);
      ctx2d.lineTo(pConeEnd.x, pConeEnd.y);
      ctx2d.stroke();

      const rArcO = Math.min(54, coneLen * 0.30);
      ctx2d.fillStyle = 'rgba(29, 78, 216, 0.14)';
      ctx2d.beginPath();
      ctx2d.moveTo(ox, oy);
      ctx2d.arc(ox, oy, rArcO, 0, -gam, true);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = COL.blue;
      ctx2d.lineWidth = 1.6;
      ctx2d.beginPath();
      ctx2d.arc(ox, oy, rArcO, 0, -gam, true);
      ctx2d.stroke();

      ctx2d.strokeStyle = COL.gray500;
      ctx2d.lineWidth = 1.1;
      ctx2d.setLineDash([4, 3]);
      ctx2d.beginPath();
      ctx2d.moveTo(pWa.x, pWa.y); ctx2d.lineTo(pWs.x, pWs.y);
      ctx2d.moveTo(pWr.x, pWr.y); ctx2d.lineTo(pWs.x, pWs.y);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      const rArcF = Math.min(36, wrLen * 0.42);
      ctx2d.fillStyle = 'rgba(15, 118, 110, 0.15)';
      ctx2d.beginPath();
      ctx2d.moveTo(M.x, M.y);
      ctx2d.arc(M.x, M.y, rArcF, Math.PI * 0.5 - gam, Math.PI * 0.5, false);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.arc(M.x, M.y, rArcF, Math.PI * 0.5 - gam, Math.PI * 0.5, false);
      ctx2d.stroke();

      const sq = 10;
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.1;
      ctx2d.strokeRect(M.x, M.y, sq, sq);

      ctx2d.globalAlpha = 0.55;
      drawVector(ctx2d, M.x, M.y, pWs.x, pWs.y, COL.ink, 2.0);
      ctx2d.globalAlpha = isWa ? 1.0 : 0.38;
      drawVector(ctx2d, M.x, M.y, pWa.x, pWa.y, COL.orange, isWa ? 3.2 : 2.0);
      ctx2d.globalAlpha = isWa ? 0.38 : 1.0;
      drawVector(ctx2d, M.x, M.y, pWr.x, pWr.y, COL.emerald, isWa ? 2.0 : 3.2);
      ctx2d.globalAlpha = 1.0;

      drawDot(ctx2d, ox, oy, COL.red, 4.2);
      drawDot(ctx2d, M.x, M.y, COL.ink, 4.2);
      ctx2d.restore();

      if (typeof showLabels !== 'undefined' && !showLabels) return;
      drawLabelPill(ctx2d, ox - 8, oy + 16, 'Apex (O)', COL.red, 'right', COL.orangeTint, { x: ox, y: oy });
      drawLabelPill(ctx2d, ox + rArcO + 10, oy - 14, `\u03B8c = ${gamDeg.toFixed(0)}\u00B0`, COL.blue, 'left', COL.blueTint);
      drawLabelPill(ctx2d, pWa.x + 10, pWa.y - 12, 'Wa = Ws\u00B7sin(\u03B8c)', COL.orange, 'left', COL.orangeTint, pWa);
      drawLabelPill(ctx2d, pWr.x - 10, pWr.y + 12, 'Wr = Ws\u00B7cos(\u03B8c)', COL.emerald, 'right', COL.emeraldTint, pWr);
      drawLabelPill(ctx2d, pWs.x + 10, pWs.y + 12, 'Ws (Separating)', COL.ink, 'left', '#FFFFFF', pWs);
      return;
    }

    const wtLen = Math.min(viewW * 0.44, 210);
    const wsLen = wtLen * Math.tan(phi);
    const M = { x: viewW * 0.5 - wtLen * 0.46, y: viewH * 0.5 - wsLen * 0.34 };
    const pT = { x: M.x + wtLen, y: M.y };
    const pS = { x: M.x, y: M.y + wsLen };
    const pN = { x: M.x + wtLen, y: M.y + wsLen };

    ctx2d.save();
    const flankA = Math.PI * 0.5 - phi;
    const fHalf = Math.min(viewH * 0.24, 78);
    ctx2d.strokeStyle = COL.gray400;
    ctx2d.lineWidth = 2.0;
    ctx2d.beginPath();
    ctx2d.moveTo(M.x - Math.cos(flankA) * fHalf, M.y + Math.sin(flankA) * fHalf);
    ctx2d.lineTo(M.x + Math.cos(flankA) * fHalf, M.y - Math.sin(flankA) * fHalf);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(29, 78, 216, 0.06)';
    ctx2d.beginPath();
    ctx2d.moveTo(M.x, M.y); ctx2d.lineTo(pT.x, pT.y); ctx2d.lineTo(pN.x, pN.y);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = COL.gray500;
    ctx2d.lineWidth = 1.15;
    ctx2d.setLineDash([4, 3]);
    ctx2d.beginPath();
    ctx2d.moveTo(pT.x, pT.y); ctx2d.lineTo(pN.x, pN.y);
    ctx2d.moveTo(pS.x, pS.y); ctx2d.lineTo(pN.x, pN.y);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    const sq = 11;
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.1;
    ctx2d.strokeRect(pT.x - sq, pT.y, sq, sq);

    const rPhi = Math.min(64, wtLen * 0.36);
    ctx2d.fillStyle = id === 'pressureAngle' ? 'rgba(194, 65, 12, 0.24)' : 'rgba(194, 65, 12, 0.12)';
    ctx2d.beginPath();
    ctx2d.moveTo(M.x, M.y);
    ctx2d.arc(M.x, M.y, rPhi, 0, phi, false);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = id === 'pressureAngle' ? 2.4 : 1.6;
    ctx2d.beginPath();
    ctx2d.arc(M.x, M.y, rPhi, 0, phi, false);
    ctx2d.stroke();

    const aWt = id === 'pressureAngle' ? 0.72 : 0.42;
    const aWs = id === 'separatingForce' ? 1.0 : 0.42;
    const aWn = id === 'normalForce' ? 1.0 : (id === 'pressureAngle' ? 0.85 : 0.45);

    ctx2d.globalAlpha = aWt;
    drawVector(ctx2d, M.x, M.y, pT.x, pT.y, COL.blue, 2.2);
    ctx2d.globalAlpha = aWs;
    drawVector(ctx2d, M.x, M.y, pS.x, pS.y, COL.ink, id === 'separatingForce' ? 3.2 : 2.1);
    ctx2d.globalAlpha = aWn;
    drawVector(ctx2d, M.x, M.y, pN.x, pN.y, COL.violet, id === 'normalForce' ? 3.2 : 2.2);
    ctx2d.globalAlpha = 1.0;

    drawDot(ctx2d, M.x, M.y, COL.ink, 4.4);
    ctx2d.restore();

    if (typeof showLabels !== 'undefined' && !showLabels) return;
    drawLabelPill(ctx2d, (M.x + pT.x) * 0.5, M.y - 16, 'Wt (Tangential)', COL.blue, 'center', COL.blueTint);
    drawLabelPill(ctx2d, pS.x - 10, (M.y + pS.y) * 0.5 + 8, 'Ws = Wt\u00B7tan(\u03B8p)', COL.ink, 'right', '#FFFFFF', pS);
    drawLabelPill(ctx2d, pN.x + 8, pN.y + 14, 'Wn = Wt / cos(\u03B8p)', COL.violet, 'left', COL.violetTint, pN);
    drawLabelPill(ctx2d, M.x + rPhi + 12, M.y + rPhi * Math.sin(phi * 0.5) + 4, `\u03B8p = ${phiDeg.toFixed(1)}\u00B0`, COL.orange, 'left', COL.orangeTint);
  }
  /* === BEVEL_2D_DUAL_HELPERS_END === */

  function renderBevel2D(part) {
    /* EQUAL_PITCH_2D */
    if (part && part.id === 'equalPitch' && window.DRAW_2D_TECH && window.DRAW_2D_TECH.drawEqualPitch2D) {
      window.DRAW_2D_TECH.drawEqualPitch2D(ctx2d, viewW, viewH, 'bevel');
      return;
    }
    if (!part) {
      renderBevelOverview2D();
      return;
    }
    if (['pitchConeAngle', 'shaftAngle', 'faceAngle', 'rootAngle'].includes(part.id)) {
      renderBevelCone2D(part);
      return;
    }
    if (FORCE_3D_IDS.includes(part.id)) {
      renderBevelForce2D(part);
      return;
    }
    renderBevelOverview2D();
  }

  const defaultPair = getBevelPair3D(90);

  const BEVEL_STATS = {
    getLastPills: () => placedPills.slice(),
    meshFaceCount: defaultPair.pinionMesh.length + defaultPair.gearMesh.length,
    openEdges: defaultPair.openEdges,
    nonManifold: defaultPair.nonManifold,
    pinionVol: defaultPair.pinionVol,
    gearVol: defaultPair.gearVol,
    getPairForTest: (sig) => getBevelPair3D(sig),
    getSingleForTest: (gdeg) => getSingleBevel3D(gdeg),
    setFadeModeForTest: (mode) => applyFadeMode(mode),
    setExplodedForTest: (flag) => { exploded3D = Boolean(flag); },
    setShaftDegForTest: (deg) => { bevelShaftDeg = deg; },
  };

  window.GEAR_REGISTRY.register({
    id: 'bevel',
    name: 'Bevel Gear',
    categories: BEVEL_CATEGORIES,
    parts: BEVEL_PARTS,
    coreIds: BEVEL_CORE_IDS,
    tableSubtitle: '90\u00B0 Intersecting Straight Bevel',
    tableSubtitles: {
      '20_25': 'Pressure Angle \u03B8p = 20\u00B0/25\u00B0 Full-Depth Straight Bevel',
      '14_5':  'Pressure Angle \u03B8p = 14.5\u00B0 Full-Depth Straight Bevel',
    },
    overview: BEVEL_OVERVIEW,
    getFormula: getBevelFormula,
    render2D: renderBevel2D,
    render3D: renderBevel3D,
    renderContextBar: renderBevelContextBar,
    isPart3D: isBevelPart3D,
    _stats3d: BEVEL_STATS,
  });
})();