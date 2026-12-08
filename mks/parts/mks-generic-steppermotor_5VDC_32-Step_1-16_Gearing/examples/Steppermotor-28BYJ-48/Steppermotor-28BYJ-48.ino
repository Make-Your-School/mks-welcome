// Beispiel für den Stepper-Motor 28BYJ-48.
// für eine Anleitung schaue in die readme.md Datei.

// Die Bibliothek, die wir brauchen, damit es funktioniert
#include <Stepper.h>

// Wie viele Schritte eine Umdrehung hat
const int SPU = 2048;

// Wir sagen dem Arduino, wo er angeschlossen ist
Stepper Motor(SPU, 3,5,4,6);

void setup() {
  // Wir setzen die Geschwindigkeit auf 4 Umdrehungen pro Minute. 
  // Es geht 1 - 10 
  Motor.setSpeed(4);
}

void loop() {
  // Eine halbe Umdrehung vorwärts
  Motor.step(1024);
  delay(1000);
  // Eine halbe Umdrehung Rückwärts
  Motor.step(-1024);
  delay(1000); 
} 