# UDP Connect Analog Empfänger

![](./demo_connect_analog.avif)

Für dieses Beispiel brauchst du zwei Arduino UNO R4 WiFi.
Einer wird der `Sender`, der zweite der `Empfänger`.

Es gibt auch jeweils einen passenden Beispiel-Sketch dafür.

Du benötigst keine externen Bauteile.

- Installiere die Library `ArduinoGraphics` über den Library-Manager.
- Lade den Sketch hoch.
- Wenn der Sender eine Information sendet, wird die Zahl auf der LED-Matrix angezeigt und die Helligkeit der On-Board-LED angepasst.

Starte zuerst den Empfänger: er erzeugt das WLAN, mit dem sich der Sender verbindet.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint der Name des Netzwerks und bei jeder Nachricht z.B. `Wert:42`

## Weitere Informationen

Findest du unter:
https://docs.arduino.cc/tutorials/uno-r4-wifi/wifi-examples/
