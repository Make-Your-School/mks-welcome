// Beispiel um viel Text auf dem Grove LCD anzuzeigen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_LCD_RGB_Backlight

// Quelle des Textes:
// https://de.wikisource.org/wiki/Alice_im_Wunderland

#include "rgb_lcd.h"

// die Hintergrundfarbe des Displays (Rot, Grün, Blau: 0 bis 255)
const int farbeRot = 80;
const int farbeGruen = 0;
const int farbeBlau = 255;
// so lange werden zwei Zeilen angezeigt (in Millisekunden)
const int anzeigeDauer = 1100;

// so viele Zeilen hat der Text
const int anzahlZeilen = 136;
// 16 Zeichen passen in eine Zeile, plus eines für das Ende des Textes
const int zeilenLaenge = 17;

// eine Textzeile
struct TextZeile {
    char zeichen[zeilenLaenge];
};

rgb_lcd lcd;

// PROGMEM: der Text bleibt im großen Programm-Speicher
// und braucht keinen Platz im kleinen Arbeits-Speicher.
// Umlaute kann das Display nicht anzeigen, deshalb ae, oe, ue und ss
const TextZeile derGanzeText[anzahlZeilen] PROGMEM = {
    {"Alice'sAbenteuer"},
    {"im Wunderland"},
    {"von"},
    {"Lewis Carroll."},
    {""},
    {"O schoener,"},
    {"goldner "},
    {"Nachmittag,"},
    {"Wo Flut und "},
    {"Himmel lacht!"},
    {"Von schwacher "},
    {"Kindeshand "},
    {"bewegt,"},
    {"Die Ruder "},
    {"plaetschern "},
    {"sacht -"},
    {"Das Steuer haelt"},
    {" ein Kindesarm"},
    {"Und lenket "},
    {"unsre Fahrt."},
    {""},
    {"So fuhren wir "},
    {"gemaechlich hin"},
    {"Auf "},
    {"traeumerischen"},
    {"Wellen - "},
    {"Doch ach!"},
    {"die drei"},
    {"vereinten sich,"},
    {"Den mueden "},
    {"Freund zu"},
    {"quaelen - "},
    {"Sie trieben ihn,"},
    {"sie draengten"},
    {"ihn,"},
    {"Ein Maehrchen"},
    {"zu erzaehlen."},
    {""},
    {"Die Erste gab's"},
    {"Commandowort;"},
    {"O schnell, "},
    {"o fange an!"},
    {"Und mach' es so,"},
    {"die Zweite bat,"},
    {"Dass man recht"},
    {"lachen kann!"},
    {"Die Dritte liess"},
    {"ihm keine Ruh"},
    {"Mit wie? und wo?"},
    {"und wann?"},
    {""},
    {"Jetzt lauschen"},
    {"sie vom"},
    {"Zauberland"},
    {"Der wunderbaren"},
    {"Maehr';"},
    {"Mit Thier"},
    {"und Vogel"},
    {"sind sie bald"},
    {"In freundlichem"},
    {"Verkehr,"},
    {"Und fuehlen sich"},
    {"so heimisch dort"},
    {"Als ob es "},
    {"Wahrheit waer'.-"},
    {""},
    {"Und jedes Mal,"},
    {"wenn Fantasie"},
    {"Dem Freunde"},
    {"ganz versiegt: -"},
    {"'Das Uebrige "},
    {"ein ander Mal!'"},
    {"O nein, sie"},
    {"leiden's nicht."},
    {"'Es ist ja schon"},
    {"ein ander Mal!'"},
    {"So rufen sie"},
    {"vergnuegt."},
    {""},
    {"So ward vom "},
    {"schoenen"},
    {"Wunderland"},
    {"Das Maerchen"},
    {"ausgedacht,"},
    {"So langsam"},
    {"Stueck fuer"},
    {"Stueck erzaehlt,"},
    {"Beplaudert"},
    {"und belacht, "},
    {"Und froh, als "},
    {"es zu Ende war,"},
    {"Der Weg nach "},
    {"Haus gemacht."},
    {""},
    {"Alice!"},
    {"o nimm es"},
    {"freundlich an!"},
    {"Leg' es mit "},
    {"guet'ger Hand "},
    {"Zum Strausse,"},
    {"den Erinnerung"},
    {"Aus Kindheits-"},
    {"traeumen band,"},
    {"Gleich welken"},
    {"Bluethen,"},
    {"mitgebracht Aus"},
    {"liebem, fernen"},
    {"Land."},
    {""},
    {""},
    {"Erstes Kapitel."},
    {"Hinunter in den"},
    {"Kaninchenbau."},
    {""},
    {"Alice fing an"},
    {"sich zu"},
    {"langweilen;"},
    {"sie sass schon"},
    {"lange bei ihrer"},
    {"Schwester am"},
    {"Ufer und hatte "},
    {"nichts zu thun."},
    {"Das Buch, das"},
    {"ihre Schwester"},
    {"las, gefiel ihr"},
    {"nicht;"},
    {"denn es waren"},
    {"weder Bilder"},
    {"noch Gespraeche"},
    {"darin."},
    {"'Und was nuetzen"},
    {"Buecher,'"},
    {"dachte Alice,"},
    {"'ohne Bilder"},
    {"und Gespraeche?'"},
    {"..."},
};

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
    Serial.println("LCD_Bildschirm-vielText.ino");

    lcd.begin(16, 2);
    lcd.setRGB(farbeRot, farbeGruen, farbeBlau);
    lcd.print("Beispiel fuer");
    lcd.setCursor(0, 1);
    lcd.print("viel Text :-)");
    delay(1000);
}

void loop() {
    Serial.println("Zeige Text:");
    // immer zwei Zeilen auf einmal
    for (int i = 0; i < anzahlZeilen; i += 2) {
        lcd.clear();
        zeigeZeile(i, 0);
        zeigeZeile(i + 1, 1);
        delay(anzeigeDauer);
    }
    Serial.println("");
    delay(2000);
}

// zeige eine Zeile des Textes in der Display-Zeile 0 oder 1
void zeigeZeile(int nummer, int displayZeile) {
    TextZeile zeile;
    // memcpy_P kopiert die Zeile aus dem Programm-Speicher in den Arbeits-Speicher
    memcpy_P(&zeile, &derGanzeText[nummer], sizeof(zeile));

    Serial.println(zeile.zeichen);
    lcd.setCursor(0, displayZeile);
    lcd.print(zeile.zeichen);
}
