# GPS - Position auswerten

Die Bibliothek `TinyGPSPlus` wertet die Daten des GPS Moduls aus: Position, Höhe,
Geschwindigkeit, Datum und Uhrzeit.

> **Hinweis:** dieses Beispiel wurde noch nicht mit einem GPS Modul getestet.

- schließe das GPS Modul an Pin D2 auf dem Grove Shield an (nutzt D2 und D3)
- installiere die Bibliothek `TinyGPSPlus` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- gehe nach draußen oder ans Fenster - das GPS braucht freie Sicht zum Himmel
- warte ein paar Minuten, bis das Modul genug Satelliten gefunden hat

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- jede Sekunde erscheint:
    - `keine Daten vom GPS Modul`: prüfe die Verkabelung
    - `warte auf GPS Signal..`: das Modul sucht noch Satelliten
    - sonst: Position, Höhe, Geschwindigkeit, Datum und Uhrzeit (UTC)

## Karte

Am Ende jeder Ausgabe steht ein Link zu [OpenStreetMap](https://www.openstreetmap.org/).
Kopiere ihn in deinen Browser - dort siehst du, wo du gerade bist.

## Aufgabe

### Wie weit ist es bis zur Schule?

- suche deine Schule auf OpenStreetMap, zoome nah heran und schiebe sie in die
  Mitte. Die Position steht dann in der Adresszeile des Browsers
  (`#map=Zoom/Breitengrad/Längengrad`)
- speichere die beiden Zahlen als Konstanten im Sketch
- berechne die Entfernung mit `TinyGPSPlus::distanceBetween(...)`.
  Das Ergebnis ist in Metern.
- zeige die Entfernung im Seriellen Monitor an

### Bist du angekommen?

Lasse eine LED leuchten, wenn du näher als 20 m an deinem Ziel bist.

## Weitere Informationen

[TinyGPSPlus Library](https://github.com/mikalhart/TinyGPSPlus)
