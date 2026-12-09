// Beispiel um eine LED mit dem Biege-Sensor zu dimmen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SpectraSymbol-Flex_Sensor_v1

/* basiert auf: How to use a flex sensor/resistor - Arduino Tutorial
   http://www.ardumotive.com/how-to-use-a-flex-sensor-en.html
   Dev: Michalis Vasilakis // Date: 9/7/2015 // www.ardumotive.com  */

// Analog Pin, an dem der Biege-Sensor angeschlossen ist
const int sensorPin = A0;
// PWM Pin, an dem die LED angeschlossen ist
const int ledPin = 3;

// gemessene Werte für den geraden und den gebogenen Sensor
// passe diese an deinen Sensor an.
const int wertGerade = 700;
const int wertGebogen = 900;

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
    Serial.println("Biegesensor-minimal.ino");

    pinMode(sensorPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Sensor aus (Wert zwischen 0 und 1023)
    int valRoh = analogRead(sensorPin);
    // rechne den Wert in die Helligkeit der LED um (0 bis 255)
    int helligkeit = map(valRoh, wertGerade, wertGebogen, 0, 255);
    // begrenze die Helligkeit auf den erlaubten Bereich
    helligkeit = constrain(helligkeit, 0, 255);

    analogWrite(ledPin, helligkeit);

    // gib die Werte im Seriellen Monitor aus
    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Sensor:");
    Serial.print(valRoh);
    Serial.print(",Helligkeit:");
    Serial.println(helligkeit);

    delay(100);
}
