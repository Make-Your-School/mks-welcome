// minimal Beispiel um mit einem Schalter eine LED zu schalten.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Switch-P

// Pin, an dem der Schalter angeschlossen ist
const int schalterPin = 2;
// Pin, an dem die LED angeschlossen ist
const int ledPin = 6;

// war der Schalter beim letzten Mal an?
bool warAn = false;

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
    Serial.println("Schalter-minimal.ino");

    // der Schalter ist ein Eingang, die LED ein Ausgang
    pinMode(schalterPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: Schalter an
    bool istAn = digitalRead(schalterPin) == HIGH;
    // die LED zeigt den Zustand an
    digitalWrite(ledPin, istAn);

    // nur Änderungen im Seriellen Monitor anzeigen
    if (istAn != warAn) {
        if (istAn) {
            Serial.println("Schalter an");
        } else {
            Serial.println("Schalter aus");
        }
        warAn = istAn;
    }
    // kurz warten, damit der Kontakt zur Ruhe kommt (entprellen)
    delay(20);
}
