// Beispiel um den Stepper-Motor mit dem I2C Motortreiber zu steuern.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-steppermotor_5VDC_32-Step_1-16_Gearing

#include <Grove_I2C_Motor_Driver.h>

// die I2C Adresse des Motortreibers (Standard)
const int treiberAdresse = 0x0f;
// Pause zwischen den Bewegungen (in Millisekunden)
const int pausenDauer = 500;

void setup() {
    delay(500);
    Serial.begin(115200);
    unsigned long startZeit = millis();
    while ((!Serial) && ((millis() - startZeit) < 6000)) {
        // warte bis der computer sich mit dem Arduino Seriell verbunden hat.
        // oder mache nach über 6s warten ohne Verbindung weiter.
        1;
    }
    delay(500);
    Serial.println("Schrittmotor-mitGrossemMotortreiber.ino");

    // verbinde mit dem Motortreiber
    Motor.begin(treiberAdresse);
}

void loop() {
    Serial.println("512 Schritte im Uhrzeigersinn");
    // StepperRun: drehe so viele Schritte, das Vorzeichen gibt die Richtung an
    Motor.StepperRun(512);
    delay(pausenDauer);

    Serial.println("1024 Schritte gegen den Uhrzeigersinn");
    Motor.StepperRun(-1024);
    delay(pausenDauer);
}
