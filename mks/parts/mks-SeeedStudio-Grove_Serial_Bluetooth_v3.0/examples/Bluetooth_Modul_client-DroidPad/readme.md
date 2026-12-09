# Bluetooth - LED mit DroidPad schalten

Mit der [kostenfreien OpenSource App **DroidPad**](https://github.com/UmerCodez/DroidPad/) schaltest du die
eingebaute LED des Arduino. Die App zeigt den Zustand der LED an.

- schließe das Bluetooth Modul an Pin D6 auf dem Grove Shield an (nutzt D6 und D7)
- lade den Beispiel-Code auf den Arduino
- verbinde dein Smartphone mit dem Modul (siehe Bauteil *Bluetooth-Modul und Smartphone verbinden*)
- importiere in DroidPad die Datei `droidpad-led-simple.json` aus diesem Ordner
- verbinde die App mit dem Modul und tippe auf den Knopf: die LED geht an und aus

Der Knopf und die LED in der App heißen `led`. Der Sketch reagiert auf diesen Namen.

## Serieller Monitor

- öffne den Seriellen Monitor
- stelle die Geschwindigkeit auf 115200 ein
- dort siehst du jeden empfangenen Befehl (Name, Art, Aktion) und was an die App zurückgeschickt wird

## weitere Informationen

Ein Beispiel, das alle Funktionen der App zeigt:
[DroidPad-Arduino-template](https://github.com/UmerCodez/DroidPad-Arduino-template/blob/main/DroidPad-CSV-Parsing/sketch.ino)
