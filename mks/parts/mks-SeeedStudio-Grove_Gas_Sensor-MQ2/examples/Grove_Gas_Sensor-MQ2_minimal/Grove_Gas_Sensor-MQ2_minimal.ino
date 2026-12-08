// minimal Beispiel für den Gas Sensor MQ2.
// für eine Anleitung schaue in die readme.md Datei.

void setup() {
    Serial.begin(115200);
}

void loop() {
    float sensor_volt;
    float sensorValue;

    sensorValue = analogRead(A0);
    sensor_volt = sensorValue/1024*5.0;

    Serial.print("sensor_volt = ");
    Serial.print(sensor_volt);
    Serial.println("V");
    delay(1000);
}
