# ToDo

## Make licenses of third-party content clearly visible for contributors

Contributors add images, screenshots, icons, texts and code. Today nothing tells
them what they are allowed to add, or how to credit it.

### Current state (checked 2026-12-08)

- `LICENSE` in this repo: CC BY-NC-SA 4.0.
- `LICENSE` in the part repos under `public/mks/parts/`: MIT (all 77 start with
  the MIT text).
- `README.md`, `docu/*.md` and `public/about.md` do not mention licenses.

### 1. Decide (needed before writing the notice)

- [ ] Which license applies to what? Text, images and code; this repo and the
      part repos. The CC BY-NC-SA / MIT difference should be intended and
      explained, or fixed.
- [ ] Which licenses do we accept for third-party content? Suggestion:
    - fine: own work, CC0 / public domain, CC BY
    - check first: CC BY-SA, GPL / AGPL, manufacturer images, screenshots of
      software
    - not allowed: anything without a stated license ("found on the web")
- [ ] How do we credit? Suggestion: one line below the image with author,
      source link and license.
- [ ] Rule for logos and trademarks (Arduino, Seeed Studio, Raspberry Pi, ...).

### 2. Write a very prominent notice

- [ ] `README.md`: short section near the top, linking to the details.
- [ ] `docu/contributions.md`: full rules with examples.
- [ ] `docu/neues_bauteil_hinzufuegen.md` and `docu/neues_thema_hinzufuegen.md`: link
      to the rules.
- [ ] `mks-BauteilTemplate` repo: same notice, so new parts get it.
- [ ] Existing part repos: add a link to the rules.
- [ ] Website: show the license on the About page and near the `edit source`
      links (parts, part subpages, topics).
- [ ] Pull request template with a checkbox "I am allowed to publish this
      content under the license of this repository".

Draft text (German, to be adjusted after the decisions above):

> [!IMPORTANT]
> **Bitte nur Inhalte hinzufügen, die du veröffentlichen darfst!**
> Bilder, Texte und Code aus dem Internet sind nicht automatisch frei.
> Verwende eigene Werke oder Inhalte mit passender Lizenz (z.B. CC0) und gib
> immer Quelle, Urheber\*in und Lizenz an.
> Wenn du unsicher bist: frage nach, bevor du etwas hochlädst.

### 3. Check existing content

- [ ] Images and texts in all part repos: origin and license known? Includes
      product photos and cover images.
- [ ] `public/mks/parts/mks-Raspberry_Pi-4B/readme.md`: pinout diagram credited
      to Raspberry Pi Ltd, no license named.
- [ ] Texts taken from manufacturer pages, wikis or Wikipedia.
- [ ] Example code and bundled libraries in the part repos: keep their original
      license headers.
- [ ] `public/mks/topics/`: Arduino IDE screenshots (`SerialMonitor/`,
      `ArduinoIDE/`). The IDE is AGPL-3.0.
- [ ] `public/mks/topics/Breadboard/breadboard.svg`: from openclipart (CC0),
      credited on the page. Nothing to do unless the credit rule changes.
- [ ] `public/mks/tags/`: SVG images. `led-lamp-green-on.svg` has no obvious
      license statement.
- [ ] Fonts in `src/css/fonts/`: license files included?

## Test examples with the hardware

Only tested code belongs in the examples (see `docu/beispiele.md`). The ones
below were only compiled (2026-12-08). After testing: tick the box and remove the
`Hinweis` line from the example's `readme.md`.

All paths are below `public/mks/parts/`.

`yarn check:examples` lists the examples marked as untested. Below are the notes
on what to look for.

### LCD with the UNO R4

- [ ] `mks-SeeedStudio-Grove_LCD_RGB_Backlight`: does the display work with two
      4.7 kΩ pull-ups (see the part readme)? Which module from the material case
      could be used instead? Do other I2C parts need pull-ups on the R4 too?

### Marked as untested in their readme

- [ ] `mks-SeeedStudio-Grove_GPS_v1.2` - `GPS-TinyGPSPlus` (new):
      position, date, time, map link. Also unplug the module: does the wiring
      hint appear?
- [x] `mks-SeeedStudio-Grove_Rotary_Angle_Sensor` - `minimal` (tested on the R4):
      LED brightness and printed angle follow the sensor.
