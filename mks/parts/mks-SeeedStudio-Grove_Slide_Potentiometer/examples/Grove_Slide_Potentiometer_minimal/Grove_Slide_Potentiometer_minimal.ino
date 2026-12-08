// minimal Beispiel für den Schiebe-Regler.
// für eine Anleitung schaue in die readme.md Datei.

// Analog Pin, an dem der Schiebe-Regler angeschlossen ist
int adcPin = A0;
// Pin der LED
int ledPin = A1;
// gemessener Wert
int adcIn = 0;
void setup() {
    // Verbindung zum Computer starten
    Serial.begin(115200);
    // der LED Pin ist ein Ausgang
    pinMode(ledPin, OUTPUT);
    Serial.println("Sliding Potentiometer Test Code!!");
}
void loop() {
    // lese den Sensor aus
    adcIn = analogRead(adcPin);
    // ist der Wert größer als 500, leuchtet die LED
    if (adcIn > 500)
        digitalWrite(ledPin, HIGH);
    else
        digitalWrite(ledPin, LOW);
    Serial.println(adcIn);
    delay(100);
}
