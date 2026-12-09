// Beispiel um die Daten des GPS Moduls mit der Library TinyGPSPlus auszuwerten.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_GPS_v1.2

#include <SoftwareSerial.h>
#include <TinyGPSPlus.h>

// auf diesem Pin empfängt der Arduino Daten vom GPS Modul
const int rxPin = 2;
// auf diesem Pin sendet der Arduino Daten an das GPS Modul
const int txPin = 3;
// so oft werden die Werte angezeigt (in Millisekunden)
const unsigned long anzeigeIntervall = 1000;

SoftwareSerial gpsSerial(rxPin, txPin);
// die Library wertet die Daten des GPS Moduls für uns aus
TinyGPSPlus gps;

// Zeitpunkt der letzten Anzeige
unsigned long letzteAnzeige = 0;
// Anzahl der Zeichen, die bis zur letzten Anzeige empfangen wurden
unsigned long letzteZeichenAnzahl = 0;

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
    Serial.println("GPS-TinyGPSPlus.ino");

    // die Geschwindigkeit des GPS Moduls
    gpsSerial.begin(9600);
}

void loop() {
    // gib alle empfangenen Zeichen an die Library weiter
    while (gpsSerial.available()) {
        gps.encode(gpsSerial.read());
    }

    if (millis() - letzteAnzeige >= anzeigeIntervall) {
        letzteAnzeige = millis();
        zeigeDaten();
    }
}

void zeigeDaten() {
    Serial.println();

    // sind seit der letzten Anzeige neue Zeichen angekommen?
    if (gps.charsProcessed() == letzteZeichenAnzahl) {
        Serial.println("keine Daten vom GPS Modul - prüfe die Verkabelung!");
        return;
    }
    letzteZeichenAnzahl = gps.charsProcessed();

    Serial.print("Satelliten: ");
    Serial.println(gps.satellites.value());

    // ist eine aktuelle Position (nicht älter als 2s) bekannt?
    if (!gps.location.isValid() || gps.location.age() > 2000) {
        Serial.println("warte auf GPS Signal..");
        return;
    }

    zeigePosition();
    zeigeDatumUndZeit();
    zeigeKartenLink();
}

void zeigePosition() {
    Serial.print("Position: ");
    // 6 Nachkommastellen
    Serial.print(gps.location.lat(), 6);
    Serial.print(", ");
    Serial.println(gps.location.lng(), 6);

    Serial.print("Höhe: ");
    Serial.print(gps.altitude.meters(), 1);
    Serial.print(" m → Geschwindigkeit: ");
    Serial.print(gps.speed.kmph(), 1);
    Serial.println(" km/h");
}

void zeigeDatumUndZeit() {
    if (!gps.date.isValid() || !gps.time.isValid()) {
        return;
    }
    Serial.print("Datum: ");
    zeigeZweistellig(gps.date.day());
    Serial.print(".");
    zeigeZweistellig(gps.date.month());
    Serial.print(".");
    Serial.print(gps.date.year());

    // GPS liefert die Weltzeit UTC, nicht die deutsche Zeit
    Serial.print(" → Uhrzeit (UTC): ");
    zeigeZweistellig(gps.time.hour());
    Serial.print(":");
    zeigeZweistellig(gps.time.minute());
    Serial.print(":");
    zeigeZweistellig(gps.time.second());
    Serial.println();
}

// gibt Zahlen kleiner als 10 mit führender Null aus
void zeigeZweistellig(int zahl) {
    if (zahl < 10) {
        Serial.print("0");
    }
    Serial.print(zahl);
}

void zeigeKartenLink() {
    Serial.print("Karte: https://www.openstreetmap.org/?mlat=");
    Serial.print(gps.location.lat(), 6);
    Serial.print("&mlon=");
    Serial.print(gps.location.lng(), 6);
    Serial.print("#map=17/");
    Serial.print(gps.location.lat(), 6);
    Serial.print("/");
    Serial.println(gps.location.lng(), 6);
}
