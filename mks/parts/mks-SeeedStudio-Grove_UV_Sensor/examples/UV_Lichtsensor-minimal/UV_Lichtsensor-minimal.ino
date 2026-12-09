// minimal Beispiel um den UV-Index zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_UV_Sensor

// Formel zur Berechnung des UV-Index:
// https://wiki.seeedstudio.com/Grove-UV_Sensor/

// Analog Pin, an dem der Sensor angeschlossen ist
const int sensorPin = A0;
// so viele Messungen werden für den Mittelwert verwendet
const int anzahlMessungen = 1024;
// Spannung, die dem höchsten Messwert (1023) entspricht
const float referenzSpannung = 5.0;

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
    Serial.println("UV_Lichtsensor-minimal.ino");
}

void loop() {
    // messe oft und addiere die Werte.
    // analogRead liefert einen Wert von 0 bis 1023
    long summe = 0;
    for (int i = 0; i < anzahlMessungen; i++) {
        summe = summe + analogRead(sensorPin);
        delay(2);
    }
    // berechne den Mittelwert
    long mittelwert = summe / anzahlMessungen;
    // rechne den Messwert in die Spannung am Sensor um
    float spannung = mittelwert * referenzSpannung / 1023;
    // rechne die Spannung in den UV-Index um
    float uvIndex = 307 * spannung / 200;

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Sensor:");
    Serial.print(mittelwert);
    Serial.print(",Spannung_V:");
    Serial.print(spannung);
    Serial.print(",UV-Index:");
    Serial.println(uvIndex);
    delay(20);
}
