// minimal Beispiel für den Druck Sensor (FSR).
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-generic-Force_Sensitive_Resistor

// basiert auf: www.ladyada.net/learn/sensors/fsr.html

// Analog Pin, an dem der Sensor angeschlossen ist
const int sensorPin = A0;
// Pin der LED (muss ein PWM Pin sein)
const int ledPin = 11;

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
    Serial.println("Drucksensor-minimal.ino");

    pinMode(ledPin, OUTPUT);
}

void loop() {
    // analogRead liefert einen Wert von 0 bis 1023
    int sensorWert = analogRead(sensorPin);
    // die LED versteht nur Werte von 0 bis 255 - map rechnet den Wert um
    int helligkeit = map(sensorWert, 0, 1023, 0, 255);
    // analogWrite stellt die Helligkeit der LED ein
    analogWrite(ledPin, helligkeit);

    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Sensor:");
    Serial.print(sensorWert);
    Serial.print(",Helligkeit:");
    Serial.println(helligkeit);

    delay(100);
}
