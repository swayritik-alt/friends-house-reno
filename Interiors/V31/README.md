# Room 1 · V31 entrance wall

Open Walkthrough.html in a WebGL 2 browser. Drag to look, scroll to zoom, use WASD, arrows or the pad to move, and H to hide the interface. The side door preset gathers the curtain and shows the 54° opening. Walking restores the closed curtain. Gallery.html links to the twelve full-resolution images.

The model uses inches and an assumed 96-inch ceiling. The passage and space behind the side door are illustrative. The 150-inch span comprises a 42-inch opening and 108-inch wall, split into a 54-inch sliding wardrobe by the entrance and a 54-inch desk return at the bed wall. The former TV wall is clear. Confirm all finished clearances on site.

Textures from Poly Haven include oak_veneer_01, rough_linen, white_plaster_02 and beige_wall_001. Art and monitor graphics use V5/Room.png.

Run node build.cjs for the standalone room and node tour.cjs for the film. Geometry changes require node export.cjs and a new bake with bake.cpp before packaging. Render the twelve views with bash views.sh {0..11} and create the gallery with bash sheets.sh.
