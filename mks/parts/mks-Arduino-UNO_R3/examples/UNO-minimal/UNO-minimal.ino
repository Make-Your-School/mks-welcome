// *Hallo Welt* in Hardware: lasse die eingebaute LED blinken.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Arduino-UNO_R3

// die eingebaute LED
const int ledPin = LED_BUILTIN;

void setup() {
    // der Pin der LED ist ein Ausgang
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // schalte die LED an
    digitalWrite(ledPin, HIGH);
    delay(500);
    // schalte die LED aus
    digitalWrite(ledPin, LOW);
    delay(2000);
}
