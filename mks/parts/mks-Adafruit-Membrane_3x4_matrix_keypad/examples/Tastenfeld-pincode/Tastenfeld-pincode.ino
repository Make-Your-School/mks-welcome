// Beispiel für eine PIN-Eingabe mit dem Tastenfeld.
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

// der PIN, der eingegeben werden soll (4-stellig)
const String korrekterPin = "1234";
// hier merken wir uns, welche Ziffern bisher gedrückt wurden
String eingegebenerPin = "";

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
    Serial.println("Tastenfeld-pincode.ino");
    Serial.println("Gib den 4-stelligen PIN ein:");
}

void loop() {
    // lese, ob eine Taste gedrückt wird (0 wenn keine)
    char taste = tastenfeld.getKey();

    if (!taste) {
        return;
    }

    if (taste == '#') {
        // prüfe den PIN
        if (eingegebenerPin.length() != 4) {
            Serial.println("\nDer PIN muss 4-stellig sein. Gib ihn noch einmal ein:");
        } else if (eingegebenerPin == korrekterPin) {
            Serial.println("\nPIN richtig! Zugang gewährt.");
            Serial.println("Gib den 4-stelligen PIN ein:");
        } else {
            Serial.println("\nPIN falsch! Versuche es noch einmal:");
        }
        eingegebenerPin = "";
    } else if (taste == '*') {
        // lösche die letzte Ziffer
        if (eingegebenerPin.length() > 0) {
            eingegebenerPin.remove(eingegebenerPin.length() - 1);
            Serial.println("\nLetzte Ziffer gelöscht.");
        }
    } else {
        // füge die Ziffer zum PIN hinzu
        eingegebenerPin += taste;
        Serial.print("*");
    }
}
