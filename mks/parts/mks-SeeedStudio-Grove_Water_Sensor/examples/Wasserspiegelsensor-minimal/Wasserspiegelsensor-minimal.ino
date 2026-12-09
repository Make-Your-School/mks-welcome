// minimal Beispiel für den Wasser Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Water_Sensor

// Pin, an dem der Wasser Sensor angeschlossen ist
const int sensorPin = 2;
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
    Serial.println("Wasserspiegelsensor-minimal.ino");

    // der Sensor ist ein Eingang
    pinMode(sensorPin, INPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. LOW bedeutet: der Sensor ist nass
    if (digitalRead(sensorPin) == LOW) {
        Serial.println("Sensor ist nass");
    } else {
        Serial.println("Sensor ist trocken");
    }
    delay(wartezeit);
}
