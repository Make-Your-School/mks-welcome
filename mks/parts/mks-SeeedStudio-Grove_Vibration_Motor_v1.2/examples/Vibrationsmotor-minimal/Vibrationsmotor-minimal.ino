// minimal Beispiel für den Vibrations Motor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Vibration_Motor_v1.2

// Pin, an dem der Vibrations Motor angeschlossen ist
const int motorPin = 2;
// so lange ist der Motor an und aus (in Millisekunden)
const int wartezeit = 1000;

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
    Serial.println("Vibrationsmotor-minimal.ino");

    // der Motor ist ein Ausgang
    pinMode(motorPin, OUTPUT);
}

void loop() {
    // schalte den Motor an
    digitalWrite(motorPin, HIGH);
    delay(wartezeit);
    // schalte den Motor aus
    digitalWrite(motorPin, LOW);
    delay(wartezeit);
}
