// minimal Beispiel für den Staub Sensor.
// für eine Anleitung schaue in die readme.md Datei.

int pin = 8;
unsigned long duration;
unsigned long starttime;
// Messdauer: 30s
unsigned long sampletime_ms = 30000;
unsigned long lowpulseoccupancy = 0;
float ratio = 0;
float concentration = 0;

void setup() {
    Serial.begin(115200);
    pinMode(pin, INPUT);
    // merke dir den Startzeitpunkt
    starttime = millis();
}

void loop() {
    duration = pulseIn(pin, LOW);
    lowpulseoccupancy = lowpulseoccupancy + duration;

    // wenn die Messdauer vorbei ist..
    if ((millis() - starttime) > sampletime_ms) {
        // Anteil der Zeit in Prozent (0 bis 100), in der das Signal LOW war
        ratio = lowpulseoccupancy / (sampletime_ms * 10.0);
        // Konzentration berechnen (Kurve aus dem Datenblatt)
        concentration = 1.1 * pow(ratio, 3) - 3.8 * pow(ratio, 2) + 520 * ratio + 0.62;
        Serial.print(lowpulseoccupancy);
        Serial.print(",");
        Serial.print(ratio);
        Serial.print(",");
        Serial.println(concentration);
        lowpulseoccupancy = 0;
        starttime = millis();
    }
}
