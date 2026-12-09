# Ultraschall Entfernungsmesser

Der Sensor misst den Abstand zu einem Hindernis.

> **Achtung - richtige Library wählen!**
> Es gibt mehrere Libraries mit ähnlichem Namen. Du brauchst genau
> `Grove Ultrasonic Ranger` von *Seeed Studio*. Sie ist bei der Suche im
> Library-Manager nicht unbedingt der erste Treffer.
> Die Library `Ultrasonic` funktioniert mit diesem Beispiel **nicht**.

- schließe den Ultraschall Sensor an Pin D7 auf dem Grove Shield an
- installiere die Bibliothek `Grove Ultrasonic Ranger` von *Seeed Studio* (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- halte deine Hand vor den Sensor
- eine Hand wird nur bis etwa 70 cm erkannt - für größere Abstände brauchst du ein größeres Ziel

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint der Abstand, z.B. `Abstand_cm:23`

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).
