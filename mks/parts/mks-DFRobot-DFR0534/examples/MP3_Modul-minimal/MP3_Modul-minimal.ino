// minimal Beispiel für das MP3 Modul DFR0534.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-DFRobot-DFR0534

#include <DFR0534.h>
#include <SoftwareSerial.h>

// Pin, an dem der Arduino vom Modul empfängt (Modul T)
const int empfangenPin = A0;
// Pin, an dem der Arduino zum Modul sendet (Modul R, mit 10K Widerstand)
const int sendenPin = A1;
// Lautstärke (0 bis 30)
const int lautstaerke = 18;
// so lange läuft jeder Sound, bevor der nächste startet (in Millisekunden)
const int abspielDauer = 4000;

// serielle Verbindung zum MP3 Modul
SoftwareSerial mp3Seriell(empfangenPin, sendenPin);
// das MP3 Modul
DFR0534 mp3Modul(mp3Seriell);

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
    Serial.println("MP3_Modul-minimal.ino");

    // das Modul spricht mit 9600 (nicht 115200)
    mp3Seriell.begin(9600);
    mp3Modul.setVolume(lautstaerke);
}

void loop() {
    // Dateinamen haben dieses Format:
    // "/01BELL*MP3" für die Datei 01BELL.mp3
    // - Schrägstrich am Anfang, der Punkt fällt weg
    // - der Datei-Typ (MP3 oder WAV) muss angegeben werden
    // - nur GROSSBUCHSTABEN verwenden
    // - ist der Name kürzer als 8 Zeichen, fülle mit Leerzeichen
    //   oder mit * auf (* steht für alle restlichen Zeichen)

    Serial.println("Spiele: /01BELL*MP3");
    mp3Modul.playFileByName("/01BELL*MP3");
    delay(abspielDauer);

    Serial.println("Spiele: /02DOOR*WAV");
    mp3Modul.playFileByName("/02DOOR*WAV");
    delay(abspielDauer);

    Serial.println("Spiele: /03*MP3");
    mp3Modul.playFileByName("/03*MP3");
    delay(abspielDauer);
}
