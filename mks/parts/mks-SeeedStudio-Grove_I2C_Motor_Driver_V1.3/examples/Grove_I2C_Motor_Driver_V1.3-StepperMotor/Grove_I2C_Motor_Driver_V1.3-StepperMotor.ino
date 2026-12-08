// Beispiel um einen Stepper-Motor mit dem Motortreiber zu steuern.
// für eine Anleitung schaue in die readme.md Datei.

// einbinden der Motortreiber-Bibliothek
#include <Grove_I2C_Motor_Driver.h>

// Das ist die I2C Standardadresse
#define I2C_ADDRESS 0x0f

void setup() {
    // Verbinde mit Motortreiber
    Motor.begin(I2C_ADDRESS);
}

void loop() {
    // Drehe 512 Schritte im Uhrzeigersinn
    Motor.StepperRun(512);
    // Warte eine halbe Sekunde
    delay(500);
    // Drehe 1024 Schritte gegen den Uhrzeigersinn
    Motor.StepperRun(-1024);
    // Warte eine halbe Sekunde
    delay(500);
}
