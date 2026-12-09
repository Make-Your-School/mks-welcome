// minimal Beispiel für den Piezo Vibrations Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Piezo_Vibration_Sensor

// Pin, an dem der Vibrations Sensor angeschlossen ist
const int sensorPin = 2;
// die eingebaute LED des Arduino
const int ledPin = LED_BUILTIN;
// Pause zwischen zwei Abfragen (in Millisekunden)
const int wartezeit = 100;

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
    Serial.println("Vibrationssensor-minimal.ino");

    // der Sensor ist ein Eingang, die LED ein Ausgang
    pinMode(sensorPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: Vibration erkannt
    bool istVibration = digitalRead(sensorPin) == HIGH;
    // die LED zeigt an, ob eine Vibration erkannt wurde
    digitalWrite(ledPin, istVibration);

    if (istVibration) {
        Serial.println("Vibration erkannt");
    } else {
        Serial.println("keine Vibration");
    }
    delay(wartezeit);
}
