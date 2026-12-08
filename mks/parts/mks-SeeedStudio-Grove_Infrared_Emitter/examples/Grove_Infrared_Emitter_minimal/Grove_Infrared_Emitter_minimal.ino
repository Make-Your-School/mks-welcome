// minimal Beispiel um ein Infrarot Signal zu senden.
// für eine Anleitung schaue in die readme.md Datei.

/* send.ino Example sketch for IRLib2
 *  Illustrates how to send a code.
 */

// First include the send base
#include <IRLibSendBase.h>

// Now include only the protocols you wish to actually use.
// The lowest numbered protocol should be first but remainder
// can be any order.
#include <IRLib_P01_NEC.h>
#include <IRLib_P02_Sony.h>

// After all protocols, include this
#include <IRLibCombo.h>
// All of the above automatically creates a universal sending
// class called "IRsend" containing only the protocols you want.
// Now declare an instance of that sender.

IRsend mySender;

#define IR_SEND_PWM_PIN D3

void setup() {
    Serial.begin(115200);
    delay(2000);
    // delay for Leonardo
    while (!Serial)
        ;
    Serial.println(
        F("Every time you press a key is a serial monitor we will send."));
}

void loop() {
    if (Serial.read() != -1) {
        // send a code every time a character is received from the
        //  serial port. You could modify this sketch to send when you
        //  push a button connected to an digital input pin.
        // Substitute values and protocols in the following statement
        //  for device you have available.
        // Sony DVD power A8BCA, 20 bits
        mySender.send(SONY, 0xa8bca, 20);
        // mySender.send(NEC,0x61a0f00f,0);//NEC TV power button=0x61a0f00f
        Serial.println(F("Sent signal."));
    }
}

