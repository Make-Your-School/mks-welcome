// Beispiel um einen Pin als Touch-Sensor zu benutzen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Arduino-UNO_R4_WiFi

// Achtung: installiere die Library "Arduino_CapacitiveTouch"!
#include "Arduino_CapacitiveTouch.h"

// Pin, an dem die Sensorfläche angeschlossen ist
const int sensorPin = A1;
// ab diesem Messwert gilt der Sensor als berührt
const int schwellWert = 1000;

CapacitiveTouch sensor = CapacitiveTouch(sensorPin);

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
    Serial.println("UNO_R4_WiFi-Touch.ino");

    // begin() meldet, ob der Pin als Touch-Sensor geht
    if (!sensor.begin()) {
        Serial.println("Bitte benutze einen unterstützten Pin!");
        // hier geht es nicht weiter: Endlosschleife
        while (true) {
        }
    }
    sensor.setThreshold(schwellWert);
}

void loop() {
    int messwert = sensor.read();
    // ist der Messwert über dem Schwellwert?
    bool istBeruehrt = sensor.isTouched();

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Rohwert:");
    Serial.print(messwert);
    Serial.print(",berührt:");
    Serial.println(istBeruehrt);

    delay(100);
}
