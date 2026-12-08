// minimal Beispiel um Daten vom GPS Modul zu empfangen.
// für eine Anleitung schaue in die readme.md Datei.

#include <SoftwareSerial.h>
SoftwareSerial SoftSerial(2, 3);
// Zwischenspeicher für die empfangenen Daten
unsigned char buffer[64];
// Anzahl der Zeichen im Zwischenspeicher
int count = 0;
void setup() {
    // Verbindung zum GPS Modul (Geschwindigkeit des Moduls)
    SoftSerial.begin(9600);
    // Verbindung zum Computer
    Serial.begin(115200);
}

void loop() {
    // wenn Daten vom GPS Modul ankommen..
    if (SoftSerial.available()) {
        // lese alle Daten in den Zwischenspeicher
        while (SoftSerial.available()) {
            buffer[count++] = SoftSerial.read();
            if (count == 64)
                break;
        }
        // sende den Zwischenspeicher an den Computer
        Serial.write(buffer, count);
        // leere den Zwischenspeicher
        clearBufferArray();
        // und beginne wieder von vorne zu zählen
        count = 0;
    }
    // wenn Daten vom Computer ankommen..
    if (Serial.available())
        // ..sende sie an das GPS Modul
        SoftSerial.write(Serial.read());
}

// leert den Zwischenspeicher
void clearBufferArray() {
    // setze jede Stelle auf NULL
    for (int i = 0; i < count; i++) {
        buffer[i] = NULL;
    }
}
