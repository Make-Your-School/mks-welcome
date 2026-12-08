# Farb Sensor

Der Sensor erkennt die Farbe eines Gegenstands.

- schließe den Farb Sensor an einen der I2C Steckplätze auf dem Grove Shield an
- installiere die Library `Adafruit TCS34725`
- optional: schließe eine RGB-LED (mit Vorwiderständen) an die Pins D3 (rot), D5 (grün) und D6 (blau) an
- lade den Beispiel-Code auf den Arduino
- halte farbige Gegenstände vor den Sensor

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen die gemessenen Werte (`C` Helligkeit, `R` rot, `G` grün, `B` blau) und ein Farbcode

Im Sketch ist die RGB-LED mit gemeinsamer Anode eingestellt. Bei gemeinsamer Kathode setze `commonAnode` auf `false`.
