// Beispiel um Text auf der LED-Matrix zu zeigen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Arduino-UNO_R4_WiFi

// Achtung: installiere die Library "ArduinoGraphics"!
// sie muss vor der Arduino_LED_Matrix Library eingebunden werden.
#include <ArduinoGraphics.h>
#include <Arduino_LED_Matrix.h>

// dieser Text steht kurz zu Beginn auf der Matrix
const char startText[] = "MYS";
// dieser Text läuft immer wieder durch
const char laufText[] = "Hackdays :-)";
// Zeit pro Schritt der Laufschrift (in Millisekunden). größer = langsamer
const int schrittDauer = 50;

ArduinoLEDMatrix matrix;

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
    Serial.println("UNO_R4_WiFi-LEDMatrix_Text.ino");

    matrix.begin();
    zeigeStartText();
    delay(2000);
}

void loop() {
    zeigeLaufText();
}

void zeigeStartText() {
    matrix.beginDraw();
    // die "Farbe": die LEDs kennen nur an und aus
    matrix.stroke(0xFFFFFFFF);
    matrix.textFont(Font_4x6);
    // beginne den Text an der Position x=0, y=1
    matrix.beginText(0, 1, 0xFFFFFF);
    matrix.println(startText);
    matrix.endText();
    matrix.endDraw();
}

void zeigeLaufText() {
    matrix.beginDraw();
    matrix.stroke(0xFFFFFFFF);
    matrix.textScrollSpeed(schrittDauer);
    matrix.textFont(Font_5x7);
    matrix.beginText(0, 1, 0xFFFFFF);
    matrix.println(laufText);
    // lasse den Text nach links durchlaufen
    matrix.endText(SCROLL_LEFT);
    matrix.endDraw();
}
