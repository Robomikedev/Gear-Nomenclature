# Gear Nomenclature

This project is a study guide that helps you learn gear terms and solve gear problems.
I made this guide for the Mechanical Engineering Board Exam in February 2027.
I have to see where the right triangles are (lol).
This app shows every force triangle and pitch triangle in 2D and 3D.

I made this project with Gemini Neon.
It is a tool, okay?!?!

## What Is Inside

* **Spur Gear:** Shows tooth profiles, pitch circles, involute curves, backlash, contact ratio, and 2D and 3D force triangles.
* **Helical Gear:** Shows unwrapped pitch triangles, helix angles, normal and transverse pitches, overlap ratio, and the 3D force prism.
* **Worm Gear:** Shows lead angle triangles, axial and normal pressure angles, throat sections, self-locking limits, and 3D forces.
* **Planetary Gear:** Shows coaxial tooth rules, Willis velocity profiles, reduction modes, torque balance, and a 3D assembly.
* **Bevel Gear:** Shows pitch cone angles, cone distances, Tredgold back-cone virtual teeth, tooth taper, Lewis bending factor, 3D force components, and a 3D intersecting pair.
* **Formula Tables:** Lists core and full equations for both 20?/25? and 14.5? standards.

## How to Use

1. Open `index.html` in a web browser. You do not need a server or a build step.
2. Select a gear type at the top of the screen.
3. Select a term from the list on the right, or type a word in the search box.
4. Drag the 3D view to rotate the model. Move the sliders to change angles and tooth counts.

## Project Files

* `index.html`: Main page layout.
* `styles.css`: Visual theme and responsive layout.
* `js/app.js`: Navigation, animation loop, and formula panel.
* `js/state.js`: Shared state and camera presets.
* `js/gear_registry.js`: Gear module registry.
* `js/gears/`: Geometry, formulas, and 2D/3D renderers for Spur, Helical, Worm, Planetary, and Bevel gears.