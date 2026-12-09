// Beispiel um vier DC-Motoren mit zwei Motortreibern zu steuern.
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
    Serial.println("Motortreiber-TwoDCMotors.ino");

    // verbinde mit beiden Motortreibern
    Motor.begin(treiber1Adresse);
    zweiterMotor.begin(treiber2Adresse);
}

void loop() {
    // die Geschwindigkeit geht von -255 bis 255, das Vorzeichen gibt die Richtung an.
    // oft drehen sich die Motoren bei Werten kleiner als 50 nicht.
    Serial.println("Abschnitt 1");
    // speed: stelle Geschwindigkeit und Richtung eines Motors ein
    Motor.speed(MOTOR1, 255);
    Motor.speed(MOTOR2, -80);
    zweiterMotor.speed(MOTOR1, -80);
    zweiterMotor.speed(MOTOR2, 255);
    delay(wartezeit);

    Serial.println("Abschnitt 2");
    Motor.speed(MOTOR1, -90);
    Motor.speed(MOTOR2, 100);
    zweiterMotor.speed(MOTOR1, 100);
    zweiterMotor.speed(MOTOR2, -90);
    delay(wartezeit);

    Serial.println("Stopp");
    Motor.stop(MOTOR1);
    Motor.stop(MOTOR2);
    zweiterMotor.stop(MOTOR1);
    zweiterMotor.stop(MOTOR2);
    delay(wartezeit);
}
