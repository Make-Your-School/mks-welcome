// minimal Beispiel für den Touch Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Touch_Sensor

// Pin, an dem der Touch Sensor angeschlossen ist
const int sensorPin = 2;
// Pin, an dem die LED angeschlossen ist
const int ledPin = 3;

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
    Serial.println("Beruehrungssensor-minimal.ino");

    // der Sensor ist ein Eingang, die LED ein Ausgang
    pinMode(sensorPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: der Sensor wird berührt
    bool istBeruehrt = digitalRead(sensorPin) == HIGH;
    // die LED leuchtet, solange der Sensor berührt wird
    digitalWrite(ledPin, istBeruehrt);
}
