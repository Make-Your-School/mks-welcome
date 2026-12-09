// minimal Beispiel für den Ultraschall Entfernungsmesser.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Ultrasonic_Ranger

// Achtung: installiere die Library "Grove Ultrasonic Ranger" von Seeed Studio!
#include "Ultrasonic.h"

// Pin, an dem der Sensor angeschlossen ist
const int sensorPin = 7;
// Pause zwischen zwei Messungen (in Millisekunden)
const int wartezeit = 250;

Ultrasonic entfernungsSensor(sensorPin);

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
    Serial.println("Ultraschall_Entfernungssensor-minimal.ino");
}

void loop() {
    // messe den Abstand in cm (ungefähr 0 bis 400)
    long abstand = entfernungsSensor.MeasureInCentimeters();

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Abstand_cm:");
    Serial.println(abstand);
    delay(wartezeit);
}
