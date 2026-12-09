// *Hallo Welt* in Hardware: LED blinken und Text im Seriellen Monitor.
// für eine Anleitung schaue in die readme.md Datei.

// die eingebaute LED des Arduino
const int ledPin = LED_BUILTIN;
// so lange ist die LED an (in Millisekunden)
const int anDauer = 500;
// so lange ist die LED aus (in Millisekunden)
const int ausDauer = 2000;

void setup() {
    delay(500);
    // starte die Serielle Verbindung (die Text-Ausgabe zum Computer).
    // die Zahl ist die Geschwindigkeit (Baudrate)
    Serial.begin(115200);
    unsigned long startZeit = millis();
    while ((!Serial) && ((millis() - startZeit) < 6000)) {
        // warte bis der computer sich mit dem Arduino Seriell verbunden hat.
        // oder mache nach über 6s warten ohne Verbindung weiter.
        1;
    }
    delay(500);
    // zeige was gerade auf dem Arduino läuft
    Serial.println("Serieller_Monitor-minimal.ino");

    pinMode(ledPin, OUTPUT);
}

void loop() {
    digitalWrite(ledPin, HIGH);
    // println schickt den Text und beginnt danach eine neue Zeile
    Serial.println("AN");
    delay(anDauer);

    digitalWrite(ledPin, LOW);
    Serial.println("AUS");
    delay(ausDauer);
}
