# Kippschalter

Wird der Schalter gekippt, schaltet sich die eingebaute LED ein oder aus.

- schließe den Kippschalter an Pin D2 auf dem Grove Shield an
- lade den Beispiel-Code auf den Arduino
- kippe den Schalter hin und her - die eingebaute LED zeigt den Zustand

## Wann ist der Schalter an?

- liegt das Modul flach auf dem Tisch und das Kabel zeigt von dir weg, ist er aus
- hebst du dann die linke Kante an, geht er an
- in den meisten anderen Lagen ist er aus

Im Schalter bewegen sich kleine Kugeln. Beim Kippen klappern sie und das Signal springt
schnell hin und her. Deshalb wartet der Sketch, bis das Signal kurz ruhig war (`ruheZeit`).

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- bei jeder Änderung erscheint `Schalter ist an` oder `Schalter ist aus`
