// Beispiel um den Summer wie eine Sirene heulen zu lassen: der Ton wird langsam höher und wieder tiefer.
// für eine Anleitung schaue in die readme.md Datei.
// Bauteil: mks-SeeedStudio-Grove_Buzzer_v1.1

// Pin, an dem der Summer angeschlossen ist. muss ein PWM Pin sein (~)
const int summerPin = 6;
// tiefster Ton in Hertz
const int tiefsterTon = 200;
// höchster Ton in Hertz
const int hoechsterTon = 1000;
// um so viele Hertz ändert sich der Ton bei jedem Schritt
const int schrittGroesse = 10;
// so lange bleibt der Ton bei jedem Schritt gleich (in Millisekunden)
const int schrittDauer = 20;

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
    Serial.println("Summer-Sirene.ino");
}

void loop() {
    // der Ton wird höher
    for (int ton = tiefsterTon; ton <= hoechsterTon; ton += schrittGroesse) {
        spieleTon(ton);
    }
    // der Ton wird tiefer
    for (int ton = hoechsterTon; ton >= tiefsterTon; ton -= schrittGroesse) {
        spieleTon(ton);
    }
}

// spiele den Ton für einen Schritt: tone() schickt ein PWM Signal mit dieser Frequenz an den Summer.
void spieleTon(int ton) {
    tone(summerPin, ton);
    Serial.print("Ton_Hz:");
    Serial.println(ton);
    delay(schrittDauer);
}
