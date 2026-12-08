// minimal Beispiel für den Gesten Sensor.
// für eine Anleitung schaue in die readme.md Datei.

#include <Wire.h>
#include "paj7620.h"

void setup()
{
  paj7620Init();
}

void loop()
{
 // Read Bank_0_Reg_0x43/0x44 for gesture result.
 uint8_t data = 0;

 // When different gestures be detected, the variable 'data' will be set to different values by paj7620ReadReg(0x43, 1, &data).
 paj7620ReadReg(0x43, 1, &data);

 // When up gesture be detected,the variable 'data' will be set to GES_UP_FLAG.
 if (data == GES_UP_FLAG)
  // turn the LED on (HIGH is the voltage level)
  digitalWrite(4, HIGH);
 // When down gesture be detected,the variable 'data' will be set to GES_DOWN_FLAG.
 if (data == GES_DOWN_FLAG)
        // turn the LED off by making the voltage LOW
        digitalWrite(4, LOW);
}
