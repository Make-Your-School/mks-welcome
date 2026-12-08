// minimal Beispiel um einen Elektromagneten zu schalten.
// für eine Anleitung schaue in die readme.md Datei.

int Electromagnet = 2;
int LED = 13;

// the setup routine runs once when you press reset:
void setup() {
    // initialize the digital pin as an output.
    pinMode(Electromagnet, OUTPUT);
    pinMode(LED, OUTPUT);
}

// the loop routine runs over and over again forever:
void loop() {
    // turn the Electromagnet on (HIGH is the voltage level)
    digitalWrite(Electromagnet, HIGH);
    // turn the LED on (HIGH is the voltage level)
    digitalWrite(LED, HIGH);
    // wait for a second
    delay(1000);
    // turn the Electromagnet off by making the voltage LOW
    digitalWrite(Electromagnet, LOW);
    // turn the LED off by making the voltage LOW
    digitalWrite(LED, LOW);
    // wait for a second
    delay(1000);
}
