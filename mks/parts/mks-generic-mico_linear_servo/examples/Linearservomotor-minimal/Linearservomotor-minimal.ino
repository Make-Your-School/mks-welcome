// minimal Beispiel um einen Servo an verschiedene Positionen zu fahren.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-mico_linear_servo

#include <Servo.h>

// Pin, an dem der Servo angeschlossen ist
const int servoPin = 5;
// kürzester und längster Puls für diesen Servo (in Mikrosekunden).
// ermittelt mit dem Beispiel Linearservomotor-Kalibrieren
const int pulsMin = 544;
const int pulsMax = 2400;
// so lange hat der Servo Zeit, eine Position zu erreichen (in Millisekunden)
const int wartezeit = 1000;

// ein Servo-Objekt, um den Servomotor zu steuern
Servo meinServo;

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
    Serial.println("Linearservomotor-minimal.ino");

    // verknüpfe meinServo mit dem Pin des Servos
    meinServo.attach(servoPin, pulsMin, pulsMax);

    // fahre zur Position 0 (linker Anschlag)
    meinServo.write(0);
    delay(wartezeit);

    // fahre zur Position 180 (rechter Anschlag)
    meinServo.write(180);
    delay(wartezeit);

    // fahre zur Position 90 (genau die Mitte)
    meinServo.write(90);
}

void loop() {
    // hier gibt es nichts zu tun.
}
