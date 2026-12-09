# Infrarot Temperatur Sensor

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Infrarot Temperatur Sensor getestet.

Der Sensor misst die Temperatur eines Objekts, ohne es zu berühren.

- schließe den Sensor an einen der I2C Steckplätze auf dem Grove Shield an
- installiere die Bibliothek `Digital Infrared Temperature Sensor MLX90615` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen die Temperatur des Objekts (`Objekt`) und der Umgebung (`Umgebung`)

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).
