# Schiebe-Regler

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Schiebe-Regler getestet.

Die Position des Schiebe-Reglers wird gemessen und schaltet eine LED.

- schließe den Schiebe-Regler an Pin A0 auf dem Grove Shield an (die LED auf dem Modul nutzt A1)
- lade den Beispiel-Code auf den Arduino
- bewege den Regler - ab einem Wert über 500 leuchtet die LED

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint der gemessene Wert (0 bis 1023) und ob die LED an ist, z.B. `Regler:712,LED:1` (`LED:1` = an, `LED:0` = aus)

## Serieller Plotter

Du kannst die Werte auch als Kurve ansehen: schließe den Seriellen Monitor und öffne in der
Arduino IDE unter _Werkzeuge_ den _Seriellen Plotter_ (Geschwindigkeit 115200).
