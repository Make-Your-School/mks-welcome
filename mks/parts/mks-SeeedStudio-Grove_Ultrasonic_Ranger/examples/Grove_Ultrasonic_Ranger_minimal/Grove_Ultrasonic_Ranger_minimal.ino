// minimal Beispiel für den Ultraschall Entfernungsmesser.
// für eine Anleitung schaue in die readme.md Datei.

// Achtung: installiere die Library "Grove Ultrasonic Ranger" von Seeed Studio!
#include "Ultrasonic.h"

Ultrasonic ultrasonic(7);
void setup()
{
 Serial.begin(115200);
}
void loop()
{
 long RangeInInches;
 long RangeInCentimeters;

 Serial.println("The distance to obstacles in front is: ");
 RangeInInches = ultrasonic.MeasureInInches();
 //0~157 inches
 Serial.print(RangeInInches);
 Serial.println(" inch");
 delay(250);

 // two measurements should keep an interval
 RangeInCentimeters = ultrasonic.MeasureInCentimeters();
 //0~400cm
 Serial.print(RangeInCentimeters);
 Serial.println(" cm");
 delay(250);
}
