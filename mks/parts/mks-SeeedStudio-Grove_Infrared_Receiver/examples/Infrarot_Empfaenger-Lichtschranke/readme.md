# Infrarot Lichtschranke

> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Infrarot Sender und Empfänger von Grove getestet.

Sender und Empfänger bilden eine Lichtschranke: du siehst, ob etwas dazwischen ist.

Du brauchst den [Infrarot Sender](/part/mks-SeeedStudio-Grove_Infrared_Emitter/), den
Infrarot Empfänger und einen Arduino. Beide werden am selben Arduino angeschlossen.

- schließe den Infrarot Empfänger an Pin D2 auf dem Grove Shield an
- schließe den Infrarot Sender an Pin D3 auf dem Grove Shield an
- richte beide so aus, dass sie sich direkt ansehen
- installiere die Bibliothek `IRremote` (siehe [Bibliotheken](/topics/Bibliotheken))
- lade den Beispiel-Code auf den Arduino
- halte deine Hand dazwischen - die eingebaute LED leuchtet

## So funktioniert es

Der Arduino sendet immer wieder ein kurzes Fernbedienungs-Signal (Format RC5) und prüft, ob es beim
Empfänger ankommt. Fehlt es zweimal hintereinander, ist etwas im Weg. Die Pausen dazwischen sind
wichtig: ein ununterbrochenes Signal hält der Empfänger für eine Störung.

## Wenn die Schranke nicht auslöst

Das Infrarot Licht kann von Wänden oder dem Tisch zurückgeworfen werden und so am Hindernis vorbei
zum Empfänger kommen. Stecke ein kurzes Röhrchen (z.B. aus schwarzem Papier) auf den Sender oder
vergrößere den Abstand zu hellen Flächen.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- bei jeder Änderung erscheint `Lichtschranke unterbrochen` oder `Lichtschranke frei`
