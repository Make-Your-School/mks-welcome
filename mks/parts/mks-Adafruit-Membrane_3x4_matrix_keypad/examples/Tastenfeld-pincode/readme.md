# Tastenfeld - PIN Eingabe

> **Hinweis:** dieses Beispiel wurde noch nicht mit einem Tastenfeld getestet.

Ein kleines Zahlenschloss: gib den richtigen 4-stelligen PIN ein.

- verbinde die Reihen des Tastenfelds mit den Pins D8, D7, D6, D5
- verbinde die Spalten des Tastenfelds mit den Pins D4, D3, D2
- installiere die Bibliothek `Keypad` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort wirst du nach dem PIN gefragt

## Bedienung

- Ziffern eingeben (im Monitor erscheint je ein `*`)
- `#` prüft den PIN
- `*` löscht die letzte Ziffer
- der richtige PIN ist `1234`. Du kannst ihn im Sketch in `korrekterPin` ändern.
