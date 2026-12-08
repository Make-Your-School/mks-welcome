// minimal Beispiel für die Gabel-Lichtschranke TCST 2103.
// für eine Anleitung schaue in die readme.md Datei.

// change this to the digital input pin you want to read
int inputPin = 2;

void setup() {
  Serial.begin(115200); 
  // set the input pin as an input
  pinMode(inputPin, INPUT);
}

void loop() {
  // read the state of the input pin
  int inputState = digitalRead(inputPin);
  if (inputState == HIGH) {
    Serial.println("Input is HIGH");
  } else {
    Serial.println("Input is LOW");
  }
  delay(500); 
}
