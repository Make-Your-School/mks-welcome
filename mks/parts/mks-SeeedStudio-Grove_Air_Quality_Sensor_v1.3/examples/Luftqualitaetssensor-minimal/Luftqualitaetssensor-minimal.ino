// minimal Beispiel um die Luftqualität zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Air_Quality_Sensor_v1.3

#include "Air_Quality_Sensor.h"

// Analog Pin, an dem der Luftqualitäts Sensor angeschlossen ist
const int sensorPin = A0;

AirQualitySensor sensor(sensorPin);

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
    Serial.println("Luftqualitaetssensor-minimal.ino");

    // der Sensor muss erst warm werden
    Serial.println("warte 20s auf den Sensor..");
    delay(20000);

    if (sensor.init()) {
        Serial.println("Sensor bereit.");
    } else {
        Serial.println("Sensor Fehler!");
    }
}

void loop() {
    int qualitaet = sensor.slope();

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Sensor:");
    Serial.print(sensor.getValue());
    Serial.println();

    if (qualitaet == AirQualitySensor::FORCE_SIGNAL) {
        Serial.println("sehr starke Verschmutzung!");
    } else if (qualitaet == AirQualitySensor::HIGH_POLLUTION) {
        Serial.println("starke Verschmutzung");
    } else if (qualitaet == AirQualitySensor::LOW_POLLUTION) {
        Serial.println("leichte Verschmutzung");
    } else {
        Serial.println("frische Luft");
    }

    delay(1000);
}
