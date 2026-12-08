# RFID - Karten erkennen

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem RFID Leser getestet.

Bekannte RFID Karten werden einer Person zugeordnet.

- schließe den RFID Reader an die Pins D2 und D3 an
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- halte eine Karte an den Leser - angezeigt wird die ID und, falls bekannt, Name und Alter

## Eigene Karten eintragen

- lese die ID deiner Karte im Seriellen Monitor ab
- trage ID, Name und Alter im Sketch in die Liste `person_list` ein
- lade den Sketch erneut hoch
