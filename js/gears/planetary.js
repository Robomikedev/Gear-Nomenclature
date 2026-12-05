'use strict';

(() => {
  // ===========================================================================
  // 1. PLANETARY GEAR CATEGORIES & 24 NOMENCLATURE TERMS
  // ===========================================================================
  const PLANETARY_CATEGORIES = [
    { id: 'components', title: '1. Gearset Components',       color: COL.blue },
    { id: 'geometry',   title: '2. Geometry & Constraints',   color: COL.emerald },
    { id: 'kinematics', title: '3. Willis Equation & Speeds', color: COL.orange },
    { id: 'modes',      title: '4. Operating Ratios & Modes', color: COL.violet },
    { id: 'loads',      title: '5. Torques, Load & 3D Solid', color: COL.amber },
  ];

  const PLANETARY_OVERVIEW = {
    badge: 'OVERVIEW \u00B7 PLANETARY GEAR',
    title: 'Planetary Gearset (Willis Equation)',
    formula: `${frac(`${mv('&omega;<sub>r</sub>')}${mop('&minus;')}${mv('&omega;<sub>c</sub>')}`, `${mv('&omega;<sub>s</sub>')}${mop('&minus;')}${mv('&omega;<sub>c</sub>')}`)}${mop('=')}${mop('&minus;')}${frac(mv('T<sub>s</sub>'), mv('T<sub>r</sub>'))}`,
    takeaway: 'A coaxial epicyclic gear train consisting of a central sun gear, multiple orbiting planet gears held by a carrier, and an outer internal ring gear. By holding any one member stationary and driving another, the same compact assembly produces reduction, overdrive, reverse, or direct drive.',
    terms: [
      { sym: '&omega;<sub>s</sub>, &omega;<sub>r</sub>, &omega;<sub>c</sub>', def: 'Angular speeds of sun, ring, and carrier', ref: 'willisEquation' },
      { sym: 'T<sub>s</sub>', def: 'Number of teeth on central sun gear', ref: 'sunGear' },
      { sym: 'T<sub>r</sub>', def: 'Number of internal teeth on ring gear', ref: 'ringGear' },
      { sym: 'N<sub>p</sub>', def: 'Number of load-sharing planet gears', ref: 'numPlanets' },
    ],
    defaultCam: { x: 0, y: 0, z: 0.92 },
    preset3d: 'threeQuarter',
    spin3d: true,
  };

  const PLANETARY_PARTS = [
    // -------------------------------------------------------------------------
    // 1. GEARSET COMPONENTS
    // -------------------------------------------------------------------------
    {
      id: 'sunGear', cat: 'components', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'T<sub>s</sub>', name: 'Sun Gear',
      takeaway: 'The central external gear located on the main coaxial axis that meshes simultaneously with all surrounding planet gears. It typically serves as the high-speed, low-torque input member in standard planetary reduction drives.',
      terms: [
        { sym: 'T<sub>s</sub>', def: 'Number of teeth on the sun gear' },
        { sym: 'd<sub>s</sub>', def: 'Sun gear pitch diameter', ref: 'pitchDiameters' },
        { sym: 'P<sub>d</sub>', def: 'Shared diametral pitch of all meshing gears' },
        { sym: 'T<sub>r</sub>', def: 'Ring gear tooth count', ref: 'ringGear' },
        { sym: 'T<sub>p</sub>', def: 'Planet gear tooth count', ref: 'planetGear' },
      ],
      formula: `${mv('T<sub>s</sub>')}${mop('=')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('d<sub>s</sub>')}${mop('=')}${mv('T<sub>r</sub>')}${mop('&minus;')}${mu('2')}${mv('T<sub>p</sub>')}`,
      cam: { x: 0, y: 0, z: 1.05 },
    },
    {
      id: 'planetGear', cat: 'components', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'T<sub>p</sub>', name: 'Planet Gear',
      takeaway: 'An external idler gear mounted on a carrier pin that meshes internally with the ring gear and externally with the sun gear at the same time. Multiple planets split the transmitted load symmetrically and cancel radial bearing forces on the sun and ring.',
      terms: [
        { sym: 'T<sub>p</sub>', def: 'Number of teeth on each planet gear' },
        { sym: 'T<sub>r</sub>', def: 'Ring gear tooth count', ref: 'ringGear' },
        { sym: 'T<sub>s</sub>', def: 'Sun gear tooth count', ref: 'sunGear' },
        { sym: 'd<sub>p</sub>', def: 'Planet pitch diameter', ref: 'pitchDiameters' },
        { sym: 'P<sub>d</sub>', def: 'Shared diametral pitch' },
      ],
      formula: `${mv('T<sub>p</sub>')}${mop('=')}${frac(`${mv('T<sub>r</sub>')}${mop('&minus;')}${mv('T<sub>s</sub>')}`, mu('2'))}${mop('=')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('d<sub>p</sub>')}`,
      cam: { x: 0, y: -38, z: 1.15 },
    },
    {
      id: 'ringGear', cat: 'components', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'T<sub>r</sub>', name: 'Ring (Annulus) Gear',
      takeaway: 'The outer internal gear whose teeth point radially inward to enclose and mesh with all planet gears. Because it has the largest pitch diameter, holding the ring fixed provides high torque multiplication at the carrier. Also known as the annular wheel (annulus).',
      terms: [
        { sym: 'T<sub>r</sub>', def: 'Number of internal teeth on the ring gear' },
        { sym: 'T<sub>s</sub>', def: 'Sun gear tooth count', ref: 'sunGear' },
        { sym: 'T<sub>p</sub>', def: 'Planet gear tooth count', ref: 'planetGear' },
        { sym: 'd<sub>r</sub>', def: 'Ring pitch diameter', ref: 'pitchDiameters' },
      ],
      formula: `${mv('T<sub>r</sub>')}${mop('=')}${mv('T<sub>s</sub>')}${mop('+')}${mu('2')}${mv('T<sub>p</sub>')}${mop('=')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('d<sub>r</sub>')}`,
      cam: { x: 0, y: 0, z: 0.90 },
    },
    {
      id: 'annularWheel',
      cam: { x: 0, y: 0, z: 0.90 },
      name: 'Annular Wheel',
      sym: 'Ann',
      cat: 'components',
      core: true,
      spin: true,
      formula: `${mv('T<sub>r</sub>')}${mop('=')}${mv('T<sub>s</sub>')}${mop('+')}${mu('2')}${mv('T<sub>p</sub>')}${mop('=')}${mv('P<sub>d</sub>')}${mop('&middot;')}${mv('d<sub>r</sub>')}`,
      takeaway: 'Another name for the internal ring gear (also called the annulus)\u2014the outermost gear with inward-facing teeth that meshes with the orbiting planet gears.',
      terms: [
        { sym: 'T<sub>r</sub>', def: 'Number of internal teeth on the ring gear' },
        { sym: 'T<sub>s</sub>', def: 'Sun gear tooth count', ref: 'sunGear' },
        { sym: 'T<sub>p</sub>', def: 'Planet gear tooth count', ref: 'planetGear' },
        { sym: 'd<sub>r</sub>', def: 'Ring pitch diameter', ref: 'pitchDiameters' },
      ],
    },
    {
      id: 'epicyclicTrain',
      cam: { x: 0, y: 0, z: 0.92 },
      badge: 'CONCEPT',
      name: 'Epicyclic Gear Train',
      sym: 'Epi',
      cat: 'components',
      core: true,
      spin: true,
      formula: '',
      takeaway: 'Any gear system where at least one gear orbits around another instead of spinning in a fixed spot. A planetary gearset (Sun + orbiting Planets + Carrier + Ring/Annular Wheel) is the most common epicyclic train, so both terms are widely used interchangeably. Because all meshing gears share the same pitch, pitch diameter is directly proportional to tooth count ($D \\propto T$, interchangeable as $D = T$ in the span equation), giving $T_{ring} = T_{sun} + 2T_{planet}$ (or $T_{sun} = T_{ring} - 2T_{planet}$).',
      terms: [],
    },
    {
      id: 'planetCarrier', cat: 'components', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'Cr', name: 'Planet Carrier (Arm)',
      takeaway: 'The structural spider or cage that holds the planet gear pins at an exact center distance radius from the main axis. As the planets orbit, the carrier collects their combined pin forces into a single high-torque coaxial output shaft.',
      terms: [
        { sym: 'r<sub>c</sub>', def: 'Carrier pin orbit radius equal to center distance a', ref: 'centerDistance' },
        { sym: 'd<sub>s</sub>', def: 'Sun pitch diameter', ref: 'pitchDiameters' },
        { sym: 'd<sub>p</sub>', def: 'Planet pitch diameter', ref: 'pitchDiameters' },
        { sym: 'd<sub>r</sub>', def: 'Ring pitch diameter', ref: 'pitchDiameters' },
      ],
      formula: `${mv('r<sub>c</sub>')}${mop('=')}${mv('a')}${mop('=')}${frac(`${mv('d<sub>s</sub>')}${mop('+')}${mv('d<sub>p</sub>')}`, mu('2'))}${mop('=')}${frac(`${mv('d<sub>s</sub>')}${mop('+')}${mv('d<sub>r</sub>')}`, mu('4'))}`,
      cam: { x: 0, y: 0, z: 0.94 },
    },
    {
      id: 'numPlanets', cat: 'components', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'N<sub>p</sub>', name: 'Number of Planets',
      takeaway: 'The count of identical planet gears spaced evenly around the carrier at equal angular intervals. Adding more planets increases torque capacity by splitting the load across more mesh paths, bounded by assembly and tip-clearance limits.',
      terms: [
        { sym: '&theta;<sub>p</sub>', def: 'Angular spacing between adjacent planet pins' },
        { sym: 'N<sub>p</sub>', def: 'Number of equally spaced planet gears' },
        { sym: 'T<sub>s</sub>, T<sub>r</sub>', def: 'Sun and ring tooth counts', ref: 'assemblyCondition' },
      ],
      formula: `${mv('&theta;<sub>p</sub>')}${mop('=')}${frac(mu('360&deg;'), mv('N<sub>p</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },

    // -------------------------------------------------------------------------
    // 2. GEOMETRY & CONSTRAINTS
    // -------------------------------------------------------------------------
    {
      id: 'centerDistance', cat: 'geometry', mode: '2d', spin: false, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'C', name: 'Sun-Planet Center Distance',
      takeaway: 'The radial distance from the main coaxial centerline to each planet pin center. For standard zero-profile-shift gears it equals the sum of sun and planet pitch radii, and simultaneously sets the internal mesh center distance between planet and ring.',
      terms: [
        { sym: 'C', def: 'Sun-to-planet center distance (carrier pin radius)' },
        { sym: 'd<sub>s</sub>, d<sub>p</sub>', def: 'Pitch diameters of sun and planet', ref: 'pitchDiameters' },
        { sym: 'T<sub>s</sub>, T<sub>p</sub>', def: 'Tooth counts of sun and planet', ref: 'sunGear' },
        { sym: 'P<sub>d</sub>', def: 'Diametral pitch' },
      ],
      formula: `${mv('C')}${mop('=')}${frac(`${mv('d<sub>s</sub>')}${mop('+')}${mv('d<sub>p</sub>')}`, mu('2'))}${mop('=')}${frac(`${mv('T<sub>s</sub>')}${mop('+')}${mv('T<sub>p</sub>')}`, `${mu('2')}${mv('P<sub>d</sub>')}`)}`,
      cam: { x: 0, y: -22, z: 1.05 },
    },
    {
      id: 'equalPitch', cat: 'geometry', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'm<sub>s,p,r</sub>', name: 'Equal Pitch Condition',
      takeaway: 'The sun gear, every planet gear, and the internal ring gear must all share the exact same module, diametral pitch, circular pitch, and pressure angle. Because pitch is identical across all three elements, pitch diameters scale directly with tooth counts.',
      terms: [
        { sym: 'm<sub>s</sub>, m<sub>p</sub>, m<sub>r</sub>', def: 'Common metric module of sun, planet, and ring gears', ref: 'pitchDiameters' },
        { sym: 'P<sub>ds</sub>, P<sub>dp</sub>, P<sub>dr</sub>', def: 'Common diametral pitch across all three elements' },
        { sym: 'P<sub>cs</sub>, P<sub>cp</sub>, P<sub>cr</sub>', def: 'Common circular pitch at both sun-planet and planet-ring meshes' },
        { sym: 'd<sub>s</sub>, d<sub>p</sub>, d<sub>r</sub>', def: 'Pitch diameters of sun, planet, and ring gears', ref: 'pitchDiameters' },
        { sym: 'T<sub>s</sub>, T<sub>p</sub>, T<sub>r</sub>', def: 'Tooth counts linked by the coaxial assembly rule', ref: 'coaxialCondition' },
      ],
      formula: fstack([
        { tag: 'Three-Element Match', expr: `${mv('m<sub>s</sub>')}${mop('=')}${mv('m<sub>p</sub>')}${mop('=')}${mv('m<sub>r</sub>')}${mu(',&nbsp;&nbsp;')}${mv('P<sub>ds</sub>')}${mop('=')}${mv('P<sub>dp</sub>')}${mop('=')}${mv('P<sub>dr</sub>')}` },
        { tag: 'Coaxial Scaling Ratio', expr: `${frac(mv('d<sub>s</sub>'), mv('T<sub>s</sub>'))}${mop('=')}${frac(mv('d<sub>p</sub>'), mv('T<sub>p</sub>'))}${mop('=')}${frac(mv('d<sub>r</sub>'), mv('T<sub>r</sub>'))}${mop('=')}${mv('m')}` },
      ]),
      cam: { x: 0, y: -32, z: 1.02 },
    },
    {
      id: 'coaxialCondition', cat: 'geometry', mode: '2d', spin: false, color: COL.blue, tint: COL.blueTint,
      sym: 'Coax', name: 'Coaxial Center Condition',
      takeaway: 'Because the sun, planets, and annular ring gear share the exact same pitch (module $m$ or diametral pitch $P_d$), pitch diameter is directly proportional to tooth count ($D \\propto T$). Across the diameter span of the ring ($D_{ring} = D_{sun} + 2D_{planet}$), you can swap $D = T$ directly to get $T_{ring} = T_{sun} + 2T_{planet}$ (or $T_{sun} = T_{ring} - 2T_{planet}$).',
      terms: [
        { sym: 'D &propto; T', def: 'Shared pitch makes pitch diameter directly proportional to tooth count (interchangeable as $D = T$ in coaxial span)', ref: 'equalPitch' },
        { sym: 'T<sub>ring</sub> (T<sub>r</sub>)', def: 'Number of internal teeth on outer ring gear / annular wheel', ref: 'ringGear' },
        { sym: 'T<sub>sun</sub> (T<sub>s</sub>)', def: 'Number of teeth on central sun gear', ref: 'sunGear' },
        { sym: 'T<sub>planet</sub> (T<sub>p</sub>)', def: 'Number of teeth on each orbiting planet gear', ref: 'planetGear' },
      ],
      formula: fstack([
        { tag: 'Diameter &propto; Teeth', expr: `${mv('D')}${mop('&propto;')}${mv('T')}${mu('&nbsp;&nbsp;(')}${mv('D')}${mop('=')}${mv('m')}${mv('T')}${mop('=')}${frac(mv('T'), mv('P<sub>d</sub>'))}${mu('&nbsp;&rarr;&nbsp;swap ')}${mv('D')}${mop('=')}${mv('T')}${mu(' in span)')}` },
        { tag: 'Coaxial Tooth Rule', expr: `${mv('T<sub>ring</sub>')}${mop('=')}${mv('T<sub>sun</sub>')}${mop('+')}${mu('2')}${mv('T<sub>planet</sub>')}${mu('&nbsp;&nbsp;(')}${mv('T<sub>r</sub>')}${mop('=')}${mv('T<sub>s</sub>')}${mop('+')}${mu('2')}${mv('T<sub>p</sub>')}${mu(')')}` },
        { tag: 'Solved for Sun', expr: `${mv('T<sub>sun</sub>')}${mop('=')}${mv('T<sub>ring</sub>')}${mop('&minus;')}${mu('2')}${mv('T<sub>planet</sub>')}` },
      ]),
      cam: { x: 0, y: -32, z: 1.02 },
    },
    {
      id: 'assemblyCondition', cat: 'geometry', mode: '2d', spin: false, color: COL.violet, tint: COL.violetTint,
      sym: 'k', name: 'Equal-Spacing Assembly Condition',
      takeaway: 'For equally spaced planets to mesh cleanly with both the sun and ring simultaneously without binding, the tooth counts must satisfy a whole-number phasing rule for the chosen number of planets.',
      terms: [
        { sym: 'k', def: 'Positive integer confirming synchronous mesh at every planet' },
        { sym: 'T<sub>s</sub>', def: 'Sun gear teeth', ref: 'sunGear' },
        { sym: 'T<sub>r</sub>', def: 'Ring gear teeth', ref: 'ringGear' },
        { sym: 'N<sub>p</sub>', def: 'Number of equally spaced planets', ref: 'numPlanets' },
      ],
      formula: `${frac(`${mv('T<sub>s</sub>')}${mop('+')}${mv('T<sub>r</sub>')}`, mv('N<sub>p</sub>'))}${mop('=')}${mv('k')}${mop('&isin;')}${mu('&#8484;')}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'adjacentCondition', cat: 'geometry', mode: '2d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'd<sub>ap</sub>', name: 'Planet Tip Clearance Condition',
      takeaway: 'The non-interference limit ensuring neighboring planet gears do not collide tip-to-tip around the carrier. The chord distance between adjacent planet centers must strictly exceed the outside tip diameter of a planet gear.',
      terms: [
        { sym: 'd<sub>ap</sub>', def: 'Outside tip diameter of a planet gear' },
        { sym: 'C', def: 'Sun-to-planet center distance', ref: 'centerDistance' },
        { sym: 'N<sub>p</sub>', def: 'Number of equally spaced planets', ref: 'numPlanets' },
        { sym: 'T<sub>s</sub>, T<sub>p</sub>', def: 'Sun and planet tooth counts', ref: 'planetGear' },
      ],
      formula: fstack([
        { tag: 'Geometric Clearance', expr: `${mv('d<sub>ap</sub>')}${mop('&lt;')}${mu('2')}${mv('C')}${mop('&middot;')}${mfn('sin')}${mu('(')}${frac(mu('&pi;'), mv('N<sub>p</sub>'))}${mu(')')}` },
        { tag: 'Tooth-Count Form', expr: `${mv('T<sub>p</sub>')}${mop('+')}${mu('2')}${mop('&lt;')}${mu('(')}${mv('T<sub>s</sub>')}${mop('+')}${mv('T<sub>p</sub>')}${mu(')')}${mop('&middot;')}${mfn('sin')}${mu('(')}${frac(mu('&pi;'), mv('N<sub>p</sub>'))}${mu(')')}` },
      ]),
      cam: { x: 0, y: 0, z: 0.94 },
    },
    {
      id: 'pitchDiameters', cat: 'geometry', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'd<sub>i</sub>', name: 'Pitch Circle Diameters',
      takeaway: 'The tangent rolling reference circles of the sun, planet, and internal ring gears. Because all three gears mesh together in the same plane, they must share an identical diametral pitch P<sub>d</sub> so each pitch diameter scales directly with its tooth count.',
      terms: [
        { sym: 'd<sub>s</sub>, d<sub>p</sub>, d<sub>r</sub>', def: 'Pitch diameters of sun, planet, and ring' },
        { sym: 'T<sub>s</sub>, T<sub>p</sub>, T<sub>r</sub>', def: 'Tooth counts of sun, planet, and ring', ref: 'coaxialCondition' },
        { sym: 'P<sub>d</sub>', def: 'Shared diametral pitch' },
      ],
      formula: `${mv('d<sub>s</sub>')}${mop('=')}${frac(mv('T<sub>s</sub>'), mv('P<sub>d</sub>'))}${mu(', ')}${mv('d<sub>p</sub>')}${mop('=')}${frac(mv('T<sub>p</sub>'), mv('P<sub>d</sub>'))}${mu(', ')}${mv('d<sub>r</sub>')}${mop('=')}${frac(mv('T<sub>r</sub>'), mv('P<sub>d</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'ringRootDia', cat: 'geometry', mode: '2d', spin: false, color: COL.orange, tint: COL.orangeTint,
      sym: 'd<sub>fr</sub>', name: 'Internal Ring Tip & Root',
      takeaway: 'On an internal ring gear the teeth point inward, reversing the radial order of tip and root circles compared to external gears. The inner tip diameter subtracts two addendums from pitch diameter while the outer root diameter adds two dedendums.',
      terms: [
        { sym: 'd<sub>ar</sub>', def: 'Internal ring tip (minor) diameter' },
        { sym: 'd<sub>fr</sub>', def: 'Internal ring root (major) diameter' },
        { sym: 'd<sub>r</sub>', def: 'Ring pitch diameter', ref: 'pitchDiameters' },
        { sym: 'a, b', def: 'Addendum and dedendum' },
      ],
      formula: fstack([
        { tag: 'Internal Tip (Addendum)', expr: `${mv('d<sub>ar</sub>')}${mop('=')}${mv('d<sub>r</sub>')}${mop('&minus;')}${mu('2')}${mv('a')}` },
        { tag: 'Internal Root (Dedendum)', expr: `${mv('d<sub>fr</sub>')}${mop('=')}${mv('d<sub>r</sub>')}${mop('+')}${mu('2')}${mv('b')}` },
      ]),
      cam: { x: 0, y: -128, z: 2.35 },
    },

    // -------------------------------------------------------------------------
    // 3. WILLIS EQUATION & SPEEDS
    // -------------------------------------------------------------------------
    {
      id: 'willisEquation', cat: 'kinematics', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'W', name: 'Willis Equation',
      takeaway: 'The fundamental kinematic law of every simple planetary gearset, derived by viewing the sun and ring speeds from the rotating reference frame of the carrier. Given any two member speeds, it uniquely determines the third.',
      terms: [
        { sym: '&omega;<sub>s</sub>, &omega;<sub>r</sub>, &omega;<sub>c</sub>', def: 'Angular velocities of sun, ring, and carrier' },
        { sym: 'T<sub>s</sub>', def: 'Sun gear teeth', ref: 'sunGear' },
        { sym: 'T<sub>r</sub>', def: 'Ring gear teeth', ref: 'ringGear' },
        { sym: 'e', def: 'Basic train value with carrier fixed', ref: 'trainValue' },
      ],
      formula: fstack([
        { tag: 'Relative Speed Ratio', expr: `${frac(`${mv('&omega;<sub>r</sub>')}${mop('&minus;')}${mv('&omega;<sub>c</sub>')}`, `${mv('&omega;<sub>s</sub>')}${mop('&minus;')}${mv('&omega;<sub>c</sub>')}`)}${mop('=')}${mop('&minus;')}${frac(mv('T<sub>s</sub>'), mv('T<sub>r</sub>'))}` },
        { tag: 'Linear Speed Form', expr: `${mv('T<sub>s</sub>')}${mv('&omega;<sub>s</sub>')}${mop('+')}${mv('T<sub>r</sub>')}${mv('&omega;<sub>r</sub>')}${mop('=')}${mu('(')}${mv('T<sub>s</sub>')}${mop('+')}${mv('T<sub>r</sub>')}${mu(')')}${mv('&omega;<sub>c</sub>')}` },
      ]),
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'trainValue', cat: 'kinematics', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'e', name: 'Basic Train Value',
      takeaway: 'The speed ratio of the ring gear to the sun gear when the planet carrier is held fixed. Each planet acts as a pure idler so its tooth count cancels out, leaving a negative ratio because the internal ring turns opposite to the external sun.',
      terms: [
        { sym: 'e', def: 'Basic epicyclic train value (carrier fixed)' },
        { sym: '&omega;<sub>r</sub>, &omega;<sub>s</sub>', def: 'Ring and sun angular velocities' },
        { sym: 'T<sub>s</sub>, T<sub>p</sub>, T<sub>r</sub>', def: 'Sun, planet, and ring tooth counts', ref: 'coaxialCondition' },
      ],
      formula: `${mv('e')}${mop('=')}${mu('(')}${mop('&minus;')}${frac(mv('T<sub>s</sub>'), mv('T<sub>p</sub>'))}${mu(')')}${mop('&middot;')}${mu('(')}${mop('+')}${frac(mv('T<sub>p</sub>'), mv('T<sub>r</sub>'))}${mu(')')}${mop('=')}${mop('&minus;')}${frac(mv('T<sub>s</sub>'), mv('T<sub>r</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'planetSpinSpeed', cat: 'kinematics', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: '&omega;<sub>p</sub>', name: 'Planet Spin Speed',
      takeaway: 'The angular velocity of a planet gear both about its own pin relative to the carrier (bearing speed) and in absolute ground coordinates. High relative spin speed sets the critical DN limit for the planet needle bearings.',
      terms: [
        { sym: '&omega;<sub>p</sub>', def: 'Absolute angular velocity of each planet gear' },
        { sym: '&omega;<sub>c</sub>, &omega;<sub>s</sub>', def: 'Carrier and sun angular velocities', ref: 'willisEquation' },
        { sym: 'T<sub>s</sub>, T<sub>p</sub>', def: 'Sun and planet tooth counts', ref: 'planetGear' },
      ],
      formula: `${mv('&omega;<sub>p</sub>')}${mop('=')}${mv('&omega;<sub>c</sub>')}${mop('&minus;')}${frac(mv('T<sub>s</sub>'), mv('T<sub>p</sub>'))}${mu('(')}${mv('&omega;<sub>s</sub>')}${mop('&minus;')}${mv('&omega;<sub>c</sub>')}${mu(')')}`,
      cam: { x: 0, y: -22, z: 1.02 },
    },
    {
      id: 'orbitingGearTurns', cat: 'kinematics', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'N<sub>2</sub>', name: 'Orbiting Gear Turns (Fixed Gear + Arm)',
      takeaway: 'When a smaller gear ($T_2$) orbits once around a fixed gear via a rotating arm, the arm adds $+1$ full turn to the mesh rolling turns. Around an external fixed gear ($T_1$), mesh roll and arm carry add in the same direction: $N_2 = 1 + T_1/T_2$ (for $200:50$, $1 + 4 = +5$ turns). Inside an internal fixed ring gear ($T_r$), mesh rolling turns opposite to the arm: $N_2 = 1 - T_r/T_2$ (for $200:50$, $1 - 4 = -3$ turns opposite to the arm). Switch between External Gear and Internal Ring above to compare both animations step-by-step.',
      terms: [
        { sym: 'N<sub>2</sub>', def: 'Total absolute turns of the orbiting smaller gear per 1 revolution of the arm (negative = opposite to arm)' },
        { sym: 'T<sub>1</sub>', def: 'Teeth on the external fixed central gear (e.g., $T_1 = 200$)', ref: 'sunGear' },
        { sym: 'T<sub>r</sub>', def: 'Teeth on the internal fixed ring / annular wheel (e.g., $T_r = 200$)', ref: 'ringGear' },
        { sym: 'T<sub>2</sub>', def: 'Teeth on the smaller orbiting gear (e.g., $T_2 = 50$)', ref: 'planetGear' },
        { sym: 'Cr', def: 'Rotating connecting arm carrying $T_2$ one full $360\\deg$ orbit ($+1$ turn)', ref: 'planetCarrier' },
        { sym: 'W', def: 'Derived directly from the Willis equation with fixed gear $\\omega = 0, \\omega_c = 1$', ref: 'willisEquation' },
      ],
      formula: fstack([
        { tag: 'External Fixed Gear', expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('+')}${frac(mv('T<sub>1</sub>'), mv('T<sub>2</sub>'))}` },
        { tag: 'External (200 &amp; 50T)', expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('+')}${frac(mu('200'), mu('50'))}${mop('=')}${mu('+5 turns')}` },
        { tag: 'Internal Fixed Ring', expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('&minus;')}${frac(mv('T<sub>r</sub>'), mv('T<sub>2</sub>'))}` },
        { tag: 'Internal (200 &amp; 50T)', expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('&minus;')}${frac(mu('200'), mu('50'))}${mop('=')}${mu('&minus;3 turns')}` },
      ]),
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'carrierSpeed', cat: 'kinematics', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: '&omega;<sub>c</sub>', name: 'Differential Carrier Speed',
      takeaway: 'When both the sun and ring gears are driven simultaneously as two independent inputs, the planetary gearset acts as a speed-summing differential. The carrier orbits at the tooth-weighted average of the sun and ring speeds.',
      terms: [
        { sym: '&omega;<sub>c</sub>', def: 'Output carrier angular speed' },
        { sym: '&omega;<sub>s</sub>, &omega;<sub>r</sub>', def: 'Simultaneous sun and ring input speeds', ref: 'willisEquation' },
        { sym: 'T<sub>s</sub>, T<sub>r</sub>', def: 'Sun and ring tooth counts', ref: 'coaxialCondition' },
      ],
      formula: `${mv('&omega;<sub>c</sub>')}${mop('=')}${frac(`${mv('T<sub>s</sub>')}${mv('&omega;<sub>s</sub>')}${mop('+')}${mv('T<sub>r</sub>')}${mv('&omega;<sub>r</sub>')}`, `${mv('T<sub>s</sub>')}${mop('+')}${mv('T<sub>r</sub>')}`)}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'pitchLineVelocity', cat: 'kinematics', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'v<sub>rel</sub>', name: 'Pitch Line Velocity',
      takeaway: 'The tangential pitch speed of the meshing teeth measured relative to the rotating planet carrier. Because the planet pins orbit with the carrier, both the sun-planet and ring-planet meshes share this exact relative pitch line velocity.',
      terms: [
        { sym: 'v<sub>rel</sub>', def: 'Pitch line velocity relative to the planet carrier' },
        { sym: 'd<sub>s</sub>, d<sub>r</sub>', def: 'Pitch diameters of sun and ring gears', ref: 'pitchDiameters' },
        { sym: 'N<sub>s</sub>, N<sub>r</sub>, N<sub>c</sub>', def: 'Rotational speeds of sun, ring, and carrier (revolutions per unit time)' },
        { sym: '&omega;<sub>s</sub>, &omega;<sub>r</sub>, &omega;<sub>c</sub>', def: 'Angular velocities of sun, ring, and carrier (radians per unit time)', ref: 'willisEquation' },
      ],
      formula: fstack([
        { tag: 'From Speed (N)', expr: `${mv('v<sub>rel</sub>')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('d<sub>s</sub>')}${mop('&middot;')}${mu('|')}${mv('N<sub>s</sub>')}${mop('&minus;')}${mv('N<sub>c</sub>')}${mu('|')}${mop('=')}${mu('&pi;')}${mop('&middot;')}${mv('d<sub>r</sub>')}${mop('&middot;')}${mu('|')}${mv('N<sub>r</sub>')}${mop('&minus;')}${mv('N<sub>c</sub>')}${mu('|')}` },
        { tag: 'From Angular Speed (&omega;)', expr: `${mv('v<sub>rel</sub>')}${mop('=')}${frac(mv('d<sub>s</sub>'), mu('2'))}${mop('&middot;')}${mu('|')}${mv('&omega;<sub>s</sub>')}${mop('&minus;')}${mv('&omega;<sub>c</sub>')}${mu('|')}${mop('=')}${frac(mv('d<sub>r</sub>'), mu('2'))}${mop('&middot;')}${mu('|')}${mv('&omega;<sub>r</sub>')}${mop('&minus;')}${mv('&omega;<sub>c</sub>')}${mu('|')}` },
      ]),
      cam: { x: 0, y: -56, z: 1.50 },
    },
    {
      id: 'meshFrequency', cat: 'kinematics', mode: '2d', spin: true, color: COL.amber, tint: COL.amberTint,
      sym: 'f<sub>m</sub>', name: 'Gear Mesh Frequency',
      takeaway: 'The rate at which gear teeth engage per second at both the sun-planet and planet-ring contacts. Because both meshes share the carrier frame, their mesh frequencies are identical and depend on relative speed rather than absolute sun speed.',
      terms: [
        { sym: 'f<sub>m</sub>', def: 'Tooth engagement frequency in Hertz' },
        { sym: 'N<sub>s</sub>, N<sub>c</sub>', def: 'Sun and carrier speeds in RPM' },
        { sym: 'T<sub>s</sub>, T<sub>r</sub>', def: 'Sun and ring tooth counts', ref: 'sunGear' },
      ],
      formula: `${mv('f<sub>m</sub>')}${mop('=')}${frac(`${mu('|')}${mv('N<sub>s</sub>')}${mop('&minus;')}${mv('N<sub>c</sub>')}${mu('|')}${mop('&middot;')}${mv('T<sub>s</sub>')}`, mu('60'))}${mop('=')}${frac(`${mu('|')}${mv('N<sub>r</sub>')}${mop('&minus;')}${mv('N<sub>c</sub>')}${mu('|')}${mop('&middot;')}${mv('T<sub>r</sub>')}`, mu('60'))}`,
      cam: { x: 0, y: -56, z: 1.50 },
    },

    // -------------------------------------------------------------------------
    // 4. OPERATING RATIOS & MODES
    // -------------------------------------------------------------------------
    {
      id: 'reductionRatio', cat: 'modes', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: 'VR<sub>1</sub>', name: 'Standard Reduction (Ring Fixed)',
      takeaway: 'The most common planetary drive configuration where the ring gear is grounded, the sun receives high-speed input, and the carrier delivers high-torque output in the same direction. This layout packs large speed reduction into minimal radial space.',
      terms: [
        { sym: 'VR', def: 'Speed reduction ratio (input over output)' },
        { sym: '&omega;<sub>s</sub>, &omega;<sub>c</sub>', def: 'Sun input and carrier output speeds', ref: 'willisEquation' },
        { sym: 'T<sub>r</sub>, T<sub>s</sub>', def: 'Ring and sun tooth counts', ref: 'ringGear' },
      ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>s</sub>'), mv('&omega;<sub>c</sub>'))}${mop('=')}${mu('1')}${mop('+')}${frac(mv('T<sub>r</sub>'), mv('T<sub>s</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'overdriveRatio', cat: 'modes', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'VR<sub>2</sub>', name: 'Overdrive (Ring Fixed)',
      takeaway: 'With the ring gear still grounded, driving the planet carrier as input forces the central sun gear to spin much faster in the same direction. Used in automatic transmission overdrive stages and wind turbine step-up gearboxes.',
      terms: [
        { sym: 'VR', def: 'Overdrive speed ratio (less than 1)' },
        { sym: '&omega;<sub>c</sub>, &omega;<sub>s</sub>', def: 'Carrier input and sun output speeds', ref: 'willisEquation' },
        { sym: 'T<sub>s</sub>, T<sub>r</sub>', def: 'Sun and ring tooth counts', ref: 'sunGear' },
      ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>c</sub>'), mv('&omega;<sub>s</sub>'))}${mop('=')}${frac(mv('T<sub>s</sub>'), `${mv('T<sub>s</sub>')}${mop('+')}${mv('T<sub>r</sub>')}`)}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'starReverseRatio', cat: 'modes', mode: '2d', spin: true, color: COL.orange, tint: COL.orangeTint,
      sym: 'VR<sub>3</sub>', name: 'Star / Reverse (Carrier Fixed)',
      takeaway: 'Holding the planet carrier stationary converts the planetary set into a star gear train where the planets spin in place as load-sharing idlers. Driving the sun rotates the ring in the opposite direction, giving a clean reverse gear.',
      terms: [
        { sym: 'VR', def: 'Reverse speed ratio (negative sign indicates direction reversal)' },
        { sym: '&omega;<sub>s</sub>, &omega;<sub>r</sub>', def: 'Sun input and ring output speeds', ref: 'willisEquation' },
        { sym: 'T<sub>r</sub>, T<sub>s</sub>', def: 'Ring and sun tooth counts', ref: 'ringGear' },
      ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>s</sub>'), mv('&omega;<sub>r</sub>'))}${mop('=')}${mop('&minus;')}${frac(mv('T<sub>r</sub>'), mv('T<sub>s</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'sunFixedRatio', cat: 'modes', mode: '2d', spin: true, color: COL.emerald, tint: COL.emeraldTint,
      sym: 'VR<sub>4</sub>', name: 'Mild Reduction (Sun Fixed)',
      takeaway: 'Holding the sun gear fixed and driving the outer ring gear produces a mild, high-efficiency forward reduction at the planet carrier. Because the sun is always smaller than the ring, the speed ratio always stays modest.',
      terms: [
        { sym: 'VR', def: 'Speed reduction ratio between 1 and 2' },
        { sym: '&omega;<sub>r</sub>, &omega;<sub>c</sub>', def: 'Ring input and carrier output speeds', ref: 'willisEquation' },
        { sym: 'T<sub>s</sub>, T<sub>r</sub>', def: 'Sun and ring tooth counts', ref: 'sunGear' },
      ],
      formula: `${mv('VR')}${mop('=')}${frac(mv('&omega;<sub>r</sub>'), mv('&omega;<sub>c</sub>'))}${mop('=')}${mu('1')}${mop('+')}${frac(mv('T<sub>s</sub>'), mv('T<sub>r</sub>'))}`,
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'directDrive', cat: 'modes', mode: '2d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: '1:1', name: 'Direct Drive (Locked)',
      takeaway: 'Clutching any two planetary members together (such as sun and carrier) locks all relative tooth motion so the entire assembly rotates as one solid body. With zero meshing losses, direct drive achieves near 100 percent mechanical efficiency.',
      terms: [
        { sym: '&omega;<sub>s</sub>, &omega;<sub>c</sub>, &omega;<sub>r</sub>', def: 'All three coaxial speeds equal in lock-up', ref: 'willisEquation' },
        { sym: 'VR', def: 'Unity 1 to 1 velocity ratio' },
      ],
      formula: fstack([
        { tag: 'Locked Speeds', expr: `${mv('&omega;<sub>s</sub>')}${mop('=')}${mv('&omega;<sub>c</sub>')}${mop('=')}${mv('&omega;<sub>r</sub>')}` },
        { tag: 'Velocity Ratio', expr: `${mv('VR')}${mop('=')}${mu('1')}` },
      ]),
      cam: { x: 0, y: 0, z: 0.92 },
    },

    // -------------------------------------------------------------------------
    // 5. TORQUES, LOAD SHARING & 3D SOLID
    // -------------------------------------------------------------------------
    {
      id: 'torqueEquilibrium', cat: 'loads', mode: '2d', spin: true, color: COL.amber, tint: COL.amberTint,
      sym: '&tau;', name: 'Torque Equilibrium',
      takeaway: 'At steady state the external torques acting on the sun, ring, and carrier must sum to zero regardless of which member is stationary. The carrier always carries the largest torque magnitude, equal in size to the sum of sun and ring torques.',
      terms: [
        { sym: '&tau;<sub>s</sub>, &tau;<sub>r</sub>, &tau;<sub>c</sub>', def: 'External torques on sun, ring, and carrier' },
        { sym: 'T<sub>s</sub>, T<sub>r</sub>', def: 'Sun and ring tooth counts', ref: 'coaxialCondition' },
      ],
      formula: fstack([
        { tag: 'Static Balance', expr: `${mv('&tau;<sub>s</sub>')}${mop('+')}${mv('&tau;<sub>r</sub>')}${mop('+')}${mv('&tau;<sub>c</sub>')}${mop('=')}${mu('0')}` },
        { tag: 'Ring-to-Sun Ratio', expr: `${frac(mv('&tau;<sub>r</sub>'), mv('&tau;<sub>s</sub>'))}${mop('=')}${frac(mv('T<sub>r</sub>'), mv('T<sub>s</sub>'))}` },
      ]),
      cam: { x: 0, y: 0, z: 0.92 },
    },
    {
      id: 'tangentialLoad', cat: 'loads', mode: '2d', spin: true, color: COL.blue, tint: COL.blueTint,
      sym: 'W<sub>t</sub>', name: 'Per-Planet Tangential Load',
      takeaway: 'Because torque enters the sun gear and splits evenly across all N<sub>p</sub> parallel planet meshes, each planet tooth carries only a fraction of the total tangential force. A floating sun or flexible pin carrier helps equalize load sharing across every planet.',
      terms: [
        { sym: 'W<sub>t</sub>', def: 'Tangential tooth load at each planet mesh' },
        { sym: '&tau;<sub>s</sub>', def: 'Input torque on sun gear', ref: 'torqueEquilibrium' },
        { sym: 'N<sub>p</sub>', def: 'Number of load-sharing planets', ref: 'numPlanets' },
        { sym: 'd<sub>s</sub>', def: 'Sun pitch diameter', ref: 'pitchDiameters' },
      ],
      formula: `${mv('W<sub>t</sub>')}${mop('=')}${frac(`${mu('2')}${mop('&middot;')}${mv('&tau;<sub>s</sub>')}`, `${mv('N<sub>p</sub>')}${mop('&middot;')}${mv('d<sub>s</sub>')}`)}`,
      cam: { x: 0, y: 0, z: 0.94 },
    },
    {
      id: 'planetary3D', cat: 'loads', mode: '3d', spin: true, color: COL.violet, tint: COL.violetTint,
      sym: '3D', name: '3D Coaxial Planetary Assembly',
      takeaway: 'Strict orthographic 3D solid showing how the sun shaft, planet gears, carrier spider with pins, and internal ring gear nest concentrically along one shared axis. Toggle Exploded View to separate each coaxial member axially along the shaft centerline.',
      terms: [
        { sym: 'T<sub>s</sub>', def: 'Central sun gear on input shaft', ref: 'sunGear' },
        { sym: 'T<sub>p</sub>', def: 'Orbiting planet gears on carrier pins', ref: 'planetGear' },
        { sym: 'T<sub>r</sub>', def: 'Outer internal ring gear housing', ref: 'ringGear' },
        { sym: 'C', def: 'Coaxial planet carrier and output shaft', ref: 'planetCarrier' },
      ],
      formula: fstack([
        { tag: 'Coaxial Constraint', expr: `${mv('T<sub>r</sub>')}${mop('=')}${mv('T<sub>s</sub>')}${mop('+')}${mu('2')}${mv('T<sub>p</sub>')}` },
        { tag: 'Standard Reduction', expr: `${mv('VR<sub>red</sub>')}${mop('=')}${mu('1')}${mop('+')}${frac(mv('T<sub>r</sub>'), mv('T<sub>s</sub>'))}` },
      ]),
      preset3d: 'threeQuarter',
    },
  ];

  const PLANETARY_CORE_IDS = [
    'sunGear',
    'planetGear',
    'ringGear',
    'planetCarrier',
    'numPlanets',
    'centerDistance',
    'coaxialCondition', 'equalPitch',
    'assemblyCondition',
    'adjacentCondition',
    'willisEquation', 'pitchLineVelocity',
    'trainValue',
    'reductionRatio',
    'overdriveRatio',
    'starReverseRatio',
    'torqueEquilibrium',
    'planetary3D',
  ];

  // ===========================================================================
  // 2. PARAMETRIC GOLDEN PLANETARY GEARSET & INTERACTIVE STATE
  //    Ts = 18, Tp = 12, Tr = 42 satisfies Coaxial, Assembly & Clearance for Np = 3, 4, 5
  // ===========================================================================
  const TS = 18;
  const TP = 12;
  const TR = 42;
  const MOD = 6.2;
  const RS = (MOD * TS) / 2;
  const RP = (MOD * TP) / 2;
  const RR = (MOD * TR) / 2;
  const A_CD = RS + RP;
  const HA = MOD * 0.90;
  const HF = MOD * 1.15;
  const RAS = RS + HA;
  const RFS = RS - HF;
  const RAP = RP + HA;
  const RFP = RP - HF;
  const RAR = RR - HA;
  const RFR = RR + HF;
  const R_OUTER = RFR + 18;

  let planetCount = 3;
  let opMode = 'ringFixed';
  let exploded3D = false;

  const MODE_PARTS = {
    reductionRatio:   'ringFixed',
    overdriveRatio:   'overdrive',
    starReverseRatio: 'carrierFixed',
    trainValue:       'carrierFixed',
    sunFixedRatio:    'sunFixed',
    directDrive:      'directDrive',
    carrierSpeed:     'differential',
  };

  function getActiveKinMode(part) {
    if (part && MODE_PARTS[part.id]) return MODE_PARTS[part.id];
    return opMode;
  }

  function computeKinematics(phaseDeg, mode) {
    const phi = (phaseDeg * Math.PI) / 180;
    let thS = 0, thC = 0;
    let wS = 0, wC = 0, wR = 0;
    let held = 'ring';
    let ratioText = '';

    if (mode === 'ringFixed') {
      wS = 1; wR = 0; wC = TS / (TS + TR);
      thS = phi; thC = phi * wC;
      held = 'ring';
      ratioText = 'Ring Fixed \u00B7 Reduction';
    } else if (mode === 'overdrive') {
      wC = 1; wR = 0; wS = (TS + TR) / TS;
      thC = phi * 0.45; thS = thC * wS;
      held = 'ring';
      ratioText = 'Ring Fixed \u00B7 Overdrive';
    } else if (mode === 'carrierFixed') {
      wS = 1; wC = 0; wR = -TS / TR;
      thS = phi; thC = 0;
      held = 'carrier';
      ratioText = 'Carrier Fixed \u00B7 Reverse';
    } else if (mode === 'sunFixed') {
      wS = 0; wR = 1; wC = TR / (TS + TR);
      thS = 0; thC = phi * wC;
      held = 'sun';
      ratioText = 'Sun Fixed \u00B7 Reduction';
    } else if (mode === 'directDrive') {
      wS = 1; wC = 1; wR = 1;
      thS = phi; thC = phi;
      held = 'locked';
      ratioText = 'Locked \u00B7 Direct Drive';
    } else {
      wS = 1.5; wR = 0.35; wC = (TS * wS + TR * wR) / (TS + TR);
      thS = phi * wS; thC = phi * wC;
      held = 'none';
      ratioText = '2-Input Differential';
    }

    const exactThR = ((TR + TS) * thC - TS * thS + (TP % 2) * Math.PI) / TR;
    const wP = wC - (TS / TP) * (wS - wC);

    return { thS, thC, thR: exactThR, wS, wC, wR, wP, held, ratioText };
  }

  function planetAngleFor(k, thS, thC) {
    const gk = thC - Math.PI / 2 + (k * Math.PI * 2) / planetCount;
    const thP = gk + (TS / TP) * (gk - thS) + Math.PI - Math.PI / TP;
    return { gk, thP };
  }

  function isPlanetaryPart3D(part) {
    return Boolean(part && part.mode === '3d');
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

  function planetCountButtonsHtml() {
    return `
      <div class="seg-group" role="group" aria-label="Number of planets">
        <button type="button" class="seg-btn ${planetCount === 3 ? 'active' : ''}" data-np="3">3 Planets</button>
        <button type="button" class="seg-btn ${planetCount === 4 ? 'active' : ''}" data-np="4">4 Planets</button>
        <button type="button" class="seg-btn ${planetCount === 5 ? 'active' : ''}" data-np="5">5 Planets</button>
      </div>
    `;
  }

  function modeButtonsHtml() {
    return `
      <div class="seg-group" role="group" aria-label="Planetary operating mode">
        <button type="button" class="seg-btn ${opMode === 'ringFixed' ? 'active' : ''}" data-pmode="ringFixed">Ring Fixed</button>
        <button type="button" class="seg-btn ${opMode === 'carrierFixed' ? 'active' : ''}" data-pmode="carrierFixed">Carrier Fixed</button>
        <button type="button" class="seg-btn ${opMode === 'sunFixed' ? 'active' : ''}" data-pmode="sunFixed">Sun Fixed</button>
        <button type="button" class="seg-btn ${opMode === 'directDrive' ? 'active' : ''}" data-pmode="directDrive">Direct 1:1</button>
      </div>
    `;
  }

  function bindCommonPlanetaryControls(bar, part, refreshView) {
    bar.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const key = b.dataset.preset;
        activePreset3D = key;
        targetYaw3D = PRESETS_3D[key].yaw;
        targetPitch3D = PRESETS_3D[key].pitch;
        renderPlanetaryContextBar(part, bar, refreshView);
      });
    });
    bar.querySelectorAll('[data-np]').forEach((b) => {
      b.addEventListener('click', () => {
        planetCount = parseInt(b.dataset.np, 10) || 3;
        renderPlanetaryContextBar(part, bar, refreshView);
      });
    });
    bar.querySelectorAll('[data-pmode]').forEach((b) => {
      b.addEventListener('click', () => {
        opMode = b.dataset.pmode;
        renderPlanetaryContextBar(part, bar, refreshView);
      });
    });
    bar.querySelectorAll('[data-explode]').forEach((b) => {
      b.addEventListener('click', () => {
        exploded3D = b.dataset.explode === '1';
        renderPlanetaryContextBar(part, bar, refreshView);
      });
    });
  }

    /* === ORBITING_TURNS_HELPER_START === */
  const ORBIT_PRESETS = [
    { key: '200:50', t1: 200, t2: 50, ratio: 4, z1: 48, z2: 12 },
    { key: '150:50', t1: 150, t2: 50, ratio: 3, z1: 36, z2: 12 },
    { key: '100:50', t1: 100, t2: 50, ratio: 2, z1: 24, z2: 12 },
    { key: '50:50',  t1: 50,  t2: 50, ratio: 1, z1: 12, z2: 12 },
  ];
  let orbitMeshMode = 'ext'; // 'ext' (External Fixed Gear) | 'int' (Internal Fixed Ring)
  let orbitPresetKey = '200:50';
  let orbitStepMode = true;
  let orbitTween = null;

  function getOrbitPresetsForMode() {
    return orbitMeshMode === 'int'
      ? ORBIT_PRESETS.filter((p) => p.ratio >= 2)
      : ORBIT_PRESETS;
  }

  function getOrbitPreset() {
    const list = getOrbitPresetsForMode();
    return list.find((p) => p.key === orbitPresetKey) || list[0];
  }

  function getOrbitTurnTotals(pr) {
    if (orbitMeshMode === 'int') {
      const signed = 1 - pr.ratio; // e.g. 1 - 4 = -3 (3 turns opposite to arm)
      return { signed, abs: Math.max(1, Math.abs(signed)), dir: -1 };
    }
    const signed = 1 + pr.ratio; // e.g. 1 + 4 = +5 (5 turns same as arm)
    return { signed, abs: Math.max(1, signed), dir: 1 };
  }

  function getPlanetaryFormula(part) {
    if (!part || part.id !== 'orbitingGearTurns') return null;
    const pr = getOrbitPreset();
    const t1 = pr.t1;
    const t2 = pr.t2;
    const extTurns = 1 + pr.ratio;
    const extUnit = extTurns === 1 ? 'turn' : 'turns';

    const extRows = [
      { tag: 'External Fixed Gear', expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('+')}${frac(mv('T<sub>1</sub>'), mv('T<sub>2</sub>'))}` },
      { tag: `External (${t1} &amp; ${t2}T)`, expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('+')}${frac(mu(String(t1)), mu(String(t2)))}${mop('=')}${mu(`${extTurns} ${extUnit}`)}` },
    ];

    const intRows = [
      { tag: 'Internal Fixed Ring', expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('&minus;')}${frac(mv('T<sub>r</sub>'), mv('T<sub>2</sub>'))}` },
    ];
    if (pr.ratio >= 2) {
      const intAbs = pr.ratio - 1;
      const intUnit = intAbs === 1 ? 'turn' : 'turns';
      intRows.push({
        tag: `Internal (${t1} &amp; ${t2}T)`,
        expr: `${mv('N<sub>2</sub>')}${mop('=')}${mu('1')}${mop('&minus;')}${frac(mu(String(t1)), mu(String(t2)))}${mop('=')}${mop('&minus;')}${mu(`${intAbs}`)}${mu(` (${intAbs} ${intUnit}, opp.)`)}`,
      });
    }

    return fstack(orbitMeshMode === 'int' ? [...intRows, ...extRows] : [...extRows, ...intRows]);
  }

  function getPlanetaryTakeaway(part) {
    if (!part || part.id !== 'orbitingGearTurns') return null;
    const pr = getOrbitPreset();
    const t1 = pr.t1;
    const t2 = pr.t2;
    const R = pr.ratio;
    const extTurns = 1 + R;
    const intAbs = R - 1;
    const intUnit = intAbs === 1 ? 'turn' : 'turns';

    if (orbitMeshMode === 'int') {
      return `Inside a fixed internal ring gear ($T_r = ${t1}$) with a $${t2}$-tooth orbiting gear, rolling along the ring produces $${R}$ turns opposite to the arm while the rotating arm adds $+1$ turn in its own direction: $N_2 = 1 - ${t1}/${t2} = -${intAbs}$. The minus sign strictly indicates opposite rotation (CCW when the arm moves CW) &mdash; physically the smaller gear completes <strong>${intAbs} ${intUnit}</strong> per arm revolution ($|N_2| = T_r/T_2 - 1 = ${intAbs}$).`;
    }
    const intClause = R >= 2
      ? `Inside an internal fixed ring of the same ratio ($${t1}:${t2}$), mesh spin opposes the arm: $N_2 = 1 - ${t1}/${t2} = -${intAbs}$ (${intAbs} ${intUnit} opposite to the arm).`
      : `Inside an internal fixed ring ($T_r > T_2$), mesh spin opposes the arm: $N_2 = 1 - T_r/T_2$ (negative sign = opposite direction to the arm).`;
    return `Around an external fixed gear ($T_1 = ${t1}$) with a $${t2}$-tooth orbiting gear, mesh rolling produces $${t1}/${t2} = ${R}$ turns plus $+1$ extra full turn from the rotating arm in the same direction (coin-rotation effect): $N_2 = 1 + ${t1}/${t2} = ${extTurns}$ turns per arm revolution. ${intClause}`;
  }

  function evalOrbitStepProgress(phaseDeg, absTurns, stepMode) {
    const p = ((phaseDeg % 360) + 360) % 360;
    if (!stepMode) {
      const turns = (p / 360) * absTurns;
      const done = Math.min(absTurns, Math.floor(turns + 1e-6));
      return { armDeg: p, turns, completedCount: done, activeTurn: Math.min(absTurns, done + 1), isDwell: false, pulse: 0 };
    }
    const slotDeg = 360 / absTurns;
    const slotIdx = Math.min(absTurns - 1, Math.floor(p / slotDeg));
    const u = (p - slotIdx * slotDeg) / slotDeg;
    const moveFrac = 0.72;
    if (u < moveFrac) {
      const t = u / moveFrac;
      const eased = t * t * (3 - 2 * t);
      const turns = slotIdx + eased;
      return {
        armDeg: (turns / absTurns) * 360,
        turns,
        completedCount: slotIdx,
        activeTurn: slotIdx + 1,
        isDwell: false,
        pulse: 0,
      };
    }
    const turns = slotIdx + 1;
    const dwellT = (u - moveFrac) / (1 - moveFrac);
    const pulse = Math.max(0, Math.sin(Math.min(1, dwellT * 1.35) * Math.PI));
    return {
      armDeg: (turns / absTurns) * 360,
      turns,
      completedCount: turns,
      activeTurn: turns,
      isDwell: true,
      pulse,
    };
  }

  function orbitMilestonePhase(turnK, absTurns) {
    const k = Math.max(0, Math.min(absTurns, Math.round(turnK)));
    if (k === 0) return 0;
    if (!orbitStepMode) return (k / absTurns) * 360 - (k === absTurns ? 0.05 : 0);
    return ((k - 1) + 0.74) * (360 / absTurns);
  }

  function startOrbitTurnStep(deltaTurn) {
    const pr = getOrbitPreset();
    const { abs: absTurns } = getOrbitTurnTotals(pr);
    const cur = evalOrbitStepProgress(animPhase, absTurns, orbitStepMode);
    const curRounded = cur.isDwell ? cur.completedCount : Math.round(cur.turns);
    let targetK;
    if (deltaTurn > 0) {
      targetK = curRounded >= absTurns ? 1 : curRounded + 1;
    } else if (deltaTurn < 0) {
      targetK = curRounded <= 0 ? absTurns : curRounded - 1;
    } else {
      targetK = 0;
    }

    if (typeof isPlaying !== 'undefined') isPlaying = false;
    if (typeof updatePlayButton === 'function') updatePlayButton();

    const startP = ((animPhase % 360) + 360) % 360;
    const endP = orbitMilestonePhase(targetK, absTurns);
    if (deltaTurn === 0) {
      orbitTween = null;
      animPhase = 0;
      if (typeof updateScrubberUI === 'function') updateScrubberUI();
      return;
    }
    const fromP = (deltaTurn > 0 && curRounded >= absTurns) ? 0 : startP;
    orbitTween = {
      from: fromP,
      to: endP,
      startMs: (typeof performance !== 'undefined' ? performance.now() : Date.now()),
      durMs: 820,
    };
  }

  function syncOrbitStepBadge() {
    const el = document.getElementById('orbitStepReadout');
    if (!el) return;
    const pr = getOrbitPreset();
    const { abs: absTurns } = getOrbitTurnTotals(pr);
    const st = evalOrbitStepProgress(animPhase, absTurns, orbitStepMode);
    const curStr = st.isDwell ? String(st.completedCount) : st.turns.toFixed(1);
    const label = `Turn ${curStr}/${absTurns}`;
    if (el.textContent !== label) el.textContent = label;
  }

  function renderOrbitingTurnsContextBar(part, bar, refreshView) {
    const presets = getOrbitPresetsForMode();
    if (!presets.some((p) => p.key === orbitPresetKey)) {
      orbitPresetKey = presets[presets.length - 1].key;
    }
    const pr = getOrbitPreset();
    const { abs: absTurns } = getOrbitTurnTotals(pr);

    bar.classList.remove('is-hidden');
    bar.innerHTML = `
      <div class="ctx-cluster">
        <div class="seg-group" role="group" aria-label="Fixed gear type">
          <button type="button" class="seg-btn ${orbitMeshMode === 'ext' ? 'active' : ''}" data-orbit-mesh="ext">External Gear</button>
          <button type="button" class="seg-btn ${orbitMeshMode === 'int' ? 'active' : ''}" data-orbit-mesh="int">Internal Ring</button>
        </div>
        <div class="seg-group" role="group" aria-label="Animation stepping mode">
          <button type="button" class="seg-btn ${orbitStepMode ? 'active' : ''}" data-orbit-mode="step">Step-by-Step</button>
          <button type="button" class="seg-btn ${!orbitStepMode ? 'active' : ''}" data-orbit-mode="cont">Continuous</button>
        </div>
        <div class="seg-group" role="group" aria-label="Step one turn at a time">
          <button type="button" class="seg-btn" data-orbit-step="-1" title="Previous turn">&#9664; Prev</button>
          <button type="button" class="seg-btn" id="orbitStepReadout" data-orbit-step="0" title="Reset to Turn 0">Turn 0/${absTurns}</button>
          <button type="button" class="seg-btn" data-orbit-step="1" title="Advance 1 full turn">Next &#9654;</button>
        </div>
        <div class="seg-group" role="group" aria-label="Gear tooth ratio">
          ${presets.map((p) => `<button type="button" class="seg-btn ${p.key === orbitPresetKey ? 'active' : ''}" data-orbit-preset="${p.key}">${p.key}</button>`).join('')}
        </div>
      </div>
    `;

    bar.querySelectorAll('[data-orbit-mesh]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.orbitMesh === 'int' ? 'int' : 'ext';
        if (nextMode === orbitMeshMode) return;
        orbitMeshMode = nextMode;
        if (orbitMeshMode === 'int' && orbitPresetKey === '50:50') {
          orbitPresetKey = '100:50';
        }
        orbitTween = null;
        animPhase = 0;
        if (typeof updateScrubberUI === 'function') updateScrubberUI();
        if (typeof refreshView === 'function') refreshView(part, false);
        else renderOrbitingTurnsContextBar(part, bar, refreshView);
        renderOrbitingGearTurns2D();
      });
    });

    bar.querySelectorAll('[data-orbit-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        orbitStepMode = btn.dataset.orbitMode === 'step';
        orbitTween = null;
        if (typeof refreshView === 'function') refreshView(part, false);
        else renderOrbitingTurnsContextBar(part, bar, refreshView);
        renderOrbitingGearTurns2D();
      });
    });

    bar.querySelectorAll('[data-orbit-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = parseInt(btn.dataset.orbitStep, 10);
        startOrbitTurnStep(Number.isFinite(d) ? d : 0);
        syncOrbitStepBadge();
        renderOrbitingGearTurns2D();
      });
    });

    bar.querySelectorAll('[data-orbit-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        orbitPresetKey = btn.dataset.orbitPreset;
        orbitTween = null;
        animPhase = 0;
        if (typeof updateScrubberUI === 'function') updateScrubberUI();
        if (typeof refreshView === 'function') refreshView(part, false);
        else renderOrbitingTurnsContextBar(part, bar, refreshView);
        renderOrbitingGearTurns2D();
      });
    });

    syncOrbitStepBadge();
    return true;
  }

  function renderOrbitingGearTurns2D() {
    resetLabelLayout();
    ctx2d.clearRect(0, 0, viewW, viewH);

    if (orbitTween) {
      if (typeof isPlaying !== 'undefined' && isPlaying) {
        orbitTween = null;
      } else {
        const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        const u = Math.min(1, Math.max(0, (now - orbitTween.startMs) / orbitTween.durMs));
        const ease = u * u * (3 - 2 * u);
        animPhase = orbitTween.from + (orbitTween.to - orbitTween.from) * ease;
        if (typeof updateScrubberUI === 'function') updateScrubberUI();
        if (u >= 1) {
          animPhase = orbitTween.to;
          orbitTween = null;
        }
      }
    }

    const pr = getOrbitPreset();
    const R = pr.ratio;
    const isInt = orbitMeshMode === 'int';
    const { signed: signedTurns, abs: absTurns } = getOrbitTurnTotals(pr);
    const st = evalOrbitStepProgress(animPhase, absTurns, orbitStepMode);
    syncOrbitStepBadge();

    const alpha = (st.armDeg * Math.PI) / 180;
    const thArm = -Math.PI * 0.5 + alpha;

    const compact = viewW < 460;
    const topHud = compact ? 38 : 44;
    const botPad = compact ? 18 : 24;
    const sidePad = compact ? 20 : 34;
    const zoomK = (typeof cam !== 'undefined' && cam.z) ? (cam.z / 0.92) : 1;
    const cx = viewW * 0.5;
    const cy = topHud + (viewH - topHud - botPad) * 0.5;
    const availR = Math.min((viewW - sidePad * 2) * 0.5, (viewH - topHud - botPad) * 0.5) * zoomK;

    // -------------------------------------------------------------------------
    // BRANCH A: INTERNAL FIXED RING GEAR (|N2| = Tr/T2 - 1 turns, opposite CCW)
    // -------------------------------------------------------------------------
    if (isInt) {
      const rimT = Math.max(7, Math.min(14, availR * 0.068));
      const rR = Math.max(36, (availR - 10 - rimT) / (1 + 2.24 / pr.z1));
      const r2 = rR / R;
      const mVis = (2 * r2) / pr.z2;
      const rTip = Math.max(12, rR - 0.90 * mVis);
      const rRoot = rR + 1.12 * mVis;
      const rOuter = rRoot + rimT;
      const r2A = r2 + 0.90 * mVis;
      const r2F = Math.max(4, r2 - 1.12 * mVis);
      const rOrbit = rR - r2;

      const p2x = cx + rOrbit * Math.cos(thArm);
      const p2y = cy + rOrbit * Math.sin(thArm);

      const rotR = -Math.PI * 0.5 + Math.PI / pr.z1;
      const rot2 = -Math.PI * 0.5 + signedTurns * alpha;

      ctx2d.save();

      // 1. Fixed Outer Internal Ring Gear (Annulus)
      traceInternalRing(ctx2d, cx, cy, pr.z1, rR, rTip, rRoot, rOuter, rotR);
      ctx2d.fillStyle = COL.orangeTint;
      ctx2d.fill('evenodd');
      ctx2d.strokeStyle = COL.ink;
      ctx2d.lineWidth = 1.3;
      ctx2d.stroke();

      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 2.0;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - rRoot - 2);
      ctx2d.lineTo(cx, cy - rOuter + 1.5);
      ctx2d.stroke();

      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 1.1;
      ctx2d.setLineDash([5, 3]);
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rR, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      // 2. Orbit path + CW arm sweep arc
      ctx2d.strokeStyle = COL.gray400;
      ctx2d.lineWidth = 1.15;
      ctx2d.setLineDash([5, 4]);
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOrbit, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      if (alpha > 0.01) {
        ctx2d.strokeStyle = COL.violet;
        ctx2d.lineWidth = 2.4;
        ctx2d.globalAlpha = 0.85;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOrbit, -Math.PI * 0.5, thArm, false);
        ctx2d.stroke();
        ctx2d.globalAlpha = 1;
      }

      // 3. Positive Numbered Turn Milestones (1, 2, ..., absTurns)
      for (let k = 1; k <= absTurns; k++) {
        const mAng = -Math.PI * 0.5 + (k / absTurns) * Math.PI * 2;
        const mx = cx + rOrbit * Math.cos(mAng);
        const my = cy + rOrbit * Math.sin(mAng);
        const reached = st.turns >= k - 0.015;
        const isJustHit = st.isDwell && st.completedCount === k;

        ctx2d.strokeStyle = reached ? COL.emerald : COL.gray400;
        ctx2d.lineWidth = isJustHit ? 2.4 : 1.4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + (rOrbit - 5) * Math.cos(mAng), cy + (rOrbit - 5) * Math.sin(mAng));
        ctx2d.lineTo(cx + (rOrbit + 5) * Math.cos(mAng), cy + (rOrbit + 5) * Math.sin(mAng));
        ctx2d.stroke();

        const bx = k === absTurns ? mx + (compact ? 14 : 18) : mx;
        const by = k === absTurns ? my - (compact ? 10 : 12) : my;
        const badgeRad = (compact ? 8.5 : 9.5) + (isJustHit ? st.pulse * 3 : 0);

        if (Math.hypot(bx - p2x, by - p2y) > r2A * 0.85 || isJustHit) {
          if (isJustHit && st.pulse > 0.05) {
            ctx2d.strokeStyle = COL.emerald;
            ctx2d.globalAlpha = st.pulse * 0.7;
            ctx2d.lineWidth = 2.0;
            ctx2d.beginPath();
            ctx2d.arc(bx, by, badgeRad + 4 + st.pulse * 5, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.globalAlpha = 1;
          }
          ctx2d.fillStyle = reached ? COL.emerald : '#FFFFFF';
          ctx2d.strokeStyle = reached ? COL.emerald : COL.gray400;
          ctx2d.lineWidth = 1.4;
          ctx2d.beginPath();
          ctx2d.arc(bx, by, badgeRad, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.stroke();

          ctx2d.fillStyle = reached ? '#FFFFFF' : COL.gray500;
          ctx2d.font = `700 ${compact ? 9 : 10}px "JetBrains Mono", ui-monospace, monospace`;
          ctx2d.textAlign = 'center';
          ctx2d.textBaseline = 'middle';
          ctx2d.fillText(String(k), bx, by + 0.5);
        }
      }

      // 4. Center Pivot Hub & CW Arm Link
      const rPivot = Math.max(9, Math.min(16, rR * 0.11));
      const ux = Math.cos(thArm), uy = Math.sin(thArm);
      const nx = -uy, ny = ux;
      const armW0 = Math.max(4.5, Math.min(7.5, rR * 0.042));
      const armW1 = Math.max(3.5, Math.min(6, r2 * 0.14));
      const ax0 = cx + ux * (rPivot * 0.75), ay0 = cy + uy * (rPivot * 0.75);
      const ax1 = p2x - ux * (r2 * 0.25), ay1 = p2y - uy * (r2 * 0.25);

      ctx2d.fillStyle = 'rgba(124, 58, 237, 0.14)';
      ctx2d.strokeStyle = COL.violet;
      ctx2d.lineWidth = 1.85;
      ctx2d.beginPath();
      ctx2d.moveTo(ax0 + nx * armW0, ay0 + ny * armW0);
      ctx2d.lineTo(ax1 + nx * armW1, ay1 + ny * armW1);
      ctx2d.lineTo(ax1 - nx * armW1, ay1 - ny * armW1);
      ctx2d.lineTo(ax0 - nx * armW0, ay0 - ny * armW0);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.strokeStyle = COL.violet;
      ctx2d.lineWidth = 1.6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rPivot, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();

      ctx2d.fillStyle = COL.violet;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 3.4, 0, Math.PI * 2);
      ctx2d.fill();

      if (rOrbit - r2A > rPivot + 14) {
        drawCurvedDirArrow(ctx2d, cx, cy, rPivot + 11, -Math.PI * 0.28, Math.PI * 0.16, false, COL.violet, 2.0);
      }

      // 5. Orbiting Smaller Gear (T2) spinning CCW (opposite to arm)
      traceExternalGear(ctx2d, p2x, p2y, pr.z2, r2, r2A, r2F, rot2);
      ctx2d.fillStyle = st.isDwell ? 'rgba(15, 118, 110, 0.22)' : COL.emeraldTint;
      ctx2d.fill();
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = st.isDwell ? 1.85 : 1.45;
      ctx2d.stroke();

      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 1.05;
      ctx2d.setLineDash([3.5, 2.5]);
      ctx2d.beginPath();
      ctx2d.arc(p2x, p2y, r2, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      ctx2d.strokeStyle = COL.gray400;
      ctx2d.globalAlpha = 0.65;
      ctx2d.lineWidth = 1.0;
      ctx2d.setLineDash([2.5, 2.5]);
      ctx2d.beginPath();
      ctx2d.moveTo(p2x, p2y);
      ctx2d.lineTo(p2x, p2y - r2A * 1.12);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.globalAlpha = 1;

      if (r2 >= 24) {
        drawCurvedDirArrow(ctx2d, p2x, p2y, r2 * 0.54, Math.PI * 0.32, -Math.PI * 0.12, true, COL.emerald, 1.6);
      }

      const ptrAng = -Math.PI * 0.5 + signedTurns * alpha;
      const ptrLen = Math.max(10, r2 * 0.82);
      const tipX = p2x + ptrLen * Math.cos(ptrAng);
      const tipY = p2y + ptrLen * Math.sin(ptrAng);
      const ptrCol = st.isDwell ? COL.red : COL.violet;

      ctx2d.strokeStyle = ptrCol;
      ctx2d.lineWidth = Math.max(2.2, Math.min(3.2, r2 * 0.085));
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(p2x, p2y);
      ctx2d.lineTo(tipX, tipY);
      ctx2d.stroke();
      drawArrowHead(ctx2d, tipX, tipY, ptrAng, ptrCol, Math.max(6.5, Math.min(9.5, r2 * 0.24)));

      ctx2d.fillStyle = COL.violet;
      ctx2d.beginPath();
      ctx2d.arc(p2x, p2y, Math.max(3, Math.min(5, r2 * 0.12)), 0, Math.PI * 2);
      ctx2d.fill();

      drawDot(ctx2d, cx + rR * Math.cos(thArm), cy + rR * Math.sin(thArm), COL.red, 3.8);
      ctx2d.restore();

      // 6. Top HUD & Non-Overlapping Callout Pills
      const turnStr = st.isDwell ? String(st.completedCount) : st.turns.toFixed(1);
      const hudText = compact
        ? `Turn ${turnStr}/${absTurns} (CCW) \u00B7 1 \u2212 ${pr.t1}/${pr.t2} = ${signedTurns}`
        : `Small Gear Turns: ${turnStr} / ${absTurns} (CCW, opposite)   \u00B7   1 \u2212 ${pr.t1}/${pr.t2} = ${signedTurns}   \u00B7   Arm ${Math.round(st.armDeg)}\u00B0 CW`;
      drawLabelPill(ctx2d, cx, 18, hudText, st.isDwell ? COL.emerald : COL.ink, 'center', st.isDwell ? COL.emeraldTint : '#FFFFFF');

      if (typeof showLabels !== 'undefined' && !showLabels) return;

      // Place Fixed Ring label on opposite horizontal side from orbiting gear to prevent crowding
      const ringOnLeft = Math.cos(thArm) >= 0;
      const ringAng = ringOnLeft ? Math.PI * 0.80 : Math.PI * 0.20;
      const ringAnchor = { x: cx + rOuter * Math.cos(ringAng), y: cy + rOuter * Math.sin(ringAng) };
      drawLabelPill(
        ctx2d,
        ringOnLeft ? Math.max(10, cx - rOuter - (compact ? 0 : 12)) : Math.min(viewW - 10, cx + rOuter + (compact ? 0 : 12)),
        Math.min(viewH - 22, ringAnchor.y + 8),
        `Fixed Ring (Tr = ${pr.t1})`,
        COL.orange,
        ringOnLeft ? (compact ? 'left' : 'right') : (compact ? 'right' : 'left'),
        COL.orangeTint,
        ringAnchor
      );

      if (!compact) {
        const armMidX = cx + rOrbit * 0.45 * Math.cos(thArm);
        const armMidY = cy + rOrbit * 0.45 * Math.sin(thArm);
        const armLeft = Math.cos(thArm) < 0;
        drawLabelPill(
          ctx2d,
          armLeft ? Math.max(12, cx - rOuter - 12) : Math.min(viewW - 12, cx + rOuter + 12),
          Math.max(topHud + 26, Math.min(viewH - 28, cy - 34)),
          'Arm (+1 CW)',
          COL.violet,
          armLeft ? 'right' : 'left',
          COL.violetTint,
          { x: armMidX, y: armMidY }
        );
      }

      const gearLeft = Math.cos(thArm) < 0;
      const orbLbl = st.isDwell
        ? `Turn ${st.completedCount} Complete! (CCW)`
        : `Orbiting (T2 = ${pr.t2}, CCW)`;
      drawLabelPill(
        ctx2d,
        gearLeft ? Math.max(12, cx - rOuter - (compact ? 0 : 10)) : Math.min(viewW - 12, cx + rOuter + (compact ? 0 : 10)),
        Math.max(topHud + 22, Math.min(viewH - 24, p2y + (Math.sin(thArm) > 0.3 ? 14 : -16))),
        orbLbl,
        st.isDwell ? COL.red : COL.emerald,
        gearLeft ? (compact ? 'left' : 'right') : (compact ? 'right' : 'left'),
        st.isDwell ? COL.orangeTint : COL.emeraldTint,
        { x: p2x, y: p2y }
      );
      return;
    }

    // -------------------------------------------------------------------------
    // BRANCH B: EXTERNAL FIXED GEAR (N2 = 1 + T1/T2 turns, same CW spin)
    // -------------------------------------------------------------------------
    const factor = R + 2 + 2 / pr.z2;
    const r2 = Math.max(12, (availR - 14) / factor);
    const r1 = r2 * R;
    const mVis = (2 * r2) / pr.z2;
    const r1A = r1 + 0.92 * mVis;
    const r1F = Math.max(6, r1 - 1.12 * mVis);
    const r2A = r2 + 0.92 * mVis;
    const r2F = Math.max(4, r2 - 1.12 * mVis);
    const rOrbit = r1 + r2;

    const p2x = cx + rOrbit * Math.cos(thArm);
    const p2y = cy + rOrbit * Math.sin(thArm);

    const rot1 = -Math.PI * 0.5 + Math.PI / pr.z1;
    const rot2 = Math.PI * 0.5 + signedTurns * alpha;

    ctx2d.save();
    ctx2d.strokeStyle = COL.gray400;
    ctx2d.lineWidth = 1.2;
    ctx2d.setLineDash([5, 4]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOrbit, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    if (alpha > 0.01) {
      ctx2d.strokeStyle = COL.orange;
      ctx2d.lineWidth = 2.6;
      ctx2d.globalAlpha = 0.82;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOrbit, -Math.PI * 0.5, thArm, false);
      ctx2d.stroke();
      ctx2d.globalAlpha = 1;
    }

    traceExternalGear(ctx2d, cx, cy, pr.z1, r1, r1A, r1F, rot1);
    ctx2d.fillStyle = COL.blueTint;
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.3;
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.15;
    ctx2d.setLineDash([5, 3]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r1, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    const rHub1 = Math.max(10, Math.min(24, r1 * 0.24));
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rHub1, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.blue;
    ctx2d.globalAlpha = 0.5;
    ctx2d.lineWidth = 1.1;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rHub1 * 0.58, cy);
    ctx2d.lineTo(cx + rHub1 * 0.58, cy);
    ctx2d.moveTo(cx, cy - rHub1 * 0.58);
    ctx2d.lineTo(cx, cy + rHub1 * 0.58);
    ctx2d.stroke();
    ctx2d.globalAlpha = 1;

    for (let k = 1; k <= absTurns; k++) {
      const mAng = -Math.PI * 0.5 + (k / absTurns) * Math.PI * 2;
      const mx = cx + rOrbit * Math.cos(mAng);
      const my = cy + rOrbit * Math.sin(mAng);
      const reached = st.turns >= k - 0.015;
      const isJustHit = st.isDwell && st.completedCount === k;

      ctx2d.strokeStyle = reached ? COL.emerald : COL.gray400;
      ctx2d.lineWidth = isJustHit ? 2.4 : 1.4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + (rOrbit - 5) * Math.cos(mAng), cy + (rOrbit - 5) * Math.sin(mAng));
      ctx2d.lineTo(cx + (rOrbit + 5) * Math.cos(mAng), cy + (rOrbit + 5) * Math.sin(mAng));
      ctx2d.stroke();

      const bx = k === absTurns ? mx + (compact ? 14 : 18) : mx;
      const by = k === absTurns ? my - (compact ? 11 : 14) : my;
      const badgeRad = (compact ? 8 : 9.5) + (isJustHit ? st.pulse * 3 : 0);

      if (Math.hypot(bx - p2x, by - p2y) > r2A * 0.85 || isJustHit) {
        if (isJustHit && st.pulse > 0.05) {
          ctx2d.strokeStyle = COL.emerald;
          ctx2d.globalAlpha = st.pulse * 0.7;
          ctx2d.lineWidth = 2.0;
          ctx2d.beginPath();
          ctx2d.arc(bx, by, badgeRad + 4 + st.pulse * 5, 0, Math.PI * 2);
          ctx2d.stroke();
          ctx2d.globalAlpha = 1;
        }
        ctx2d.fillStyle = reached ? COL.emerald : '#FFFFFF';
        ctx2d.strokeStyle = reached ? COL.emerald : COL.gray400;
        ctx2d.lineWidth = 1.4;
        ctx2d.beginPath();
        ctx2d.arc(bx, by, badgeRad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.stroke();

        ctx2d.fillStyle = reached ? '#FFFFFF' : COL.gray500;
        ctx2d.font = `700 ${compact ? 9 : 10}px "JetBrains Mono", ui-monospace, monospace`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(k), bx, by + 0.5);
      }
    }

    const ux = Math.cos(thArm), uy = Math.sin(thArm);
    const nx = -uy, ny = ux;
    const armW0 = Math.max(4.5, Math.min(8, r1 * 0.065));
    const armW1 = Math.max(3.5, Math.min(6, r2 * 0.16));
    const ax0 = cx + ux * (rHub1 * 0.85), ay0 = cy + uy * (rHub1 * 0.85);
    const ax1 = p2x - ux * (r2 * 0.35), ay1 = p2y - uy * (r2 * 0.35);

    ctx2d.fillStyle = 'rgba(217, 119, 6, 0.16)';
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 1.8;
    ctx2d.beginPath();
    ctx2d.moveTo(ax0 + nx * armW0, ay0 + ny * armW0);
    ctx2d.lineTo(ax1 + nx * armW1, ay1 + ny * armW1);
    ctx2d.lineTo(ax1 - nx * armW1, ay1 - ny * armW1);
    ctx2d.lineTo(ax0 - nx * armW0, ay0 - ny * armW0);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = COL.orange;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 3.6, 0, Math.PI * 2);
    ctx2d.fill();

    traceExternalGear(ctx2d, p2x, p2y, pr.z2, r2, r2A, r2F, rot2);
    ctx2d.fillStyle = st.isDwell ? 'rgba(15, 118, 110, 0.22)' : COL.emeraldTint;
    ctx2d.fill();
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = st.isDwell ? 1.85 : 1.45;
    ctx2d.stroke();

    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 1.05;
    ctx2d.setLineDash([3.5, 2.5]);
    ctx2d.beginPath();
    ctx2d.arc(p2x, p2y, r2, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    const refLen = r2A * 1.18;
    ctx2d.strokeStyle = COL.gray400;
    ctx2d.globalAlpha = 0.65;
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([2.5, 2.5]);
    ctx2d.beginPath();
    ctx2d.moveTo(p2x, p2y);
    ctx2d.lineTo(p2x, p2y - refLen);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.globalAlpha = 1;

    const ptrAng = -Math.PI * 0.5 + signedTurns * alpha;
    const ptrLen = Math.max(9, r2 * 0.84);
    const tipX = p2x + ptrLen * Math.cos(ptrAng);
    const tipY = p2y + ptrLen * Math.sin(ptrAng);
    const ptrCol = st.isDwell ? COL.red : COL.violet;

    ctx2d.strokeStyle = ptrCol;
    ctx2d.lineWidth = Math.max(2.2, Math.min(3.2, r2 * 0.10));
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(p2x, p2y);
    ctx2d.lineTo(tipX, tipY);
    ctx2d.stroke();
    drawArrowHead(ctx2d, tipX, tipY, ptrAng, ptrCol, Math.max(6.5, Math.min(9.5, r2 * 0.28)));

    ctx2d.fillStyle = COL.orange;
    ctx2d.beginPath();
    ctx2d.arc(p2x, p2y, Math.max(3, Math.min(5, r2 * 0.14)), 0, Math.PI * 2);
    ctx2d.fill();

    drawDot(ctx2d, cx + r1 * Math.cos(thArm), cy + r1 * Math.sin(thArm), COL.red, 3.6);
    ctx2d.restore();

    const turnStr = st.isDwell ? `${st.completedCount}` : st.turns.toFixed(1);
    const hudText = compact
      ? `Turn ${turnStr}/${absTurns} \u00B7 1 + ${pr.t1}/${pr.t2} = ${absTurns}`
      : `Small Gear Turns: ${turnStr} / ${absTurns} (CW)   \u00B7   Mesh (${pr.t1}/${pr.t2} = ${R}) + Arm (+1)   \u00B7   Arm ${Math.round(st.armDeg)}\u00B0`;
    drawLabelPill(ctx2d, cx, 18, hudText, st.isDwell ? COL.emerald : COL.ink, 'center', st.isDwell ? COL.emeraldTint : '#FFFFFF');

    if (typeof showLabels !== 'undefined' && !showLabels) return;

    const fixedLbl = `Fixed Gear (T1 = ${pr.t1})`;
    if (r1 >= 64) {
      drawLabelPill(ctx2d, cx, cy + r1 * 0.46, fixedLbl, COL.blue, 'center', COL.blueTint);
    } else {
      drawLabelPill(ctx2d, cx - r1A - 10, cy + 28, fixedLbl, COL.blue, 'right', COL.blueTint, { x: cx - r1 * 0.65, y: cy + 12 });
    }

    const armMidX = cx + rOrbit * 0.48 * Math.cos(thArm);
    const armMidY = cy + rOrbit * 0.48 * Math.sin(thArm);
    const armSideRight = Math.cos(thArm) >= 0;
    if (!compact) {
      drawLabelPill(
        ctx2d,
        armSideRight ? Math.min(viewW - 14, cx + rOrbit + r2A + 16) : Math.max(14, cx - rOrbit - r2A - 16),
        Math.max(topHud + 24, Math.min(viewH - 26, armMidY + 26)),
        'Arm (+1 CW)',
        COL.orange,
        armSideRight ? 'left' : 'right',
        COL.orangeTint,
        { x: armMidX, y: armMidY }
      );
    }

    const gearSideRight = Math.cos(thArm) >= 0;
    const lblX = gearSideRight
      ? Math.min(viewW - 14, p2x + r2A + 14)
      : Math.max(14, p2x - r2A - 14);
    const lblY = Math.max(topHud + 18, Math.min(viewH - 24, p2y - (Math.sin(thArm) > 0.4 ? -12 : 14)));
    const orbLbl = st.isDwell
      ? `Turn ${st.completedCount} Complete!`
      : `Orbiting (T2 = ${pr.t2})`;
    drawLabelPill(
      ctx2d,
      lblX,
      lblY,
      orbLbl,
      st.isDwell ? COL.red : COL.emerald,
      gearSideRight ? 'left' : 'right',
      st.isDwell ? COL.orangeTint : COL.emeraldTint,
      { x: p2x, y: p2y }
    );
  }
  /* === ORBITING_TURNS_HELPER_END === */

  function renderPlanetaryContextBar(part, bar, refreshView) {
    /* === ORBITING_TURNS_CTX_HOOK === */ if (part && part.id === 'orbitingGearTurns') return renderOrbitingTurnsContextBar(part, bar, refreshView);
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'willisEquation' });
    /* PLANETARY_OVERVIEW_3D_CTX */
    if (!part && typeof isPart3D === 'function' && isPart3D(getActiveGear(), null)) {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="seg-group" role="group" aria-label="Assembly layout">
            <button type="button" class="seg-btn ${!exploded3D ? 'active' : ''}" data-explode="0">Assembled</button>
            <button type="button" class="seg-btn ${exploded3D ? 'active' : ''}" data-explode="1">Exploded</button>
          </div>
          ${modeButtonsHtml()}
          ${planetCountButtonsHtml()}
        </div>
        <span class="hint-chip">Drag to orbit 3D solid</span>
      `;
      bindCommonPlanetaryControls(bar, part, refreshView);
      return true;
    }
    if (!part || part.id === 'epicyclicTrain' || part.id === 'willisEquation' || part.id === 'planetSpinSpeed' || part.id === 'torqueEquilibrium') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `<div class="ctx-cluster">${modeButtonsHtml()}${planetCountButtonsHtml()}</div>`;
      bindCommonPlanetaryControls(bar, part, refreshView);
      return true;
    }

    if (part.id === 'planetary3D') {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `
        <div class="ctx-cluster">
          ${presetButtonsHtml()}
          <div class="seg-group" role="group" aria-label="Assembly layout">
            <button type="button" class="seg-btn ${!exploded3D ? 'active' : ''}" data-explode="0">Assembled</button>
            <button type="button" class="seg-btn ${exploded3D ? 'active' : ''}" data-explode="1">Exploded</button>
          </div>
          ${planetCountButtonsHtml()}
        </div>
        <span class="hint-chip">Drag to orbit 3D solid</span>
      `;
      bindCommonPlanetaryControls(bar, part, refreshView);
      return true;
    }

    if (['numPlanets', 'assemblyCondition', 'adjacentCondition', 'tangentialLoad'].includes(part.id)) {
      bar.classList.remove('is-hidden');
      bar.innerHTML = `<div class="ctx-cluster">${planetCountButtonsHtml()}</div>`;
      bindCommonPlanetaryControls(bar, part, refreshView);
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
    return (Math.min(viewW, viewH) / 390) * cam.z;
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

  function drawVector(ctx, x1, y1, x2, y2, color, width = 2.0, bothEnds = false, dashed = false) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 2) return;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.beginPath();
    if (dashed) ctx.setLineDash([6, 4]);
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
    if (r < 4) return;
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

  function drawGroundHatch(ctx, sx, sy, color = COL.ink) { return; }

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
    const w = Math.min(viewW - 14, tw + padX * 2);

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
      const stepX = Math.max(24, Math.round(w * 0.42));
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

  // ===========================================================================
  // 5. PARAMETRIC 2D INVOLUTE EXTERNAL & INTERNAL RING GEAR GEOMETRY
  // ===========================================================================
  function traceExternalGear(ctx, cx, cy, z, rP, rA, rF, rot) {
    const step = (Math.PI * 2) / z;
    const hRoot = step * 0.34;
    const hPitch = step * 0.25;
    const hTip = step * 0.165;
    const rMid = rF + (rP - rF) * 0.38;

    ctx.beginPath();
    for (let i = 0; i < z; i++) {
      const a = rot + i * step;
      const pts = [
        [rF,   a - hRoot - step * 0.08],
        [rMid, a - hRoot * 0.92],
        [rP,   a - hPitch],
        [rA,   a - hTip],
        [rA,   a + hTip],
        [rP,   a + hPitch],
        [rMid, a + hRoot * 0.92],
        [rF,   a + hRoot + step * 0.08],
      ];
      for (let k = 0; k < pts.length; k++) {
        const px = cx + pts[k][0] * Math.cos(pts[k][1]);
        const py = cy + pts[k][0] * Math.sin(pts[k][1]);
        if (i === 0 && k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
  }

  function traceInternalRing(ctx, cx, cy, z, rP, rTip, rRoot, rOuter, rot) {
    const step = (Math.PI * 2) / z;
    const hRoot = step * 0.34;
    const hPitch = step * 0.25;
    const hTip = step * 0.165;
    const rMid = rRoot - (rRoot - rP) * 0.38;

    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2, false);

    for (let i = z - 1; i >= 0; i--) {
      const a = rot + i * step;
      const pts = [
        [rRoot, a + hRoot + step * 0.08],
        [rMid,  a + hRoot * 0.92],
        [rP,    a + hPitch],
        [rTip,  a + hTip],
        [rTip,  a - hTip],
        [rP,    a - hPitch],
        [rMid,  a - hRoot * 0.92],
        [rRoot, a - hRoot - step * 0.08],
      ];
      for (let k = 0; k < pts.length; k++) {
        const px = cx + pts[k][0] * Math.cos(pts[k][1]);
        const py = cy + pts[k][0] * Math.sin(pts[k][1]);
        if (i === z - 1 && k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
  }

  function drawPlanetaryGearset2D(kin, opts = {}) {
    const sc = getScale2D();
    const o = w2s(0, 0);

    const aRing    = opts.aRing    !== undefined ? opts.aRing    : 1.0;
    const aSun     = opts.aSun     !== undefined ? opts.aSun     : 1.0;
    const aPlanets = opts.aPlanets !== undefined ? opts.aPlanets : 1.0;
    const aCarrier = opts.aCarrier !== undefined ? opts.aCarrier : 1.0;
    const hiPlanet = opts.hiPlanet !== undefined ? opts.hiPlanet : -1;

    // 1. Internal Ring Gear
    ctx2d.save();
    ctx2d.globalAlpha = aRing;
    traceInternalRing(ctx2d, o.x, o.y, TR, RR * sc, RAR * sc, RFR * sc, R_OUTER * sc, kin.thR);
    ctx2d.fillStyle = opts.ringFill || COL.orangeTint;
    ctx2d.fill('evenodd');
    ctx2d.strokeStyle = opts.ringStroke || COL.ink;
    ctx2d.lineWidth = opts.ringLineW || 1.25;
    ctx2d.stroke();

    const rTickA = kin.thR - Math.PI / 2;
    ctx2d.beginPath();
    ctx2d.moveTo(o.x + (RFR + 3) * sc * Math.cos(rTickA), o.y + (RFR + 3) * sc * Math.sin(rTickA));
    ctx2d.lineTo(o.x + (R_OUTER - 2) * sc * Math.cos(rTickA), o.y + (R_OUTER - 2) * sc * Math.sin(rTickA));
    ctx2d.strokeStyle = COL.orange;
    ctx2d.lineWidth = 2.4;
    ctx2d.stroke();
    ctx2d.restore();

    // 2. Planet Carrier Spider
    const pinPts = [];
    for (let k = 0; k < planetCount; k++) {
      const { gk } = planetAngleFor(k, kin.thS, kin.thC);
      pinPts.push(w2s(A_CD * Math.cos(gk), A_CD * Math.sin(gk)));
    }
    ctx2d.save();
    ctx2d.globalAlpha = aCarrier;
    ctx2d.strokeStyle = opts.carrierStroke || COL.violet;
    ctx2d.lineWidth = Math.max(2.2, (opts.carrierBold ? 6.5 : 4.2) * Math.min(1.2, sc));
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (let k = 0; k < pinPts.length; k++) {
      ctx2d.beginPath();
      ctx2d.moveTo(o.x, o.y);
      ctx2d.lineTo(pinPts[k].x, pinPts[k].y);
      ctx2d.stroke();
    }
    if (pinPts.length >= 3) {
      ctx2d.beginPath();
      ctx2d.moveTo(pinPts[0].x, pinPts[0].y);
      for (let k = 1; k < pinPts.length; k++) ctx2d.lineTo(pinPts[k].x, pinPts[k].y);
      ctx2d.closePath();
      ctx2d.strokeStyle = opts.carrierStroke || 'rgba(67, 56, 202, 0.34)';
      ctx2d.lineWidth = opts.carrierBold ? 2.2 : 1.3;
      ctx2d.setLineDash([5, 4]);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }
    ctx2d.restore();

    // 3. Planet Gears
    for (let k = 0; k < planetCount; k++) {
      const { gk, thP } = planetAngleFor(k, kin.thS, kin.thC);
      const pc = w2s(A_CD * Math.cos(gk), A_CD * Math.sin(gk));
      const isHi = hiPlanet === k || hiPlanet === -1;
      const alphaP = hiPlanet >= 0 ? (isHi ? 1.0 : 0.25) : aPlanets;

      ctx2d.save();
      ctx2d.globalAlpha = alphaP;
      traceExternalGear(ctx2d, pc.x, pc.y, TP, RP * sc, RAP * sc, RFP * sc, thP);
      ctx2d.fillStyle = isHi ? (opts.planetFill || COL.emeraldTint) : COL.gray100;
      ctx2d.fill();
      ctx2d.strokeStyle = isHi ? (opts.planetStroke || COL.ink) : COL.gray500;
      ctx2d.lineWidth = isHi ? (opts.planetLineW || 1.25) : 1.0;
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(pc.x, pc.y);
      ctx2d.lineTo(pc.x + RFP * 0.78 * sc * Math.cos(thP), pc.y + RFP * 0.78 * sc * Math.sin(thP));
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 1.9;
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.arc(pc.x, pc.y, Math.max(3.5, 9.5 * sc), 0, Math.PI * 2);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fill();
      ctx2d.strokeStyle = opts.carrierStroke || COL.violet;
      ctx2d.lineWidth = 1.6;
      ctx2d.stroke();
      ctx2d.restore();
    }

    // 4. Central Sun Gear
    ctx2d.save();
    ctx2d.globalAlpha = aSun;
    traceExternalGear(ctx2d, o.x, o.y, TS, RS * sc, RAS * sc, RFS * sc, kin.thS);
    ctx2d.fillStyle = opts.sunFill || COL.blueTint;
    ctx2d.fill();
    ctx2d.strokeStyle = opts.sunStroke || COL.ink;
    ctx2d.lineWidth = opts.sunLineW || 1.3;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(o.x, o.y);
    ctx2d.lineTo(o.x + RFS * 0.80 * sc * Math.cos(kin.thS - Math.PI / 2), o.y + RFS * 0.80 * sc * Math.sin(kin.thS - Math.PI / 2));
    ctx2d.strokeStyle = COL.blue;
    ctx2d.lineWidth = 2.0;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(o.x, o.y, Math.max(5, 16 * sc), 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fill();
    ctx2d.strokeStyle = COL.ink;
    ctx2d.lineWidth = 1.35;
    ctx2d.stroke();
    ctx2d.restore();

    if (opts.pitchCircles) {
      const drawPC = (cx, cy, r, col, alpha = 0.85) => {
        ctx2d.save();
        ctx2d.globalAlpha = alpha;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = 1.75;
        ctx2d.setLineDash([7, 4, 2, 4]);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.restore();
      };
      if (opts.pitchCircles.sun) drawPC(o.x, o.y, RS * sc, COL.blue);
      if (opts.pitchCircles.ring) drawPC(o.x, o.y, RR * sc, COL.orange);
      if (opts.pitchCircles.planet0) drawPC(pinPts[0].x, pinPts[0].y, RP * sc, COL.emerald);
      if (opts.pitchCircles.allPlanets) pinPts.forEach((pt) => drawPC(pt.x, pt.y, RP * sc, COL.emerald, 0.72));
      if (opts.pitchCircles.carrier) drawPC(o.x, o.y, A_CD * sc, COL.violet, 0.78);
    }

    return { o, sc, pinPts };
  }

  // ===========================================================================
  // 6. SPECIALIZED 2D WILLIS VELOCITY PROFILE + GEARSET DIAGRAM
  // ===========================================================================
  function renderWillisVelocityDiagram2D(kin) {
    const isNarrow = viewW < 520;
    const savedCamX = cam.x;
    const savedCamZ = cam.z;
    cam.x = isNarrow ? 0 : 78;
    cam.z = isNarrow ? 0.78 : 0.74;

    const { o } = drawPlanetaryGearset2D(kin, {
      pitchCircles: { sun: true, ring: true, planet0: true },
    });

    cam.x = savedCamX;
    cam.z = savedCamZ;

    if (isNarrow) {
      drawLabelPill(ctx2d, o.x, 18, 'Willis Velocity Profile', COL.orange, 'center', COL.orangeTint);
      drawLabelPill(ctx2d, o.x, viewH - 16, 'Sun \u00B7 Planet \u00B7 Ring', COL.ink, 'center', '#FFFFFF');
      return;
    }

    const divX = viewW * 0.57;
    ctx2d.save();
    ctx2d.strokeStyle = COL.gray200;
    ctx2d.lineWidth = 1.0;
    ctx2d.setLineDash([4, 4]);
    ctx2d.beginPath();
    ctx2d.moveTo(divX, 18);
    ctx2d.lineTo(divX, viewH - 18);
    ctx2d.stroke();
    ctx2d.restore();

    const axX = viewW * 0.76;
    const yZero = viewH * 0.80;
    const yTop  = viewH * 0.20;
    const rScale = (yZero - yTop) / RR;
    const yS = yZero - RS * rScale;
    const yC = yZero - A_CD * rScale;
    const yR = yZero - RR * rScale;

    const vS = kin.wS * RS;
    const vC = kin.wC * A_CD;
    const vR = kin.wR * RR;
    const maxV = Math.max(60, Math.abs(vS), Math.abs(vC), Math.abs(vR));
    const vScale = Math.min(82, viewW * 0.16) / maxV;

    drawVector(ctx2d, axX, yZero + 10, axX, yTop - 16, COL.ink, 1.4, false);

    const xVS = axX + vS * vScale;
    const xVC = axX + vC * vScale;
    const xVR = axX + vR * vScale;

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(xVS, yS);
    ctx2d.lineTo(xVR, yR);
    ctx2d.strokeStyle = COL.emerald;
    ctx2d.lineWidth = 2.4;
    ctx2d.stroke();
    ctx2d.restore();

    if (Math.abs(vS) > 0.5) drawVector(ctx2d, axX, yS, xVS, yS, COL.blue, 2.4, false);
    if (Math.abs(vC) > 0.5) drawVector(ctx2d, axX, yC, xVC, yC, COL.violet, 2.4, false);
    if (Math.abs(vR) > 0.5) drawVector(ctx2d, axX, yR, xVR, yR, COL.orange, 2.4, false);

    drawDot(ctx2d, xVS, yS, COL.blue, 4.4);
    drawDot(ctx2d, xVC, yC, COL.violet, 4.4);
    drawDot(ctx2d, xVR, yR, COL.orange, 4.4);

    drawLabelPill(ctx2d, axX, 20, 'Willis Velocity Profile', COL.ink, 'center', '#FFFFFF');
    drawLabelPill(ctx2d, xVR + (vR >= 0 ? 10 : -10), yR, Math.abs(vR) < 0.5 ? 'vr = 0 (Held)' : 'vr = \u03C9r\u00B7rr', COL.orange, vR >= 0 ? 'left' : 'right', COL.orangeTint, { x: xVR, y: yR });
    drawLabelPill(ctx2d, xVC + (vC >= 0 ? 10 : -10), yC, Math.abs(vC) < 0.5 ? 'vc = 0 (Held)' : 'vc = \u03C9c\u00B7a', COL.violet, vC >= 0 ? 'left' : 'right', COL.violetTint, { x: xVC, y: yC });
    drawLabelPill(ctx2d, xVS + (vS >= 0 ? 10 : -10), yS, Math.abs(vS) < 0.5 ? 'vs = 0 (Held)' : 'vs = \u03C9s\u00B7rs', COL.blue, vS >= 0 ? 'left' : 'right', COL.blueTint, { x: xVS, y: yS });
  }

  // ===========================================================================
  // 7. MASTER 2D RENDERER FOR PLANETARY GEAR
  // ===========================================================================
  function renderPlanetary2D(part) {
    /* === ORBITING_TURNS_2D_HOOK === */ if (part && part.id === 'orbitingGearTurns') { renderOrbitingGearTurns2D(); return; }
    /* EQUAL_PITCH_2D */
    if (part && part.id === 'equalPitch' && window.DRAW_2D_TECH && window.DRAW_2D_TECH.drawEqualPitch2D) {
      window.DRAW_2D_TECH.drawEqualPitch2D(ctx2d, viewW, viewH, 'planetary');
      return;
    }
    if (part && part.id === 'pitchLineVelocity') part = Object.assign({}, part, { id: 'willisEquation' });
    resetLabelLayout();
    ctx2d.clearRect(0, 0, viewW, viewH);

    const mode = getActiveKinMode(part);
    const phase = (!part || part.spin) ? animPhase : 0;
    const kin = computeKinematics(phase, mode);

    if (!part) {
      const { o, sc, pinPts } = drawPlanetaryGearset2D(kin, {
        pitchCircles: { sun: true, ring: true, carrier: true },
      });

      if (Math.abs(kin.wS) > 0.01) {
        drawCurvedDirArrow(ctx2d, o.x, o.y, RS * 0.62 * sc, -Math.PI * 0.75, -Math.PI * 0.25, kin.wS < 0, COL.blue, 2.3);
      }
      if (Math.abs(kin.wC) > 0.01) {
        drawCurvedDirArrow(ctx2d, o.x, o.y, A_CD * sc, -Math.PI * 0.12, Math.PI * 0.24, kin.wC < 0, COL.violet, 2.4);
      }
      if (Math.abs(kin.wR) > 0.01) {
        drawCurvedDirArrow(ctx2d, o.x, o.y, (R_OUTER + 10) * sc, -Math.PI * 0.35, -Math.PI * 0.05, kin.wR < 0, COL.orange, 2.4);
      }

      if (kin.held === 'ring') drawGroundHatch(ctx2d, o.x, o.y + (R_OUTER + 4) * sc, COL.orange);
      else if (kin.held === 'carrier') drawGroundHatch(ctx2d, pinPts[0].x, pinPts[0].y + 16, COL.violet);
      else if (kin.held === 'sun') drawGroundHatch(ctx2d, o.x, o.y + 18, COL.blue);

      drawLabelPill(ctx2d, o.x, 18, kin.ratioText, COL.ink, 'center', '#FFFFFF');
      drawLabelPill(ctx2d, o.x - RS * sc - 14, o.y, 'Sun (Ts)', COL.blue, 'right', COL.blueTint, { x: o.x - RS * 0.6 * sc, y: o.y });
      drawLabelPill(ctx2d, pinPts[0].x + RP * sc + 10, pinPts[0].y - 10, 'Planet (Tp)', COL.emerald, 'left', COL.emeraldTint, pinPts[0]);
      drawLabelPill(ctx2d, o.x + R_OUTER * sc + 8, o.y + 22, kin.held === 'ring' ? 'Ring (Held)' : 'Ring (Tr)', COL.orange, 'left', COL.orangeTint, { x: o.x + R_OUTER * sc, y: o.y + 22 });
      return;
    }

    if (part.id === 'willisEquation') {
      renderWillisVelocityDiagram2D(kin);
      return;
    }

    if (part.id === 'sunGear') {
      const { o, sc } = drawPlanetaryGearset2D(kin, {
        aRing: 0.18, aPlanets: 0.24, aCarrier: 0.18, aSun: 1.0,
        sunLineW: 1.8, pitchCircles: { sun: true },
      });
      drawVector(ctx2d, o.x - RS * sc, o.y, o.x + RS * sc, o.y, COL.blue, 2.0, true);
      drawDot(ctx2d, o.x - RS * sc, o.y, COL.blue, 3.6);
      drawDot(ctx2d, o.x + RS * sc, o.y, COL.blue, 3.6);
      drawLabelPill(ctx2d, o.x, o.y - RAS * sc - 22, 'Sun Gear (Ts)', COL.blue, 'center', COL.blueTint, { x: o.x, y: o.y - RAS * sc });
      drawLabelPill(ctx2d, o.x, o.y + RAS * sc + 22, 'ds \u00B7 Sun Pitch Dia', COL.blue, 'center', COL.blueTint);
      return;
    }

    if (part.id === 'planetGear') {
      const { sc, pinPts } = drawPlanetaryGearset2D(kin, {
        aRing: 0.22, aSun: 0.22, aCarrier: 0.22, hiPlanet: 0,
        planetLineW: 1.8, pitchCircles: { planet0: true },
      });
      const p0 = pinPts[0];
      const { gk } = planetAngleFor(0, kin.thS, kin.thC);
      const sunPt = w2s(RS * Math.cos(gk), RS * Math.sin(gk));
      const ringPt = w2s(RR * Math.cos(gk), RR * Math.sin(gk));
      drawDot(ctx2d, sunPt.x, sunPt.y, COL.blue, 4.4);
      drawDot(ctx2d, ringPt.x, ringPt.y, COL.orange, 4.4);
      drawLabelPill(ctx2d, p0.x + RAP * sc + 14, p0.y, 'Planet Gear (Tp)', COL.emerald, 'left', COL.emeraldTint, p0);
      drawLabelPill(ctx2d, ringPt.x - 14, ringPt.y - 16, 'Ring Mesh', COL.orange, 'right', COL.orangeTint, ringPt);
      drawLabelPill(ctx2d, sunPt.x - 14, sunPt.y + 18, 'Sun Mesh', COL.blue, 'right', COL.blueTint, sunPt);
      return;
    }

    if (part.id === 'ringGear') {
      const { o, sc } = drawPlanetaryGearset2D(kin, {
        aRing: 1.0, aSun: 0.20, aPlanets: 0.22, aCarrier: 0.16,
        ringLineW: 1.7, pitchCircles: { ring: true },
      });
      drawVector(ctx2d, o.x - RR * sc, o.y, o.x + RR * sc, o.y, COL.orange, 2.0, true);
      drawLabelPill(ctx2d, o.x, o.y - R_OUTER * sc - 16, 'Internal Ring Gear (Tr)', COL.orange, 'center', COL.orangeTint);
      drawLabelPill(ctx2d, o.x, o.y + 22, 'dr \u00B7 Ring Pitch Dia', COL.orange, 'center', COL.orangeTint);
      return;
    }

    if (part.id === 'planetCarrier') {
      const { o, pinPts } = drawPlanetaryGearset2D(kin, {
        aRing: 0.16, aSun: 0.18, aPlanets: 0.22, aCarrier: 1.0,
        carrierBold: true, pitchCircles: { carrier: true },
      });
      pinPts.forEach((pt) => drawDot(ctx2d, pt.x, pt.y, COL.violet, 5.2));
      drawDot(ctx2d, o.x, o.y, COL.violet, 5.2);
      drawLabelPill(ctx2d, o.x, 18, 'Planet Carrier (C)', COL.violet, 'center', COL.violetTint);
      drawLabelPill(ctx2d, pinPts[0].x + 14, pinPts[0].y - 14, 'Carrier Pin', COL.violet, 'left', COL.violetTint, pinPts[0]);
      return;
    }

    if (part.id === 'numPlanets') {
      const { o, sc } = drawPlanetaryGearset2D(kin, {
        aRing: 0.24, aSun: 0.24, aPlanets: 1.0, aCarrier: 0.85,
        pitchCircles: { carrier: true },
      });
      const stepA = (Math.PI * 2) / planetCount;
      const a0 = kin.thC - Math.PI / 2;
      const a1 = a0 + stepA;
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.moveTo(o.x, o.y);
      ctx2d.arc(o.x, o.y, A_CD * 0.58 * sc, a0, a1, false);
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(15, 118, 110, 0.18)';
      ctx2d.fill();
      ctx2d.strokeStyle = COL.emerald;
      ctx2d.lineWidth = 1.8;
      ctx2d.stroke();
      ctx2d.restore();

      const midA = (a0 + a1) * 0.5;
      const lx = o.x + A_CD * 0.72 * sc * Math.cos(midA);
      const ly = o.y + A_CD * 0.72 * sc * Math.sin(midA);
      drawLabelPill(ctx2d, o.x, 18, 'Np \u00B7 Equally Spaced Planets', COL.emerald, 'center', COL.emeraldTint);
      drawLabelPill(ctx2d, lx, ly, '\u03B8p \u00B7 Angular Spacing', COL.emerald, 'center', COL.emeraldTint);
      return;
    }

    if (part.id === 'centerDistance') {
      const { o, pinPts } = drawPlanetaryGearset2D(kin, {
        aRing: 0.22, aSun: 0.85, aPlanets: 0.22, aCarrier: 0.30, hiPlanet: 0,
        pitchCircles: { sun: true, planet0: true },
      });
      const p0 = pinPts[0];
      const pMesh = w2s(0, -RS);
      drawVector(ctx2d, o.x, o.y, p0.x, p0.y, COL.emerald, 2.8, true);
      drawDot(ctx2d, o.x, o.y, COL.ink, 4.4);
      drawDot(ctx2d, p0.x, p0.y, COL.emerald, 4.6);
      drawDot(ctx2d, pMesh.x, pMesh.y, COL.blue, 4.2);
      drawLabelPill(ctx2d, o.x + 18, (o.y + p0.y) * 0.5, 'a \u00B7 Center Distance', COL.emerald, 'left', COL.emeraldTint, { x: o.x, y: (o.y + p0.y) * 0.5 });
      return;
    }

    if (part.id === 'coaxialCondition') {
      const { o } = drawPlanetaryGearset2D(kin, {
        aRing: 0.72, aSun: 0.78, aCarrier: 0.20, hiPlanet: 0,
        pitchCircles: { sun: true, planet0: true, ring: true },
      });
      const pSunTop = w2s(0, -RS);
      const pRingTop = w2s(0, -RR);
      const xOff = o.x + 26;
      drawVector(ctx2d, o.x, o.y, o.x, pSunTop.y, COL.blue, 2.8, true);
      drawVector(ctx2d, o.x, pSunTop.y, o.x, pRingTop.y, COL.emerald, 2.8, true);
      drawVector(ctx2d, xOff, o.y, xOff, pRingTop.y, COL.orange, 2.6, true);
      drawLabelPill(ctx2d, o.x - 14, (o.y + pSunTop.y) * 0.5, 'rs \u00B7 Sun Radius', COL.blue, 'right', COL.blueTint, { x: o.x, y: (o.y + pSunTop.y) * 0.5 });
      drawLabelPill(ctx2d, o.x - 14, (pSunTop.y + pRingTop.y) * 0.5, 'dp \u00B7 Planet Dia', COL.emerald, 'right', COL.emeraldTint, { x: o.x, y: (pSunTop.y + pRingTop.y) * 0.5 });
      drawLabelPill(ctx2d, xOff + 14, (o.y + pRingTop.y) * 0.5, 'rr \u00B7 Ring Radius', COL.orange, 'left', COL.orangeTint, { x: xOff, y: (o.y + pRingTop.y) * 0.5 });
      return;
    }

    if (part.id === 'assemblyCondition') {
      const { o } = drawPlanetaryGearset2D(kin, {
        aRing: 0.75, aSun: 0.80, aPlanets: 0.90, aCarrier: 0.65,
        pitchCircles: { sun: true, ring: true },
      });
      for (let k = 0; k < planetCount; k++) {
        const { gk } = planetAngleFor(k, kin.thS, kin.thC);
        const sPt = w2s(RS * Math.cos(gk), RS * Math.sin(gk));
        const rPt = w2s(RR * Math.cos(gk), RR * Math.sin(gk));
        drawDot(ctx2d, sPt.x, sPt.y, COL.violet, 4.4);
        drawDot(ctx2d, rPt.x, rPt.y, COL.violet, 4.4);
      }
      drawLabelPill(ctx2d, o.x, 18, 'Synchronous Mesh Points', COL.violet, 'center', COL.violetTint);
      drawLabelPill(ctx2d, o.x, viewH - 18, 'Simultaneous Mesh At All Planets', COL.ink, 'center', '#FFFFFF');
      return;
    }

    if (part.id === 'adjacentCondition') {
      const { o, sc, pinPts } = drawPlanetaryGearset2D(kin, {
        aRing: 0.16, aSun: 0.20, aPlanets: 0.95, aCarrier: 0.30,
      });
      const p0 = pinPts[0];
      const p1 = pinPts[1];
      [p0, p1].forEach((pt) => {
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(pt.x, pt.y, RAP * sc, 0, Math.PI * 2);
        ctx2d.strokeStyle = COL.orange;
        ctx2d.lineWidth = 1.9;
        ctx2d.setLineDash([5, 4]);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.restore();
      });
      drawVector(ctx2d, p0.x, p0.y, p1.x, p1.y, COL.blue, 2.2, true);
      const dx = p1.x - p0.x, dy = p1.y - p0.y;
      const chordPx = Math.hypot(dx, dy);
      const ux = dx / chordPx, uy = dy / chordPx;
      const g1 = { x: p0.x + ux * RAP * sc, y: p0.y + uy * RAP * sc };
      const g2 = { x: p1.x - ux * RAP * sc, y: p1.y - uy * RAP * sc };
      drawVector(ctx2d, g1.x, g1.y, g2.x, g2.y, COL.orange, 3.0, true);
      drawLabelPill(ctx2d, o.x, 18, 'Adjacent Planet Tip Clearance', COL.orange, 'center', COL.orangeTint);
      drawLabelPill(ctx2d, (g1.x + g2.x) * 0.5 + 14, (g1.y + g2.y) * 0.5 - 12, 'Tip Clearance', COL.orange, 'left', COL.orangeTint, { x: (g1.x + g2.x) * 0.5, y: (g1.y + g2.y) * 0.5 });
      return;
    }

    if (part.id === 'pitchDiameters') {
      const { o, sc, pinPts } = drawPlanetaryGearset2D(kin, {
        aRing: 0.30, aSun: 0.35, aPlanets: 0.35, aCarrier: 0.16,
        pitchCircles: { sun: true, ring: true, planet0: true },
      });
      drawVector(ctx2d, o.x - RS * sc, o.y, o.x + RS * sc, o.y, COL.blue, 2.2, true);
      drawVector(ctx2d, pinPts[0].x - RP * sc, pinPts[0].y, pinPts[0].x + RP * sc, pinPts[0].y, COL.emerald, 2.2, true);
      drawVector(ctx2d, o.x - RR * sc, o.y + 34, o.x + RR * sc, o.y + 34, COL.orange, 2.0, true);
      drawLabelPill(ctx2d, o.x, o.y - 16, 'ds', COL.blue, 'center', COL.blueTint);
      drawLabelPill(ctx2d, pinPts[0].x, pinPts[0].y - 16, 'dp', COL.emerald, 'center', COL.emeraldTint);
      drawLabelPill(ctx2d, o.x, o.y + 52, 'dr \u00B7 Ring Pitch Dia', COL.orange, 'center', COL.orangeTint);
      return;
    }

    if (part.id === 'ringRootDia') {
      const { o, sc } = drawPlanetaryGearset2D(kin, {
        aRing: 1.0, aSun: 0.12, aPlanets: 0.72, aCarrier: 0.12, hiPlanet: 0,
      });
      const drawArcSpan = (rad, col, dash) => {
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(o.x, o.y, rad * sc, -Math.PI * 0.70, -Math.PI * 0.30);
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = 2.0;
        if (dash) ctx2d.setLineDash(dash);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.restore();
      };
      drawArcSpan(RAR, COL.emerald, [5, 3]);
      drawArcSpan(RR,  COL.blue,    [8, 4, 2, 4]);
      drawArcSpan(RFR, COL.orange,  [5, 3]);

      const pTip  = w2s(0, -RAR);
      const pPit  = w2s(0, -RR);
      const pRoot = w2s(0, -RFR);
      drawLabelPill(ctx2d, pRoot.x + 28, pRoot.y - 16, 'dfr \u00B7 Ring Root', COL.orange, 'left', COL.orangeTint, pRoot);
      drawLabelPill(ctx2d, pPit.x - 28,  pPit.y,       'dr \u00B7 Pitch Circle',    COL.blue,   'right', COL.blueTint, pPit);
      drawLabelPill(ctx2d, pTip.x + 28,  pTip.y + 16,  'dar \u00B7 Ring Tip', COL.emerald,'left', COL.emeraldTint, pTip);
      return;
    }

    if (part.id === 'planetSpinSpeed') {
      const { o, sc, pinPts } = drawPlanetaryGearset2D(kin, {
        aRing: 0.26, aSun: 0.42, aPlanets: 1.0, aCarrier: 0.75, hiPlanet: 0,
        pitchCircles: { carrier: true },
      });
      const p0 = pinPts[0];
      drawCurvedDirArrow(ctx2d, p0.x, p0.y, (RAP + 8) * sc, -Math.PI * 0.85, -Math.PI * 0.15, kin.wP < 0, COL.emerald, 2.8);
      if (Math.abs(kin.wC) > 0.01) {
        drawCurvedDirArrow(ctx2d, o.x, o.y, A_CD * sc, -Math.PI * 0.18, Math.PI * 0.18, kin.wC < 0, COL.violet, 2.4);
      }
      drawLabelPill(ctx2d, p0.x + RAP * sc + 18, p0.y - 18, '\u03C9p \u00B7 Planet Spin', COL.emerald, 'left', COL.emeraldTint, p0);
      drawLabelPill(ctx2d, o.x + A_CD * sc + 10, o.y + 16, '\u03C9c \u00B7 Carrier Orbit', COL.violet, 'left', COL.violetTint);
      return;
    }

    if (part.id === 'meshFrequency') {
      drawPlanetaryGearset2D(kin, {
        aRing: 0.85, aSun: 0.85, aPlanets: 0.95, aCarrier: 0.25, hiPlanet: 0,
        pitchCircles: { sun: true, planet0: true, ring: true },
      });
      const { gk } = planetAngleFor(0, kin.thS, kin.thC);
      const pSun = w2s(RS * Math.cos(gk), RS * Math.sin(gk));
      const pRing = w2s(RR * Math.cos(gk), RR * Math.sin(gk));
      drawDot(ctx2d, pSun.x, pSun.y, COL.amber, 6.0);
      drawDot(ctx2d, pRing.x, pRing.y, COL.amber, 6.0);
      drawLabelPill(ctx2d, pRing.x + 18, pRing.y - 10, 'Planet-Ring Mesh (fm)', COL.amber, 'left', COL.amberTint, pRing);
      drawLabelPill(ctx2d, pSun.x + 18, pSun.y + 12, 'Sun-Planet Mesh (fm)', COL.amber, 'left', COL.amberTint, pSun);
      return;
    }

    if (part.id === 'torqueEquilibrium') {
      const { o, sc } = drawPlanetaryGearset2D(kin, {
        aRing: 0.45, aSun: 0.55, aPlanets: 0.25, aCarrier: 0.55,
      });
      drawCurvedDirArrow(ctx2d, o.x, o.y, RS * 0.72 * sc, -Math.PI * 0.85, -Math.PI * 0.15, false, COL.blue, 2.8);
      drawCurvedDirArrow(ctx2d, o.x, o.y, (R_OUTER + 10) * sc, -Math.PI * 0.80, -Math.PI * 0.20, false, COL.orange, 3.0);
      drawCurvedDirArrow(ctx2d, o.x, o.y, A_CD * sc, Math.PI * 0.15, Math.PI * 0.85, false, COL.violet, 3.4);

      drawLabelPill(ctx2d, o.x, o.y - RS * 0.72 * sc - 16, '\u03C4s \u00B7 Sun Torque', COL.blue, 'center', COL.blueTint);
      drawLabelPill(ctx2d, o.x, o.y - (R_OUTER + 16) * sc - 10, '\u03C4r \u00B7 Ring Torque', COL.orange, 'center', COL.orangeTint);
      drawLabelPill(ctx2d, o.x, o.y + A_CD * sc + 18, '\u03C4c \u00B7 Carrier Torque', COL.violet, 'center', COL.violetTint);
      return;
    }

    if (part.id === 'tangentialLoad') {
      const { o, sc } = drawPlanetaryGearset2D(kin, {
        aRing: 0.24, aSun: 0.85, aPlanets: 0.85, aCarrier: 0.24,
        pitchCircles: { sun: true },
      });
      const fLen = Math.max(26, 36 * sc);
      for (let k = 0; k < planetCount; k++) {
        const { gk } = planetAngleFor(k, kin.thS, kin.thC);
        const pt = w2s(RS * Math.cos(gk), RS * Math.sin(gk));
        const tx = -Math.sin(gk);
        const ty = Math.cos(gk);
        drawVector(ctx2d, pt.x, pt.y, pt.x + tx * fLen, pt.y + ty * fLen, COL.blue, 2.8, false);
        drawDot(ctx2d, pt.x, pt.y, COL.orange, 4.2);
        if (k === 0) {
          drawLabelPill(ctx2d, pt.x + tx * fLen + 8, pt.y + ty * fLen - 12, 'Wt \u00B7 Per-Planet Load', COL.blue, 'left', COL.blueTint);
        }
      }
      drawLabelPill(ctx2d, o.x, 18, 'Load Split Across Np Planets', COL.blue, 'center', COL.blueTint);
      return;
    }

    // Operating Modes (reductionRatio, overdriveRatio, starReverseRatio, sunFixedRatio, directDrive, trainValue, carrierSpeed)
    const { o, sc, pinPts } = drawPlanetaryGearset2D(kin, {
      pitchCircles: { sun: true, ring: true, carrier: true },
    });

    if (Math.abs(kin.wS) > 0.01) {
      drawCurvedDirArrow(ctx2d, o.x, o.y, RS * 0.65 * sc, -Math.PI * 0.80, -Math.PI * 0.20, kin.wS < 0, COL.blue, 2.6);
    }
    if (Math.abs(kin.wC) > 0.01) {
      drawCurvedDirArrow(ctx2d, o.x, o.y, A_CD * sc, -Math.PI * 0.14, Math.PI * 0.22, kin.wC < 0, COL.violet, 2.6);
    }
    if (Math.abs(kin.wR) > 0.01) {
      drawCurvedDirArrow(ctx2d, o.x, o.y, (R_OUTER + 10) * sc, -Math.PI * 0.36, -Math.PI * 0.04, kin.wR < 0, COL.orange, 2.6);
    }

    if (kin.held === 'ring') {
/* removed ground symbol */
      drawLabelPill(ctx2d, o.x, o.y + (R_OUTER + 24) * sc, 'Ring Fixed (\u03C9r = 0)', COL.orange, 'center', COL.orangeTint);
    } else if (kin.held === 'carrier') {
/* removed ground symbol */
      drawLabelPill(ctx2d, o.x, o.y + (R_OUTER + 20) * sc, 'Carrier Fixed (\u03C9c = 0)', COL.violet, 'center', COL.violetTint);
    } else if (kin.held === 'sun') {
/* removed ground symbol */
      drawLabelPill(ctx2d, o.x, o.y + (R_OUTER + 20) * sc, 'Sun Fixed (\u03C9s = 0)', COL.blue, 'center', COL.blueTint);
    } else if (kin.held === 'locked') {
      drawLabelPill(ctx2d, o.x, o.y + (R_OUTER + 20) * sc, 'Sun + Carrier Locked (1:1)', COL.violet, 'center', COL.violetTint);
    } else {
      drawLabelPill(ctx2d, o.x, o.y + (R_OUTER + 20) * sc, '2-Input Differential Mode', COL.violet, 'center', COL.violetTint);
    }

    drawLabelPill(ctx2d, o.x, 18, part.name, part.color, 'center', part.tint);
  }

  // ===========================================================================
  // 8. STRICT ORTHOGRAPHIC 3D SOLID ENGINE (COAXIAL PLANETARY ASSEMBLY)
  // ===========================================================================
  function vNorm(v) {
    const m = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / m, y: v.y / m, z: v.z / m };
  }

  function vCross(a, b) {
    return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
  }

  function vDot(a, b) {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }

  function rotateOrtho(p, yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = p.x * cy + p.z * sy;
    const z1 = -p.x * sy + p.z * cy;
    const y2 = p.y * cp - z1 * sp;
    const z2 = p.y * sp + z1 * cp;
    return { x: x1, y: y2, z: z2 };
  }

  function projectOrtho(p) {
    const r = rotateOrtho(p, yaw3D, pitch3D);
    const sc = Math.min(viewW, viewH) / (exploded3D ? 390 : 320);
    return { x: viewW * 0.5 + r.x * sc, y: viewH * 0.5 - r.y * sc, z: r.z };
  }

  function buildExternalGearMesh3D(z, rP, rA, rF, rBore, z0, z1, tintRgb) {
    const faces = [];
    const step = (Math.PI * 2) / z;
    const hBase = step * 0.30;
    const hTip  = step * 0.16;

    const addPoly = (verts, isCap = false) => {
      const e1 = { x: verts[1].x - verts[0].x, y: verts[1].y - verts[0].y, z: verts[1].z - verts[0].z };
      const e2 = { x: verts[2].x - verts[0].x, y: verts[2].y - verts[0].y, z: verts[2].z - verts[0].z };
      const n = vNorm(vCross(e1, e2));
      faces.push({ verts, normal: n, tintRgb, isCap });
    };

    const pt = (r, a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });

    for (let i = 0; i < z; i++) {
      const a = i * step;
      const a0 = a - step * 0.5;
      const a1 = a - hBase;
      const a2 = a - hTip;
      const a3 = a + hTip;
      const a4 = a + hBase;
      const a5 = a + step * 0.5;

      // Split hub caps into 3 matching sectors (eliminates T-junctions so internal cap lines stay 100% invisible)
      const spans = [[a0, a1], [a1, a4], [a4, a5]];
      for (let s = 0; s < spans.length; s++) {
        const [sa, sb] = spans[s];
        addPoly([pt(rBore, sa, z1), pt(rF, sa, z1), pt(rF, sb, z1), pt(rBore, sb, z1)], true);
        addPoly([pt(rBore, sb, z0), pt(rF, sb, z0), pt(rF, sa, z0), pt(rBore, sa, z0)], true);
        addPoly([pt(rBore, sb, z0), pt(rBore, sa, z0), pt(rBore, sa, z1), pt(rBore, sb, z1)], false);
      }

      // Tooth caps
      addPoly([pt(rF, a1, z1), pt(rA, a2, z1), pt(rA, a3, z1), pt(rF, a4, z1)], true);
      addPoly([pt(rF, a4, z0), pt(rA, a3, z0), pt(rA, a2, z0), pt(rF, a1, z0)], true);

      // Outer toothed perimeter walls
      const ringPts = [[rF, a0], [rF, a1], [rA, a2], [rA, a3], [rF, a4], [rF, a5]];
      for (let k = 0; k < ringPts.length - 1; k++) {
        const [ra, aa] = ringPts[k];
        const [rb, ab] = ringPts[k + 1];
        addPoly([pt(ra, aa, z0), pt(rb, ab, z0), pt(rb, ab, z1), pt(ra, aa, z1)], false);
      }
    }
    return attachMeshEdges(faces);
  }

  function buildInternalRingMesh3D(z, rTip, rRoot, rOuter, z0, z1, tintRgb) {
    const faces = [];
    const step = (Math.PI * 2) / z;
    const hBase = step * 0.30;
    const hTip  = step * 0.16;

    const addPoly = (verts, isCap = false) => {
      const e1 = { x: verts[1].x - verts[0].x, y: verts[1].y - verts[0].y, z: verts[1].z - verts[0].z };
      const e2 = { x: verts[2].x - verts[0].x, y: verts[2].y - verts[0].y, z: verts[2].z - verts[0].z };
      const n = vNorm(vCross(e1, e2));
      faces.push({ verts, normal: n, tintRgb, isCap });
    };

    const pt = (r, a, zz) => ({ x: r * Math.cos(a), y: r * Math.sin(a), z: zz });

    for (let i = 0; i < z; i++) {
      const a = i * step;
      const a0 = a - step * 0.5;
      const a1 = a - hBase;
      const a2 = a - hTip;
      const a3 = a + hTip;
      const a4 = a + hBase;
      const a5 = a + step * 0.5;

      // Split outer rim into 3 matching sectors (eliminates T-junctions on front/back faces)
      const spans = [[a0, a1], [a1, a4], [a4, a5]];
      for (let s = 0; s < spans.length; s++) {
        const [sa, sb] = spans[s];
        addPoly([pt(rRoot, sa, z1), pt(rOuter, sa, z1), pt(rOuter, sb, z1), pt(rRoot, sb, z1)], true);
        addPoly([pt(rRoot, sb, z0), pt(rOuter, sb, z0), pt(rOuter, sa, z0), pt(rRoot, sa, z0)], true);
        addPoly([pt(rOuter, sa, z0), pt(rOuter, sb, z0), pt(rOuter, sb, z1), pt(rOuter, sa, z1)], false);
      }

      // Inward-pointing tooth caps
      addPoly([pt(rTip, a2, z1), pt(rRoot, a1, z1), pt(rRoot, a4, z1), pt(rTip, a3, z1)], true);
      addPoly([pt(rTip, a3, z0), pt(rRoot, a4, z0), pt(rRoot, a1, z0), pt(rTip, a2, z0)], true);

      // Inner toothed side walls
      const innerPts = [[rRoot, a5], [rRoot, a4], [rTip, a3], [rTip, a2], [rRoot, a1], [rRoot, a0]];
      for (let k = 0; k < innerPts.length - 1; k++) {
        const [ra, aa] = innerPts[k];
        const [rb, ab] = innerPts[k + 1];
        addPoly([pt(ra, aa, z0), pt(rb, ab, z0), pt(rb, ab, z1), pt(ra, aa, z1)], false);
      }
    }
    return attachMeshEdges(faces);
  }

  function buildCylinderMesh3D(r, z0, z1, segs, tintRgb) {
    const faces = [];
    const addPoly = (verts, isCap = false) => {
      const e1 = { x: verts[1].x - verts[0].x, y: verts[1].y - verts[0].y, z: verts[1].z - verts[0].z };
      const e2 = { x: verts[2].x - verts[0].x, y: verts[2].y - verts[0].y, z: verts[2].z - verts[0].z };
      const n = vNorm(vCross(e1, e2));
      faces.push({ verts, normal: n, tintRgb, isCap });
    };
    const pt = (rr, a, zz) => ({ x: rr * Math.cos(a), y: rr * Math.sin(a), z: zz });
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      addPoly([pt(r, a0, z0), pt(r, a1, z0), pt(r, a1, z1), pt(r, a0, z1)], false);
      addPoly([{ x: 0, y: 0, z: z1 }, pt(r, a0, z1), pt(r, a1, z1)], true);
      addPoly([{ x: 0, y: 0, z: z0 }, pt(r, a1, z0), pt(r, a0, z0)], true);
    }
    return attachMeshEdges(faces);
  }

  // Compute manifold adjacency and sharp feature creases (hides coplanar cap & smooth cylinder facet lines)
  function attachMeshEdges(faces, creaseCos = 0.88) {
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

  function concatMeshes(a, b) {
    const offset = a.length;
    const shifted = b.map((f) => ({
      ...f,
      adj: f.adj.map((idx) => (idx >= 0 ? idx + offset : -1)),
    }));
    return a.concat(shifted);
  }

  // Distinct soft pastel palette matching each member's CAD label color
  const S3 = 0.72;
  const FW3 = 22;
  const SUN_MESH_3D = concatMeshes(
    buildExternalGearMesh3D(TS, RS * S3, RAS * S3, RFS * S3, 10, -FW3 / 2, FW3 / 2, [178, 214, 255]),
    buildCylinderMesh3D(10, -FW3 / 2 - 4, FW3 / 2 + 28, 24, [160, 200, 248])
  );
  const PLANET_MESH_3D = buildExternalGearMesh3D(TP, RP * S3, RAP * S3, RFP * S3, 6.5, -FW3 / 2, FW3 / 2, [174, 234, 210]);
  const RING_MESH_3D   = buildInternalRingMesh3D(TR, RAR * S3, RFR * S3, (RFR + 13) * S3, -FW3 / 2, FW3 / 2, [252, 204, 196]);
  const PIN_MESH_3D    = buildCylinderMesh3D(6.2, -FW3 / 2 - 8, FW3 / 2 + 3, 18, [206, 188, 244]);
  const PLATE_MESH_3D  = concatMeshes(
    buildCylinderMesh3D((A_CD + 14) * S3, -FW3 / 2 - 14, -FW3 / 2 - 6, 36, [220, 204, 248]),
    buildCylinderMesh3D(12, -FW3 / 2 - 38, -FW3 / 2 - 14, 24, [208, 190, 244])
  );

  function transformFaces(mesh, rotZ, tx, ty, tz, outList, keyLight) {
    const c = Math.cos(rotZ), s = Math.sin(rotZ);
    const n = mesh.length;
    const isFront = new Uint8Array(n);
    const nCams = new Array(n);

    for (let i = 0; i < n; i++) {
      const f = mesh[i];
      const nrLocal = { x: f.normal.x * c - f.normal.y * s, y: f.normal.x * s + f.normal.y * c, z: f.normal.z };
      const nrCam = rotateOrtho(nrLocal, yaw3D, pitch3D);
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
        const v = f.verts[k];
        const wv = { x: v.x * c - v.y * s + tx, y: v.x * s + v.y * c + ty, z: v.z + tz };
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
      outList.push({ proj, avgZ: avgZ / kLen, fill, edges });
    }
  }

  function renderPlanetary3D() {
    resetLabelLayout();
    ctx3d.clearRect(0, 0, viewW, viewH);

    const kin = computeKinematics(animPhase, opMode);
    const keyLight = vNorm({ x: -0.35, y: 0.72, z: 0.62 });
    const visible = [];

    const dzCarrier = exploded3D ? -42 : 0;
    const dzRing    = exploded3D ? -10 : 0;
    const dzPlanets = exploded3D ?  18 : 0;
    const dzSun     = exploded3D ?  52 : 0;

    transformFaces(PLATE_MESH_3D, kin.thC, 0, 0, dzCarrier, visible, keyLight);
    for (let k = 0; k < planetCount; k++) {
      const { gk, thP } = planetAngleFor(k, kin.thS, kin.thC);
      const px = A_CD * S3 * Math.cos(gk);
      const py = A_CD * S3 * Math.sin(gk);
      transformFaces(PIN_MESH_3D, 0, px, py, dzCarrier, visible, keyLight);
      transformFaces(PLANET_MESH_3D, thP, px, py, dzPlanets, visible, keyLight);
    }

    transformFaces(RING_MESH_3D, kin.thR, 0, 0, dzRing, visible, keyLight);
    transformFaces(SUN_MESH_3D, kin.thS, 0, 0, dzSun, visible, keyLight);

    visible.sort((a, b) => a.avgZ - b.avgZ);

    {
      const cA = projectOrtho({ x: 0, y: 0, z: exploded3D ? -94 : -64 });
      const cB = projectOrtho({ x: 0, y: 0, z: exploded3D ?  96 :  58 });
      ctx3d.save();
      ctx3d.strokeStyle = 'rgba(20, 20, 20, 0.36)';
      ctx3d.lineWidth = 1.25;
      ctx3d.setLineDash([7, 4, 2, 4]);
      ctx3d.beginPath();
      ctx3d.moveTo(cA.x, cA.y);
      ctx3d.lineTo(cB.x, cB.y);
      ctx3d.stroke();
      ctx3d.setLineDash([]);
      ctx3d.restore();
    }

    for (let i = 0; i < visible.length; i++) {
      const f = visible[i];
      const pts = f.proj;
      ctx3d.beginPath();
      ctx3d.moveTo(pts[0].x, pts[0].y);
      for (let k = 1; k < pts.length; k++) ctx3d.lineTo(pts[k].x, pts[k].y);
      ctx3d.closePath();

      // Solid fill + face-matched seam seal (zero internal tessellation lines)
      ctx3d.fillStyle = f.fill;
      ctx3d.fill();
      ctx3d.strokeStyle = f.fill;
      ctx3d.lineWidth = 0.55;
      ctx3d.stroke();

      // Thin CAD ink outline strictly on true geometric creases and outer silhouettes
      ctx3d.strokeStyle = COL.inkSoft;
      ctx3d.lineWidth = 0.9;
      for (let e = 0; e < pts.length; e++) {
        if (!f.edges[e]) continue;
        const pA = pts[e];
        const pB = pts[(e + 1) % pts.length];
        ctx3d.beginPath();
        ctx3d.moveTo(pA.x, pA.y);
        ctx3d.lineTo(pB.x, pB.y);
        ctx3d.stroke();
      }
    }

    const pSun   = projectOrtho({ x: 0, y: 0, z: dzSun + 32 });
    const pRing  = projectOrtho({ x: (RFR + 12) * S3, y: 0, z: dzRing });
    const pCar   = projectOrtho({ x: 0, y: 0, z: dzCarrier - 36 });
    const { gk } = planetAngleFor(0, kin.thS, kin.thC);
    const pPlan  = projectOrtho({ x: A_CD * S3 * Math.cos(gk), y: A_CD * S3 * Math.sin(gk), z: dzPlanets + 12 });

    /* === PLANETARY_3D_HUD_START === */
    const isNarrow3D = viewW < 460;
    const hud3D = isNarrow3D
      ? `3D Planetary · ${planetCount}P`
      : `3D Planetary Gearset   ·   ${kin.ratioText}   ·   ${planetCount} Planets`;
    drawLabelPill(ctx3d, viewW * 0.5, 18, hud3D, COL.ink, 'center', '#FFFFFF');
    /* === PLANETARY_3D_HUD_END === */
    drawLabelPill(ctx3d, pSun.x + 14,  pSun.y - 14,  'Sun Gear (Ts)',      COL.blue,    'left',  COL.blueTint,    pSun);
    drawLabelPill(ctx3d, pPlan.x - 14, pPlan.y - 16, 'Planet Gear (Tp)',   COL.emerald, 'right', COL.emeraldTint, pPlan);
    drawLabelPill(ctx3d, pRing.x + 12, pRing.y + 12, 'Ring Gear (Tr)',     COL.orange,  'left',  COL.orangeTint,  pRing);
    drawLabelPill(ctx3d, pCar.x - 14,  pCar.y + 14,  'Planet Carrier (C)', COL.violet,  'right', COL.violetTint,  pCar);
  }

  const PLANETARY_STATS = {
    getLastPills: () => placedPills.slice(),
    meshFaceCount: SUN_MESH_3D.length + PLANET_MESH_3D.length * 3 + RING_MESH_3D.length + PLATE_MESH_3D.length,
  };

  window.GEAR_REGISTRY.register({
    id: 'planetary',
    name: 'Planetary Gear',
    categories: PLANETARY_CATEGORIES,
    parts: PLANETARY_PARTS,
    coreIds: PLANETARY_CORE_IDS,
    tableSubtitle: 'Coaxial Epicyclic (Simple Planetary)',
    overview: PLANETARY_OVERVIEW,
    getFormula: getPlanetaryFormula,
    getTakeaway: getPlanetaryTakeaway,
    render2D: renderPlanetary2D,
    render3D: renderPlanetary3D,
    renderContextBar: renderPlanetaryContextBar,
    isPart3D: isPlanetaryPart3D,
    _stats3d: PLANETARY_STATS,
  });
})();

// === PLANETARY_CARRIER_CLARITY_START ===
(function () {
  'use strict';
  if (!window.GEAR_REGISTRY) return;
  const gear = window.GEAR_REGISTRY.get('planetary');
  if (!gear || typeof gear.render2D !== 'function' || gear.__carrierClarityWrapped) return;
  gear.__carrierClarityWrapped = true;

  const origRender2D = gear.render2D.bind(gear);

  function mulMat(m, a, b, c, d, e, f) {
    return [
      m[0] * a + m[2] * b,
      m[1] * a + m[3] * b,
      m[0] * c + m[2] * d,
      m[1] * c + m[3] * d,
      m[0] * e + m[2] * f + m[4],
      m[1] * e + m[3] * f + m[5],
    ];
  }

  function applyMat(m, x, y) {
    return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  }

  function drawCarrierSpiderAndPill(ctx, w, h, geom, texts, boxes) {
    const { cx, cy, rRingOuter, rCarrier, rSunBore, planets } = geom;

    // 1. Cleanly mask out any residual bottom ground-hatch mark outside the outer ring
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx - 34, cy + rRingOuter + 1.5, 68, Math.min(26, Math.max(0, h - (cy + rRingOuter + 1.5))));
    ctx.restore();

    const COL_STROKE = '#C2410C';
    const COL_FILL = 'rgba(217, 119, 6, 0.14)';
    const COL_PILL_BG = '#FFF7ED';

    const rHub = Math.max(12, Math.min(rCarrier * 0.38, rSunBore * 1.24));
    const armWHub = Math.max(5.5, Math.min(9.5, rCarrier * 0.085));
    const armWPin = Math.max(4.5, Math.min(7.5, rCarrier * 0.068));

    // 2. Draw visible spoked Carrier Spider linking central axis collar to every planet shaft pin
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Subtle amber-orange dashed carrier orbit ring connecting all planet pins
    ctx.strokeStyle = COL_STROKE;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.3;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, rCarrier, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Tapered radial spider arms from central carrier collar to each planet pin boss
    const armAnchors = [];
    for (let i = 0; i < planets.length; i++) {
      const p = planets[i];
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const nx = -uy;
      const ny = ux;
      const rCollar = Math.max(7, Math.min(15, p.r * 1.32));
      const x0 = cx + ux * rHub;
      const y0 = cy + uy * rHub;
      const x1 = p.x - ux * rCollar;
      const y1 = p.y - uy * rCollar;

      if (dist > rHub + rCollar + 4) {
        ctx.fillStyle = COL_FILL;
        ctx.strokeStyle = COL_STROKE;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(x0 + nx * armWHub, y0 + ny * armWHub);
        ctx.lineTo(x1 + nx * armWPin, y1 + ny * armWPin);
        ctx.lineTo(x1 - nx * armWPin, y1 - ny * armWPin);
        ctx.lineTo(x0 - nx * armWHub, y0 - ny * armWHub);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Planet shaft pin collar + center pin dot (anchored to the carrier arm)
      ctx.fillStyle = COL_FILL;
      ctx.strokeStyle = COL_STROKE;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, rCollar, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = COL_STROKE;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.7, 0, Math.PI * 2);
      ctx.fill();

      armAnchors.push({
        x: cx + dx * 0.62,
        y: cy + dy * 0.62,
      });
    }

    // Central carrier hub collar around sun shaft
    ctx.strokeStyle = COL_STROKE;
    ctx.lineWidth = 1.65;
    ctx.beginPath();
    ctx.arc(cx, cy, rHub, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 3. Draw crisp Carrier callout pill if labels are on and no dedicated Carrier pill exists yet
    if (typeof showLabels !== 'undefined' && !showLabels) return;
    const hasCarrierPill = texts.some((t) => /carrier/i.test(t) && !/fixed|reverse|reduction|overdrive|direct/i.test(t));
    if (hasCarrierPill) return;

    const isCarrierHeld = texts.some((t) => /carrier\s+fixed/i.test(t));
    const labelText = isCarrierHeld
      ? 'Carrier (Held)'
      : (w < 440 ? 'Carrier (Arm)' : 'Carrier (Arm, \u03C9c)');

    ctx.save();
    const fs = w < 460 ? 10 : 11.5;
    ctx.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
    const pw = ctx.measureText(labelText).width + 14;
    const ph = fs + 9;

    // Candidate outer perimeter positions (prefer upper-left open quadrant, fallback lower-left / upper-right)
    const pad = 10;
    const clampX = (x) => Math.max(pad + pw * 0.5, Math.min(w - pad - pw * 0.5, x));
    const clampY = (y) => Math.max(42 + ph * 0.5, Math.min(h - 14 - ph * 0.5, y));
    const cands = [
      { x: clampX(cx - rRingOuter - pw * 0.42), y: clampY(cy - rRingOuter * 0.58) },
      { x: clampX(cx - rRingOuter * 0.72),      y: clampY(cy - rRingOuter - 16) },
      { x: clampX(cx - rRingOuter - pw * 0.42), y: clampY(cy + rRingOuter * 0.62) },
      { x: clampX(cx + rRingOuter + pw * 0.42), y: clampY(cy - rRingOuter * 0.62) },
    ];

    const isFree = (px, py) => {
      const x0 = px - pw * 0.5, y0 = py - ph * 0.5;
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        if (x0 < b.x + b.w + 6 && x0 + pw + 6 > b.x && y0 < b.y + b.h + 6 && y0 + ph + 6 > b.y) return false;
      }
      return true;
    };

    let chosen = cands[0];
    for (let i = 0; i < cands.length; i++) {
      if (isFree(cands[i].x, cands[i].y)) { chosen = cands[i]; break; }
    }

    // Connect leader line cleanly from pill edge to the nearest Carrier Spider arm midpoint
    let bestAnchor = armAnchors[0] || { x: cx - rCarrier * 0.7, y: cy - rCarrier * 0.7 };
    let bestD = Infinity;
    for (let i = 0; i < armAnchors.length; i++) {
      const d = Math.hypot(armAnchors[i].x - chosen.x, armAnchors[i].y - chosen.y);
      if (d < bestD) { bestD = d; bestAnchor = armAnchors[i]; }
    }

    const dx = chosen.x - bestAnchor.x;
    const dy = chosen.y - bestAnchor.y;
    const tx = Math.abs(dx) > 0.01 ? (pw * 0.5) / Math.abs(dx) : Infinity;
    const ty = Math.abs(dy) > 0.01 ? (ph * 0.5) / Math.abs(dy) : Infinity;
    const tClip = Math.min(1, Math.min(tx, ty));
    const ex = chosen.x - dx * tClip;
    const ey = chosen.y - dy * tClip;

    ctx.strokeStyle = COL_STROKE;
    ctx.globalAlpha = 0.8;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(bestAnchor.x, bestAnchor.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = COL_STROKE;
    ctx.beginPath();
    ctx.arc(bestAnchor.x, bestAnchor.y, 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = COL_PILL_BG;
    ctx.strokeStyle = COL_STROKE;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.rect(chosen.x - pw * 0.5, chosen.y - ph * 0.5, pw, ph);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = COL_STROKE;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, chosen.x, chosen.y + 0.5);
    ctx.restore();
  }

  gear.render2D = function (part) {
    // Skip separate schematic diagrams like Equal Pitch Condition (which draws its own planetary diagram)
    if (part && (part.id === 'equalPitch' || part.id === 'orbitingGearTurns')) {
      return origRender2D(part);
    }

    const ctx = typeof ctx2d !== 'undefined' ? ctx2d : (typeof window !== 'undefined' && document.getElementById('canvas2d') ? document.getElementById('canvas2d').getContext('2d') : null);
    if (!ctx) return origRender2D(part);

    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
    let mat = [1, 0, 0, 1, 0, 0];
    const matStack = [];
    const arcs = [];
    const texts = [];
    const boxes = [];

    const origSave = ctx.save;
    const origRestore = ctx.restore;
    const origSetTransform = ctx.setTransform;
    const origTransform = ctx.transform;
    const origTranslate = ctx.translate;
    const origRotate = ctx.rotate;
    const origScale = ctx.scale;
    const origArc = ctx.arc;
    const origFillText = ctx.fillText;

    ctx.save = function () { matStack.push(mat.slice()); return origSave.apply(this, arguments); };
    ctx.restore = function () { if (matStack.length) mat = matStack.pop(); return origRestore.apply(this, arguments); };
    ctx.setTransform = function (a, b, c, d, e, f) {
      if (typeof a === 'number') {
        if (b === 0 && c === 0 && e === 0 && f === 0 && Math.abs(a - d) < 1e-3) {
          mat = [1, 0, 0, 1, 0, 0];
        } else {
          mat = [a / dpr, b / dpr, c / dpr, d / dpr, e / dpr, f / dpr];
        }
      }
      return origSetTransform.apply(this, arguments);
    };
    ctx.transform = function (a, b, c, d, e, f) {
      mat = mulMat(mat, a, b, c, d, e, f);
      return origTransform.apply(this, arguments);
    };
    ctx.translate = function (x, y) { mat = mulMat(mat, 1, 0, 0, 1, x, y); return origTranslate.apply(this, arguments); };
    ctx.rotate = function (ang) {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      mat = mulMat(mat, ca, sa, -sa, ca, 0, 0);
      return origRotate.apply(this, arguments);
    };
    ctx.scale = function (sx, sy) { mat = mulMat(mat, sx, 0, 0, sy, 0, 0); return origScale.apply(this, arguments); };
    ctx.arc = function (x, y, r, sa, ea) {
      if (Math.abs(ea - sa) >= Math.PI * 1.95 && r > 2) {
        const sc = Math.hypot(mat[0], mat[1]) || 1;
        const pt = applyMat(mat, x, y);
        arcs.push({ x: pt[0], y: pt[1], r: r * sc });
      }
      return origArc.apply(this, arguments);
    };
    ctx.fillText = function (txt, x, y) {
      const str = String(txt || '');
      texts.push(str);
      const pt = applyMat(mat, x, y);
      const tw = (typeof ctx.measureText === 'function' ? ctx.measureText(str).width : str.length * 6.5) + 16;
      boxes.push({ x: pt[0] - tw * 0.5, y: pt[1] - 12, w: tw, h: 24 });
      return origFillText.apply(this, arguments);
    };

    let ret;
    try {
      ret = origRender2D(part);
    } finally {
      ctx.save = origSave;
      ctx.restore = origRestore;
      ctx.setTransform = origSetTransform;
      ctx.transform = origTransform;
      ctx.translate = origTranslate;
      ctx.rotate = origRotate;
      ctx.scale = origScale;
      ctx.arc = origArc;
      ctx.fillText = origFillText;
    }

    // Identify outer ring circle, central sun bore, and the 3..5 orbiting planet centers
    if (arcs.length >= 4) {
      let outer = arcs[0];
      for (let i = 1; i < arcs.length; i++) {
        if (arcs[i].r > outer.r) outer = arcs[i];
      }
      const cx = outer.x;
      const cy = outer.y;
      const rRingOuter = outer.r;

      if (rRingOuter > 40) {
        let rSunBore = rRingOuter * 0.12;
        let minCenterR = Infinity;
        const offCenter = [];
        for (let i = 0; i < arcs.length; i++) {
          const a = arcs[i];
          const d = Math.hypot(a.x - cx, a.y - cy);
          if (d < 2.5) {
            if (a.r >= 6 && a.r < rRingOuter * 0.28 && a.r < minCenterR) {
              minCenterR = a.r;
              rSunBore = a.r;
            }
          } else if (d > rRingOuter * 0.25 && d < rRingOuter * 0.85 && a.r >= 3 && a.r < rRingOuter * 0.35) {
            offCenter.push({ x: a.x, y: a.y, r: a.r, d });
          }
        }

        // Deduplicate concentric planet circles (pin circle, pitch circle, root circle) into unique planet centers
        const uniquePins = [];
        for (let i = 0; i < offCenter.length; i++) {
          const c = offCenter[i];
          const existing = uniquePins.find((u) => Math.hypot(u.x - c.x, u.y - c.y) < 4);
          if (existing) {
            if (c.r < existing.r) existing.r = c.r;
          } else {
            uniquePins.push({ x: c.x, y: c.y, r: c.r, d: c.d });
          }
        }

        // Group unique pins sharing the same orbital radius rCarrier (within 3px) and keep the 3..5 planet set
        let bestGroup = [];
        for (let i = 0; i < uniquePins.length; i++) {
          const grp = uniquePins.filter((u) => Math.abs(u.d - uniquePins[i].d) < 3.5);
          if (grp.length >= 3 && grp.length <= 6 && grp.length > bestGroup.length) {
            bestGroup = grp;
          }
        }

        if (bestGroup.length >= 3 && bestGroup.length <= 6) {
          const rCarrier = bestGroup.reduce((s, p) => s + p.d, 0) / bestGroup.length;
          const w = typeof viewW === 'number' ? viewW : 800;
          const h = typeof viewH === 'number' ? viewH : 500;
          drawCarrierSpiderAndPill(ctx, w, h, {
            cx,
            cy,
            rRingOuter,
            rCarrier,
            rSunBore,
            planets: bestGroup,
          }, texts, boxes);
        }
      }
    }

    return ret;
  };
})();
// === PLANETARY_CARRIER_CLARITY_END ===

// === PLANETARY_EPICYCLIC_TERMS_START ===
(function () {
  'use strict';
  if (!window.GEAR_REGISTRY) return;
  const gear = window.GEAR_REGISTRY.get('planetary');
  if (!gear || gear.__epicyclicTermsWrapped) return;
  gear.__epicyclicTermsWrapped = true;

  function mapDelegatePart(part) {
    if (!part) return part;
    if (part.id === 'annularWheel') {
      return gear.parts.find((p) => p.id === 'ringGear') || part;
    }
    if (part.id === 'epicyclicTrain') {
      return null;
    }
    return part;
  }

  if (typeof gear.render2D === 'function') {
    const prev2D = gear.render2D.bind(gear);
    gear.render2D = function (part) {
      return prev2D(mapDelegatePart(part));
    };
  }

  if (typeof gear.render3D === 'function') {
    const prev3D = gear.render3D.bind(gear);
    gear.render3D = function (part) {
      return prev3D(mapDelegatePart(part));
    };
  }
})();
// === PLANETARY_EPICYCLIC_TERMS_END ===
