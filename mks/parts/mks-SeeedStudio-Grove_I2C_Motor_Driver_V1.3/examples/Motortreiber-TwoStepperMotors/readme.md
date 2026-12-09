# Zwei Motortreiber - Stepper-Motoren

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Motortreiber getestet.

Zwei Stepper-Motoren drehen sich nacheinander in entgegengesetzte Richtungen.

- verbinde zwei Motortreiber mit je einem I2C Steckplatz auf dem Grove Shield
- schließe jeweils einen 5V Stepper-Motor am Pin-Header an
- wenn der Stepper-Motor 5 Kabel hat, bleibt wahrscheinlich das rote Kabel übrig - es wird nicht an den Motortreiber angeschlossen
- stelle die I2C Adressen ein (siehe unten)
- installiere die Bibliothek `Grove I2C Motor Driver v1.3` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- drücke den Reset Knopf auf beiden Motortreibern und dem Arduino

## I2C Adressen einstellen

- Motortreiber 1: Adresse `0x0f` (Standard, alle Jumper offen)
- Motortreiber 2: Adresse `0x0e` (A0 gebrückt)

Die Adresse wird über die vier Lötjumper auf der Rückseite des Boards eingestellt.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint, was die Motoren gerade tun
