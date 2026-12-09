// minimal Beispiel für den Lautstärke Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Loudness_Sensor

// Pin, an dem der Sensor angeschlossen ist
const int sensorPin = A0;
// Pause zwischen zwei Messungen (in Millisekunden)
const int wartezeit = 50;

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
    Serial.println("Lautstaerkesensor-minimal.ino");
}

void loop() {
    // lese den analogen Pin: eine Zahl von 0 bis 1023
    int messwert = analogRead(sensorPin);
    // Name:Wert ohne Leerzeichen - so versteht es auch der Serielle Plotter
    Serial.print("Lautstärke:");
    Serial.println(messwert);
    delay(wartezeit);
}
