// minimal Beispiel um Temperatur und Luftfeuchtigkeit zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_DHT11

// basiert auf einem Beispiel von ladyada (public domain)

// Achtung: installiere die Library "Grove Temperature And Humidity Sensor" von Seeed Studio!
#include "DHT.h"

// Pin, an dem der Sensor angeschlossen ist
const int sensorPin = 2;
// Typ des Sensors. möglich sind auch DHT21 und DHT22
const int sensorTyp = DHT11;
// Pause zwischen zwei Messungen (in Millisekunden).
// der Sensor ist sehr langsam.
const int messPause = 1500;

DHT sensor(sensorPin, sensorTyp);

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
    Serial.println("Luftfeuchtigkeitssensor-minimal.ino");

    // starte die I2C Verbindung (braucht die Library)
    Wire.begin();
    // starte den Sensor
    sensor.begin();
}

void loop() {
    // Platz für zwei Werte: Luftfeuchtigkeit und Temperatur
    float messWerte[2] = {0};

    // lese den Sensor aus. das Ergebnis 0 bedeutet: es hat geklappt
    if (sensor.readTempAndHumidity(messWerte) == 0) {
        // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
        Serial.print("Luftfeuchtigkeit_%:");
        Serial.print(messWerte[0]);
        Serial.print(",Temperatur_°C:");
        Serial.println(messWerte[1]);
    } else {
        Serial.println("Sensor konnte nicht gelesen werden - prüfe die Verkabelung!");
    }

    delay(messPause);
}
