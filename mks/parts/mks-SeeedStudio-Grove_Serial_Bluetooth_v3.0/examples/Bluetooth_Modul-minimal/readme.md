# Bluetooth - minimal

Ein einfacher Test: der Arduino fragt das Bluetooth Modul, ob es da ist.

- schließe das Bluetooth Modul an Pin D6 auf dem Grove Shield an (nutzt D6 und D7)
- lade den Beispiel-Code auf den Arduino
- die LED am Modul blinkt (es ist noch nicht verbunden)

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort erscheint `sende: AT` und die Antwort des Moduls: `OK`
- kommt keine Antwort, prüfe die Verkabelung. Das Modul antwortet nur, solange keine Bluetooth Verbindung besteht

Eigene Befehle an das Modul schickst du mit dem Beispiel `config`.
