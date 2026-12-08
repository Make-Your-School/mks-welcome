// minimal Beispiel um Daten vom GPS Modul zu empfangen.
// für eine Anleitung schaue in die readme.md Datei.

#include <SoftwareSerial.h>
SoftwareSerial SoftSerial(2, 3);
// buffer array for data receive over serial port
unsigned char buffer[64];
// counter for buffer array
int count=0;
void setup()
{
    // the SoftSerial baud rate
    SoftSerial.begin(9600);
    // the Serial port of Arduino baud rate.
    Serial.begin(115200);
}

void loop()
{
    // if date is coming from software serial port ==> data is coming from SoftSerial shield
    if (SoftSerial.available())
    {
        // reading data into char array
        while(SoftSerial.available())
        {
            // writing data into array
            buffer[count++]=SoftSerial.read();
            if(count == 64)break;
        }
        // if no data transmission ends, write buffer to hardware serial port
        Serial.write(buffer,count);
        // call clearBufferArray function to clear the stored data from the array
        clearBufferArray();
        // set counter of while loop to zero
        count = 0;
    }
    // if data is available on hardware serial port ==> data is coming from PC or notebook
    if (Serial.available())
    // write it to the SoftSerial shield
    SoftSerial.write(Serial.read());
}

// function to clear buffer array
void clearBufferArray()
{
    // clear all index of array with command NULL
    for (int i=0; i<count;i++)
    {
        buffer[i]=NULL;
    }
}

