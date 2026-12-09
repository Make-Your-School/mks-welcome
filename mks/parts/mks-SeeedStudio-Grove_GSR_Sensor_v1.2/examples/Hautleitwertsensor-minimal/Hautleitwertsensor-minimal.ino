// minimal Beispiel um den Hautleitwert zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_GSR_Sensor_v1.2

// Pin, an dem der GSR Sensor angeschlossen ist
const int sensorPin = A0;
// aus so vielen Messungen wird der Mittelwert berechnet
const int anzahlMessungen = 10;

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
    Serial.println("Hautleitwertsensor-minimal.ino");
}

void loop() {
    long summe = 0;
    // mehrmals messen, damit einzelne Ausreißer nicht stören
    for (int i = 0; i < anzahlMessungen; i++) {
        // lese den analogen Pin: eine Zahl von 0 bis 1023
        summe += analogRead(sensorPin);
        delay(5);
    }
    int mittelwert = summe / anzahlMessungen;

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Hautleitwert:");
    Serial.println(mittelwert);
}
