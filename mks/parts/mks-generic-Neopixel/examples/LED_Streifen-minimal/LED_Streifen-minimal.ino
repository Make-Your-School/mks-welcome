// minimal Beispiel für einen Neopixel LED Streifen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-Neopixel

#include <Adafruit_NeoPixel.h>

// Pin, an dem der LED Streifen angeschlossen ist
const int streifenPin = 2;
// so viele LEDs hat der Streifen
const int anzahlPixel = 15;
// Zeit zwischen zwei LEDs (in Millisekunden)
const int wartezeit = 500;

// NEO_GRB + NEO_KHZ800 beschreibt die Art der LEDs
Adafruit_NeoPixel streifen(anzahlPixel, streifenPin, NEO_GRB + NEO_KHZ800);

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
    Serial.println("LED_Streifen-minimal.ino");

    // bereite den LED Streifen vor
    streifen.begin();
}

void loop() {
    // alle LEDs aus
    streifen.clear();

    // mache alle LEDs nacheinander an
    for (int i = 0; i < anzahlPixel; i++) {
        // setze die Farbe der LED Nummer i.
        // die drei Zahlen sind die Helligkeit von (rot, grün, blau): 0 bis 255
        streifen.setPixelColor(i, streifen.Color(0, 150, 0));
        // zeige die Änderung auf dem Streifen an
        streifen.show();
        delay(wartezeit);
    }
}
