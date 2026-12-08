# Bluetooth - Taster senden

> **Hinweis:** dieses Beispiel wurde noch nicht mit den Bluetooth Modulen getestet.

Der Zustand eines Tasters wird per Bluetooth an ein zweites Modul gesendet.
Zusammen mit dem Beispiel `client_LED` auf einem zweiten Arduino schaltest du so
eine LED aus der Ferne.

- schließe das Bluetooth Modul an Pin D6 auf dem Grove Shield an (nutzt D6 und D7)
- schließe einen Taster an Pin A0 auf dem Grove Shield an
- lade den Beispiel-Code auf den Arduino
- lade `client_LED` auf den zweiten Arduino
- drücke den Taster - die LED des zweiten Arduino leuchtet

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort steht was gesendet wird, und die Antworten des Bluetooth Moduls
