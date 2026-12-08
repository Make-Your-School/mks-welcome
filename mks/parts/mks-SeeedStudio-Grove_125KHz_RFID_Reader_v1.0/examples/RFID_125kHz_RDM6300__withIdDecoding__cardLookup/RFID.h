// Funktionen um den RFID Leser (RDM630 / RDM6300) auszulesen.
// wird vom Sketch mit #include "RFID.h" eingebunden.

/*
RDM6300-125KHz-RFID

based on www.mschoeffler.de Arduino Examples
https://mschoeffler.com/2018/01/05/arduino-tutorial-how-to-use-the-rdm630-rdm6300-rfid-reader/

modified on 20 Jan 2020
by Amir Mohammad Shojaee @ Electropeak
https://electropeak.com/learn/interfacing-rdm6300-125khz-rfid-reader-module-with-arduino/

20220531 s-light.eu stefan krüger
extracted RFID code into extra file and some light tweaks.
https://github.com/s-light/MYS__52-RFID-Leser/blob/master/examples/RFID_125kHz_RDM6300__withIdDecoding/RFID_125kHz_RDM6300__withIdDecoding.ino

24.05.2025 s-light.eu stefan krüger
tweaked converting tag and checksum
*/

// Infos zum Datenformat:
// https://forum.arduino.cc/t/rdm6300-reading-format/1072597/10
// https://elty.pl/upload/download/RFID/RDM630-Spec.pdf

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom RFID Leser
const int rfidRxPin = 2;
// auf diesem Pin sendet der Arduino Daten an den RFID Leser
const int rfidTxPin = 3;

// eine Nachricht vom Leser besteht aus 14 Zeichen:
//   1 Zeichen Start
//  10 Zeichen Daten als Hex-Text (2 Version + 8 Karten ID)
//   2 Zeichen Prüfsumme als Hex-Text
//   1 Zeichen Ende
const char startZeichen = 0x02;
const char endeZeichen = 0x03;
const int versionLaenge = 2;
const int idLaenge = 8;
const int datenLaenge = versionLaenge + idLaenge;
const int pruefsummeLaenge = 2;
// Länge ohne Start und Ende
const int nachrichtLaenge = datenLaenge + pruefsummeLaenge;

// eine zweite Serielle Verbindung - zum RFID Leser
SoftwareSerial rfidSerial(rfidRxPin, rfidTxPin);

// hier wird die empfangene Nachricht gesammelt
char nachricht[nachrichtLaenge];
// Anzahl der bisher empfangenen Zeichen
int anzahlZeichen = 0;

void starteRFID() {
    // die Geschwindigkeit des RFID Lesers
    rfidSerial.begin(9600);
}

// wandelt Hex-Text (z.B. "1F") in eine Zahl um
uint32_t hexTextZuZahl(const char *text, int laenge) {
    // eine Kopie mit Ende-Markierung '\0' anlegen
    char kopie[idLaenge + 1];
    memcpy(kopie, text, laenge);
    kopie[laenge] = '\0';
    // strtoul liest einen Text als Zahl. die 16 steht für Hexadezimal
    return strtoul(kopie, NULL, 16);
}

// prüft ob die Nachricht fehlerfrei angekommen ist
bool pruefsummeStimmt() {
    uint8_t berechnet = 0;
    // je zwei Zeichen ergeben ein Byte
    for (int i = 0; i < datenLaenge; i += 2) {
        // ^= verknüpft die Bytes mit "exklusiv oder" (XOR)
        berechnet ^= hexTextZuZahl(&nachricht[i], 2);
    }
    return berechnet == hexTextZuZahl(&nachricht[datenLaenge], pruefsummeLaenge);
}

// zeigt die Teile der Nachricht an
void zeigeNachricht() {
    Serial.print("Version: ");
    Serial.write(nachricht, versionLaenge);
    Serial.println();
    Serial.print("ID (hex): ");
    Serial.write(&nachricht[versionLaenge], idLaenge);
    Serial.println();
    Serial.print("Prüfsumme: ");
    Serial.write(&nachricht[datenLaenge], pruefsummeLaenge);
    if (pruefsummeStimmt()) {
        Serial.println(" (stimmt)");
    } else {
        Serial.println(" (falsch)");
    }
}

// liest ein Zeichen vom Leser.
// gibt die Karten ID zurück, sobald eine Nachricht vollständig ist, sonst 0.
// mit leseKartenID(true) wird auch die Nachricht selbst angezeigt.
uint32_t leseKartenID(bool ausfuehrlich = false) {
    if (rfidSerial.available() == 0) {
        return 0;
    }
    char zeichen = rfidSerial.read();

    if (zeichen == startZeichen) {
        // eine neue Nachricht beginnt
        anzahlZeichen = 0;
        return 0;
    }
    if (zeichen != endeZeichen) {
        // zu lange Nachrichten werden nicht gespeichert
        if (anzahlZeichen <= nachrichtLaenge) {
            if (anzahlZeichen < nachrichtLaenge) {
                nachricht[anzahlZeichen] = zeichen;
            }
            anzahlZeichen++;
        }
        return 0;
    }

    // das Ende ist erreicht: stimmt die Länge?
    if (anzahlZeichen != nachrichtLaenge) {
        return 0;
    }
    if (ausfuehrlich) {
        zeigeNachricht();
    }
    if (!pruefsummeStimmt()) {
        return 0;
    }
    return hexTextZuZahl(&nachricht[versionLaenge], idLaenge);
}

// die ID mit 10 Stellen - so ist sie oft auf die Karte gedruckt
String kartenIDAlsText(uint32_t id) {
    String text = String(id);
    while (text.length() < 10) {
        text = "0" + text;
    }
    return text;
}
