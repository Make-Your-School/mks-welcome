// Beispiel für eine Zugangskontrolle mit RFID Karten.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_125KHz_RFID_Reader_v1.0

/*
  RFID_125kHz-zugangskontrolle

  based on https://github.com/MakeYourSchool/52-RFID-Leser
  and https://www.youtube.com/watch?v=dJXTgtIMUPw

  modified on 16 Dec 2025
  by klemens wohlfarth, added comments
*/

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom RFID Leser
const int rxPin = 2;
// auf diesem Pin sendet der Arduino Daten an den RFID Leser
const int txPin = 3;
// ID unserer Zugangskarte (12 Zeichen)
const char zugangsKarte[] = "0113E8B0CE84";

// eine zweite Serielle Verbindung - zum RFID Leser
SoftwareSerial rfidSerial(rxPin, txPin);

// eine Karten ID hat 12 Zeichen. dazu kommt die Ende-Markierung '\0'
const int idLaenge = 12;
char kartenID[idLaenge + 1];
// Anzahl der bisher empfangenen Zeichen
int anzahl = 0;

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
    Serial.println("RFID_125kHz-zugangskontrolle.ino");

    // die Geschwindigkeit des RFID Lesers
    rfidSerial.begin(9600);
}

void loop() {
    // gibt es nichts zu lesen, sind wir fertig
    if (rfidSerial.available() == 0) {
        return;
    }
    char zeichen = rfidSerial.read();

    if (zeichen == 0x02) {
        // das Zeichen 0x02 markiert den Start der Karten ID
        anzahl = 0;
    } else if (zeichen == 0x03) {
        // das Zeichen 0x03 markiert das Ende der Karten ID.
        // mit '\0' wird daraus ein Text
        kartenID[anzahl] = '\0';
        pruefeKarte();
        anzahl = 0;
    } else if (anzahl < idLaenge) {
        // alle anderen Zeichen sind Teil der Karten ID
        kartenID[anzahl] = zeichen;
        anzahl++;
    }
}

// vergleiche die Karte mit unserer Zugangskarte
void pruefeKarte() {
    Serial.print("Karte: ");
    Serial.println(kartenID);

    // strcmp vergleicht zwei Texte. 0 bedeutet: sie sind gleich
    if (strcmp(kartenID, zugangsKarte) == 0) {
        Serial.println("Zugang erlaubt");
    } else {
        Serial.println("Zugang verweigert");
    }
}
