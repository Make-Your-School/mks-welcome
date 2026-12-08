// minimal Beispiel um einen Wechselstrom zu messen.
// für eine Anleitung schaue in die readme.md Datei.

/****************************************************************************/
//  Function: Measure the amplitude current of the alternating current and
//            the effective current of the sinusoidal alternating current.
//  Hardware: Grove - Electricity Sensor
//  Date:    Jan 19,2013
//  by www.seeedstudio.com
// Analog Pin, an dem der Sensor angeschlossen ist
#define ELECTRICITY_SENSOR A0

// Scheitelwert des Stroms
float amplitude_current;
// Effektivwert des Stroms
float effective_value;

void setup() {
    Serial.begin(115200);
    pins_init();
}
void loop() {
    int sensor_max;
    sensor_max = getMaxValue();
    Serial.print("sensor_max = ");
    Serial.println(sensor_max);
    // der Grove Anschluss des Sensors hat 5V
    amplitude_current = (float)sensor_max / 1024 * 5 / 800 * 2000000;
    // kleinster messbarer Strom: 1/1024*5/800*2000000/1.414 = 8.6mA
    // gilt nur für sinusförmigen Wechselstrom
    effective_value = amplitude_current / 1.414;
    Serial.println("The amplitude of the current is(in mA)");
    // nur eine Nachkommastelle ausgeben
    Serial.println(amplitude_current, 1);
    Serial.println("The effective value of the current is(in mA)");
    Serial.println(effective_value, 1);
}
void pins_init() {
    pinMode(ELECTRICITY_SENSOR, INPUT);
}
// messe 1000ms lang und gib den größten Wert zurück
int getMaxValue() {
    // vom Sensor gelesener Wert
    int sensorValue;
    int sensorMax = 0;
    uint32_t start_time = millis();
    // 1000ms lang messen
    while ((millis() - start_time) < 1000) {
        sensorValue = analogRead(ELECTRICITY_SENSOR);
        if (sensorValue > sensorMax) {
            // merke dir den größten Wert
            sensorMax = sensorValue;
        }
    }
    return sensorMax;
}
