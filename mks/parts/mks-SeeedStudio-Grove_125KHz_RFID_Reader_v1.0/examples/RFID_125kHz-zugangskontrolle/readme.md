# RFID - Zugangskontrolle

Nur deine Zugangskarte bekommt Zugang.

- schließe den RFID Reader an Pin D2 auf dem Grove Shield an (nutzt D2 und D3)
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- halte eine Karte an den Leser - angezeigt wird die ID und `Zugang erlaubt` oder `Zugang verweigert`

## Eigene Zugangskarte

Trage die im Monitor angezeigte ID deiner Karte im Sketch bei `zugangsKarte` ein und lade ihn erneut hoch.
