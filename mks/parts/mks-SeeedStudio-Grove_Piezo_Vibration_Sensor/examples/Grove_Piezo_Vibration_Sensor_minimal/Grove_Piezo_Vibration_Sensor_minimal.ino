// minimal Beispiel für den Piezo Vibrations Sensor.
// für eine Anleitung schaue in die readme.md Datei.

// Nutze digitalen Pin13 um anzuzeigen, ob eine Vibration detektiert wird.
const int ledPin=13;
// Alternativ kann auch über die Serielle Ausgabe der Zustand von Pin13 ausgegeben werden. Somit wird keine LED benötigt.

void setup() {
    Serial.begin(115200);
    pinMode(ledPin,OUTPUT);
}

void loop() {
    int sensorState = digitalRead(2);
    Serial.println(sensorState);
    delay(100);
    if(sensorState == HIGH)
    {
        digitalWrite(ledPin,HIGH);
    }
    else
    {
        digitalWrite(ledPin,LOW);
    }
}
