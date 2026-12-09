// ein einfaches Beispiel für einen Endschalter.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-Endschalter

// Pin, an dem der Endschalter angeschlossen ist
const int endschalterPin = 2;
// so lange prellt der Kontakt höchstens (in Millisekunden)
const int entprellZeit = 30;

// der Zustand beim letzten Mal. HIGH = nicht gedrückt
bool letzterZustand = HIGH;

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
    Serial.println("Endschalter-minimal.ino");

    // wir nutzen den im Arduino eingebauten Pull-up Widerstand.
    // dadurch ist die Logik umgedreht: LOW bedeutet gedrückt
    pinMode(endschalterPin, INPUT_PULLUP);
}

void loop() {
    // lese den Pin: HIGH oder LOW
    bool neuerZustand = digitalRead(endschalterPin);

    // hat sich der Zustand verändert?
    if (neuerZustand != letzterZustand) {
        // warte, bis der Kontakt nicht mehr hin und her springt (entprellen)
        delay(entprellZeit);
        letzterZustand = neuerZustand;

        if (neuerZustand == LOW) {
            Serial.println("Endschalter wurde gerade gedrückt");
        } else {
            Serial.println("Endschalter wurde wieder geöffnet");
        }
    }
}
