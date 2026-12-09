// minimal Beispiel für den Schiebe-Regler.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Slide_Potentiometer

// Analog Pin, an dem der Schiebe-Regler angeschlossen ist
const int reglerPin = A0;
// Pin der LED auf dem Modul
const int ledPin = A1;
// über diesem Wert leuchtet die LED
const int schwellWert = 500;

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
    Serial.println("Schiebepotentiometer-minimal.ino");

    pinMode(ledPin, OUTPUT);
}

void loop() {
    // analogRead liefert einen Wert von 0 bis 1023
    int reglerWert = analogRead(reglerPin);

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Regler:");
    Serial.print(reglerWert);
    if (reglerWert > schwellWert) {
        digitalWrite(ledPin, HIGH);
        Serial.println(",LED:1");
    } else {
        digitalWrite(ledPin, LOW);
        Serial.println(",LED:0");
    }
    delay(100);
}
