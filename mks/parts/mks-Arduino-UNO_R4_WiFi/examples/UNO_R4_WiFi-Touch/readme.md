# Touch Sensor

Einige der Pins des Arduino Uno R4 Wifi können als _Touch-Sensoren_ genutzt werden.
Dieses Beispiel zeigt dir, wie das funktioniert.

- Baue dir aus einem Stück Kabel und etwas Alufolie einen Sensor.
    - Im einfachsten Fall reicht auch nur ein Stück Kabel aus.
- Verbinde diesen mit Pin A1.
- Installiere die folgende Bibliothek (siehe [Bibliotheken](/topics/Bibliotheken)):
    - `Arduino_CapacitiveTouch`
- Lade den Sketch hoch.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint z.B. `Rohwert:850,berührt:0`
- wenn du den Sensor berührst, wird der Rohwert größer und `berührt` wird `1`

Mit dem _Seriellen Plotter_ kannst du die Werte auch als Kurve ansehen.

## Aufgabe

### Sensor Verhalten 

- Probiere aus, wie sich die verschiedenen Eigenschaften des Sensor auf die folgenden Werte auswirken:
    - Fläche
    - Form
    - Material
    - Abstände

### Mehrere Sensoren

Schließe mehrere Sensorflächen an.

### Mögliche Pins

- `D0`
- `D1`
- `D2`
- `D3`
- `D6`
- `D8`
- `D9`
- `D11`
- `D12`
- `A1` (D15)
- `A2` (D16)
- `LOVE_BUTTON`

## Weitere Informationen

Findest du unter: https://docs.arduino.cc/tutorials/uno-r4-wifi/touch/


