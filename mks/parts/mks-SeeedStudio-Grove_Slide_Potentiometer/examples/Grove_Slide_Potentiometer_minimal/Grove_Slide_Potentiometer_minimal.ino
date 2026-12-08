// minimal Beispiel für den Schiebe-Regler.
// für eine Anleitung schaue in die readme.md Datei.

// select the input pin for the potentiometer
int adcPin = A0;
// select the pin for the LED
int ledPin = A1;
// variable to store the value coming from the sensor
int adcIn = 0;
void setup()
{
    // init serial to 115200b/s
    Serial.begin(115200);
    // set ledPin to OUTPUT
    pinMode(ledPin, OUTPUT);
    Serial.println("Sliding Potentiometer Test Code!!");
}
void loop()
{
    // read the value from the sensor:
    adcIn = analogRead(adcPin);
    // if adcIn > 500, led light
    if(adcIn > 500) digitalWrite(ledPin,HIGH);
    else digitalWrite(ledPin, LOW);
    Serial.println(adcIn);
    delay(100);
}