- [ ] `mks-Adafruit-Membrane_3x4_matrix_keypad` - `Tastenfeld-minimal`,
      `Tastenfeld-pincode` (rewritten): wiring D8-D5 rows, D4-D2 columns, does
      every key print, does the PIN `1234` work?
- [ ] `mks-SeeedStudio-Grove_Ear-clip_Heart_Rate_Sensor` - `minimal` (new,
      with readme, OLED code removed): does the sensor give one pulse per
      beat on D2? Is the printed pulse plausible?
- [ ] `mks-generic-mico_linear_servo` - `Linearservomotor-Kalibrieren` (new, copied from the
      Grove servo) and `pulsMin` / `pulsMax` in the other three examples (start
      values 544 / 2400): find the real limits, does the servo hum at the ends?
- [ ] `mks-SpectraSymbol-Flex_Sensor_v1` - `minimal` (rewritten): wiring as in
      the schematic, do `wertGerade` / `wertGebogen` fit?
- [ ] `mks-SeeedStudio-Grove_Temperature_Sensor_V1.2` - `minimal` (rewritten):
      plausible temperature.
- [x] `mks-SeeedStudio-Grove_Serial_Bluetooth_v3.0` - `minimal`, `main_Taster` and
      `client_LED` (tested on two UNO R3 type boards: modules pair, LED follows
      the button)
- [ ] `mks-SeeedStudio-Grove_Air_Quality_Sensor_v1.3` - `minimal` (ported to the
      current library).
- [ ] `mks-SeeedStudio-Grove_Digital_Infrared_Temperature_Sensor` - `minimal`
      (ported to the current library, now AVR boards only).
- [x] `mks-Arduino-UNO_R4_WiFi` - `UNO_R4_WiFi-LEDMatrix_MYS` (tested)
- [x] `mks-Arduino-UNO_R4_WiFi` - `UNO_R4_WiFi-LEDMatrix_Text` (tested)
- [x] `mks-Arduino-UNO_R4_WiFi` - `LEDMatrix`, `Touch`, `RTC_Alarm` (tested)

### From the open check-issues (not changed in behaviour, apart from 115200)

- [x] #46 `mks-SeeedStudio-Grove_PIR_Motion_Sensor` - `minimal` (tested)
- [x] #49 `mks-DFRobot-DFR0534` - `minimal`
- [x] #51 `mks-SeeedStudio-Grove_125KHz_RFID_Reader_v1.0` - all four examples (tested on the R4)
- [x] #52 `mks-SeeedStudio-Grove_Serial_Bluetooth_v3.0` - all five examples tested (`client__DroidPad` with a phone: button toggles the LED, app shows the state)
- [x] #53 `mks-Arduino-UNO_R4_WiFi` - the four `UNO_R4_WiFi-Connect` examples and
      `UNO_R4_WiFi-RTC_NetworkTime` (tested)

### Converted to the conventions (names, output and `setup()` changed)

- [ ] `mks-SeeedStudio-Grove_GPS_v1.2` - `minimal`: raw data arrives.
- [ ] `mks-SeeedStudio-Grove_UV_Sensor` - `minimal`: now uses the formula from the
      text of the Seeed wiki (`UV index = 307 * volts / 200`). Compare outdoors
      with the UV index of the weather report.
- [ ] `mks-SeeedStudio-Grove_Dust_Sensor` - `minimal`: values every 30s.
- [ ] `mks-SeeedStudio-Grove_Electricity_Sensor` - `minimal`
- [ ] `mks-SeeedStudio-Grove_Magnetic_Switch` - `minimal`: LED and messages
      follow the magnet.
- [ ] `mks-SeeedStudio-Grove_Slide_Potentiometer` - `minimal`: LED above 500.
- [ ] `mks-SeeedStudio-Grove_Barometer_Sensor-BMP280` - `minimal`
- [x] `mks-SeeedStudio-Grove_DHT11` - `minimal` (tested on the R4)
- [ ] `mks-generic-Force_Sensitive_Resistor` - `minimal`: LED follows pressure.
- [ ] `mks-SeeedStudio-Grove_Infrared_Emitter` - `minimal` (ported to `IRremote`):
      does a Sony device react?
