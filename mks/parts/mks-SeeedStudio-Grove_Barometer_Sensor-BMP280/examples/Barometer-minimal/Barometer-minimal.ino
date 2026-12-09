// minimal Beispiel für den Barometer Sensor BMP280.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Barometer_Sensor-BMP280

/*
 * bmp280_example.ino
 * Example sketch for BMP280
 *
 * Copyright (c) 2016 seeed technology inc.
 * Website    : www.seeedstudio.com
 * Author     : Lambor, CHN
 * Create Time:
 * Change Log :
 *
 * The MIT License (MIT)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */

#include "Seeed_BMP280.h"
#include <Wire.h>

BMP280 barometer;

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
    Serial.println("Barometer-minimal.ino");

    // starte den Sensor. das ! bedeutet: wenn das nicht klappt..
    if (!barometer.init()) {
        Serial.println("Sensor nicht gefunden - prüfe die Verkabelung!");
    }
}

void loop() {
    // Temperatur in °C lesen
    float temperatur = barometer.getTemperature();
    // Luftdruck in Pascal lesen
    float luftdruck = barometer.getPressure();
    // Höhe in Metern aus dem Luftdruck berechnen
    float hoehe = barometer.calcAltitude(luftdruck);

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Temperatur_°C:");
    Serial.print(temperatur);
    Serial.print(",Luftdruck_Pa:");
    // ohne Nachkommastellen
    Serial.print(luftdruck, 0);
    Serial.print(",Höhe_m:");
    Serial.println(hoehe);

    delay(1000);
}
