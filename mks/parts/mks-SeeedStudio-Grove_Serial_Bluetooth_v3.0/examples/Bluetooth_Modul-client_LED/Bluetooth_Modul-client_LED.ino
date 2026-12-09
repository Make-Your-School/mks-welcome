// Beispiel um eine LED über Bluetooth zu schalten.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Serial_Bluetooth_v3.0

#include <SoftwareSerial.h>

// auf diesem Pin empfängt der Arduino Daten vom Bluetooth-Modul (R = receive)
const int rxPin = 6;
// auf diesem Pin sendet der Arduino Daten an das Bluetooth-Modul (T = transmit)
const int txPin = 7;
// die LED, die auf dem Arduino fest verbaut ist
const int ledPin = LED_BUILTIN;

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
    Serial.println("Bluetooth_Modul-client_LED.ino");

    pinMode(rxPin, INPUT);
    pinMode(txPin, OUTPUT);
    pinMode(ledPin, OUTPUT);
    // die Geschwindigkeit des Bluetooth-Moduls
    bluetooth.begin(9600);
}

void loop() {
    // wenn neue Daten angekommen sind ...
    if (!bluetooth.available()) {
        return;
    }

    // lese ein Zeichen
    char befehl = bluetooth.read();
    if (befehl == '\n' || befehl == '\r') {
        // Zeilenende: das ignorieren wir
        return;
    }
    Serial.print("Befehl:");
    Serial.println(befehl);

    if (befehl == '1') {
        // bei einer 1: LED anschalten
        digitalWrite(ledPin, HIGH);
        Serial.println("LED an");
    } else {
        // bei jedem anderen Zeichen: LED ausschalten
        digitalWrite(ledPin, LOW);
        Serial.println("LED aus");
    }
}
