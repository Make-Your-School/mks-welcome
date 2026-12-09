// minimal Beispiel um Daten vom RFID Reader zu empfangen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_125KHz_RFID_Reader_v1.0

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom RFID Leser
const int rxPin = 2;
// auf diesem Pin sendet der Arduino Daten an den RFID Leser
const int txPin = 3;
// mit diesem Zeichen beendet der RFID Leser die Daten einer Karte
const char endeZeichen = 0x03;

// eine zweite Serielle Verbindung - zum RFID Leser
SoftwareSerial rfidSerial(rxPin, txPin);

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
    Serial.println("RFID_125kHz-minimal.ino");

    // die Geschwindigkeit des RFID Lesers
    rfidSerial.begin(9600);
}

void loop() {
    // wenn Daten vom RFID Leser ankommen..
    if (rfidSerial.available()) {
        char zeichen = rfidSerial.read();
        // ..sende sie an den Computer
        Serial.write(zeichen);
        // nach jeder Karte eine neue Zeile beginnen
        if (zeichen == endeZeichen) {
            Serial.println();
        }
    }
    // wenn Daten vom Computer ankommen..
    if (Serial.available()) {
        // ..sende sie an den RFID Leser
        rfidSerial.write(Serial.read());
    }
}
