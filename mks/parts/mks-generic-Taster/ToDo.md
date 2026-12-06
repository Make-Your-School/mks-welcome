# ToDo

## Clean up images (copyright / own-work-only policy)

Our library should only contain our own work. Please check and clean up the
images in this part.

- [ ] **`taster2jpg.jpg` / `taster2jpg.avif`** (used in `readme.md`, line 33)
  - Origin unclear. It looks like it may not be a self-made image.
  - First added in commit `99e84c7` ("Checked and updated", 2026-02-17).
    The file has no EXIF data (no camera or author info), so nothing in the
    file shows where it comes from.
  - Find out who made it and where it comes from.
  - If it is from the internet or its origin can't be confirmed: remove it
    (including the `.avif`) and replace it with a self-made photo.
  - Removing it from the current files is not enough if it must also leave the
    git history. Decide if that is needed.
- [ ] Check the other images in this folder in the same way:
  - `taster-nah2.jpg` / `.avif`
  - `59_taster_knopf.png` / `.avif`
  - `diagram.png` / `.avif` (Fritzing breadboard rendering: check the Fritzing
    license/attribution; the "fritzing" mark is visible in the image)
  - `button-diagram.png` / `.avif` (photo + schematic, now split, see below)
  - `button-pins.avif` (photo of a button with arrows, cropped from
    `button-diagram.png`: same question about the photo's origin)
- [ ] Remove the unused `button-diagram.avif` and, once the photo question is
  settled, `button-diagram.png`.
- [ ] Add a short note about the origin and license of each remaining image
  (for example in this readme or a separate `IMAGES.md`).

## Fix the text about the "needed resistor" (technically wrong)

Section "Eigentlich braucht es einen Widerstand" at the end of `readme.md`
(about line 61), and the sentence at line 31 ("... brauchen ein paar Kabel und
einen Widerstand ...").

What is wrong:

- [ ] **"Short circuit / the Arduino can be damaged without a resistor"** is not
  correct. A digital pin set as `INPUT` has a very high impedance and draws
  almost no current, so a button between the pin and GND (or 5V) does not
  short-circuit anything. (A short circuit is only a risk if the pin is
  configured as `OUTPUT` and the button then connects it to the opposite
  level.)
- [ ] **"The resistor slows down the current"** is the wrong picture. The real
  reason for the resistor is a **defined logic level**: without it, an open
  input is "floating" and reads random HIGH/LOW values (picks up noise).
  A **pull-up** (to 5V) or **pull-down** (to GND) resistor gives the pin a
  fixed level while the button is not pressed.
- [ ] **"With `INPUT_PULLUP` a resistor is put in between and the Arduino is
  protected"** is wrong in the same way. `INPUT_PULLUP` turns on the internal
  pull-up resistor (roughly 20 to 50 kΩ), which keeps the pin HIGH while the
  button is open. It is not a protection.
- [ ] Explain that with `INPUT_PULLUP` the logic is **inverted**: the pin reads
  `LOW` when the button is pressed and `HIGH` when it is not. This is the
  usual stumbling point for beginners.
- [ ] Line 31 should say that no external resistor is needed if the internal
  pull-up is used (as in the wiring diagram, which has no resistor).
- [ ] Check that the examples in `examples/` use `INPUT_PULLUP` and that their
  comments and the readme text agree.
- [ ] Optional: show the external variant (10 kΩ pull-down) as a second
  wiring, for the case where `INPUT_PULLUP` is not available.

Note: `schaltdiagramm.svg` is a redraw of the schematic and is our own work.
