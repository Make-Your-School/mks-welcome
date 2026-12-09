# Infrarot Empfänger

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Infrarot Empfänger getestet.

Empfange die Signale einer Fernbedienung.

- schließe den Infrarot Empfänger an Pin D2 auf dem Grove Shield an
- installiere die Bibliothek `IRremote` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- drücke eine Taste auf der Fernbedienung
- dort erscheint z.B. `Protokoll: Sony  Adresse: 0xA7A  Befehl: 0x15  Bits: 20`

Mit diesen Werten kannst du die Taste mit dem
[Infrarot Sender](/part/mks-SeeedStudio-Grove_Infrared_Emitter/) nachmachen.
