// Beispiel um herauszufinden, wie weit sich der Servo bewegen kann.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-mico_linear_servo

#include <Servo.h>

// Pin, an dem der Servo angeschlossen ist
const int servoPin = 5;
// weiter als diese Grenzen geht der Sketch nie (in Mikrosekunden)
const int grenzeUnten = 500;
const int grenzeOben = 2500;
// so viel ändert sich der Puls pro Tastendruck
const int schritt = 10;

// ein Servo-Objekt, um den Servomotor zu steuern
Servo meinServo;

// aktueller Puls. 1500 ist ungefähr die Mitte
int puls = 1500;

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
    Serial.println("Linearservomotor-Kalibrieren.ino");
    Serial.println("Tasten: - kürzer, + länger, a nahe ans untere Ende, e nahe ans obere Ende");

    // verknüpfe meinServo mit dem Pin und erlaube den ganzen Bereich
    meinServo.attach(servoPin, grenzeUnten, grenzeOben);
    stelleServo();
}

void loop() {
    // wurde nichts geschickt, gibt es nichts zu tun
    if (Serial.available() == 0) {
        return;
    }

    // lese ein Zeichen vom Computer
    char taste = Serial.read();
    if (taste == '-') {
        puls = puls - schritt;
    } else if (taste == '+') {
        puls = puls + schritt;
    } else if (taste == 'a') {
        puls = 800;
    } else if (taste == 'e') {
        puls = 2200;
    } else {
        // alle anderen Zeichen (z.B. Enter) werden ignoriert
        return;
    }
    // constrain hält den Wert zwischen den beiden Grenzen
    puls = constrain(puls, grenzeUnten, grenzeOben);
    stelleServo();
}

// schicke den Puls an den Servo und zeige ihn an
void stelleServo() {
    // writeMicroseconds gibt die Länge des Pulses direkt vor
    meinServo.writeMicroseconds(puls);
    Serial.print("Puls_µs:");
    Serial.println(puls);
}
