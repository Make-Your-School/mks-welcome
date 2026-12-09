// minimal Beispiel um mit dem Drehwinkelsensor die Helligkeit einer LED einzustellen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Rotary_Angle_Sensor

// Analog Pin, an dem der Drehwinkelsensor angeschlossen ist
const int sensorPin = A0;
// PWM Pin, an dem die LED angeschlossen ist
const int ledPin = 3;
// der Sensor lässt sich von 0 bis 300 Grad drehen
const int winkelMaximal = 300;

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
    Serial.println("Drehwinkelsensor-minimal.ino");

    pinMode(sensorPin, INPUT);
    pinMode(ledPin, OUTPUT);
}

void loop() {
    // lese den Sensor aus (Wert zwischen 0 und 1023)
    int valRoh = analogRead(sensorPin);
    // rechne den Wert in den Drehwinkel um
    int winkel = map(valRoh, 0, 1023, 0, winkelMaximal);
    // rechne den Wert in die Helligkeit der LED um (0 bis 255)
    int helligkeit = map(valRoh, 0, 1023, 0, 255);

    analogWrite(ledPin, helligkeit);

    // gib die Werte im Seriellen Monitor aus
    // Name:Wert, mit Komma getrennt - so versteht es auch der Serielle Plotter
    Serial.print("Winkel_°:");
    Serial.print(winkel);
    Serial.print(",Helligkeit:");
    Serial.println(helligkeit);

    delay(100);
}
