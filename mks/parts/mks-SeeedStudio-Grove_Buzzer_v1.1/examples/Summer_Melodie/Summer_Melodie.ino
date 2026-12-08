// Beispiel um mit dem Summer eine Melodie zu spielen.
// für eine Anleitung schaue in die readme.md Datei.

// This example code is in the public domain.
// Quelle:
// https://www.seeedstudio.com/wiki/index.php?title=GROVE_-_Starter_Kit_v1.1b#Grove_-_Buzzer

// Pin, an dem der Summer angeschlossen ist
const int summerPin = 6;
// die Noten der Melodie. ein Leerzeichen ist eine Pause
const char noten[] = "ccggaagffeeddc ";
// die Länge jeder Note in Schlägen
const int laengen[] = {1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 4};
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
    Serial.println("Summer_Melodie.ino");

    // der Summer ist ein Ausgang
    pinMode(summerPin, OUTPUT);
}

void loop() {
    for (int i = 0; i < anzahlNoten; i++) {
        if (noten[i] == ' ') {
            delay(laengen[i] * schlagDauer);
        } else {
            spieleNote(noten[i], laengen[i] * schlagDauer);
        }
        // kurze Pause zwischen den Noten
        delay(schlagDauer / 2);
    }
}

// erzeuge einen Ton: schalte den Summer sehr schnell an und aus
void spieleTon(int halbeSchwingung, int dauer) {
    for (long zeit = 0; zeit < dauer * 1000L; zeit += halbeSchwingung * 2) {
        digitalWrite(summerPin, HIGH);
        // warte in Mikrosekunden
        delayMicroseconds(halbeSchwingung);
        digitalWrite(summerPin, LOW);
        delayMicroseconds(halbeSchwingung);
    }
}

// spiele den Ton, der zum Namen der Note gehört
void spieleNote(char note, int dauer) {
    const char namen[] = {'c', 'd', 'e', 'f', 'g', 'a', 'b', 'C'};
    // halbe Schwingungsdauer jeder Note in Mikrosekunden
    const int toene[] = {1915, 1700, 1519, 1432, 1275, 1136, 1014, 956};

    for (int i = 0; i < 8; i++) {
        if (namen[i] == note) {
            spieleTon(toene[i], dauer);
        }
    }
}
