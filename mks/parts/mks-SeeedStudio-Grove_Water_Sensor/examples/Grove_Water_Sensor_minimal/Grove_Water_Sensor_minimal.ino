// minimal Beispiel für den Wasser Sensor.
// für eine Anleitung schaue in die readme.md Datei.

#define WATER_SENSOR 2

void setup()
{
  Serial.begin (115200);
  pinMode(WATER_SENSOR, INPUT);
}
void loop()
{
  Serial.println(digitalRead(WATER_SENSOR));
  delay(500);
}
