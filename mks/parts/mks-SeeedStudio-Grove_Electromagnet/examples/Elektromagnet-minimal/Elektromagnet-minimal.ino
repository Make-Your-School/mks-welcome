// minimal Beispiel um einen Elektromagneten zu schalten.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Electromagnet

// Pin, an dem der Elektromagnet angeschlossen ist
const int magnetPin = 2;
// die eingebaute LED des Arduino
const int ledPin = LED_BUILTIN;
// so lange ist der Magnet an und aus (in Millisekunden)
const int wartezeit = 1000;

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
    Serial.println("Elektromagnet-minimal.ino");

    // Magnet und LED sind Ausgänge
    pinMode(magnetPin, OUTPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // schalte Magnet und LED ein
    digitalWrite(magnetPin, HIGH);
    digitalWrite(ledPin, HIGH);
    Serial.println("Magnet an");
    delay(wartezeit);

    // schalte Magnet und LED aus
    digitalWrite(magnetPin, LOW);
    digitalWrite(ledPin, LOW);
    Serial.println("Magnet aus");
    delay(wartezeit);
}
