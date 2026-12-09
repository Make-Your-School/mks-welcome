// minimal Beispiel für den Bewegungs Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_PIR_Motion_Sensor

// Pin, an dem der Bewegungs Sensor angeschlossen ist
const int sensorPin = 2;
// Pause zwischen zwei Abfragen (in Millisekunden)
const int wartezeit = 200;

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
    Serial.println("Bewegungsmelder-minimal.ino");

    // der Sensor ist ein Eingang
    pinMode(sensorPin, INPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: Bewegung erkannt
    if (digitalRead(sensorPin) == HIGH) {
        Serial.println("Bewegung erkannt");
    } else {
        Serial.println("keine Bewegung");
    }
    delay(wartezeit);
}
