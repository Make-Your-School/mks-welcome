// minimal Beispiel um eine LED blinken zu lassen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_LED_Socket

// Pin, an dem die LED angeschlossen ist
const int ledPin = 2;
// so lange ist die LED an und aus (in Millisekunden)
const int wartezeit = 500;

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
    Serial.println("LED_Sockel-minimal.ino");

    // die LED ist ein Ausgang
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // schalte die LED an
    digitalWrite(ledPin, HIGH);
    delay(wartezeit);
    // schalte die LED aus
    digitalWrite(ledPin, LOW);
    delay(wartezeit);
}
