// minimal Beispiel für den Magnet Schalter.
// für eine Anleitung schaue in die readme.md Datei.

/*******************************************************************************/

// Pins des Magnet Schalters und der LED
#define MAGNECTIC_SWITCH 2
// die eingebaute LED des Arduino
#define LED 13

void setup() {
    pinsInit();
}

void loop() {
    // ist ein Magnet in der Nähe?
    if (isNearMagnet()) {
        turnOnLED();
    } else {
        turnOffLED();
    }
}
void pinsInit() {
    pinMode(MAGNECTIC_SWITCH, INPUT);
    pinMode(LED, OUTPUT);
}

// gibt true zurück, wenn ein Magnet in der Nähe ist,
// sonst false
boolean isNearMagnet() {
    int sensorValue = digitalRead(MAGNECTIC_SWITCH);
    // HIGH bedeutet: Magnet erkannt
    if (sensorValue == HIGH) {
        return true;
    } else {
        return false;
    }
}
void turnOnLED() {
    digitalWrite(LED, HIGH);
}
void turnOffLED() {
    digitalWrite(LED, LOW);
}
