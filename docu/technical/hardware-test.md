# Testing examples with the hardware

Procedure and pitfalls when testing the examples (see the
[example conventions](../beispiele.md), in German). Which examples are still
missing is in `ToDo.md` (section *Test examples with the hardware*) and in the
issue *Examples: missing or untested*.

## Procedure

One example at a time:

1. Upload the sketch to the board and check that it does what its `readme.md`
   says.
2. If everything works: remove the line `> **Hinweis:** ... noch nicht ...
   getestet` from the example's `readme.md` and tick the entry in `ToDo.md`.
3. Commit in the part repo first, then the new submodule pointer in the
   `mks-welcome` repo.
   Push both with `git push --recurse-submodules=on-demand` (see
   [dev.md](./dev.md#push-a-submodule-pointer-together-with-the-part)).

## Uploading

- Check that the port is free first: `fuser -v /dev/ttyACM0`. The serial monitor
  of the Arduino IDE and `minicom` keep the port open and block uploads. In the
  Arduino IDE, the Serial Plotter does not release the port after *Stop*.
- The `ttyACM` numbers change when a board is replugged. Stable names with the
  serial number are in `/dev/serial/by-id/`.
- UNO R4 WiFi:

```bash
arduino-cli compile --upload --export-binaries=false \
    --fqbn arduino:renesas_uno:unor4wifi -p /dev/ttyACM0 <sketch folder>
```

- UNO R3 and compatible boards (e.g. Seeeduino v4): `--fqbn arduino:avr:uno`.
- `--export-binaries=false` is needed if the `arduino-cli` config has
  `always_export_binaries: true`.
- Did the upload work? Add `-v` and look for `bytes of flash written`. Without
  `-v` the output ends after the compile summary.

## Reading the serial output

- Set the port speed first (`115200`), otherwise the output is garbage.
- Opening the port resets an AVR board (UNO R3): the sketch starts again from the
  beginning.
- The output can also be read from a script with Python and `pyserial`.

## Quirks

- Bluetooth module: it only understands AT commands that arrive in one piece.
  The `config` sketch therefore collects the characters and sends them at Enter
  or after 1.5 s without input. The module only answers while it is not
  connected.
- Bluetooth and a smartphone: the phone's settings only pair the module. The
  data connection is opened by the app (e.g. DroidPad).
- Test tags for the RFID reader: `examples/dev/test-tags.md` in the part repo.
