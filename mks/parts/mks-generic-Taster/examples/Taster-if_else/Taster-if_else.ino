// Beispiel um einen Taster mit if / else abzufragen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-Taster

// Pin, an dem der Taster angeschlossen ist
const int tasterPin = 4;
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
    Serial.println("Taster-if_else.ino");

    // schalte den eingebauten Pull-up Widerstand ein
    pinMode(tasterPin, INPUT_PULLUP);
}

void loop() {
    // lese den Pin: HIGH oder LOW. mit Pull-up bedeutet LOW: gedrückt
    if (digitalRead(tasterPin) == LOW) {
        Serial.println("Taster gedrückt");
    } else {
        Serial.println("Taster nicht gedrückt");
    }
    delay(wartezeit);
}
