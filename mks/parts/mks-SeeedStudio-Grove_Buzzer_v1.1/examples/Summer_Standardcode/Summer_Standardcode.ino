// Beispiel um den Summer leise piepen zu lassen.
// für eine Anleitung schaue in die readme.md Datei.

// Pin, an dem der Summer angeschlossen ist. muss ein PWM Pin sein (~)
const int summerPin = 6;
// wie laut es ist, von 0 bis 255
const int lautstaerke = 8;
// so lange ist der Summer an (in Millisekunden)
const int tonDauer = 1000;
// so lange ist Pause (in Millisekunden)
const int pausenDauer = 2000;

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
    Serial.println("Summer_Standardcode.ino");

    // der Summer ist ein Ausgang
    pinMode(summerPin, OUTPUT);
}

void loop() {
    // mache den Summer an. analogWrite schaltet sehr schnell an und aus (PWM)
    analogWrite(summerPin, lautstaerke);
    delay(tonDauer);
    // mache den Summer aus
    analogWrite(summerPin, 0);
    delay(pausenDauer);
}
