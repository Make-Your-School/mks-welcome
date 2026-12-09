# Farb Sensor

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Farb Sensor getestet.

Der Sensor erkennt die Farbe eines Gegenstands.

- schließe den Farb Sensor an einen der I2C Steckplätze auf dem Grove Shield an
- installiere die Bibliothek `Adafruit TCS34725` (siehe [Bibliotheken](/topics/Bibliotheken))
- optional: schließe eine RGB-LED (mit Vorwiderständen) an die Pins D3 (rot), D5 (grün) und D6 (blau) an
- lade den Beispiel-Code auf den Arduino
- halte farbige Gegenstände vor den Sensor

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen Helligkeit, die Werte für Rot, Grün und Blau und ein Farbcode

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).

Im Sketch ist die RGB-LED mit gemeinsamer Anode eingestellt. Bei gemeinsamer Kathode setze `gemeinsameAnode` auf `false`.
