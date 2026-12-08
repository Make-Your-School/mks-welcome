// Beispiel um eine LED blitzen zu lassen.
// für eine Anleitung schaue in die readme.md Datei.

const int meineLED_PIN = 2;

void setup() {
    // setze den Pin für die LED als Ausgang
    pinMode(meineLED_PIN, OUTPUT);
}

void loop() {
    digitalWrite(meineLED_PIN, HIGH);
    delay(100);
    digitalWrite(meineLED_PIN, LOW);
    delay(100);
    digitalWrite(meineLED_PIN, HIGH);
    delay(100);
    digitalWrite(meineLED_PIN, LOW);
    delay(700);
}
