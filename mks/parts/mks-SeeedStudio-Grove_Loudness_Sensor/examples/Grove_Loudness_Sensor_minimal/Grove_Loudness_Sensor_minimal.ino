// minimal Beispiel für den Lautstärke Sensor.
// für eine Anleitung schaue in die readme.md Datei.

int loudness;

void setup()
{
    Serial.begin(115200);
}

void loop()
{
    loudness = analogRead(0);
    Serial.println(loudness);
    delay(200);
}
