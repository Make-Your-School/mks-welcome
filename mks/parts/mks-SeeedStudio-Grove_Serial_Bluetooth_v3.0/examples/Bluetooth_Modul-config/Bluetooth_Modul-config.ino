// Beispiel um das Bluetooth Modul zu konfigurieren.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Serial_Bluetooth_v3.0

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom Bluetooth-Modul (R = receive)
const int rxPin = 6;
// auf diesem Pin sendet der Arduino Daten an das Bluetooth-Modul (T = transmit)
const int txPin = 7;

// Bluetooth Modul an D6 auf dem Grove Shield anschließen
SoftwareSerial bluetooth(rxPin, txPin);

// Das Modul versteht einen Befehl nur, wenn er am Stück ankommt.
// Darum sammeln wir die Zeichen vom Computer und schicken sie dann alle zusammen.
const int puffergroesse = 32;
char puffer[puffergroesse];
int pufferAnzahl = 0;
// so lange warten wir nach dem letzten Zeichen, bevor wir senden (in Millisekunden)
const unsigned long pauseVorSenden = 1500;
unsigned long letztesZeichenZeit = 0;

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
    Serial.println("Bluetooth_Modul-config.ino");

    pinMode(rxPin, INPUT);
    pinMode(txPin, OUTPUT);
    // die Geschwindigkeit des Bluetooth-Moduls
    bluetooth.begin(9600);
    Serial.println("Los geht's: sende AT Befehle an das Modul");
}

void loop() {
    // Daten vom Bluetooth-Modul an den Computer weiterleiten
    if (bluetooth.available()) {
        Serial.write(bluetooth.read());
    }

    // Zeichen vom Computer (Seriellen Monitor) sammeln
    while (Serial.available()) {
        char zeichen = Serial.read();
        letztesZeichenZeit = millis();
        if (zeichen == '\n' || zeichen == '\r') {
            // Zeilenende: der Befehl ist fertig. Das Zeichen selbst schicken wir nicht mit
            sendePuffer();
        } else if (pufferAnzahl < puffergroesse) {
            puffer[pufferAnzahl] = zeichen;
            pufferAnzahl++;
        }
    }

    // kommt längere Zeit nichts mehr, ist der Befehl fertig (z.B. "No line ending")
    if (pufferAnzahl > 0 && (millis() - letztesZeichenZeit) > pauseVorSenden) {
        sendePuffer();
    }
}

// schicke alle gesammelten Zeichen auf einmal an das Bluetooth-Modul
void sendePuffer() {
    if (pufferAnzahl > 0) {
        bluetooth.write(puffer, pufferAnzahl);
        pufferAnzahl = 0;
    }
}
