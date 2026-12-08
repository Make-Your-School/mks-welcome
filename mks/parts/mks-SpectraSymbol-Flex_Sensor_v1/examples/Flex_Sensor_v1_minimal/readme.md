# Biege Sensor

> **Hinweis:** dieses Beispiel wurde noch nicht mit einem Biege-Sensor getestet.

Durch Biegen des Sensors ändert sich die Helligkeit einer LED.

- schließe den Biege-Sensor an, wie oben unter *Anschließen* beschrieben
- schließe eine LED über einen 220 Ω Widerstand zwischen Pin D3 und GND an
- lade den Beispiel-Code auf den Arduino
- biege den Sensor

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen der gemessene Wert und die Helligkeit der LED

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).

Weitere Informationen: [ardumotive - flex sensor](http://www.ardumotive.com/how-to-use-a-flex-sensor-en.html)

Tipp: lies im Seriellen Monitor die Werte für den geraden und den gebogenen Sensor ab und trage sie im Sketch bei `wertGerade` und `wertGebogen` ein.
