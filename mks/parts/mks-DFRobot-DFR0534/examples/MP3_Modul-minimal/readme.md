# MP3 Modul DFR0534

Das Modul spielt nacheinander drei Sound-Dateien ab.

- verbinde das Modul mit dem Arduino, wie im Abschnitt *Verkabeln* des Bauteils beschrieben (Modul T an Pin A0, Modul R über einen 10K Widerstand an Pin A1)
- schließe die Stromversorgung und einen Lautsprecher an das Modul an
- installiere die Bibliothek `DFR0534` (siehe [Bibliotheken](/topics/Bibliotheken))
- kopiere die Sound-Dateien auf das Modul
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort steht, welche Datei gerade abgespielt wird, z.B. `Spiele: /01BELL*MP3`

## Dateinamen

Im Sketch werden die Namen in diesem Format angegeben, z.B. `/01BELL*MP3`, `/02DOOR*WAV` oder `/03*MP3`:

- hat der Dateiname weniger als 8 Zeichen, fülle mit Leerzeichen oder `*` auf
- nur GROSSBUCHSTABEN verwenden
- den Punkt weglassen
- der Datei-Typ (`MP3` oder `WAV`) muss angegeben werden

Die Lautstärke (0 bis 30) stellst du mit `setVolume` ein.
