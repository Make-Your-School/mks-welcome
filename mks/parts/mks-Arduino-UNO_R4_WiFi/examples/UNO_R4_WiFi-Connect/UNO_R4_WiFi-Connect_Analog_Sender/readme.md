# UDP Connect Analog Sender

![](<../UNO_R4_WiFi-Connect_Analog_Empfaenger/demo_connect_analog.avif>)

Für dieses Beispiel brauchst du zwei Arduino UNO R4 WiFi.
Einer wird der `Sender`, der zweite der `Empfänger`.

Es gibt jeweils einen passenden Beispiel-Sketch dafür.

- Schließe einen Dreh-Regler an A0 (z. B. über das [Grove-Shield](/part/mks-SeeedStudio-Grove_Base_Shield_V2/)) an.
- Lade den Sketch hoch.
- Wenn du den Regler veränderst, sendet der Arduino diese Information an den anderen Arduino.

Starte zuerst den Empfänger: er erzeugt das WLAN, mit dem sich der Sender verbindet.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen der Verbindungsaufbau und z.B. `Regler:42`

## Weitere Informationen

Findest du unter:
https://docs.arduino.cc/tutorials/uno-r4-wifi/wifi-examples/
