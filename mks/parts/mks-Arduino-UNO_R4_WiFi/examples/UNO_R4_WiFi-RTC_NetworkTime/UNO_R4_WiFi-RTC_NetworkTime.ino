// Beispiel: holt die Uhrzeit aus dem Internet und zeigt sie auf der LED-Matrix.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Arduino-UNO_R4_WiFi

// Achtung: installiere die Libraries "NTPClient" und "ArduinoGraphics"!
#include "RTC.h"
#include <NTPClient.h>

// die WLAN Zugangsdaten stehen in der Datei arduino_secrets.h
#include "arduino_secrets.h"
#include <WiFiS3.h>
#include <WiFiUdp.h>

// ArduinoGraphics muss vor der Arduino_LED_Matrix Library eingebunden werden
#include <ArduinoGraphics.h>
#include <Arduino_LED_Matrix.h>

char ssid[] = SECRET_SSID;
char passwort[] = SECRET_PASS;

// Unterschied zur Weltzeit (UTC) in Stunden. Winterzeit: 1, Sommerzeit: 2
const int zeitzoneStunden = 1;

WiFiUDP udp;
// NTP = Network Time Protocol
NTPClient ntpClient(udp);
ArduinoLEDMatrix matrix;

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
    Serial.println("UNO_R4_WiFi-RTC_NetworkTime.ino");

    matrix.begin();
    // solange wir die Uhrzeit nicht kennen
    zeigeFragezeichen();

    verbindeMitWLAN();
    RTC.begin();
    stelleUhr();
}

void loop() {
    // läuft solange, bis die Uhrzeit einmal durchgelaufen ist
    zeigeUhrzeit();
}

void stelleUhr() {
    Serial.println("frage die Uhrzeit beim NTP Server an...");
    ntpClient.begin();
    // forceUpdate meldet, ob eine Antwort kam. sonst versuchen wir es nochmal
    while (!ntpClient.forceUpdate()) {
        Serial.println("keine Antwort - neuer Versuch");
        delay(2000);
    }

    // die "Unix Zeit" zählt die Sekunden seit dem 1.1.1970
    unsigned long unixZeit = ntpClient.getEpochTime() + (zeitzoneStunden * 3600);
    RTCTime neueZeit(unixZeit);
    RTC.setTime(neueZeit);

    RTCTime jetzt;
    RTC.getTime(jetzt);
    Serial.println("die Uhr ist nun gestellt: " + String(jetzt));
}

void zeigeFragezeichen() {
    matrix.beginDraw();
    matrix.clear();
    matrix.stroke(0xFFFFFFFF);
    matrix.textFont(Font_5x7);
    matrix.text("??", 0, 0);
    matrix.endDraw();
}

void zeigeUhrzeit() {
    RTCTime jetzt;
    RTC.getTime(jetzt);
    // Platz für "HH:MM:SS" und die Ende-Markierung
    char text[9];
    // sprintf setzt die Zahlen in den Text ein. %02d = zweistellig
    sprintf(text, "%02d:%02d:%02d", jetzt.getHour(), jetzt.getMinutes(), jetzt.getSeconds());

    matrix.beginDraw();
    matrix.textScrollSpeed(80);
    matrix.stroke(0xFFFFFFFF);
    matrix.textFont(Font_5x7);
    matrix.beginText(0, 0, 0xFFFFFF);
    matrix.println(text);
    matrix.endText(SCROLL_LEFT);
    matrix.endDraw();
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

    // RSSI = Stärke des Signals. näher an 0 ist besser
    Serial.print("Signalstärke: ");
    Serial.print(WiFi.RSSI());
    Serial.println(" dBm");
}
