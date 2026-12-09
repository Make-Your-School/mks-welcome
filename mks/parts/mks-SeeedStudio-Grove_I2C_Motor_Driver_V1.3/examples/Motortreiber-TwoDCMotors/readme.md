# Zwei Motortreiber - DC-Motoren

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Motortreiber getestet.

Mit zwei Motortreibern werden vier DC-Motoren gesteuert.

- verbinde zwei Motortreiber mit je einem I2C Steckplatz auf dem Grove Shield
- schließe an jeden Motortreiber zwei DC-Motoren an
- stelle die I2C Adressen ein (siehe unten)
- installiere die Bibliothek `Grove I2C Motor Driver v1.3` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- drücke den Reset Knopf auf beiden Motortreibern und dem Arduino

## I2C Adressen einstellen

- Motortreiber 1: Adresse `0x0f` (Standard, alle Jumper offen)
- Motortreiber 2: Adresse `0x0e` (A0 gebrückt)

Die Adresse wird über die vier Lötjumper auf der Rückseite des Boards eingestellt.

Die Geschwindigkeit kann von -255 bis 255 eingestellt werden. Bei Werten kleiner als 50 drehen sich die Motoren oft nicht.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint `Abschnitt 1`, `Abschnitt 2` oder `Stopp`
