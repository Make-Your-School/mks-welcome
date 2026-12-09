// minimal Beispiel um die Signale einer Fernbedienung zu empfangen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Infrared_Receiver

// basiert auf: SimpleReceiver, Beispiel der Library IRremote

#include <IRremote.hpp>

// Pin, an dem der Infrarot Empfänger angeschlossen ist
const int empfaengerPin = 2;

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
    Serial.println("Infrarot_Empfaenger-minimal.ino");

    // starte den Empfänger.
    // die eingebaute LED blinkt, wenn ein Signal ankommt
    IrReceiver.begin(empfaengerPin, ENABLE_LED_FEEDBACK);
    Serial.println("drücke eine Taste auf der Fernbedienung.");
}

void loop() {
    // decode liefert true, wenn ein Signal empfangen wurde
    if (IrReceiver.decode()) {
        // beim Gedrückthalten wiederholt sich das Signal - das überspringen wir
        bool istWiederholung = IrReceiver.decodedIRData.flags & IRDATA_FLAGS_IS_REPEAT;
        if (IrReceiver.decodedIRData.protocol == UNKNOWN) {
            Serial.println("unbekanntes Signal");
        } else if (!istWiederholung) {
            // Protokoll: die "Sprache" der Fernbedienung
            Serial.print("Protokoll: ");
            Serial.print(IrReceiver.getProtocolString());
            // Adresse: für welches Gerät ist das Signal?
            Serial.print("  Adresse: 0x");
            Serial.print(IrReceiver.decodedIRData.address, HEX);
            // Befehl: welche Taste wurde gedrückt?
            Serial.print("  Befehl: 0x");
            Serial.print(IrReceiver.decodedIRData.command, HEX);
            Serial.print("  Bits: ");
            Serial.println(IrReceiver.decodedIRData.numberOfBits);
        }
        // bereit für das nächste Signal
        IrReceiver.resume();
    }
}
