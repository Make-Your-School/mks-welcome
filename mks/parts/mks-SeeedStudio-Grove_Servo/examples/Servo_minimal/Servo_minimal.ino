// minimal Beispiel um einen Servo an verschiedene Positionen zu fahren.
// für eine Anleitung schaue in die readme.md Datei.

#include <Servo.h>

// erstellt ein Servo-Objekt, um einen Servomotor zu steuern
Servo meinServo;

void setup() {
    // verknüpft das meinServo Object mit dem Pin 5
    meinServo.attach(5);
    
    // fahre Servo zu Position 0 (Links Anschlag)
    meinServo.write(0);
    delay(1000);

    // fahre Servo zu Position 180 (Rechts Anschlag)
    meinServo.write(180);
    delay(1000);
    
    // fahre Servo zu Position 90 (genau die Mitte)
    meinServo.write(90);
}

void loop() {
}
