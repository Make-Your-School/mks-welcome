# Summer - Sirene

Der Summer heult wie eine Sirene: der Ton wird langsam höher und dann wieder tiefer.

- schließe den Summer an Pin D6 auf dem Grove Shield an
- lade den Beispiel-Code auf den Arduino
- der Ton steigt von 200 Hz auf 1000 Hz und fällt dann wieder

Der Sketch nutzt `tone()`. Das schickt ein PWM-Signal mit der Frequenz des Tons
an den Summer. Die Frequenz bestimmt die Tonhöhe.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint die Frequenz des aktuellen Tons: `Ton_Hz:440`
- im Seriellen Plotter siehst du den Ton als Dreieckskurve

## Eigene Sirene

Im Sketch kannst du ändern:

- `tiefsterTon` und `hoechsterTon` - der Bereich in Hertz
- `schrittGroesse` - um wie viel Hertz sich der Ton pro Schritt ändert
- `schrittDauer` - wie lange ein Schritt dauert in Millisekunden (kleiner = schneller)
