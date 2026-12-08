# RFID - Zugangskontrolle

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem RFID Leser getestet.

Nur deine Zugangskarte bekommt Zugang.

- schließe den RFID Reader an die Pins D2 und D3 an
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- halte eine Karte an den Leser - angezeigt wird die ID und `Zugang erlaubt: 1` oder `0`

## Eigene Zugangskarte

Trage die im Monitor angezeigte ID deiner Karte im Sketch bei `Zugangskarte` ein und lade ihn erneut hoch.
