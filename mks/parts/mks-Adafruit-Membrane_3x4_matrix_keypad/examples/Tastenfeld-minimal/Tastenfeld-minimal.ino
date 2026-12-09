// minimal Beispiel um ein Tastenfeld auszulesen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Adafruit-Membrane_3x4_matrix_keypad

// die Library, die uns hilft das Tastenfeld zu benutzen
#include <Keypad.h>

// wie viele Reihen und Spalten es gibt
const byte reihenAnzahl = 4;
const byte spaltenAnzahl = 3;

// welche Taste an welcher Stelle sitzt
char tasten[reihenAnzahl][spaltenAnzahl] = {
    {'1', '2', '3'},
    {'4', '5', '6'},
    {'7', '8', '9'},
    {'*', '0', '#'},
};

// die Pins, mit denen die Reihen und Spalten verbunden sind
byte reihenPins[reihenAnzahl] = {8, 7, 6, 5};
byte spaltenPins[spaltenAnzahl] = {4, 3, 2};

// das Tastenfeld-Objekt, das wir im Code benutzen
Keypad tastenfeld =
    Keypad(makeKeymap(tasten), reihenPins, spaltenPins, reihenAnzahl, spaltenAnzahl);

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
    Serial.println("Tastenfeld-minimal.ino");
}

void loop() {
    // lese, ob eine Taste gedrückt wird (0 wenn keine)
    char taste = tastenfeld.getKey();

    if (taste) {
        Serial.print("Taste gedrückt: ");
        Serial.println(taste);
    }
}
