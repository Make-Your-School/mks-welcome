// minimal Beispiel für das OLED Display.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_OLED_Display_1.12inch

#include <U8g2lib.h>

// beschreibt das Display: Typ SH1107 mit 128 x 128 Pixeln, an den I2C Pins
U8G2_SH1107_SEEED_128X128_1_SW_I2C display(U8G2_R0, SCL, SDA, U8X8_PIN_NONE);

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
    Serial.println("OLED_Bildschirm-minimal.ino");

    display.begin();
}

void loop() {
    // das Bild wird in mehreren Streifen gezeichnet (spart Arbeits-Speicher).
    // alles zwischen firstPage und nextPage wird für jeden Streifen wiederholt
    display.firstPage();
    do {
        // wähle die Schriftart
        display.setFont(u8g2_font_ncenB10_tr);
        // schreibe den Text an die Position x = 0, y = 24
        display.drawStr(0, 24, "Hallo, Welt!");
    } while (display.nextPage());
}
