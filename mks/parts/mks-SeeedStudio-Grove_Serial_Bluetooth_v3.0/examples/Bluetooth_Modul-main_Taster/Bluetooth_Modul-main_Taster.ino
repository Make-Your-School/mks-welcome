// Beispiel um den Zustand eines Tasters per Bluetooth zu senden.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Serial_Bluetooth_v3.0

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom Bluetooth-Modul (R = receive)
const int rxPin = 6;
// auf diesem Pin sendet der Arduino Daten an das Bluetooth-Modul (T = transmit)
const int txPin = 7;
// Pin, an dem der Taster angeschlossen ist
const int tasterPin = A0;

SoftwareSerial bluetooth(rxPin, txPin);

// hier merken wir uns den letzten Zustand des Tasters
int tasterZustandAlt = LOW;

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
    Serial.println("Bluetooth_Modul-main_Taster.ino");

    pinMode(tasterPin, INPUT);
    pinMode(rxPin, INPUT);
    pinMode(txPin, OUTPUT);

    // die Geschwindigkeit des Bluetooth-Moduls
    bluetooth.begin(9600);
    delay(500);

    // konfiguriere das Bluetooth-Modul als *main*
    bluetooth.print("AT+DEFAULT");
    delay(100);
    bluetooth.print("AT+ROLEM");
    delay(100);
}

void loop() {
    // Antworten des Bluetooth-Moduls im Seriellen Monitor anzeigen
    if (bluetooth.available()) {
        Serial.write(bluetooth.read());
    }

    int tasterZustand = digitalRead(tasterPin);
    // nur senden wenn sich der Zustand verändert hat
    if (tasterZustand != tasterZustandAlt) {
        tasterZustandAlt = tasterZustand;
        if (tasterZustand == HIGH) {
            bluetooth.print('1');
            Serial.println("Taster gedrückt → sende 1");
        } else {
            bluetooth.print('0');
            Serial.println("Taster losgelassen → sende 0");
        }
        // kurz warten um den Taster zu *entprellen*
        delay(30);
    }
}
