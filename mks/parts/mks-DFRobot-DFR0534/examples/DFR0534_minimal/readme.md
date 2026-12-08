# MP3 Modul DFR0534

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem MP3 Modul getestet.

Das Modul spielt nacheinander drei Sound-Dateien ab.

- verbinde die serielle Schnittstelle des Moduls mit den Pins A0 (Arduino empfängt) und A1 (Arduino sendet)
- schließe die Stromversorgung und einen Lautsprecher an das Modul an
- installiere die Library `DFR0534` mit dem Library-Manager
- kopiere die Sound-Dateien auf das Modul
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort steht welche Datei gerade abgespielt wird

## Dateinamen

Im Sketch werden die Namen in diesem Format angegeben, z.B. `/01BELL  MP3`, `/02DOOR*WAV` oder `/03*MP3`:

- hat der Dateiname weniger als 8 Zeichen, fülle mit Leerzeichen oder `*` auf
- nur GROẞBUCHSTABEN verwenden
- den Punkt weglassen
- der Datei-Typ (`MP3` oder `WAV`) muss angegeben werden

Die Lautstärke (0 bis 30) stellst du mit `setVolume` ein.
