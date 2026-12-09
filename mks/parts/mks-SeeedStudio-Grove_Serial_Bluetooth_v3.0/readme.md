---
title: 'Bluetooth-Modul'
date: '2018-10-02T07:01:49.000Z'
tags:
    - 'sensor'
coverImage: './53_bluetooth-modul.avif'
material_number: '53'
material_type: 'sensor'
material_short_descr: 'Seeed Studio Grove – Serial Bluetooth V3.0'
manufacture: 'Seeed Studio'
manufacture_url: 'https://www.seeedstudio.com/'
repo_name: 'SeeedStudio-Grove_Serial_Bluetooth_v3.0'
product_url: 'http://wiki.seeedstudio.com/Grove-Serial_Bluetooth_v3.0/'
clone_url: 'https://github.com/Make-Your-School/mks-SeeedStudio-Grove_Serial_Bluetooth_v3.0.git'
repo_prefix: 'mks'
repo_part: 'Grove_Serial_Bluetooth_v3.0'
embedded_example_file: 'examples/Grove_Serial_Bluetooth_v3.0_minimal/Grove_Serial_Bluetooth_v3.0_minimal.ino'
status: 'active'
difficulty: 'expert'
---

# Bluetooth-Modul

![Bluetooth-Modul](./53_bluetooth-modul.avif)

## Beschreibung

Das Bluetooth-Modul ermöglicht es Informationen, Befehle und Daten kabellos zwischen mehreren Endgeräten oder Mikrocontrollern zu übertragen.
So können beispielsweise zwei Arduinos untereinander oder auch ein Arduino mit einem Smartphone / Laptop kommunizieren.

<!-- more_details -->

Damit das funktioniert, wird auf dem Smartphone eine App benötigt, über welche Befehle empfangen und gesendet werden können.
Beispiel-Links zu solchen Apps findet ihr unter „Wichtige Links“.
Das Bluetooth-Modul lässt sich direkt oder mithilfe des [Grove Shields](/part/mks-SeeedStudio-Grove_Base_Shield_V2/) an einen Arduino oder [Raspberry Pi](/part/mks-Raspberry_Pi-4B/) über die serielle Schnittstelle UART anschließen und zusätzlich über bestimmte Befehle programmieren.
So kann beispielsweise ein Bluetooth-Pin oder der angezeigte Bluetooth-Name eingestellt werden.

## Anschlüsse

### Eingang

- UART

### Ausgang

- Bluetooth

## Kurz-Datenblatt

- Signal Eingang: 5V
- Betriebsspannung: 5V
- Fully Qualified Bluetooth `V2.1+EDR`
- Modul-Bezeichnung `HM-01`
- Chip `BC417143`

## library

Um dieses Bauteil zu verwenden, wird lediglich die Bibliothek "SoftwareSerial" benötigt.
(diese ist schon fest in die Arduino IDE integriert - du musst nichts installieren.)

## Beispiele

!!!show-examples:./examples/

## Anleitungen

Grundsätzlich:

- Bluetooth-Modul am Arduino anschließen (am besten über das Grove Shield).
  Den richtigen Port findest du im jeweiligen Beispiel-Code
- Sobald der Arduino mit Strom versorgt wird, sollte das Bluetooth-Modul anfangen zu blinken.

### Bluetooth-Modul konfigurieren

![Screenshot: Konfiguration der Arduino IDE zur Benutzung des Bluetooth Moduls](./assets/bluetooth-arduino-ide-config.avif)

Das BT-Modul kann über sogenannte AT-Befehle konfiguriert werden. Diese können händisch in der Arduino IDE über den seriellen Monitor verschickt werden (siehe Screenshot). 
Dies muss nur einmalig gemacht werden. Das Modul speichert die Konfiguration dauerhaft.
Damit das BT-Modul AT-Befehle korrekt verarbeitet müssen diese Bedingungen erfüllt sein:

- Der Beispiel-Code (`Grove_Serial_Bluetooth_v3.0_config` oder ein vergleichbarer Sketch) muss auf den Arduino hochgeladen sein.
- Der Befehl wird gesendet, sobald du Enter drückst oder kurz nichts mehr tippst. Die Zeilenende-Einstellung des seriellen Monitors ist egal (der Screenshot zeigt "No line ending").
- Es darf keine aktive Bluetoothverbindung bestehen (LED muss blinken).

Wenn alles korrekt funktioniert, antwortet das Bluetooth-Modul auf jeden AT-Befehl mit "OK".

Liste der wichtigsten AT-Befehle:
- Optionen sind in [ ] angegeben (keine Leerzeichen einfügen!)
- Befehle mit Fragezeichen am Ende stellen eine Frage an das Bluetooth Modul. Dieses reagiert mit einer Antwort.

