# Room 01 · Floating nightstand and sliding wardrobe

The 54-inch wardrobe reaches the desk wall. The 76-inch floating desktop and overhead unit stop 2 inches short of the outer pull. The far end remains partly obstructed. Check hardware and clearances before fabrication. The 12.5 × 20 inch oak drawer unit sits at 23.8 inches above the floor.

Open [Walkthrough.html](Walkthrough.html) locally in a WebGL 2 browser. The file contains all assets. The model assumes an 8 ft finished ceiling. Lighting and reflections approximate an evening scene. The TV uses a fixed room reflection capture.

Drag to look around. Walk with WASD, the arrow keys or the circular control. Scroll to zoom. Keys 1–9 select camera positions. Walking from a seated view moves you to the adjacent aisle. H hides the controls. Lighting adjusts the room, curtains, desk and bedside lamp separately.

## Materials

Poly Haven CC0 colour and normal maps include [oak](https://polyhaven.com/a/oak_veneer_01), [linen](https://polyhaven.com/a/rough_linen), [white plaster](https://polyhaven.com/a/white_plaster_02) and [beige wall](https://polyhaven.com/a/beige_wall_001). The artwork and monitor use the earlier V5 room image.

## Rebuild

Run from this directory with the project's studio dependencies installed. Only the last command is needed for shader or interface edits.

```sh
clang++ -std=c++17 -O3 -ffast-math bake.cpp -o /tmp/oakbake
node export.cjs
/tmp/oakbake 96 </tmp/roomgeo.bin >ao.bin
node build.cjs
```
