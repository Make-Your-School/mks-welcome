// minimal Beispiel für den Magnet Schalter.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Magnetic_Switch

// Pin, an dem der Magnet Schalter angeschlossen ist
const int schalterPin = 2;
// die eingebaute LED des Arduino
const int ledPin = LED_BUILTIN;

// war beim letzten Mal ein Magnet in der Nähe?
bool warMagnetDa = false;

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
    Serial.println("Magnetschalter-minimal.ino");

    // der Schalter ist ein Eingang, die LED ein Ausgang
    pinMode(schalterPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: Magnet erkannt
    bool istMagnetDa = digitalRead(schalterPin) == HIGH;
    // die LED zeigt an, ob ein Magnet in der Nähe ist
    digitalWrite(ledPin, istMagnetDa);

    // nur Änderungen im Seriellen Monitor anzeigen
    if (istMagnetDa != warMagnetDa) {
        if (istMagnetDa) {
            Serial.println("Magnet erkannt");
        } else {
            Serial.println("Magnet entfernt");
        }
        warMagnetDa = istMagnetDa;
    }
    // kurz warten, damit der Schalter zur Ruhe kommt
    delay(20);
}
