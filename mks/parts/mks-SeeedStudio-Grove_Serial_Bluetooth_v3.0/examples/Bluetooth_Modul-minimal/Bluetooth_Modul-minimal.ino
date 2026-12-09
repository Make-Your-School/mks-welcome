// minimal Test für das Bluetooth Modul: sende AT und zeige die Antwort.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Serial_Bluetooth_v3.0

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom Bluetooth-Modul (R = receive)
const int rxPin = 6;
// auf diesem Pin sendet der Arduino Daten an das Bluetooth-Modul (T = transmit)
const int txPin = 7;

// Bluetooth Modul an D6 auf dem Grove Shield anschließen
SoftwareSerial bluetooth(rxPin, txPin);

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
    Serial.println("Bluetooth_Modul-minimal.ino");

    pinMode(rxPin, INPUT);
    pinMode(txPin, OUTPUT);
    // die Geschwindigkeit des Bluetooth-Moduls
    bluetooth.begin(9600);
    delay(500);

    // frage das Modul, ob es da ist. Es antwortet mit OK
    Serial.println("sende: AT");
    bluetooth.print("AT");
}

void loop() {
    // zeige alles was das Bluetooth-Modul sendet im Seriellen Monitor
    if (bluetooth.available()) {
        Serial.write(bluetooth.read());
    }
}
