// minimal Beispiel für den Feuchtigkeits Sensor.
// für eine Anleitung schaue in die readme.md Datei.

int sensorPin = A0;
int sensorValue = 0;

void setup() {
    Serial.begin(115200);
}
void loop() {
    // read the value from the sensor:
    sensorValue = analogRead(sensorPin);
    Serial.print("Moisture = " );
    Serial.println(sensorValue);
    delay(1000);
}
