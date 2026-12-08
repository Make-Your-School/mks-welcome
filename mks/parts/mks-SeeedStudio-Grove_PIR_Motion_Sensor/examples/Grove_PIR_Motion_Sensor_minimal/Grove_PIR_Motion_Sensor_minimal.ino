// minimal Beispiel für den Bewegungs Sensor.
// für eine Anleitung schaue in die readme.md Datei.

/*macro definitions of PIR motion sensor pin and LED pin*/
//Use pin 2 to receive the signal from the module
#define PIR_MOTION_SENSOR 2

void setup()
{
    pinMode(PIR_MOTION_SENSOR, INPUT);
    Serial.begin(115200);  

}

void loop()
{
    //if it detects the moving people?
    if(digitalRead(PIR_MOTION_SENSOR))
        Serial.println("Hi,people is coming");
    else
        Serial.println("Watching");

 delay(200);
}
