// minimal Beispiel um ein Relais mit zwei Tastern zu schalten.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Relay

// Pin, an dem der Taster zum Einschalten angeschlossen ist
const int einTasterPin = 2;
// Pin, an dem der Taster zum Ausschalten angeschlossen ist
const int ausTasterPin = 3;
// Pin, an dem das Relais angeschlossen ist
const int relaisPin = 4;

// ist das Relais gerade eingeschaltet?
bool istRelaisAn = false;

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
    Serial.println("Relaiskarte-minimal.ino");

    // die Taster sind Eingänge, das Relais ein Ausgang
    pinMode(einTasterPin, INPUT);
    pinMode(ausTasterPin, INPUT);
    pinMode(relaisPin, OUTPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW. HIGH bedeutet: Taster gedrückt
    if (digitalRead(einTasterPin) == HIGH) {
        schalteRelais(true);
        delay(100);
    }
    if (digitalRead(ausTasterPin) == HIGH) {
        schalteRelais(false);
    }
}

void schalteRelais(bool an) {
    digitalWrite(relaisPin, an);
    // nur Änderungen im Seriellen Monitor anzeigen
    if (an != istRelaisAn) {
        if (an) {
            Serial.println("Relais an");
        } else {
            Serial.println("Relais aus");
        }
        istRelaisAn = an;
    }
}
