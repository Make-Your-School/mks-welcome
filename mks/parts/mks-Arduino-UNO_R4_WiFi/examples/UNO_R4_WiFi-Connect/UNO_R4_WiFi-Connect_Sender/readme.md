# UDP Connect Sender

![](../UNO_R4_WiFi-Connect_Empfaenger/demo_connect.avif)

Für dieses Beispiel brauchst du zwei Arduino UNO R4 WiFi.
Einer wird der `Sender`, der zweite der `Empfänger`.

Es gibt jeweils einen passenden Beispiel-Sketch dafür.

- Schließe einen [Taster](/part/mks-SeeedStudio-Grove_Button/) an D2 (z. B. über das [Grove-Shield](/part/mks-SeeedStudio-Grove_Base_Shield_V2/)) an.
- Lade den Sketch hoch.
- Wenn du den Taster drückst, sendet der Arduino diese Information an den anderen Arduino.

Starte zuerst den Empfänger: er erzeugt das WLAN, mit dem sich der Sender verbindet.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheinen der Verbindungsaufbau und `Taster:1` oder `Taster:0`

## Aufgabe

- Tausche den Taster gegen einen Dreh-Regler aus.
- Passe dann den Sketch so an, dass der Analogwert gelesen und versendet wird.

## Weitere Informationen

Findest du unter:
https://docs.arduino.cc/tutorials/uno-r4-wifi/wifi-examples/
