// minimal Beispiel für den Infrarot Näherungs-Schalter.
// für eine Anleitung schaue in die readme.md Datei.

void setup()  {
    Serial.begin(115200);
    pinMode(6,INPUT);
}
void loop()  {
    while(1)  {
        delay(500);
        if(digitalRead(6)==LOW)  {
            Serial.println("Somebody is here.");
        }
        else  {
            Serial.println("Nobody.");
        }
    }
}
