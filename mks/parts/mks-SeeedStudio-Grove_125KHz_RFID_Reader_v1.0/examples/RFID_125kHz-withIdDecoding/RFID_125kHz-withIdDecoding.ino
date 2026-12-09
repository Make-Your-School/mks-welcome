// Beispiel um die ID einer RFID Karte zu dekodieren.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_125KHz_RFID_Reader_v1.0

/*
  RDM6300-125KHz-RFID

  based on www.mschoeffler.de Arduino Examples

  modified on 20 Jan 2020
  by Amir Mohammad Shojaee @ Electropeak
  https://electropeak.com/learn/interfacing-rdm6300-125khz-rfid-reader-module-with-arduino/

  20230213 s-light.eu stefan krüger
    extracted RFID code into extra file.
*/

#include "RFID.h"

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
    Serial.println("RFID_125kHz-withIdDecoding.ino");

    starteRFID();
}

void loop() {
    // 0 bedeutet: (noch) keine Karte gelesen
    uint32_t kartenID = leseKartenID();
    if (kartenID != 0) {
        Serial.print("Karte erkannt: ");
        Serial.println(kartenIDAlsText(kartenID));
    }
}
