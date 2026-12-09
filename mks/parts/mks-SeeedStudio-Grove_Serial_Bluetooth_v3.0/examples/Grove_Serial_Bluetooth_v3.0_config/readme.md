# Bluetooth - Konfiguration

Alles aus dem Seriellen Monitor wird an das Bluetooth Modul gesendet und umgekehrt.

- schließe das Bluetooth Modul an Pin D6 auf dem Grove Shield an (nutzt D6 und D7)
- lade den Beispiel-Code auf den Arduino

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- hier kannst du Befehle an das Modul senden und siehst die Antworten, z.B. `AT` → `OK` oder `AT+NAME?` → `OK+NAME:HMSoft`
- das Modul antwortet nur, solange es nicht mit einem anderen Gerät verbunden ist (die LED am Modul blinkt)
- die Zeilenende-Einstellung ist egal. Der Sketch schickt den Befehl, sobald du Enter drückst oder 1,5 Sekunden lang nichts mehr tippst
- Befehle können maximal 32 Zeichen lang sein

Eine Liste der Befehle steht beim Bauteil unter *Bluetooth-Modul konfigurieren*.
