// Beispiel um zwei Stepper-Motoren mit zwei Motortreibern zu steuern.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_I2C_Motor_Driver_V1.3

#include <Grove_I2C_Motor_Driver.h>

// I2C Adresse des ersten Motortreibers (Standard, alle Jumper offen)
const int treiber1Adresse = 0x0f;
// I2C Adresse des zweiten Motortreibers (A0 gebrückt)
const int treiber2Adresse = 0x0e;

// die Library stellt den ersten Treiber als `Motor` bereit.
// für den zweiten legen wir einen eigenen an
I2CMotorDriver zweiterMotor;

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
    Serial.println("Motortreiber-TwoStepperMotors.ino");

    // verbinde mit beiden Motortreibern
    Motor.begin(treiber1Adresse);
    zweiterMotor.begin(treiber2Adresse);
}

void loop() {
    // StepperRun: drehe so viele Schritte, das Vorzeichen gibt die Richtung an.
    // der Arduino wartet, bis ein Motor fertig ist, erst dann dreht der nächste
    Serial.println("Motor 1: 512 vorwärts, Motor 2: 512 rückwärts");
    Motor.StepperRun(512);
    zweiterMotor.StepperRun(-512);
    delay(pausenDauer);

    Serial.println("Motor 1: 1024 rückwärts, Motor 2: 1024 vorwärts");
    Motor.StepperRun(-1024);
    zweiterMotor.StepperRun(1024);
    delay(pausenDauer);
}
