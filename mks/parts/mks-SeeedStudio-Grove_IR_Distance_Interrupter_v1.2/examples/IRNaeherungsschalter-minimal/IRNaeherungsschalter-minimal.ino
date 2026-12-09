// minimal Beispiel für den Infrarot Näherungs-Schalter.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_IR_Distance_Interrupter_v1.2

// Pin, an dem der Sensor angeschlossen ist
const int sensorPin = 6;
// Pause zwischen zwei Abfragen (in Millisekunden)
const int wartezeit = 500;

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
    Serial.println("IRNaeherungsschalter-minimal.ino");

    // der Sensor ist ein Eingang
    pinMode(sensorPin, INPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. LOW bedeutet: etwas erkannt
    if (digitalRead(sensorPin) == LOW) {
        Serial.println("etwas erkannt");
    } else {
        Serial.println("nichts erkannt");
    }
    delay(wartezeit);
}
