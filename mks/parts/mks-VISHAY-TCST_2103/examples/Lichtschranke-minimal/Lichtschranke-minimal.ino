// minimal Beispiel für die Gabel-Lichtschranke TCST 2103.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-VISHAY-TCST_2103

// Pin, an dem der Empfänger der Lichtschranke angeschlossen ist
const int schrankePin = 2;
// Pause zwischen zwei Abfragen (in Millisekunden)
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
    Serial.println("Lichtschranke-minimal.ino");

    // die Lichtschranke ist ein Eingang
    pinMode(schrankePin, INPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: etwas ist in der Gabel
    bool istUnterbrochen = digitalRead(schrankePin) == HIGH;
    if (istUnterbrochen) {
        Serial.println("Gabel ist unterbrochen");
    } else {
        Serial.println("Gabel ist frei");
    }
    delay(wartezeit);
}
