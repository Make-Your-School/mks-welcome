// Beispiel um zwei DC-Motoren mit dem Motortreiber zu steuern.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_I2C_Motor_Driver_V1.3

#include <Grove_I2C_Motor_Driver.h>

// die I2C Adresse des Motortreibers (Standard)
const int treiberAdresse = 0x0f;
// so lange läuft jeder Abschnitt (in Millisekunden)
const int wartezeit = 2000;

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
    Serial.println("Motortreiber-DCMotor.ino");

    // verbinde mit dem Motortreiber
    Motor.begin(treiberAdresse);
}

void loop() {
    // die Geschwindigkeit geht von -255 bis 255, das Vorzeichen gibt die Richtung an.
    // oft drehen sich die Motoren bei Werten kleiner als 50 nicht.
    Serial.println("Motor 1 schnell vorwärts, Motor 2 langsam rückwärts");
    // speed: stelle Geschwindigkeit und Richtung eines Motors ein
    Motor.speed(MOTOR1, 255);
    Motor.speed(MOTOR2, -80);
    delay(wartezeit);

    Serial.println("Motor 1 langsam rückwärts, Motor 2 langsam vorwärts");
    Motor.speed(MOTOR1, -90);
    Motor.speed(MOTOR2, 100);
    delay(wartezeit);

    Serial.println("Stopp");
    Motor.stop(MOTOR1);
    Motor.stop(MOTOR2);
    delay(wartezeit);
}
