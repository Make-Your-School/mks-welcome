# Motortreiber - DC-Motoren

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Motortreiber getestet.

Zwei DC-Motoren drehen sich in verschiedene Richtungen.

- schließe den Motortreiber an einen der I2C Steckplätze auf dem Grove Shield an
- schließe je einen DC-Motor an die beiden Ausgänge an
- installiere die Bibliothek `Grove I2C Motor Driver v1.3` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- drücke den Reset Knopf auf dem Motortreiber und dem Arduino
- die Motoren drehen sich 2s, wechseln für 2s die Richtung und stoppen dann für 2s

Die Geschwindigkeit kann von -255 bis 255 eingestellt werden. Bei Werten kleiner als 50 drehen sich die Motoren oft nicht.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint, was die Motoren gerade tun
