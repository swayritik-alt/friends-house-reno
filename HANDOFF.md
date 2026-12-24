# House renovation: handoff

State as of 24 December 2026. Start here, then read [handoff/conversation.md](handoff/conversation.md) for the exact requests behind every change.

## Where things stand

| Area | Status |
|---|---|
| Full floor 2D plan | Approved (review draft 01), [Floor 2D/Floor-plan.png](Floor%202D/Floor-plan.png) |
| Room 1 (owner's bedroom, work and gaming) | Most developed. Latest is **V33**: floating bevelled ceiling with wall wash. Built and delivered, **not yet signed off** |
| Room 2 (sister's bedroom) | Concept only (V1, V2). Needs a queen bed, vanity, wardrobe, spacious feel |
| Kitchen (this floor) | Concept only (V1, V2). L-shaped, on the bathroom wall |
| Bathroom | Concept only. 2 ft vanity on the right on entry, then concealed-cistern WC in the corner, then shower |
| Stairs and passage | Concept only. Chandelier over the stairs |
| Studio rental room (separate space) | V04 3D model, three ceilings, five kitchen colours, phone comparison page |

## Latest Room 1 design (V33)

Open [walkthrough](Interiors/V33/Walkthrough.html), [17 views](Interiors/V33/Gallery.html) or [video](Interiors/V33/Room-1.mp4). Notes: [Interiors/V33/README.md](Interiors/V33/README.md).

- **Bed:** 54 × 75 in double, by the window.
- **Desk:** L-shaped, dual monitors beside the bed, black lamp, lit oak shelves with smoked-glass upper cabinet.
- **Wardrobe:** 54 in sliding, beside the entrance. The 9 ft wall is split equally between wardrobe and desk return.
- **TV:** removed (from V28). The former TV wall is clear.
- **Curtain:** continuous across the side door and window, in a lit pelmet.
- **Ceiling:** one flat panel dropped 6 in (slab 102 in, underside 96 in), bevelled rounded edge, about 2.5 in gap to the walls that shows the original ceiling. Concealed magnetic tracks in the gap wash light **down the walls**, not up onto the ceiling. A 4 in pipe must be hidden inside the drop.

## Design preferences to keep

- Warm white light everywhere; enough of it, no dull corners.
- Matte black lamps and lighting hardware. No gold or brass.
- Natural oak, warm ivory, olive green. Room 2: oak, ivory, dusty rose.
- One theme across the floor. Rooms should feel airy and uncluttered.
- No glare on screens or into the eyes from the bed.
- For layout changes, show a top-view PNG and get sign-off **before** building 3D.

[Interiors/Floor-lighting-brief.md](Interiors/Floor-lighting-brief.md) records the warm and black preference. Its Room 1 bullet (V17 lighting, TV backlight) is **out of date**; V33 replaces it.

## Measurements

| Item | Value |
|---|---|
| Floor | 12 ft wide, about 36.3 ft long |
| Room 1 | 12 × 10.3 ft |
| Bathroom | 8.5 × 5 ft |
| Kitchen | about 8.5 × 4.5 ft |
| Stairs | about 8.5 × 5 ft |
| Room 2 | 12 × 11.5 ft |
| Passage | about 3.5 ft |

The source is a hand sketch and site photos. Verify on site before fabrication.

## Open questions

1. **Room 1 span does not add up.** V31 onwards uses a 9 ft wall plus a 42 in entrance, 12.5 ft in total, but the plan says the room is 12 × 10.3 ft. The user chose to keep 12.5 ft for the study. Measure on site.
2. Does "10.3 ft" mean 10 ft 3 in or 10.3 decimal feet?
3. Real ceiling height, lowest point of the pipe, and magnetic track profile depth.
4. Is the 4.5 ft mark between kitchen and stairs a window, slab or opening?
5. Stair direction, and the size of the Room 1 and Room 2 windows.
6. Wardrobe, door swing (54°) and entrance clearances.

## Version history (`Interiors/`)

| Version | What it was |
|---|---|
| root, V2 | Warm Contemporary, then Modern organic luxury for the whole floor |
| V3–V5 | Pinterest-inspired L desk; window kept clear; painting and pelmet |
| V6–V9 | Furniture plan and first false ceilings with fan |
| V10–V11 | Ceiling options and wave variations |
| V12–V17 | Lighting studies; warm and black chosen; fan and pendant dropped |
| V18 | Storage bench layout (rejected, too congested) |
| V19 | Restored layout, V17 option 01 lighting |
| V20 | Bed moved to wardrobe wall (rejected) |
| V21 | Realistic 3D walkthrough |
| V22–V25 | Desk and wardrobe swapped, straight desk, joined shelves |
| V26–V27 | Corner options; bedside table |
| V28–V30 | TV removed, L desk back; V29 plan approved, V30 in 3D |
| V31 | Wardrobe moved beside the entrance |
| V32 | Concealed magnetic tracks (ceiling shape was wrong) |
| V33 | Bevelled floating ceiling with wall wash (latest) |

## Folder map

| Path | Contents |
|---|---|
| `Floor 2D/` | Floor plan and its script |
| `Interiors/` | Full-floor interiors and Room 1 versions |
| `Kitchen/`, `kitchen-mobile/` | Studio room kitchen colour renders, prompts and phone comparison page |
| `V04/`, `studio/`, `Studio.html`, `*.usdz` | Studio room 3D model (11 ft 6 in × 16 ft 6 in) |
| `handoff/references/` | Images attached in the Codex chat |
| `handoff/generated/` | Images Codex generated in that chat |
| `handoff/kitchen-mobile-history.bundle` | Git history of `kitchen-mobile/` (`git clone` it to view) |

## Working on another laptop

```bash
git clone <this repo URL> "house reno"
```

To view designs, just open the `.html`, `.png` and `.mp4` files.

To rebuild the 3D (Node.js needed):

```bash
cd "house reno/studio"
```

```bash
npm ci
```

```bash
cd ../Interiors/V33 && node build.cjs
```

`tour.cjs`, the `.sh` render scripts and `V04/render.sh` are macOS-only: they expect Google Chrome, ffmpeg at `/opt/homebrew/bin/ffmpeg`, `sips` or `usdrecord`. After geometry changes follow the rebuild steps in the version's README.

## Not in this repo

- The [Freeform board](https://www.icloud.com/freeform/081g2UZBS-DN_IZoGWbj5Gf-g) with the sketch and site photos (lives in iCloud; export it if the photos are needed).
- The [Pinterest reference video](https://pin.it/5PSmcchDS).
- Sessions for the earlier studio room and kitchen work were not found on the source Mac; their files are here.
- `kitchen-mobile/make` steps in `Kitchen/Angles/export.sh` refer to site photos in a temporary folder; the copies used are in `kitchen-mobile/dist/*/before.jpg`.
- The raw Codex session file (about 300 MB) stays on the source Mac.
- `node_modules/` (restore with `npm ci`).
