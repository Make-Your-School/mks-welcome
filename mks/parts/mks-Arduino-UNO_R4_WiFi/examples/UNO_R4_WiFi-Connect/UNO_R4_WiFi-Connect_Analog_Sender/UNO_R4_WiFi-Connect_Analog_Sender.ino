// Beispiel: sendet einen Analogwert per WLAN an einen zweiten Arduino.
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

// Pin, an dem der Dreh-Regler angeschlossen ist
const int reglerPin = A0;
// so oft wird der Wert angezeigt (in Millisekunden)
const unsigned long anzeigeAbstand = 500;

int alterWert = -1;
unsigned long letzteAnzeige = 0;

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
    Serial.println("UNO_R4_WiFi-Connect_Analog_Sender.ino");

    verbindeMitWLAN();
    udp.begin(udpPort);
}

void loop() {
    // map rechnet den Messwert (0 bis 1023) in den Bereich 0 bis 99 um
    int wert = map(analogRead(reglerPin), 0, 1023, 0, 99);
    // nur senden, wenn sich etwas geändert hat
    if (wert != alterWert) {
        alterWert = wert;
        sendeWert(wert);
    }

    if (millis() - letzteAnzeige >= anzeigeAbstand) {
        letzteAnzeige = millis();
        // Name:Wert ohne Leerzeichen - so versteht es auch der Serielle Plotter
        Serial.print("Regler:");
        Serial.println(wert);
    }
}

// schickt den Wert an den Empfänger
void sendeWert(int wert) {
    Serial.println("sende Wert: " + String(wert));
    // der Empfänger ist der Access Point, also unser "Gateway"
    udp.beginPacket(WiFi.gatewayIP(), udpPort);
    // sende die Zahl als Text
    udp.print(wert);
    udp.endPacket();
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

// verbindet sich mit dem WLAN - und versucht es so lange bis es klappt
void verbindeMitWLAN() {
    pruefeWLANModul();

    int wlanStatus = WL_IDLE_STATUS;
    while (wlanStatus != WL_CONNECTED) {
        Serial.println("verbinde mit SSID '" + String(ssid) + "' ...");
        wlanStatus = WiFi.begin(ssid, passwort);

        // warte 10s
        Serial.print("warten ");
        for (int i = 0; i < 10; i++) {
            delay(1000);
            Serial.print(". ");
        }
        Serial.println();
    }

    Serial.println("erfolgreich mit WLAN '" + String(ssid) + "' verbunden.");
    zeigeWLANStatus();
}

// zeigt Informationen zur WLAN Verbindung
void zeigeWLANStatus() {
    // SSID = Name des WLAN Netzwerks
    Serial.print("SSID: ");
    Serial.println(WiFi.SSID());

    Serial.print("IP Adresse: ");
    Serial.println(WiFi.localIP());

    Serial.print("IP Adresse des Access Points: ");
    Serial.println(WiFi.gatewayIP());

    // RSSI = Stärke des Signals. näher an 0 ist besser
    Serial.print("Signalstärke: ");
    Serial.print(WiFi.RSSI());
    Serial.println(" dBm");
}
