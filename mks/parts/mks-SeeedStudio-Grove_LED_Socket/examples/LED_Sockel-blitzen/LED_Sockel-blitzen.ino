// Beispiel um eine LED blitzen zu lassen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_LED_Socket

// Pin, an dem die LED angeschlossen ist
const int ledPin = 2;
// Dauer eines Blitzes und der kurzen Pause (in Millisekunden)
const int blitzDauer = 100;
// lange Pause nach den zwei Blitzen (in Millisekunden)
const int pausenDauer = 700;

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
    Serial.println("LED_Sockel-blitzen.ino");

    // die LED ist ein Ausgang
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // erster Blitz
    digitalWrite(ledPin, HIGH);
    delay(blitzDauer);
    digitalWrite(ledPin, LOW);
    delay(blitzDauer);
    // zweiter Blitz
    digitalWrite(ledPin, HIGH);
    delay(blitzDauer);
    digitalWrite(ledPin, LOW);
    delay(pausenDauer);
}
