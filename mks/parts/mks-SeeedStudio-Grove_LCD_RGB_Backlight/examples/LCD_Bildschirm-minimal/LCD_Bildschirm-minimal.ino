// minimal Beispiel um das Grove LCD zu benutzen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_LCD_RGB_Backlight

#include <Wire.h>
#include "rgb_lcd.h"

// die Hintergrundfarbe des Displays:
// mische Rot, Grün und Blau von 0 (dunkel) bis 255 (hell)
const int farbeRot = 0;
const int farbeGruen = 255;
const int farbeBlau = 150;

rgb_lcd lcd;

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
    Serial.println("LCD_Bildschirm-minimal.ino");

    // starte das Display: 16 Zeichen und 2 Zeilen
    lcd.begin(16, 2);
    lcd.setRGB(farbeRot, farbeGruen, farbeBlau);
    lcd.print("Hallo, Welt!");
}

void loop() {
    // setze den Cursor auf Spalte 0, Zeile 1.
    // das ist die zweite Zeile - es wird bei 0 angefangen zu zählen
    lcd.setCursor(0, 1);
    // zeige die Sekunden seit dem Start.
    // millis liefert die Millisekunden seit dem Start
    lcd.print(millis() / 1000);
    delay(100);
}
