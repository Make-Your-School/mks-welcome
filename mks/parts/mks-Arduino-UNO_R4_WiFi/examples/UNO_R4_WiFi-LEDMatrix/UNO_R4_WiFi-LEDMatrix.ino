// Beispiel um eine eingebaute Animation auf der LED-Matrix zu zeigen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Arduino-UNO_R4_WiFi

#include "Arduino_LED_Matrix.h"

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
    Serial.println("UNO_R4_WiFi-LEDMatrix.ino");

    matrix.begin();
    // lade eine der eingebauten Animationen
    matrix.loadSequence(LEDMATRIX_ANIMATION_OPENSOURCE);
    // spiele die Animation ab. true bedeutet: immer wieder von vorne
    matrix.play(true);
}

void loop() {
    // hier gibt es nichts zu tun.
}
