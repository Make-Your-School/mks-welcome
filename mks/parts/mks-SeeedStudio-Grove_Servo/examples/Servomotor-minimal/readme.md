# Servo - minimal

Der Servo fährt nacheinander verschiedene Positionen an.

- schließe einen Servo an Pin D5 des Arduino / Grove Shield an
- lade den Beispiel-Code auf den Arduino
- der Servo fährt nun nacheinander diese Positionen an:
    - `0` (rechter Anschlag, von oben gesehen im Uhrzeigersinn)
    - `180` (linker Anschlag)
    - `90` (genau die Mitte)
- danach passiert nichts mehr, bis du den Arduino neu startest.
  Dies geht z.B. mit der Reset-Taste.

Brummt der Servo an einem Ende, dann drückt er gegen den Anschlag. Ermittle mit dem Beispiel
`Servomotor-Kalibrieren` die passenden Werte für `pulsMin` und `pulsMax`.
