---
title: 'Arduino UNO R4 WiFi'
date: '2025-11-23T23:38:00.000Z'
tags:
    - 'controller'
coverImage: '1_Arduino_R4_Wifi.avif'
material_number: '1'
material_type: 'controller'
material_short_descr: 'Arduino UNO R4 WiFi'
manufacture: 'Arduino'
manufacture_url: 'https://arduino.cc/'
repo_name: 'Arduino-UNO_R4_WiFi'
repo_prefix: 'mks'
repo_manufacture: 'Arduino'
repo_part: 'UNO_R4_WiFi'
product_url: 'https://store.arduino.cc/products/uno-r4-wifi'
clone_url: 'https://github.com/Make-Your-School/mks-Arduino-UNO_R4_WiFi.git'
embedded_example_file: 'examples/UNO_R4_WiFi-LEDMatrix/UNO_R4_WiFi-LEDMatrix.ino'
arduino_libraries:
    - 'ArduinoBLE'
    - 'ArduinoGraphics'
    - 'Arduino_CapacitiveTouch'
    - 'NTPClient'
status: 'active'
difficulty: 'recommend'
---

# Arduino UNO R4 WiFi

![Arduino UNO R4 WiFi](./1_Arduino_R4_Wifi.avif)

## Beschreibung

Der Arduino UNO ist ein Mikrocontroller der es ermöglicht, prinzipiell jegliche Art von technischen Vorgängen automatisiert miteinander zu koordinieren.
Dafür besitzt der Mikrocontroller viele Ein- und Ausgänge (Inputs und Outputs).
Diese sind elektrische Anschlüsse, an die verschiedene technische Komponenten, wie Sensoren oder auch Aktoren (Motoren, Leuchten etc.), angeschlossen werden können.
Wird der Mikrocontroller entsprechend programmiert, können diese Komponenten logisch miteinander verknüpft werden.
Dadurch können die Komponenten gemeinsam eine technische Aufgabe erfüllen.

<!-- more_details -->

Der Arduino wird über die Arduino IDE (Entwicklungsumgebung) frei nach eigenen Wünschen und Anforderungen programmiert.
Dazu wird er an einem PC mit der entsprechenden vorinstallierten Software angeschlossen und das Programm „Arduino IDE” gestartet.
Das final erstellte Programm wird schließlich auf den Mikrocontroller geladen.

Ein simples Projektbeispiel ist eine Leuchte, die immer dann aufleuchtet, wenn die Umgebung zu dunkel wird.
Hierfür wird ein [Lichtsensor](/part/mks-SeeedStudio-Grove_Light_Sensor_v1.2/) benötigt, um das Umgebungslicht zu messen.
Der Arduino liest den Sensor aus und steuert schließlich die Leuchte, abhängig von der gemessenen Helligkeit.

Durch die große Beliebtheit des Arduino in der wachsenden Community lässt sich fast jedes erdenkliche Projekt mithilfe von im Internet veröffentlichten Erfahrungsberichten umsetzen.
Es reicht oftmals nur die Komponenten, die man verbinden möchte, in eine Suchmaschine einzugeben, um entsprechende (Video-)Tutorials zu finden.

Der Arduino UNO ist ein Mikrocontroller, der ursprünglich speziell für Bildungszwecke entwickelt wurde.
Durch die einfache Programmierung und den niedrigen Preis hat er allerdings sehr schnell auch in anderen Branchen an Beliebtheit gewonnen.
Sowohl Wissenschaftler\*innen als auch Studierende, Hobby-Bastler\*innen, DIY-Begeisterte und viele mehr setzen den Mikrocontroller ein, um unterschiedlichste automatisierte Projekte umzusetzen.

### UNO R4 WiFi

Der `Arduino UNO R4 WiFi` ist in vielen Punkten ein deutliches Upgrade gegenüber dem bisher verfügbaren `Arduino UNO R3`.

- schnellerer Prozessor
- mehr Speicher
- 12x8 rote LEDs, um einfache Dinge anzuzeigen
- WiFi (WLAN) direkt integriert
- USB-HID (der Arduino kann so tun, als wäre er eine Tastatur oder Maus)

### Videos

@[youtube](https://www.youtube.com/watch?v=GQw20v8Qls0)

@[youtube](https://www.youtube.com/watch?v=EEa-0fhb2WA)

## Beispiele

!!!show-examples:./examples/

<!-- infolist -->

## Wichtige Links für die ersten Schritte:

- [Arduino Webseite](https://www.arduino.cc/)
- [Arduino IDE](https://www.arduino.cc/en/Main/Software)
- [Technische Daten zum Arduino UNO](https://store.arduino.cc/products/uno-r4-wifi)
- [Programmiersprache](https://docs.arduino.cc/language-reference/de/)
- [Instructables Arduino Class (englisch)](https://www.instructables.com/class/Arduino-Class/)

## Projektbeispiele:

- [Arduino Project HUB (englisch)](https://create.arduino.cc/projecthub)
- [Hackster (englisch)](https://www.hackster.io/arduino/projects)
- [Arduino Tutorial (deutsch)](https://www.arduino-tutorial.de/arduino-projekte/)

## Weiterführende Hintergrundinformationen:

- [Arduino - Wikipedia Artikel](<https://de.wikipedia.org/wiki/Arduino_(Plattform)>)
- [Mikrocontroller - Wikipedia Artikel](https://de.wikipedia.org/wiki/Mikrocontroller)
