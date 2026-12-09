// Beispiel um RFID Karten Personen zuzuordnen.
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

// das gehört zu einer Person
struct Person {
    uint32_t kartenID;
    String name;
    int alter;
};

// hier die eigenen Karten eintragen.
// die ID ohne führende Nullen schreiben!
const Person personen[] = {
    {334016718, "Bob", 17},
    {13007523, "Orange", 35},
};

// Anzahl der Einträge: Größe der Liste geteilt durch die Größe eines Eintrags
const int anzahlPersonen = sizeof(personen) / sizeof(Person);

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
    Serial.println("RFID_125kHz-withIdDecodingCardLookup.ino");

    starteRFID();
}

void loop() {
    // 0 bedeutet: (noch) keine Karte gelesen
    uint32_t kartenID = leseKartenID();
    if (kartenID != 0) {
        zeigePerson(kartenID);
    }
}

// suche die Person zur Karte und zeige sie an
void zeigePerson(uint32_t kartenID) {
    Serial.print("Karte erkannt: ");
    Serial.println(kartenIDAlsText(kartenID));

    int nummer = findePerson(kartenID);
    if (nummer == -1) {
        Serial.println("unbekannte Karte");
        return;
    }
    Serial.print("Person: ");
    Serial.print(personen[nummer].name);
    Serial.print(" (");
    Serial.print(personen[nummer].alter);
    Serial.println(" Jahre)");
}

// gibt die Nummer in der Liste zurück, oder -1 wenn die Karte unbekannt ist
int findePerson(uint32_t kartenID) {
    for (int i = 0; i < anzahlPersonen; i++) {
        if (personen[i].kartenID == kartenID) {
            return i;
        }
    }
    return -1;
}