| Befehl         | Funktion                                                                          |
| -------------- | --------------------------------------------------------------------------------- |
| AT             | Verbindung testen                                                                 |
| AT+DEFAULT     | Auf Werkszustand zurücksetzen                                                     |
| AT+ROLE[S/M/?] | Slave oder Master aktivieren bzw. aktuelle Einstellung abfragen (Standard: Slave) |
| AT+NAME[.../?] | Name einstellen/abfragen (Standard: HMSoft max. 12 Zeichen)                       |
| AT+PIN[.../?]  | Pin einstellen/abfragen (Standard: 1234) Nicht der PIN auf dem Grove Shield       |
| AT+CLEAR       | Letzte Bluetooth-Verbindung löschen                                               |
| AT+TEMP?       | Temperatur des BT-Moduls ausgeben                                                 |
| AT+AUTH[0/1/?] | Authentifizierung einstellen bzw. abfragen (Standard: 0)                          |
| AT+VERSION     | Firmware-Version ausgeben                                                         |
| AT+RESTART     | BT-Modul neu starten                                                              |
| AT+HELP?       | _Hilfe_ anzeigen                                                                  |

#### Beispiele

- Namen abfragen `AT+NAME?`
    - modul antwortet mit `OK+NAME deraktuelle`
- Namen setzen `AT+NAMEFrosch`
- Rolle auf Slave setzen: `AT+ROLES`
- Rolle auf Master setzen: `AT+ROLEM`

### Zwei Bluetooth-Module miteinander verbinden

- Beide Module auf Werkszustand zurücksetzen (oder wie gewünscht konfigurieren. Name, Pin etc. müssen auf beiden Modulen identisch sein!)
- Eines der beiden Module als Master konfigurieren
- Warten. Die beiden Module verbinden sich nun automatisch

### Bluetooth-Modul und Smartphone verbinden

- Bluetooth-Modul auf Werkszustand zurücksetzen (oder wie gewünscht konfigurieren)
- Auf dem Smartphone in die Bluetooth-Einstellungen gehen und nach neuen Geräten suchen. 
- Nach einigen Sekunden sollte das Bluetooth-Modul als "HMSoft" auftauchen. (`HMSoft` ist der Standard Name)
- "HMSoft" auswählen und PIN eingeben (Standard: 1234)
- In vielen Fällen wird sich das Smartphone zwar koppeln aber keine Verbindung aufbauen können. Das ist normal.
- Eine der empfohlenen Bluetooth-Apps öffnen (s. Links) und innerhalb der App mit HMSoft verbinden

#### Bluetooth-Apps

> [!wichtig]
> diese apps sind teilweise Werbe- oder *Daten-Sammelnd* finanziert!
> überlege dir gut welche app du wirklich installieren möchtest!

- [F-Droid - DroidPad](https://f-droid.org/packages/com.github.umer0586.droidpad/) ([orig. repo](https://github.com/UmerCodez/DroidPad))
    - FOSS und kostenfrei und werbefreie App
    - ermöglicht grafische Oberflächen mit Tastern und Schiebereglern und ähnlichem zu erstellen.
    - jedes *Bedien-Element* hat eine ID auf die der Arduino-Sketch dann reagieren kann. (siehe Beispiel `*__DroidPad`)
- [F-Droid - Bluetooth Viewer (LITE)](https://f-droid.org/en/packages/net.bluetoothviewer/)
- [F-Droid - SerialTest (kann auch Bluetooth)](https://f-droid.org/en/packages/priv.wh201906.serialtest/)
- [Google Play Store – Bluetooth Arduino Control](https://play.google.com/store/apps/details?id=com.giristudio.hc05.bluetooth.arduino.control)
- [Google Play Store – Serial Bluetooth Terminal](https://play.google.com/store/apps/details?id=de.kai_morich.serial_bluetooth_terminal&hl=de)

## Projektbeispiele:

- [Funduino – Bluetooth (nur ein anderes Modul)](https://funduino.de/tutorial-hc-05-und-hc-06-bluetooth)

## Weiterführende Hintergrundinformationen:

- [Seeed Studio Wiki – Bluetooth](http://wiki.seeedstudio.com/Grove-Serial_Bluetooth_v3.0/)
- [Bluetooth-Chip Software Datasheet](https://files.seeedstudio.com/wiki/Bluetooth_Shield_V2/res/Bluetooth_en.pdf)
- [UART - Wikipedia Artikel](https://de.wikipedia.org/wiki/Universal_Asynchronous_Receiver_Transmitter)
- [Bluetooth - Wikipedia Artikel](https://de.wikipedia.org/wiki/Bluetooth)
