// minimal Beispiel um Temperaturen berührungslos zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Digital_Infrared_Temperature_Sensor

#include <I2cMaster.h>

#include "MLX90615.h"

// die I2C Schnittstelle des Arduino (mit eingeschalteten PullUp Widerständen)
TwiMaster i2c(true);
MLX90615 sensor(DEVICE_ADDR, &i2c);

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
    Serial.println("IRTemperatursensor-minimal.ino");
}

void loop() {
    float objekt = sensor.getTemperature(MLX90615_OBJECT_TEMPERATURE);
    float umgebung = sensor.getTemperature(MLX90615_AMBIENT_TEMPERATURE);

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Objekt_°C:");
    Serial.print(objekt);
    Serial.print(",Umgebung_°C:");
    Serial.println(umgebung);

    delay(1000);
}
