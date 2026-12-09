// minimal Beispiel für den Gesten Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Gesture_v1.0

#include <Wire.h>
#include "paj7620.h"

// Pin, an dem die LED angeschlossen ist
const int ledPin = 4;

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
    Serial.println("Gestenerkennung-minimal.ino");

    // die LED ist ein Ausgang
    pinMode(ledPin, OUTPUT);
    // starte den Gesten Sensor
    paj7620Init();
}

void loop() {
    // hier speichert der Sensor, welche Geste er erkannt hat
    uint8_t geste = 0;
    // lese das Ergebnis aus dem Sensor: Register 0x43
    paj7620ReadReg(0x43, 1, &geste);

    // Hand nach oben bewegt
    if (geste == GES_UP_FLAG) {
        digitalWrite(ledPin, HIGH);
        Serial.println("nach oben: LED an");
    }
    // Hand nach unten bewegt
    if (geste == GES_DOWN_FLAG) {
        digitalWrite(ledPin, LOW);
        Serial.println("nach unten: LED aus");
    }
}
