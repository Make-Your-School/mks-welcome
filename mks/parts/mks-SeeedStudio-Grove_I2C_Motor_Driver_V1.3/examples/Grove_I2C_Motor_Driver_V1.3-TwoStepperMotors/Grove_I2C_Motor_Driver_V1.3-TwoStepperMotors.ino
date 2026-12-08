// Beispiel um zwei Stepper-Motoren mit zwei Motortreibern zu steuern.
// für eine Anleitung schaue in die readme.md Datei.

// einbinden der Motortreiber-Bibliothek
#include <Grove_I2C_Motor_Driver.h>

// I2C-Adressen der beiden Motortreiber
// Standard-Adresse (alle Jumper offen)
#define I2C_ADDRESS_1 0x0f
// zweite Adresse (A0 gebrückt)
#define I2C_ADDRESS_2 0x0e

// Die Bibliothek stellt eine globale Instanz "Motor" bereit.
// Für den zweiten Motortreiber legen wir eine eigene Instanz an.
I2CMotorDriver Motor2;

void setup() {
    // Verbinde mit erstem Motortreiber (globale Instanz der Bibliothek)
    Motor.begin(I2C_ADDRESS_1);
    // Verbinde mit zweitem Motortreiber (eigene Instanz)
    Motor2.begin(I2C_ADDRESS_2);
}

void loop() {
    // Drehe Motor 1: 512 Schritte im Uhrzeigersinn
    // Drehe Motor 2: 512 Schritte gegen den Uhrzeigersinn (entgegengesetzt)
    Motor.StepperRun(512);
    Motor2.StepperRun(-512);
    // Warte eine halbe Sekunde
    delay(500);

    // Drehe Motor 1: 1024 Schritte gegen den Uhrzeigersinn
    // Drehe Motor 2: 1024 Schritte im Uhrzeigersinn (entgegengesetzt)
    Motor.StepperRun(-1024);
    Motor2.StepperRun(1024);
    // Warte eine halbe Sekunde
    delay(500);
}
