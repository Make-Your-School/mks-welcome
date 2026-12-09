# Barometer BMP280

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Barometer Sensor getestet.

Temperatur, Luftdruck und Höhe werden jede Sekunde angezeigt.

- schließe den Sensor an einen der I2C Steckplätze auf dem Grove Shield an
- installiere die Bibliothek `Grove - Barometer Sensor BMP280` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- jede Sekunde erscheinen Temperatur (°C), Luftdruck (Pa) und Höhe (m)

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).
