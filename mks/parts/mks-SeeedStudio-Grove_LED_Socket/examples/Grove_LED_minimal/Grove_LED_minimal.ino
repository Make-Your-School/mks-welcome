// minimal Beispiel um eine LED blinken zu lassen.
// für eine Anleitung schaue in die readme.md Datei.

const int meineLED_PIN =  2;

void setup() {
    // setze den Pin für die LED als Ausgang
    pinMode(meineLED_PIN, OUTPUT);
}

void loop() {
    // schalte die LED an
    digitalWrite(meineLED_PIN, HIGH);
    // warte 0.5s
    delay(500);
    // schalte die LED aus
    digitalWrite(meineLED_PIN, LOW);
    // warte 0.5s
    delay(500);
}
