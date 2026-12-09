// Beispiel um einen Servo langsam hin und her zu bewegen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-mico_linear_servo

#include <Servo.h>

// Pin, an dem der Servo angeschlossen ist
const int servoPin = 5;
// kürzester und längster Puls für diesen Servo (in Mikrosekunden).
// ermittelt mit dem Beispiel Linearservomotor-Kalibrieren
const int pulsMin = 544;
const int pulsMax = 2400;
// Wartezeit nach jedem 1° Schritt (in Millisekunden). größer = langsamer
const int schrittDauer = 20;
// Pause nach einem Hin und Her (in Millisekunden)
const int pausenDauer = 1000;

// ein Servo-Objekt, um den Servomotor zu steuern
Servo meinServo;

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
    Serial.println("Linearservomotor-HinUndHer.ino");

    // verknüpfe meinServo mit dem Pin des Servos
    meinServo.attach(servoPin, pulsMin, pulsMax);
}

void loop() {
    // fahre den Servo langsam von 0° bis 180° und wieder zurück
    fahreLangsamLinksrum(0, 180);
    fahreLangsamRechtsrum(180, 0);
    delay(pausenDauer);
}

// bewege den Servo in 1° Schritten linksrum (gegen den Uhrzeigersinn)
void fahreLangsamLinksrum(int start, int ziel) {
    for (int position = start; position <= ziel; position++) {
        // sage dem Servo, welche Position er anfahren soll
        meinServo.write(position);
        // warte, damit der Servo die Position erreichen kann
        delay(schrittDauer);
    }
}

// bewege den Servo in 1° Schritten rechtsrum (mit dem Uhrzeigersinn)
void fahreLangsamRechtsrum(int start, int ziel) {
    for (int position = start; position >= ziel; position--) {
        meinServo.write(position);
        delay(schrittDauer);
    }
}
