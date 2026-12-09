// minimal Beispiel für den Kippschalter.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Tilt_Switch

// Pin, an dem der Kippschalter angeschlossen ist
const int schalterPin = 2;
// die eingebaute LED des Arduino
const int ledPin = LED_BUILTIN;

// so lange muss das Signal gleich bleiben, bis es gilt (in Millisekunden)
const unsigned long ruheZeit = 100;

// der gültige Zustand des Schalters
bool istAn = false;
// die letzte Messung und wann sie sich zuletzt geändert hat
bool letzteMessung = false;
unsigned long letzteAenderung = 0;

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
    Serial.println("Kippschalter-minimal.ino");

    // der Schalter ist ein Eingang, die LED ein Ausgang
    pinMode(schalterPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW
    bool messung = digitalRead(schalterPin) == HIGH;

    // die Kugeln im Schalter klappern: das Signal springt schnell hin und her.
    // bei jedem Sprung merken wir uns die Zeit (millis = Millisekunden seit dem Start)
    if (messung != letzteMessung) {
        letzteMessung = messung;
        letzteAenderung = millis();
    }

    // erst wenn das Signal lange genug ruhig war, übernehmen wir es (entprellen)
    if ((messung != istAn) && (millis() - letzteAenderung >= ruheZeit)) {
        istAn = messung;
        // die LED zeigt den Zustand des Schalters
        digitalWrite(ledPin, istAn);
        if (istAn) {
            Serial.println("Schalter ist an");
        } else {
            Serial.println("Schalter ist aus");
        }
    }
}
