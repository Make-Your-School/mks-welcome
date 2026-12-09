# Infrarot Sender

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Infrarot Sender getestet.

Auf Tastendruck am Computer wird ein Fernbedienungs-Signal gesendet.

- schließe den Infrarot Sender an Pin D3 auf dem Grove Shield an
- installiere die Bibliothek `IRremote` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- schicke ein beliebiges Zeichen mit dem Serial Monitor - dann wird das Infrarot Signal gesendet

Das Beispiel sendet den Code für _Power_ eines Sony DVD Players. Passe ihn für dein Gerät an:
die Werte deiner Fernbedienung zeigt dir der
[Infrarot Empfänger](/part/mks-SeeedStudio-Grove_Infrared_Receiver/).
