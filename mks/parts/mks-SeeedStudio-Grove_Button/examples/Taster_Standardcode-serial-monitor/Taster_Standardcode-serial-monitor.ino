// Beispiel um den Zustand eines Tasters anzuzeigen.
// für eine Anleitung schaue in die readme.md Datei.

const int tasterPin = 2;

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
    Serial.println("Grove_Button_minimal.ino");

    pinMode(tasterPin, INPUT);
}

void loop() {
    Serial.print("Taster 1: ");
    Serial.println(digitalRead(tasterPin));
    delay(500);
}
