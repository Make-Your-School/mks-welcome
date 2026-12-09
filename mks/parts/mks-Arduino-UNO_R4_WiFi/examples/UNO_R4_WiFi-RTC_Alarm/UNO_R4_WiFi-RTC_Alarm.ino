// Beispiel für die eingebaute Uhr (RTC) mit einem Alarm.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-Arduino-UNO_R4_WiFi

#include "RTC.h"

// so oft wird die Uhrzeit angezeigt (in Millisekunden)
const unsigned long anzeigeAbstand = 1000;
// bei dieser Sekunde löst der Alarm aus
const int alarmSekunde = 0;

bool ledIstAn = false;
// wird vom Alarm gesetzt. volatile: kann sich jederzeit ändern
volatile bool alarmAusgeloest = false;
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
    Serial.println("UNO_R4_WiFi-RTC_Alarm.ino");

    pinMode(LED_BUILTIN, OUTPUT);

    // Verbindung zur RTC (real-time-clock) herstellen
    RTC.begin();

    // die Uhr muss einmal gestellt werden: Tag, Monat, Jahr, Stunde, Minute, Sekunde.
    // für dieses Beispiel ist egal welches Datum und welche Uhrzeit.
    RTCTime startUhrzeit(3, Month::FEBRUARY, 2026, 13, 3, 1, DayOfWeek::TUESDAY,
                         SaveLight::SAVING_TIME_INACTIVE);
    RTC.setTime(startUhrzeit);
    zeigeZeit(startUhrzeit);

    // der Alarm soll jedes mal auslösen, wenn die Sekunden gleich alarmSekunde sind
    RTCTime alarmZeit;
    alarmZeit.setSecond(alarmSekunde);
    // nur die Sekunden sollen verglichen werden
    AlarmMatch vergleich;
    vergleich.addMatchSecond();
    // beim Alarm soll die Funktion merkeAlarm aufgerufen werden
    RTC.setAlarmCallback(merkeAlarm, alarmZeit, vergleich);
}

void loop() {
    if (alarmAusgeloest) {
        alarmAusgeloest = false;
        behandleAlarm();
    }

    if (millis() - letzteAnzeige >= anzeigeAbstand) {
        letzteAnzeige = millis();
        RTCTime jetzt;
        RTC.getTime(jetzt);
        zeigeZeit(jetzt);
    }
}

// wird beim Alarm von der Hardware aufgerufen (Interrupt).
// deshalb darf hier z.B. kein Serial.println() stehen - wir merken uns den Alarm nur.
// https://github.com/arduino/ArduinoCore-renesas/blob/main/libraries/RTC/src/RTC.cpp#L656
void merkeAlarm() {
    alarmAusgeloest = true;
}

void behandleAlarm() {
    // LED umschalten: aus wird an, an wird aus
    ledIstAn = !ledIstAn;
    digitalWrite(LED_BUILTIN, ledIstAn);
    Serial.println("Alarm!!");
}

// zeigt Datum und Uhrzeit als TT.MM.JJJJ - HH:MM:SS
void zeigeZeit(RTCTime &zeit) {
    zeigeZweiStellig(zeit.getDayOfMonth());
    Serial.print(".");
    // Month2int macht aus dem Monat eine Zahl
    zeigeZweiStellig(Month2int(zeit.getMonth()));
    Serial.print(".");
    Serial.print(zeit.getYear());
    Serial.print(" - ");
    zeigeZweiStellig(zeit.getHour());
    Serial.print(":");
    zeigeZweiStellig(zeit.getMinutes());
    Serial.print(":");
    zeigeZweiStellig(zeit.getSeconds());
    Serial.println();
}

// Zahlen unter 10 bekommen eine führende 0
void zeigeZweiStellig(int zahl) {
    if (zahl < 10) {
        Serial.print(0);
    }
    Serial.print(zahl);
}
