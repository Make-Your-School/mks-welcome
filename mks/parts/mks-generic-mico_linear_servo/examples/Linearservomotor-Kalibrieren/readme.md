# Servo - kalibrieren

> **Hinweis:** dieses Beispiel wurde noch nicht mit diesem Servo getestet.

Nicht jeder Servo kann gleich weit fahren. Hier findest du heraus, wo die Enden des Wegs deines Linearservos sind.
Der Servo bekommt seine Position als kurzen Puls: je länger der Puls, desto weiter fährt er in eine Richtung.

- schließe den Servo an Pin D5 des Arduino / Grove Shield an
- lade den Beispiel-Code auf den Arduino
- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- schreibe ein Zeichen in die Eingabezeile und drücke Enter:
    - `-` Puls kürzer
    - `+` Puls länger
    - `a` springe nahe an das untere Ende
    - `e` springe nahe an das obere Ende

## So findest du die Werte

1. schicke `a` und danach so oft `-`, bis der Servo zu brummen beginnt
2. der letzte Wert ohne Brummen ist dein `pulsMin`
3. schicke `e` und danach so oft `+`, bis der Servo zu brummen beginnt
4. der letzte Wert ohne Brummen ist dein `pulsMax`
5. trage beide Werte in deinem Sketch ein: `meinServo.attach(servoPin, pulsMin, pulsMax);`

Lass den Servo nicht brummen: dann drückt er gegen den Anschlag und wird warm.
Gehe sofort einen Schritt zurück.
