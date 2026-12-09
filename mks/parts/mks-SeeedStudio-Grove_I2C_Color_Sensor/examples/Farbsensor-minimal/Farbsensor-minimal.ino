// minimal Beispiel für den Farb Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_I2C_Color_Sensor

#include <Wire.h>
#include "Adafruit_TCS34725.h"

// PWM Pins für eine RGB LED
const int rotPin = 3;
const int gruenPin = 5;
const int blauPin = 6;
// true: LED mit gemeinsamer Anode (an +5V)
// false: LED mit gemeinsamer Kathode (an GND)
const bool gemeinsameAnode = true;

// Tabelle zur Anpassung der Farben an unser Auge (Gamma Korrektur)
byte gammaTabelle[256];

// der Sensor: Messdauer 50ms, 4-fache Verstärkung
Adafruit_TCS34725 sensor = Adafruit_TCS34725(TCS34725_INTEGRATIONTIME_50MS, TCS34725_GAIN_4X);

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
    Serial.println("Farbsensor-minimal.ino");

    // starte den Sensor
    if (!sensor.begin()) {
        Serial.println("Sensor nicht gefunden - prüfe die Verkabelung!");
        // hier geht es nicht weiter
        while (true) {
            delay(100);
        }
    }

    pinMode(rotPin, OUTPUT);
    pinMode(gruenPin, OUTPUT);
    pinMode(blauPin, OUTPUT);

    berechneGammaTabelle();
}

void loop() {
    uint16_t helligkeit, rot, gruen, blau;

    // LED des Sensors einschalten
    sensor.setInterrupt(false);
    // die Messung dauert 50ms
    delay(60);
    // lese die vier Werte aus. das & bedeutet: schreibe das Ergebnis in diese Variable
    sensor.getRawData(&rot, &gruen, &blau, &helligkeit);
    // LED des Sensors ausschalten
    sensor.setInterrupt(true);

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Helligkeit:");
    Serial.print(helligkeit);
    Serial.print(",Rot:");
    Serial.print(rot);
    Serial.print(",Grün:");
    Serial.print(gruen);
    Serial.print(",Blau:");
    Serial.print(blau);

    // rechne die Farben in den Bereich 0 bis 255 um
    int rotWert = berechneFarbWert(rot, helligkeit);
    int gruenWert = berechneFarbWert(gruen, helligkeit);
    int blauWert = berechneFarbWert(blau, helligkeit);

    // Farbe als Hex Code, wie er z.B. auf Webseiten verwendet wird
    Serial.print(",Farbcode:#");
    zeigeHex(rotWert);
    zeigeHex(gruenWert);
    zeigeHex(blauWert);
    Serial.println();

    // zeige die Farbe mit der RGB LED
    analogWrite(rotPin, gammaTabelle[rotWert]);
    analogWrite(gruenPin, gammaTabelle[gruenWert]);
    analogWrite(blauPin, gammaTabelle[blauWert]);
}

// Anteil einer Farbe an der gesamten Helligkeit (0 bis 255)
int berechneFarbWert(uint16_t farbe, uint16_t helligkeit) {
    // durch 0 kann man nicht teilen
    if (helligkeit == 0) {
        return 0;
    }
    int wert = 256.0 * farbe / helligkeit;
    // begrenze den Wert auf den erlaubten Bereich
    return constrain(wert, 0, 255);
}

// gibt eine Zahl zweistellig im Hex Format aus
void zeigeHex(int zahl) {
    if (zahl < 16) {
        Serial.print("0");
    }
    Serial.print(zahl, HEX);
}

// passt die Werte daran an, wie Menschen Farben sehen.
// Danke an PhilB für diese Gamma Tabelle!
void berechneGammaTabelle() {
    for (int i = 0; i < 256; i++) {
        // pow(x, 2.5) bedeutet: x hoch 2.5
        float wert = pow(i / 255.0, 2.5) * 255;
        if (gemeinsameAnode) {
            gammaTabelle[i] = 255 - wert;
        } else {
            gammaTabelle[i] = wert;
        }
    }
}
