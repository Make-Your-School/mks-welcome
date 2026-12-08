// minimal Beispiel um den UV-Index zu messen.
// für eine Anleitung schaue in die readme.md Datei.

// modified by Victor
// to calculate UV index directly
void setup(){

    Serial.begin(115200);
}

void loop()
{
    int sensorValue;
    long  sum=0;
    // accumulate readings for 1024 times
    for(int i=0;i<1024;i++)
    {
        sensorValue=analogRead(A0);
        sum=sensorValue+sum;
        delay(2);
    }
    // get mean value
    long meanVal = sum/1024;
    Serial.print("The current UV index is:");
    // get a detailed calculating expression for UV index in schematic files.
    Serial.print((meanVal*1000/4.3-83)/21);
    Serial.print("\n");
    delay(20);

}
