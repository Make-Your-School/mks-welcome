// minimal Beispiel um den UV-Index zu messen.
// für eine Anleitung schaue in die readme.md Datei.

// modified by Victor
// to calculate UV index directly
void setup() {
    Serial.begin(115200);
}

void loop() {
    int sensorValue;
    long sum = 0;
    // messe 1024 mal und addiere die Werte
    for (int i = 0; i < 1024; i++) {
        sensorValue = analogRead(A0);
        sum = sensorValue + sum;
        delay(2);
    }
    // berechne den Mittelwert
    long meanVal = sum / 1024;
    Serial.print("The current UV index is:");
    // rechne den Wert in den UV-Index um (Formel laut Schaltplan des Sensors)
    Serial.print((meanVal * 1000 / 4.3 - 83) / 21);
    Serial.print("\n");
    delay(20);
}
