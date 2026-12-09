// Beispiel um mit dem Summer eine Melodie zu spielen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Buzzer_v1.1

// This example code is in the public domain.
// Quelle:
// https://www.seeedstudio.com/wiki/index.php?title=GROVE_-_Starter_Kit_v1.1b#Grove_-_Buzzer

// Pin, an dem der Summer angeschlossen ist. muss ein PWM Pin sein (~)
const int summerPin = 6;
// die Noten der Melodie: Alle meine Entchen. ein Leerzeichen ist eine Pause
const char noten[] = "cdefgg" "aaaag" "aaaag" "ffffee" "ddddc" " ";
// die Länge jeder Note in Schlägen
const int laengen[] = {
    1, 1, 1, 1, 2, 2,
    1, 1, 1, 1, 4,
    1, 1, 1, 1, 4,
    1, 1, 1, 1, 2, 2,
    1, 1, 1, 1, 4,
    2
};
// Dauer eines Schlags in Millisekunden. kleiner = schneller
const int schlagDauer = 300;

// Anzahl der Noten - wird aus der Liste berechnet
const int anzahlNoten = sizeof(laengen) / sizeof(laengen[0]);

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
    Serial.println("Summer-Melodie.ino");

    // der Summer ist ein Ausgang
    pinMode(summerPin, OUTPUT);
}

void loop() {
    for (int i = 0; i < anzahlNoten; i++) {
        if (noten[i] == ' ') {
            // Pause: der Summer bleibt still
            delay(laengen[i] * schlagDauer);
        } else {
            spieleNote(noten[i], laengen[i] * schlagDauer);
        }
        // kurze Pause zwischen den Noten
        delay(schlagDauer / 2);
    }
}

// spiele die Note: tone() schickt ein PWM Signal mit dieser Frequenz an den Summer.
// die Frequenz bestimmt die Tonhöhe. die Lautstärke bleibt immer gleich.
void spieleNote(char note, int dauer) {
    const char namen[] = {'c', 'd', 'e', 'f', 'g', 'a', 'b', 'C'};
    // Frequenz jeder Note in Hertz
    const int frequenzen[] = {262, 294, 330, 349, 392, 440, 494, 523};

    for (int i = 0; i < 8; i++) {
        if (namen[i] == note) {
            tone(summerPin, frequenzen[i]);
            delay(dauer);
            noTone(summerPin);
        }
    }
}
