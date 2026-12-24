# Room 01 · Floating ceiling

Open Walkthrough.html and choose Full ceiling or Edge section. The Wall wash slider controls the magnetic lights and Curtain controls the pelmet. Gallery.html includes 16 angles plus a detail.

The model assumes an original slab 102 inches above floor and finished underside at 96 inches. The panel ends 2½ inches from the walls at the narrowest straight section. The bevel widens toward the underside and the curtain recess includes an extra 5 inches for fabric. Full-height cabinetry interrupts the light run. Lighting is simulated. Verify the actual rail, mounting, pipe position and required clearances before fabrication.

Material maps from Poly Haven include oak_veneer_01, rough_linen, white_plaster_02 and beige_wall_001.

Run node build.cjs for the standalone room and node tour.cjs for the film. After geometry edits run node export.cjs and bake.cpp to update ao.bin before packaging. Render with bash views.sh {0..16} and bash sheets.sh.
