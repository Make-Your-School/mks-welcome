// Beispiel: empfängt den Zustand eines Tasters per WLAN von einem zweiten Arduino.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Arduino-UNO_R4_WiFi

// die WLAN Zugangsdaten stehen in der Datei arduino_secrets.h
#include "arduino_secrets.h"
#include <WiFiS3.h>
#include <WiFiUdp.h>

char ssid[] = SECRET_SSID;
char passwort[] = SECRET_PASS;

// über diesen UDP Port reden Sender und Empfänger
const unsigned int udpPort = 2390;
WiFiUDP udp;

// die LED, die geschaltet wird
const int ledPin = LED_BUILTIN;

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
    Serial.println("UNO_R4_WiFi-Connect_Empfaenger.ino");

    pinMode(ledPin, OUTPUT);
    starteAccessPoint();
    udp.begin(udpPort);
}

void loop() {
    pruefeEmpfang();
}

void pruefeEmpfang() {
    // parsePacket gibt die Größe eines empfangenen Pakets zurück, 0 = nichts da
    if (udp.parsePacket() == 0) {
        return;
    }
    // das Paket enthält ein Byte: 1 oder 0
    bool istGedrueckt = udp.read() == 1;
    digitalWrite(ledPin, istGedrueckt);

    Serial.print("empfangen von ");
    Serial.print(udp.remoteIP());
    if (istGedrueckt) {
        Serial.println(": Taster gedrückt");
    } else {
        Serial.println(": Taster losgelassen");
    }
}

// prüft ob das WLAN Modul bereit ist
void pruefeWLANModul() {
    if (WiFi.status() == WL_NO_MODULE) {
        Serial.println("Verbindung zum WLAN Modul fehlgeschlagen!");
        // hier geht es nicht weiter: Endlosschleife
        while (true) {
        }
    }

    if (String(WiFi.firmwareVersion()) < WIFI_FIRMWARE_LATEST_VERSION) {
        Serial.println("Bitte die Firmware des WLAN Moduls aktualisieren:");
        Serial.println("https://support.arduino.cc/hc/en-us/articles/"
                       "9670986058780-Update-the-connectivity-module-firmware-on-UNO-R4-WiFi");
    }
}

// erzeugt ein eigenes WLAN Netzwerk (Access Point)
void starteAccessPoint() {
    pruefeWLANModul();

    // die IP Adresse des Access Points
    WiFi.config(IPAddress(192, 168, 4, 1));

    Serial.println("starte Access Point mit Namen: " + String(ssid));
    if (WiFi.beginAP(ssid, passwort) != WL_AP_LISTENING) {
        Serial.println("Fehler beim Erzeugen des Access Points. STOP.");
        // hier geht es nicht weiter: Endlosschleife
        while (true) {
        }
    }

    // warte kurz, bis das Netzwerk bereit ist
    delay(1000);
    Serial.println("Access Point '" + String(ssid) + "' ist aktiv.");
    zeigeWLANStatus();
}

// zeigt Informationen zur WLAN Verbindung
void zeigeWLANStatus() {
    // SSID = Name des WLAN Netzwerks
    Serial.print("SSID: ");
    Serial.println(WiFi.SSID());

    Serial.print("IP Adresse: ");
    Serial.println(WiFi.localIP());

    // RSSI = Stärke des Signals. näher an 0 ist besser
    Serial.print("Signalstärke: ");
    Serial.print(WiFi.RSSI());
    Serial.println(" dBm");
}
