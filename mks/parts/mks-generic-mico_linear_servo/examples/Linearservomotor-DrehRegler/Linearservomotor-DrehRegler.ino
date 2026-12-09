// Beispiel um die Position eines Servos mit einem Dreh-Regler einzustellen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-mico_linear_servo

#include <Servo.h>

// erstellt ein Servo-Objekt, um einen Servomotor zu steuern
Servo meinServo;

// Analog Pin, an dem das Potentiometer angeschlossen ist
const int drehreglerPin = A0;
const int servoPin = 5;
// kürzester und längster Puls für diesen Servo (in Mikrosekunden).
// ermittelt mit dem Beispiel Linearservomotor-Kalibrieren
const int pulsMin = 544;
const int pulsMax = 2400;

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
    Serial.println("Linearservomotor-DrehRegler.ino");

    // definiere den Pin des Dreh-Reglers als Eingang.
    pinMode(drehreglerPin, INPUT);
    // verknüpft das meinServo Object mit dem Pin 5
    meinServo.attach(servoPin, pulsMin, pulsMax);
}

void loop() {
    // liest das Potentiometer aus (Wert zwischen 0 und 1023)
    // und speichert diesen in der Variable `valRoh`
    int valRoh = analogRead(drehreglerPin);
    // rechnet den Wert in den Wertebereich des Servomotors um
    // und speichert das Ergebnis in der Variablen `valServo`
    int valServo = map(valRoh, 0, 1023, 0, 180);

    // gibt die Wert im Seriellen Monitor aus
    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Regler:");
    Serial.print(valRoh);
    Serial.print(",Winkel:");
    Serial.print(valServo);
    Serial.println();

    // überträgt die Zielposition an den Servomotors
    meinServo.write(valServo);

    // lässt dem Servomotor Zeit, die Zielposition zu erreichen
    delay(100);
}
