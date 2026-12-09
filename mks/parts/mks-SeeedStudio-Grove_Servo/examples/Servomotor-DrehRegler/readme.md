# Servo mit Dreh-Regler

Stelle die Position des Servos mit Hilfe eines Dreh-Reglers ein.

- schließe einen Servo an Pin D5 des Arduino / Grove Shield an
- schließe einen Dreh-Regler an Pin A0 des Arduino / Grove Shield an
- lade den Beispiel-Code auf den Arduino
- nun kannst du die Position des Servos mit dem Dreh-Regler einstellen

Wenn du wissen willst, welchen Wert der Servo gerade hat:

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort wird der gelesene Wert des Dreh-Reglers und die daraus berechnete Position des Servos angezeigt

Brummt der Servo an einem Ende, dann drückt er gegen den Anschlag. Ermittle mit dem Beispiel
`Servomotor-Kalibrieren` die passenden Werte für `pulsMin` und `pulsMax`.

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).
