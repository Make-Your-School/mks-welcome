# Luftqualität

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Luftqualitäts Sensor getestet.

Der Sensor bewertet die Luftqualität in Stufen.

- schließe den Luftqualitäts-Sensor an Pin A0 auf dem Grove Shield an
- installiere die Bibliothek `Grove - Air quality sensor` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- warte 20s, bis der Sensor bereit ist

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen der Messwert und die Bewertung, z.B. `frische Luft` oder `starke Verschmutzung`

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).
