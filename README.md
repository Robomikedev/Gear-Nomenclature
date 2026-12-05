#Gear Nomenclature

Welcome to Gear Nomenclature, an interactive visual guide built to make mechanical gear geometry, formulas, and tooth failures much easier to understand. Instead of flipping back and forth between static textbook pages, you can inspect live 2D cross-sections, orbit full 3D gear assemblies, and see how every dimension and force actually behaves in motion.

Everything runs right in your browser with plain HTML, CSS, and JavaScript. There are no build tools, no external frameworks, and no internet connection required once you install it.


#What You Can Explore

##Spur Gear
Explore involute tooth profiles, pitch circles, pressure angles, tooth forces, and full meshing motion. Switch to 3D mode to inspect a rotating 14-tooth and 22-tooth pair in assembled or exploded layouts, or open the Gear Failures section to examine pitting, scoring and scuffing, abrasive wear, bending fatigue, and plastic deformation. Each failure view lets you step through early, moderate, and severe stages alongside a live engineering cross-section inset.

##Helical Gear
Compare transverse and normal pitch planes, adjust the helix angle live from 15 to 40 degrees, and inspect how opposite-hand gears mesh smoothly across the face width while generating axial thrust. Both 2D diagrams and a moving 3D right-hand and left-hand pair are included.

##Worm Gear
See how a rotating worm screw drives a single-enveloping worm wheel across 90-degree non-intersecting shafts. Switch between single-start and double-start threads, inspect the concave throat geometry, and study lead angle, rubbing velocity, and self-locking efficiency.

##Planetary Gear
Experiment with a coaxial sun, planet, carrier, and ring gearset. Change the fixed member to see speed reduction, overdrive, reverse, and direct drive in action, adjust the number of planets, and follow the step-by-step animated orbiting examples.

##Bevel Gear
Inspect straight bevel gears mounted on intersecting shafts that meet at a common cone apex. Start in the clean 2D axial cross-section or switch to the animated 3D solid view, change the shaft angle between 60, 90, and 110 degrees, and toggle between solid, faded, and section views.


#Key Features

Interactive 2D and 3D views let you switch perspectives freely, and your active view mode stays saved when switching gears or refreshing the page.

Smooth zoom, pan, and drag-to-orbit controls work with mouse, trackpad, and touch gestures across desktop monitors, tablets, and phones.

A clean formula panel sits beside every diagram, breaking down each equation variable by variable with direct links to related concepts.

A searchable formula table lets you browse core exam equations or the full nomenclature catalog, and you can print crisp A4 reference sheets straight from your browser.

Charcoal dark mode and light mode share the same clean, flat visual style so diagrams stay sharp and comfortable during long study sessions.

Offline support comes built in through a service worker and web manifest, so you can install the app on your phone, tablet, or computer and study anywhere without a connection.


#Getting Started

To run the app locally, download or clone the folder and open index.html in any modern browser. If you want to test offline installation or service worker caching on your computer, serve the project folder through a local web server and open it on localhost.


#Project Layout

index.html holds the main application layout and formula modal.
styles.css contains the responsive multi-device styling, dark mode palette, and A4 print layout.
manifest.webmanifest and sw.js power offline caching and app installation.
js/app.js manages navigation, view persistence, zoom and pan, playback controls, and the toolbar UI.
js/state.js stores shared canvas and animation state.
js/gear_registry.js provides shared 2D technical drawing utilities and the gear registry.
js/theme.js handles light mode and charcoal dark mode for both the interface and canvas diagrams.
js/print_sheets.js builds the printable A4 formula sheets.
js/pwa.js handles install prompts and offline status.
js/version.js tracks the current app version.
js/gears contains the five self-contained gear modules for spur.js, helical.js, worm.js, planetary.js, and bevel.js.
icons contains the app icons for desktop, Android, and iOS home screens.


#Built for Learning

This project was created as a free, open, and distraction-free companion for mechanical engineering students, reviewees, and curious builders. Feel free to explore, customize, or share it with anyone studying machine design.
