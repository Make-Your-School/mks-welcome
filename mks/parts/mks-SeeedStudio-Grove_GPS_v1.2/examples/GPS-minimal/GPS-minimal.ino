// minimal Beispiel um Daten vom GPS Modul zu empfangen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_GPS_v1.2

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom GPS Modul
const int rxPin = 2;
// auf diesem Pin sendet der Arduino Daten an das GPS Modul
const int txPin = 3;
// Größe des Zwischenspeichers
const int speicherGroesse = 64;

// eine zweite Serielle Verbindung - zum GPS Modul
SoftwareSerial gpsSerial(rxPin, txPin);

// Zwischenspeicher für die empfangenen Daten
unsigned char speicher[speicherGroesse];
// Anzahl der Zeichen im Zwischenspeicher
int anzahl = 0;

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
    Serial.println("GPS-minimal.ino");

    // die Geschwindigkeit des GPS Moduls
    gpsSerial.begin(9600);
}

void loop() {
    // wenn Daten vom GPS Modul ankommen..
    if (gpsSerial.available()) {
        // lese alle Daten in den Zwischenspeicher
        while (gpsSerial.available() && anzahl < speicherGroesse) {
            speicher[anzahl] = gpsSerial.read();
            anzahl = anzahl + 1;
        }
        // sende den Zwischenspeicher an den Computer
        Serial.write(speicher, anzahl);
        // der Zwischenspeicher ist wieder leer
        anzahl = 0;
    }
    // wenn Daten vom Computer ankommen..
    if (Serial.available()) {
        // ..sende sie an das GPS Modul
        gpsSerial.write(Serial.read());
    }
}
