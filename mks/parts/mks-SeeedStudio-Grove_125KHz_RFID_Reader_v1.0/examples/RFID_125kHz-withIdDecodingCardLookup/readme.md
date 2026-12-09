# RFID - Karten erkennen

Bekannte RFID Karten werden einer Person zugeordnet.

- schließe den RFID Reader an Pin D2 auf dem Grove Shield an (nutzt D2 und D3)
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- halte eine Karte an den Leser - angezeigt wird die ID und, falls bekannt, Name und Alter, sonst `unbekannte Karte`

## Eigene Karten eintragen

- lese die ID deiner Karte im Seriellen Monitor ab
- trage ID, Name und Alter im Sketch in die Liste `personen` ein
- schreibe die ID ohne führende Nullen: aus `0012345678` wird `12345678`
- lade den Sketch erneut hoch
