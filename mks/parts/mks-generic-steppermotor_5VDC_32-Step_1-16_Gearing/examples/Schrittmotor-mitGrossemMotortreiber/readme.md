# Stepper-Motor mit großem Motortreiber

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Stepper-Motor getestet.

Der Stepper-Motor dreht sich vor und zurück.

- schließe den Motortreiber an einen der I2C Steckplätze auf dem Grove Shield an
- schließe einen 5V Stepper-Motor am Pin-Header an
- wenn der Stepper-Motor 5 Kabel hat, bleibt wahrscheinlich das rote Kabel übrig - es wird nicht an den Motortreiber angeschlossen
- installiere die Bibliothek `Grove I2C Motor Driver v1.3` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- drücke den Reset Knopf auf dem Motortreiber und dem Arduino
- der Motor dreht 512 Schritte im Uhrzeigersinn, dann 1024 Schritte zurück

Mit `StepperRun` kannst du höchstens 1024 Schritte auf einmal drehen.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint, was die Motoren gerade tun
