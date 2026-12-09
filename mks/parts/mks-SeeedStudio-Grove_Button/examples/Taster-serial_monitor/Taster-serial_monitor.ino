// Beispiel um den Zustand eines Tasters anzuzeigen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Button

// Pin, an dem der Taster angeschlossen ist
const int tasterPin = 2;
// Pause zwischen zwei Abfragen (in Millisekunden)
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
    Serial.println("Taster-serial_monitor.ino");

    // der Taster ist ein Eingang
    pinMode(tasterPin, INPUT);
}

void loop() {
    // Name:Wert ohne Leerzeichen - so versteht es auch der Serielle Plotter
    Serial.print("Taster:");
    // lese den Pin: 1 (HIGH, gedrückt) oder 0 (LOW, nicht gedrückt)
    Serial.println(digitalRead(tasterPin));
    delay(wartezeit);
}