- [ ] `mks-SeeedStudio-Grove_Infrared_Receiver` - `minimal` (ported to `IRremote`):
      protocol, address and command of a remote control. Can the emitter repeat
      them?
- [ ] `mks-SeeedStudio-Grove_Infrared_Receiver` - `Lichtschranke` (new, sends RC5
      codes with `IRremote`): emitter on D3, receiver on D2. Every interruption
      reported? No false alarms with a free beam? Range?
- [x] `mks-SeeedStudio-Grove_Buzzer_v1.1` - `Summer-minimal`, `Summer-Melodie` and
      `Summer-Sirene` (tested on the R4): beep, "Alle meine Entchen", siren. The volume example was
      removed: PWM only changes the pitch of this buzzer.
- [ ] `mks-SeeedStudio-Grove_Electromagnet` - `minimal`
- [ ] `mks-SeeedStudio-Grove_Gesture_v1.0` - `minimal` (pin D4 is now set as
      `OUTPUT`): up switches the LED on, down off.
- [ ] `mks-SeeedStudio-Grove_I2C_Color_Sensor` - `minimal`: plausible color code,
      RGB LED shows the color.
- [ ] `mks-VISHAY-TCST_2103`: build the circuit from the schematic. `Gabel ist
      frei` / `Gabel ist unterbrochen` as expected?
- [ ] `mks-SeeedStudio-Grove_Moisture_Sensor` - `minimal`
- [x] `mks-SeeedStudio-Grove_Light_Sensor_v1.2` - `minimal` (tested on the R4)
- [x] `mks-SeeedStudio-Grove_Loudness_Sensor` - `minimal` (tested on the R4)
- [ ] `mks-SeeedStudio-Grove_Gas_Sensor-MQ2` - `minimal`
- [ ] `mks-SeeedStudio-Grove_GSR_Sensor_v1.2` - `minimal`
- [ ] `mks-SeeedStudio-Grove_Water_Sensor` - `minimal`: dry and wet reported
      correctly?
- [ ] `mks-SeeedStudio-Grove_Piezo_Vibration_Sensor` - `minimal`
- [ ] `mks-SeeedStudio-Grove_Touch_Sensor` - `minimal`
- [x] `mks-SeeedStudio-Grove_Tilt_Switch` - `minimal` (tested on the R4)
- [ ] `mks-SeeedStudio-Grove_LED_Socket` - `minimal`, `blitzen`
- [ ] `mks-SeeedStudio-Grove_Vibration_Motor_v1.2` - `minimal`
- [ ] `mks-SeeedStudio-Grove_Relay` - `minimal`: one button switches on, the other
      off.
- [x] `mks-SeeedStudio-Grove_Servo` - all four examples (tested on the R4)
- [ ] `mks-generic-mico_linear_servo` - `minimal`, `HinUndHer`
- [ ] `mks-SeeedStudio-Grove_I2C_Motor_Driver_V1.3` - all four examples
- [ ] `mks-generic-steppermotor_5VDC_32-Step_1-16_Gearing` - both examples
- [ ] `mks-generic-Neopixel` - `minimal`
- [x] `mks-SeeedStudio-Grove_Button` - all three examples (tested on the R4)
- [ ] `mks-SeeedStudio-Grove_Switch-P` - `minimal`
- [ ] `mks-generic-Endschalter` - `minimal`
- [ ] `mks-generic-Taster` - `if_else`
- [x] `mks-SeeedStudio-Grove_LCD_RGB_Backlight` - `minimal` (tested on the R4)
- [x] `mks-SeeedStudio-Grove_LCD_RGB_Backlight` - `vielText` (tested on the R4)
- [ ] `mks-SeeedStudio-Grove_OLED_Display_1.12inch` - `minimal`
- [x] `mks-SeeedStudio-Grove_Ultrasonic_Ranger` - `minimal` (tested on the R4)
- [ ] `mks-SeeedStudio-Grove_Mouse_Encoder` - `minimal`
- [ ] `mks-SeeedStudio-Grove_IR_Distance_Interrupter_v1.2` - `minimal`
- (`Grove_125KHz_RFID_Reader` `minimal` is converted too - see #51 above)

### Not marked

- [ ] Serial speed changed to 115200: spot check, especially the pass-through
      examples (GPS, RFID reader, Bluetooth), as both sides now differ in speed.

