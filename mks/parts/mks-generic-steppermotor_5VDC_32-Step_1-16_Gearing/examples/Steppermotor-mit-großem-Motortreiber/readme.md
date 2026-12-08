# Stepper-Motor mit großem Motortreiber

Der Stepper-Motor dreht sich vor und zurück.

- schließe den Motortreiber an einen der I2C Steckplätze auf dem Grove Shield an
- schließe einen 5V Stepper-Motor am Pin-Header an
- wenn der Stepper-Motor 5 Kabel hat, bleibt wahrscheinlich das rote Kabel übrig - es wird nicht an den Motortreiber angeschlossen
- installiere die `Grove_I2C_Motor_Driver` Library mit dem Library-Manager
- lade den Beispiel-Code auf den Arduino
- drücke den Reset Knopf auf dem Motortreiber und dem Arduino
- der Motor dreht 512 Schritte im Uhrzeigersinn, dann 1024 Schritte zurück
