// minimal Beispiel um mit dem Pulssensor den Puls zu messen.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Ear-clip_Heart_Rate_Sensor

// der Sensor gibt bei jedem Herzschlag einen Impuls aus.
// Pin D2 kann auf dem Arduino einen Interrupt auslösen.
const int sensorPin = 2;

// so viele Impulse werden für einen Mittelwert benutzt
const int mittelwertAnzahl = 10;
// Abstände außerhalb dieses Bereichs sind keine Herzschläge (Störungen)
// kleinster Abstand: 250 ms entspricht 240 Schlägen pro Minute
const unsigned long kleinsterAbstand_ms = 250;
// größter Abstand: 2000 ms entspricht 30 Schlägen pro Minute
const unsigned long groessterAbstand_ms = 2000;

// wird im Interrupt verändert, daher volatile
volatile unsigned long letzterImpuls_ms = 0;
volatile unsigned long abstaende_ms[mittelwertAnzahl];
volatile int abstandIndex = 0;
volatile int abstandAnzahl = 0;

// wird bei jedem Impuls des Sensors aufgerufen
void impulsErkannt() {
    unsigned long jetzt = millis();
    unsigned long abstand = jetzt - letzterImpuls_ms;
    letzterImpuls_ms = jetzt;
    if ((abstand < kleinsterAbstand_ms) || (abstand > groessterAbstand_ms)) {
        // Störung oder erster Impuls: ignorieren
        return;
    }
    abstaende_ms[abstandIndex] = abstand;
    abstandIndex = (abstandIndex + 1) % mittelwertAnzahl;
    if (abstandAnzahl < mittelwertAnzahl) {
        abstandAnzahl++;
    }
}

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
    Serial.println("Pulssensor-minimal.ino");

    pinMode(sensorPin, INPUT);
    // rufe impulsErkannt bei jedem Impuls (steigende Flanke) auf
    attachInterrupt(digitalPinToInterrupt(sensorPin), impulsErkannt, RISING);
}

void loop() {
    // kopiere die Werte, während kein Interrupt dazwischen kommt
    noInterrupts();
    int anzahl = abstandAnzahl;
    unsigned long summe_ms = 0;
    for (int i = 0; i < anzahl; i++) {
        summe_ms += abstaende_ms[i];
    }
    unsigned long letzter_ms = letzterImpuls_ms;
    interrupts();

    if ((anzahl < mittelwertAnzahl) || ((millis() - letzter_ms) > groessterAbstand_ms)) {
        Serial.println("Messe ... (klemme den Sensor an das Ohr oder den Finger)");
    } else {
        // Schläge pro Minute = 60000 ms / mittlerer Abstand
        unsigned long puls = 60000UL * anzahl / summe_ms;
        Serial.print("Puls_pro_Minute:");
        Serial.println(puls);
    }
    delay(1000);
}
