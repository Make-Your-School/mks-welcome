// minimal Beispiel um einen Wechselstrom zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Electricity_Sensor

// basiert auf dem Beispiel für den Grove - Electricity Sensor
// von www.seeedstudio.com (19.01.2013)

// Analog Pin, an dem der Sensor angeschlossen ist
const int sensorPin = A0;
// so lange wird nach dem größten Wert gesucht (in Millisekunden)
const unsigned long messDauer = 1000;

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
    Serial.println("Stromsensor-minimal.ino");

    pinMode(sensorPin, INPUT);
}

void loop() {
    int maximalWert = leseMaximalWert();
    // Scheitelwert des Stroms in mA.
    // der Grove Anschluss des Sensors hat 5V.
    float scheitelWert = (float)maximalWert / 1024 * 5 / 800 * 2000000;
    // Effektivwert in mA - gilt nur für sinusförmigen Wechselstrom.
    // kleinster messbarer Strom: 8.6mA
    float effektivWert = scheitelWert / 1.414;

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Sensor:");
    Serial.print(maximalWert);
    Serial.print(",Scheitelwert_mA:");
    // nur eine Nachkommastelle ausgeben
    Serial.print(scheitelWert, 1);
    Serial.print(",Effektivwert_mA:");
    Serial.println(effektivWert, 1);
}

// misst eine Zeit lang und gibt den größten Wert zurück
int leseMaximalWert() {
    int maximalWert = 0;
    unsigned long startZeit = millis();
    while ((millis() - startZeit) < messDauer) {
        // analogRead liefert einen Wert von 0 bis 1023
        int sensorWert = analogRead(sensorPin);
        // merke dir den größten Wert
        if (sensorWert > maximalWert) {
            maximalWert = sensorWert;
        }
    }
    return maximalWert;
}
