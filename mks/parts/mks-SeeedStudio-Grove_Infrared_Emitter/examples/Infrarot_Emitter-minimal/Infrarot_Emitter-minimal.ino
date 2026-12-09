// minimal Beispiel um ein Infrarot Signal zu senden.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Infrared_Emitter

// basiert auf: SimpleSender, Beispiel der Library IRremote

#include <IRremote.hpp>

// Pin, an dem der Infrarot Sender angeschlossen ist
const int senderPin = 3;

// das Signal, das gesendet wird: Sony DVD Player Ein/Aus
const uint16_t adresse = 0xA7A;
const uint8_t befehl = 0x15;
// Länge des Signals in Bit
const uint8_t anzahlBits = 20;
// Sony Geräte erwarten das Signal mehrmals hintereinander
const int wiederholungen = 2;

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
    Serial.println("Infrarot_Emitter-minimal.ino");

    // starte den Sender
    IrSender.begin(senderPin);
    Serial.println(
        "sende ein beliebiges Zeichen, um das Infrarot Signal zu senden.");
}

void loop() {
    // Serial.read liefert -1, wenn nichts vom Computer angekommen ist
    if (Serial.read() != -1) {
        // sende das Signal im Sony Format.
        // du könntest auch senden, wenn ein Taster gedrückt wird.
        IrSender.sendSony(adresse, befehl, wiederholungen, anzahlBits);
        // Beispiel für einen Fernseher mit NEC Format, Ein/Aus:
        // IrSender.sendNEC(0x586, 0x0F, 0);
        Serial.println("Signal gesendet.");
    }
}
