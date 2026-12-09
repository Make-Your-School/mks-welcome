// Beispiel für eine Lichtschranke mit Infrarot Sender und Empfänger.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Infrared_Receiver

// basiert auf: SendAndReceive, Beispiel der Library IRremote

// nur das RC5 Format auswerten, und die eingebaute LED nicht von der Library
// benutzen lassen. beides muss vor dem include stehen
#define DECODE_RC5
#define NO_LED_FEEDBACK_CODE
#include <IRremote.hpp>

// Pin, an dem der Infrarot Empfänger angeschlossen ist
const int empfaengerPin = 2;
// Pin, an dem der Infrarot Sender angeschlossen ist
const int senderPin = 3;
// die eingebaute LED des Arduino
const int ledPin = LED_BUILTIN;

// das Signal, an dem wir unseren eigenen Sender erkennen
const uint8_t adresse = 0x01;
const uint8_t befehl = 0x2A;
// Pause nach jedem Signal (in Millisekunden). ohne Pause hält der Empfänger
// das Signal für eine Störung und blendet es aus
const int pausenDauer = 50;
// so viele Signale hintereinander müssen fehlen, bis die Schranke als
// unterbrochen gilt
const int erlaubteFehler = 2;

// wie viele Signale sind zuletzt nicht angekommen?
int fehlendeSignale = 0;
// war die Schranke beim letzten Mal unterbrochen?
bool warUnterbrochen = false;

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
    Serial.println("Infrarot_Empfaenger-Lichtschranke.ino");

    pinMode(ledPin, OUTPUT);
    // starte Sender und Empfänger
    IrSender.begin(senderPin);
    IrReceiver.begin(empfaengerPin);
}

void loop() {
    if (sendeUndEmpfange()) {
        fehlendeSignale = 0;
    } else if (fehlendeSignale < erlaubteFehler) {
        fehlendeSignale++;
    }

    bool istUnterbrochen = fehlendeSignale >= erlaubteFehler;
    digitalWrite(ledPin, istUnterbrochen);

    // nur Änderungen im Seriellen Monitor anzeigen
    if (istUnterbrochen != warUnterbrochen) {
        if (istUnterbrochen) {
            Serial.println("Lichtschranke unterbrochen");
        } else {
            Serial.println("Lichtschranke frei");
        }
        warUnterbrochen = istUnterbrochen;
    }

    delay(pausenDauer);
}

// sende ein Signal und prüfe, ob es beim Empfänger angekommen ist
bool sendeUndEmpfange() {
    // sende im RC5 Format, ohne Wiederholung. der Empfänger hört gleichzeitig zu
    IrSender.sendRC5(adresse, befehl, 0);
    // warte, bis der Empfänger das Ende des Signals erkannt hat
    delay((RECORD_GAP_MICROS / 1000) + 5);

    bool istAngekommen = false;
    // decode liefert true, wenn etwas empfangen wurde
    if (IrReceiver.decode()) {
        istAngekommen = IrReceiver.decodedIRData.protocol == RC5 &&
                        IrReceiver.decodedIRData.address == adresse &&
                        IrReceiver.decodedIRData.command == befehl;
        // bereit für das nächste Signal
        IrReceiver.resume();
    }
    return istAngekommen;
}
