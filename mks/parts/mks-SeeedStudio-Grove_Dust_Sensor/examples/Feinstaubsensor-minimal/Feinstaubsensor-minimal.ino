// minimal Beispiel für den Staub Sensor.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Dust_Sensor

// Pin, an dem der Sensor angeschlossen ist
const int sensorPin = 8;
// so lange wird für einen Wert gemessen (in Millisekunden)
const unsigned long messDauer = 30000;

// Zeitpunkt, an dem die Messung begonnen hat
unsigned long messStart = 0;
// so lange war das Signal während der Messung LOW (in Mikrosekunden)
unsigned long lowZeit = 0;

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
    Serial.println("Feinstaubsensor-minimal.ino");

    pinMode(sensorPin, INPUT);
    // merke dir den Startzeitpunkt
    messStart = millis();
}

void loop() {
    // warte auf den nächsten LOW Puls und addiere seine Länge
    lowZeit = lowZeit + pulseIn(sensorPin, LOW);

    // wenn die Messdauer vorbei ist..
    if ((millis() - messStart) > messDauer) {
        // Anteil der Zeit in Prozent (0 bis 100), in der das Signal LOW war
        float anteil = lowZeit / (messDauer * 10.0);
        // Konzentration berechnen (Kurve aus dem Datenblatt)
        float konzentration = 1.1 * pow(anteil, 3) - 3.8 * pow(anteil, 2) + 520 * anteil + 0.62;

        // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
        Serial.print("LOW-Zeit_µs:");
        Serial.print(lowZeit);
        Serial.print(",Anteil_%:");
        Serial.print(anteil);
        Serial.print(",Konzentration:");
        Serial.println(konzentration);

        // beginne die nächste Messung
        lowZeit = 0;
        messStart = millis();
    }
}
