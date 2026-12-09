# Handoff: continue the example cleanup (issue #15 and follow-ups)

Written 2026-12-08, updated 2026-12-09 after the Bluetooth, DFR0534 and part
readme work.

## Read first

- `CLAUDE.md`: commit locally, do not push or offer to push, no Claude
  attribution (also in the part submodules).
- Global rule: plain `git commit` only. If GPG signing times out, wait.
- `docu/beispiele.md`: the conventions (including the Serial Plotter format).
  `docu/technical/hardware-test.md`: how to test an example with the hardware.
  `docu/technical/schematics.md` for SVGs.
- `ToDo.md`, section "Test examples with the hardware".

## State

- Everything is committed. Only this file is untracked.
- `mks-welcome` is 11 commits ahead of `origin/main`. 11 part repos are ahead
  too (keypad, UNO R3, UNO R4 WiFi, DFR0534, heart rate sensor, I2C motor
  driver, IR emitter, Bluetooth, FSR, linear servo, stepper motor). The user
  decides when to push. Part repos have to be pushed no later than
  `mks-welcome`.
- `yarn check:examples`: 16 missing, 53 marked untested.
- `yarn check:compile`: 95 sketches, 0 failed. Here:
  `ARDUINO_CLI=/home/stefan/mydata/tools/arduino/arduino-cli/bin/arduino-cli`.
- The CI keeps the issue #74 "Examples: missing or untested" up to date.

## The conversion is finished

All sketches with the old `setup()` are converted, including Bluetooth (all
five), DFR0534, keypad, UNO R3 and the heart rate sensor. The other sketches
without the usual `setup()` are placeholders or only point to another part (DC
motors, pump).

## Done in the last session

- Keypad, UNO R3 `minimal`, heart rate sensor `minimal` (rewritten, it was OLED
  code; new readme). Heart rate and keypad are compile-checked only.
- Micro linear servo: `Servo_Kalibrieren` and `pulsMin` / `pulsMax` (544 / 2400
  as placeholders) in all examples. Not tested, the part is not at hand.
- IR emitter readme links the light barrier example.
- FSR: wiring and `schaltplan.svg` in the part readme, the example refers to it.
- `embedded_example_file` of motor driver, stepper motor, UNO R4 WiFi points to
  an existing example now.
- Part header: `MKS_Part_Details.vue` falls back to `manufacture` when
  `repo_manufacture` is missing (38 readmes).
- DFR0534: wiring table fixed; the sketch plays `/01BELL*MP3`, `/02DOOR*WAV`,
  `/03*MP3` (tested on UNO R3 and R4).
- Bluetooth: all five examples tested. The module only accepts AT commands that
  arrive in one burst, so `config` collects the typed text and sends it at Enter
  or after 1.5 s without typing (works in the Arduino IDE and minicom).
  DroidPad works from inside the app (the phone's Bluetooth settings only pair).
- `tools/temp/irlib2-libraries/` deleted.

## Tested with the hardware

On the UNO R4 WiFi: LCD (2), rotary angle, light, loudness, button (3), tilt
switch, ultrasonic, DHT11, Grove servo (4, including `Servo_Kalibrieren`), RFID
(4), all UNO R4 examples (LED matrix, touch, RTC, Connect), SerialMonitor topic,
DFR0534. PIR was marked as working by the user.

On two UNO R3 type boards (genuine Uno and Seeeduino v4): DFR0534, Bluetooth.

The user has no Grove touch sensor and no piezo vibration sensor at hand.

Still to review by the user: the conversion batches 2 and 4-8 (batch 3: only the
IR parts were reviewed), and the RFID and UNO R4 conversions (tested, but the
code was not reviewed).

## How the hardware testing went

See `docu/technical/hardware-test.md` (procedure, upload commands, serial port tips). Notes
that are only about this setup:

- Boards: two UNO R4 WiFi, serial `9C139EED7504` (without shield) and
  `D0CF130D6A74` (with the Grove Base Shield); a genuine Uno (`0043_4423...`)
  and a Seeeduino v4 (`55838343...`).
- The user uses `minicom` and the Arduino IDE serial monitor, both block uploads
  while open.
- Do not use `pkill -f` with a pattern that also appears in the shell command:
  it kills the shell.
- Use small separate commands without deletions. The user rejected a long chain
  with `rm -rf`.

## Per converted example

1. Rewrite the sketch. Keep license and author credits. Keep line endings
   (many files use CRLF).
2. Update the example readme (output, library names, setting names).
3. Add the note below the title:
   `> **Hinweis:** dieses Beispiel wurde noch nicht mit ... getestet.`
4. Add a line to `ToDo.md`.
5. `yarn check:compile`. Format check: clang-format with
   `{BasedOnStyle: LLVM, IndentWidth: 4, ColumnLimit: 100, SortIncludes: false, ReflowComments: false, AllowShortFunctionsOnASingleLine: None}`
6. Commit in the part repo first, then the submodule pointer in `mks-welcome`.

## Open points (ask before doing)

- Grove LCD on the UNO R4 needs extra pull-ups (confirmed with an Adafruit level
  shifter, wiring note in the part readme). Resistor variant untested.
- Part readme of the Bluetooth module: the screenshot still shows "No line
  ending" (no longer required).
- Open hardware tests are listed in `ToDo.md`: GPS, flex sensor, temperature
  sensor, air quality sensor, linear servo, keypad, heart rate sensor, LCD
  pull-ups, light barrier, and more.

## Issues the user can close

- #46, #51, #53: tested.
- #49 (DFR0534) and #52 (Bluetooth): tested now.
- #48 mini fan: part is `deprecated`. #11 is replaced by #74.
- #52 and #49 are also covered by #74.
- #55: after the light barrier (`Grove_Infrared_Receiver_Lichtschranke`, RC5
  codes with `IRremote`) was tested.

## Preferences seen in this work

- Pupils (e.g. 8th grade) often struggle with English.
- Assume the newest library versions, no notes about old ones.
- Only tested code belongs in examples; exceptions are marked.
