// minimal Beispiel um den Summer piepen zu lassen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Buzzer_v1.1

// Pin, an dem der Summer angeschlossen ist
const int summerPin = 6;
// so lange ist der Summer an (in Millisekunden)
const int tonDauer = 1000;
// so lange ist Pause (in Millisekunden)
const int pausenDauer = 2000;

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
    Serial.println("Summer-minimal.ino");

    // der Summer ist ein Ausgang
    pinMode(summerPin, OUTPUT);
}

void loop() {
    // mache den Summer an
    digitalWrite(summerPin, HIGH);
    delay(tonDauer);
    // mache den Summer aus
    digitalWrite(summerPin, LOW);
    delay(pausenDauer);
}
