// minimal Beispiel um mit dem Grove Temperatur Sensor V1.1/1.2 zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Temperature_Sensor_V1.2

#include <math.h>

// Analog Pin, an dem der Temperatur Sensor angeschlossen ist
const int sensorPin = A0;

// Werte des Temperatur-Widerstands (Thermistor) aus dem Datenblatt
const float bWert = 4275.0;
// Widerstand bei 25°C: 100kΩ
const float r0 = 100000.0;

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
    Serial.println("Temperatursensor-minimal.ino");

    pinMode(sensorPin, INPUT);
}

void loop() {
    float temperatur = leseTemperatur();

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Temperatur_°C:");
    Serial.println(temperatur);

    delay(500);
}

float leseTemperatur() {
    // lese den Sensor aus (Wert zwischen 0 und 1023)
    int valRoh = analogRead(sensorPin);
    // berechne den Widerstand des Thermistors
    float widerstand = r0 * (1023.0 / valRoh - 1.0);
    // rechne den Widerstand in eine Temperatur um (Formel aus dem Datenblatt)
    return 1.0 / (log(widerstand / r0) / bWert + 1.0 / 298.15) - 273.15;
}
