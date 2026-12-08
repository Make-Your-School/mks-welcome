// minimal Beispiel um den Summer piepen zu lassen.
// für eine Anleitung schaue in die readme.md Datei.

// Pin, an dem der Summer angeschlossen ist
const int summerPin = 6;
// so lange ist der Summer an und aus (in Millisekunden)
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
    Serial.println("Grove_Buzzer_v1.1_minimal.ino");

    // der Summer ist ein Ausgang
    pinMode(summerPin, OUTPUT);
}

void loop() {
    // mache den Summer an
    digitalWrite(summerPin, HIGH);
    delay(wartezeit);
    // mache den Summer aus
    digitalWrite(summerPin, LOW);
    delay(wartezeit);
}
