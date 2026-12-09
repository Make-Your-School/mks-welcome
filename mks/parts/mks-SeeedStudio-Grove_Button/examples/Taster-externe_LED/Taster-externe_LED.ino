// Beispiel um mit einem Taster eine externe LED zu schalten.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Button

// Pin, an dem der Taster angeschlossen ist
const int tasterPin = 2;
// Pin, an dem die LED angeschlossen ist
const int ledPin = 3;

// war der Taster beim letzten Mal gedrückt?
bool warGedrueckt = false;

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
    Serial.println("Taster-externe_LED.ino");

    // der Taster ist ein Eingang, die LED ein Ausgang
    pinMode(tasterPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: Taster gedrückt
    bool istGedrueckt = digitalRead(tasterPin) == HIGH;
    // die LED zeigt den Zustand an
    digitalWrite(ledPin, istGedrueckt);

    // nur Änderungen im Seriellen Monitor anzeigen
    if (istGedrueckt != warGedrueckt) {
        if (istGedrueckt) {
            Serial.println("Taster gedrückt");
        } else {
            Serial.println("Taster losgelassen");
        }
        warGedrueckt = istGedrueckt;
    }
    // kurz warten, damit der Kontakt zur Ruhe kommt (entprellen)
    delay(20);
}
