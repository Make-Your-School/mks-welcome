// minimal Beispiel um einen Maus Encoder auszulesen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Mouse_Encoder

// basiert auf: Read Quadrature Encoder
// Sketch by max wolf / www.meso.net
// v. 0.1 - very basic functions - mw 20061220

// die Pins für die beiden Signale A und B des Encoders
const int signalAPin = 3;
const int signalBPin = 4;

// wie viele Schritte wurde gedreht?
int position = 0;
// Zustand von Signal A beim letzten Mal
int letztesSignalA = LOW;

void setup() {
    delay(500);
    Serial.begin(115200);
    unsigned long startZeit = millis();
    while ((!Serial) && ((millis() - startZeit) < 6000)) {
        // warte bis der computer sich mit dem Arduino Seriell verbunden hat.
        // oder mache nach über 6s warten ohne Verbindung weiter.
        1;
    }
    delay(500);
    Serial.println("Drehsensor-minimal.ino");

    pinMode(signalAPin, INPUT);
    pinMode(signalBPin, INPUT);
}

void loop() {
    // lese den Pin: HIGH oder LOW
    int signalA = digitalRead(signalAPin);
    // Signal A ist gerade von LOW auf HIGH gewechselt: ein Schritt
    if (letztesSignalA == LOW && signalA == HIGH) {
        // Signal B zeigt, in welche Richtung gedreht wurde
        if (digitalRead(signalBPin) == LOW) {
            position--;
        } else {
            position++;
        }
        // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
        Serial.print("Position:");
        Serial.println(position);
    }
    letztesSignalA = signalA;
}
