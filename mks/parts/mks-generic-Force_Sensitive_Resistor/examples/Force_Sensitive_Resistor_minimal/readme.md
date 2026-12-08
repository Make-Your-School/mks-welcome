# Druck Sensor (FSR)

> **Hinweis:** dieses Beispiel wurde noch nicht mit einem Druck Sensor getestet.

Je fester du drückst, desto heller leuchtet eine LED.

- verbinde ein Ende des Sensors mit 5V, das andere mit Pin A0
- verbinde Pin A0 über einen 10kΩ Widerstand mit GND
- schließe eine LED mit Vorwiderstand zwischen Pin D11 und GND an
- lade den Beispiel-Code auf den Arduino
- drücke auf den Sensor

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen der gemessene Wert und die Helligkeit der LED, z.B. `Sensor:512,Helligkeit:127`

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).

Weitere Informationen: [ladyada - FSR](http://www.ladyada.net/learn/sensors/fsr.html)
