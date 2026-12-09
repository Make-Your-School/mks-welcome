// minimal Beispiel für den Gas Sensor MQ2.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Gas_Sensor-MQ2

// Pin, an dem der Gas Sensor angeschlossen ist
const int sensorPin = A0;
// die Spannung, die dem größten Messwert entspricht (in Volt)
const float maximalSpannung = 5.0;
// Pause zwischen zwei Messungen (in Millisekunden)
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
    Serial.println("Gassensor-minimal.ino");
}

void loop() {
    // lese den analogen Pin: eine Zahl von 0 bis 1023
    int messwert = analogRead(sensorPin);
    // rechne den Messwert in eine Spannung um
    float spannung = messwert / 1024.0 * maximalSpannung;

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Spannung_V:");
    Serial.println(spannung);
    delay(wartezeit);
}
