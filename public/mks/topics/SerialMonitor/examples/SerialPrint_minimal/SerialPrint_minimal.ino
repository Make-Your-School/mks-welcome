// *Hallo Welt* in Hardware.
// Lasse die eingebaute LED Blinken und zeige einen Text im Seriellen Monitor.

const int led_pin = LED_BUILTIN;

void setup() {
    // wir warten 1 sekunde bis der Computer so weit ist..
    delay(1000);
    // initialiseiren die Seriale schnittstelle
    // (die Text-Ausgabe-Verbindung zum Computer)
    Serial.begin(115200);
    // und zeigen was gerade auf dem Arduino *läuft*..
    Serial.println("Make Your School Beispiel Sketch: SerialPrint_minimal.ino");

    pinMode(led_pin, OUTPUT);
}

void loop() {
    digitalWrite(led_pin, HIGH);
    Serial.println("AN");
    delay(500);
    digitalWrite(led_pin, LOW);
    Serial.println("AUS");
    delay(2 * 1000);
}
