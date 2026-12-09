// Beispiel für den Stepper-Motor 28BYJ-48.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-steppermotor_5VDC_32-Step_1-16_Gearing

#include <Stepper.h>

// so viele Schritte hat eine Umdrehung
const int schritteProUmdrehung = 2048;
// Geschwindigkeit in Umdrehungen pro Minute (1 bis 10)
const int drehzahl = 4;
// Pause zwischen den Bewegungen (in Millisekunden)
const int pausenDauer = 1000;

// die Pins an IN1 bis IN4 der Treiber-Platine
const int in1Pin = 3;
const int in2Pin = 4;
const int in3Pin = 5;
const int in4Pin = 6;

// die Library braucht die Pins in dieser Reihenfolge: IN1, IN3, IN2, IN4
Stepper meinMotor(schritteProUmdrehung, in1Pin, in3Pin, in2Pin, in4Pin);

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
    Serial.println("Schrittmotor-28BYJ_48.ino");

    meinMotor.setSpeed(drehzahl);
}

void loop() {
    Serial.println("eine halbe Umdrehung vorwärts");
    // step: drehe so viele Schritte, das Vorzeichen gibt die Richtung an
    meinMotor.step(schritteProUmdrehung / 2);
    delay(pausenDauer);

    Serial.println("eine halbe Umdrehung rückwärts");
    meinMotor.step(-schritteProUmdrehung / 2);
    delay(pausenDauer);
}
