// minimal Beispiel für den Magnet Schalter.
// für eine Anleitung schaue in die readme.md Datei.

/*******************************************************************************/

/*macro definitions of magnetic pin and LED pin*/
#define MAGNECTIC_SWITCH 2
//the on board LED of the Arduino or Seeeduino
#define LED 13

void setup()
{
    pinsInit();
}

void loop() 
{
    //if the magnetic switch is near the magnet?
    if(isNearMagnet())
    {
        turnOnLED();
    }
    else
    {
        turnOffLED();
    }
}
void pinsInit()
{
    pinMode(MAGNECTIC_SWITCH, INPUT);
    pinMode(LED,OUTPUT);
}

/*If the magnetic switch is near the magnet, it will return ture, */
/*otherwise it will return false                                */
boolean isNearMagnet()
{
    int sensorValue = digitalRead(MAGNECTIC_SWITCH);
    //if the sensor value is HIGH?
    if(sensorValue == HIGH)
    {
        //yes,return ture
        return true;
    }
    else
    {
        //no,return false
        return false;
    }
}
void turnOnLED()
{
    digitalWrite(LED,HIGH);
}
void turnOffLED()
{
    digitalWrite(LED,LOW);
}
