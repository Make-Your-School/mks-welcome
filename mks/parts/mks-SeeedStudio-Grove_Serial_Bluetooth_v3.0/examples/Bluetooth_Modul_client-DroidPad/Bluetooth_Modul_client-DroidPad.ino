// Beispiel um eine LED mit der App DroidPad über Bluetooth zu schalten.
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
    Serial.println("Bluetooth_Modul_client-DroidPad.ino");

    pinMode(rxPin, INPUT);
    pinMode(txPin, OUTPUT);
    pinMode(ledPin, OUTPUT);
    // die Geschwindigkeit des Bluetooth-Moduls
    bluetooth.begin(9600);
}

void loop() {
    // wenn neue Daten angekommen sind ...
    if (bluetooth.available()) {
        leseBefehl();
    }
}

// DroidPad sendet: Name des Bedien-Elements, Art des Elements, Aktion (mit Komma getrennt)
void leseBefehl() {
    String name = bluetooth.readStringUntil(',');
    String art = bluetooth.readStringUntil(',');
    String aktion = bluetooth.readStringUntil('\n');
    Serial.println("empfangener Befehl:");
    Serial.println("    Name:" + name);
    Serial.println("    Art:" + art);
    Serial.println("    Aktion:" + aktion);
    bearbeiteBefehl(name, aktion);
}

void bearbeiteBefehl(String name, String aktion) {
    // wir reagieren nur auf einen Klick auf das Element mit dem Namen led
    if (name != "led" || aktion != "CLICK") {
        return;
    }

    // wechsle den Zustand der LED
    // lese den Pin: HIGH oder LOW
    bool ledAn = !digitalRead(ledPin);
    digitalWrite(ledPin, ledAn);

    // sende den Zustand an die App zurück. Die App erwartet ihn als JSON
    if (ledAn) {
        Serial.println("LED an: sende ON an die App");
        bluetooth.println("{\"id\": \"led\",\"type\": \"LED\",\"state\": \"ON\"}");
    } else {
        Serial.println("LED aus: sende OFF an die App");
        bluetooth.println("{\"id\": \"led\",\"type\": \"LED\",\"state\": \"OFF\"}");
    }
    bluetooth.flush();
}
